import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// The KV/Slack config is read lazily inside lib/ai/cost-guard, so we can stub
// env per-test and drive behaviour purely through a mocked global fetch.

const KV_URL = "https://kv.example.com";
const KV_TOKEN = "test-token";

interface FetchCall {
  url: string;
  body?: unknown;
}

/**
 * Install a fetch mock that answers Upstash REST endpoints from an in-memory
 * store and records Slack POSTs. Returns the recorded Slack messages + KV store.
 */
function installKvMock(initial: Record<string, number | string> = {}) {
  const store = new Map<string, number | string>(Object.entries(initial));
  const slackMessages: string[] = [];
  const calls: FetchCall[] = [];

  const fetchMock = vi.fn(async (input: string | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    calls.push({ url });

    // Slack webhook
    if (url.startsWith("https://hooks.slack.test")) {
      const body = init?.body ? JSON.parse(String(init.body)) : {};
      slackMessages.push(body.text ?? "");
      return new Response("ok", { status: 200 });
    }

    // Upstash REST: /get/<key>
    let m = url.match(/\/get\/(.+)$/);
    if (m) {
      const key = decodeURIComponent(m[1]);
      const result = store.has(key) ? String(store.get(key)) : null;
      return new Response(JSON.stringify({ result }), { status: 200 });
    }
    // /incrbyfloat/<key>/<amount>
    m = url.match(/\/incrbyfloat\/([^/]+)\/(.+)$/);
    if (m) {
      const key = decodeURIComponent(m[1]);
      const amount = Number(m[2]);
      const next = (Number(store.get(key)) || 0) + amount;
      store.set(key, next);
      return new Response(JSON.stringify({ result: String(next) }), { status: 200 });
    }
    // /incr/<key>
    m = url.match(/\/incr\/(.+)$/);
    if (m) {
      const key = decodeURIComponent(m[1]);
      const next = (Number(store.get(key)) || 0) + 1;
      store.set(key, next);
      return new Response(JSON.stringify({ result: next }), { status: 200 });
    }
    // /expire/<key>/<ttl>
    if (/\/expire\//.test(url)) {
      return new Response(JSON.stringify({ result: 1 }), { status: 200 });
    }
    return new Response("not found", { status: 404 });
  });

  vi.stubGlobal("fetch", fetchMock);
  return { store, slackMessages, calls, fetchMock };
}

describe("cost-guard monthly cap", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("KV_REST_API_URL", KV_URL);
    vi.stubEnv("KV_REST_API_TOKEN", KV_TOKEN);
    vi.stubEnv("SLACK_WEBHOOK_URL", "https://hooks.slack.test/abc");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("allows requests when monthly total is below ¥50,000", async () => {
    const { monthlyCostKey } = await import("@/lib/ai/cost-guard");
    installKvMock({ [monthlyCostKey()]: 49_999 });
    const { checkMonthlyCostCap } = await import("@/lib/ai/cost-guard");
    const status = await checkMonthlyCostCap();
    expect(status.allowed).toBe(true);
    expect(status.totalJpy).toBe(49_999);
    expect(status.capJpy).toBe(50_000);
  });

  it("blocks requests once monthly total reaches ¥50,000", async () => {
    const { monthlyCostKey } = await import("@/lib/ai/cost-guard");
    installKvMock({ [monthlyCostKey()]: 50_000 });
    const { checkMonthlyCostCap } = await import("@/lib/ai/cost-guard");
    const status = await checkMonthlyCostCap();
    expect(status.allowed).toBe(false);
  });

  it("uses the new budget at JST month rollover and settles against the reserved month", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-11-30T14:59:59.999Z"));
    const november = "ai_cost:2026-11";
    const december = "ai_cost:2026-12";
    const { fetchMock } = installKvMock();
    const { checkMonthlyCostCap, recordAiCost, RESERVE_COST_LUA, SETTLE_COST_LUA } = await import("@/lib/ai/cost-guard");
    const budget = { tier: "flash-lite" as const, inputTokens: 0, outputTokens: 1_000_000, label: "fixture" };

    fetchMock.mockResolvedValueOnce(Response.json({ result: [0, "49999"] }));
    expect(await checkMonthlyCostCap("gemini", budget)).toEqual({
      allowed: false, totalJpy: 49_999, capJpy: 50_000, reason: "cost_capped",
    });
    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toEqual([
      "EVAL", RESERVE_COST_LUA, 3, november, expect.stringMatching(/^ai_cost:2026-11:reservation:/), `${november}:learning`,
      60, 50_000, expect.any(Number), 20_000, "learning",
    ]);

    vi.setSystemTime(new Date("2026-11-30T15:00:00.000Z"));
    fetchMock.mockResolvedValueOnce(Response.json({ result: [1, "60"] }));
    const current = await checkMonthlyCostCap("gemini", budget);
    expect(current).toMatchObject({ allowed: true, totalJpy: 60, reservation: { key: december, amount: 60 } });
    expect(JSON.parse(String(fetchMock.mock.lastCall?.[1]?.body))).toEqual([
      "EVAL", RESERVE_COST_LUA, 3, december, current.reservation?.receipt, `${december}:learning`,
      60, 50_000, expect.any(Number), 20_000, "learning",
    ]);

    vi.setSystemTime(new Date("2026-12-31T15:00:00.000Z"));
    fetchMock.mockResolvedValueOnce(Response.json({ result: "0" }));
    expect(await recordAiCost({ ...budget, outputTokens: 0, reservation: current.reservation })).toBe("recorded");
    expect(JSON.parse(String(fetchMock.mock.lastCall?.[1]?.body))).toEqual([
      "EVAL", SETTLE_COST_LUA, 3, december, current.reservation?.receipt, `${december}:learning`,
      0, 50_000, expect.any(Number), 20_000, "",
    ]);
  });

  it("fails closed for real providers when KV is not configured; mock incurs no spend", async () => {
    vi.stubEnv("KV_REST_API_URL", "");
    vi.stubEnv("KV_REST_API_TOKEN", "");
    const { fetchMock } = installKvMock();
    const { checkMonthlyCostCap } = await import("@/lib/ai/cost-guard");
    for (const provider of [undefined, "gemini"]) {
      expect(await checkMonthlyCostCap(provider)).toEqual({
        allowed: false, totalJpy: null, capJpy: 50_000, reason: "budget_unavailable",
      });
    }
    expect(await checkMonthlyCostCap("mock")).toEqual({ allowed: true, totalJpy: 0, capJpy: 50_000 });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends a Slack warning the first time ¥40,000 is crossed, once only", async () => {
    const { monthlyCostKey } = await import("@/lib/ai/cost-guard");
    // Start just below 40k; a recorded call pushes the total past it.
    const { slackMessages } = installKvMock({ [monthlyCostKey()]: 39_900 });
    const { recordAiCost } = await import("@/lib/ai/cost-guard");

    // flash-lite output = $0.40/1M ≒ ¥60/1M tokens; 2M tokens ≒ ¥120 → crosses 40k
    // (39,900 → 40,020) but stays under 50k.
    await recordAiCost({ tier: "flash-lite", inputTokens: 0, outputTokens: 2_000_000, label: "t" });
    expect(slackMessages.length).toBe(1);
    expect(slackMessages[0]).toContain("警告");

    // A second crossing must not re-notify the 40k threshold.
    await recordAiCost({ tier: "flash-lite", inputTokens: 0, outputTokens: 1, label: "t" });
    expect(slackMessages.filter((m) => m.includes("警告")).length).toBe(1);
  });

  it("sends an emergency Slack notification when ¥50,000 is crossed", async () => {
    const { monthlyCostKey } = await import("@/lib/ai/cost-guard");
    const { slackMessages } = installKvMock({ [monthlyCostKey()]: 49_900 });
    const { recordAiCost } = await import("@/lib/ai/cost-guard");
    await recordAiCost({ tier: "flash-lite", inputTokens: 0, outputTokens: 2_000_000, label: "t" });
    expect(slackMessages.some((m) => m.includes("上限") && m.includes("自動停止"))).toBe(true);
  });

  it("logs to console.error (never throws) when SLACK_WEBHOOK_URL is unset at a threshold", async () => {
    vi.stubEnv("SLACK_WEBHOOK_URL", "");
    const { monthlyCostKey } = await import("@/lib/ai/cost-guard");
    installKvMock({ [monthlyCostKey()]: 49_900 });
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { recordAiCost } = await import("@/lib/ai/cost-guard");
    await expect(
      recordAiCost({ tier: "flash-lite", inputTokens: 0, outputTokens: 2_000_000, label: "t" }),
    ).resolves.toBe("recorded");
    expect(errSpy).toHaveBeenCalled();
    expect(
      errSpy.mock.calls.some((args) =>
        args.some((a) => String(a).includes("SLACK_WEBHOOK_URL")),
      ),
    ).toBe(true);
  });

  it("estimateTokens is a non-negative chars/2 heuristic", async () => {
    const { estimateTokens } = await import("@/lib/ai/cost-guard");
    expect(estimateTokens(0)).toBe(0);
    expect(estimateTokens(10)).toBe(5);
    expect(estimateTokens(-5)).toBe(0);
  });

  it("confirms a successful increment after the monthly bucket is updated", async () => {
    const { store } = installKvMock();
    const { recordAiCost, monthlyCostKey } = await import("@/lib/ai/cost-guard");
    expect(await recordAiCost({ tier: "flash-lite", inputTokens: 10, outputTokens: 20, label: "test" })).toBe("recorded");
    expect(Number(store.get(monthlyCostKey()))).toBeGreaterThan(0);
  });

  it("reports failed when KV is absent or no increment is attempted", async () => {
    const { fetchMock } = installKvMock();
    const { recordAiCost } = await import("@/lib/ai/cost-guard");
    const input = { tier: "flash-lite" as const, inputTokens: 0, outputTokens: 0, label: "test" };
    expect(await recordAiCost(input)).toBe("failed");
    vi.stubEnv("KV_REST_API_TOKEN", "");
    expect(await recordAiCost({ ...input, inputTokens: 10 })).toBe("failed");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([false, true])("does not confirm ambiguous KV writes (reservation=%s)", async (reserved) => {
    const { fetchMock } = installKvMock();
    const { recordAiCost, monthlyCostKey } = await import("@/lib/ai/cost-guard");
    const input = {
      tier: "flash-lite" as const, inputTokens: 10, outputTokens: 20, label: "test",
      ...(reserved ? { reservation: { key: monthlyCostKey(), receipt: "test-receipt", amount: 1 } } : {}),
    };
    for (const body of [{ result: null }, { result: "NaN" }, { result: -1 }, { error: "private-error", result: "123" }]) {
      fetchMock.mockResolvedValueOnce(Response.json(body));
      expect(await recordAiCost(input)).toBe("failed");
    }
    fetchMock.mockResolvedValueOnce(new Response("unavailable", { status: 503 }));
    expect(await recordAiCost(input)).toBe("failed");
    fetchMock.mockRejectedValueOnce(new Error("private-network-error"));
    expect(await recordAiCost(input)).toBe("failed");
  });
});
