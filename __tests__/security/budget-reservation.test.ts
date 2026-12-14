// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { checkMonthlyCostCap, monthlyCostKey, recordAiCost } from "@/lib/ai/cost-guard";
const budget = { tier: "flash-lite" as const, inputTokens: 0, outputTokens: 100000, label: "test" }; // ¥6
const other = { ...budget, label: "printapp-analyze" };
const store = new Map<string, string>();
const key = "ai_cost:2026-12";
const total = () => Number(store.get(key));
const heldReceipts = () => [...store.keys()].filter(k => k.includes(":reservation:"));
// Use fixed precision so a floating-point rounding error cannot affect exact fits.
const units = (yen: number) => Math.round(yen * 100_000_000);
const yen = (amount: number) => String(amount / 100_000_000);

// A single EVAL is serialized by the simulated KV. scripts/security/verify-budget-lua.py
// separately exercises the actual Lua against a fake Redis command interface.
async function kv(url: string, init?: RequestInit) {
  if (url.includes("/get/")) return Response.json({ result: store.get(monthlyCostKey()) ?? null });
  if (!init?.body) return Response.json({ result: 1 });
  const [command, script, count, month, receipt, amount, cap, ttl] = JSON.parse(String(init.body));
  if (command !== "EVAL" || count !== 2 || cap !== 50_000 || ttl !== 6048000) {
    throw new Error("Unexpected command");
  }
  const current = units(Number(store.get(month) ?? 0));
  const charge = units(amount);
  if (!Number.isFinite(current) || current < 0) {
    return Response.json({ error: "invalid budget" });
  }
  if (script.includes("SEC1_RESERVE")) {
    if (current + charge > units(cap)) return Response.json({ result: [0, yen(current)] });
    store.set(month, yen(current + charge));
    store.set(receipt, String(amount));
    return Response.json({ result: [1, store.get(month)] });
  }
  if (script.includes("SEC1_SETTLE")) {
    const held = store.get(receipt);
    if (held) {
      const delta = charge - units(Number(held));
      store.set(month, yen(current + delta));
      store.delete(receipt);
    }
    return Response.json({ result: store.get(month) });
  }
  throw new Error("Unexpected script");
}
beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-31T14:59:59Z"));
  store.clear();
  store.set(key, "49990");
  vi.stubEnv("KV_REST_API_URL", "https://kv.example.invalid"); vi.stubEnv("KV_REST_API_TOKEN", "synthetic-kv-token");
  vi.stubEnv("SLACK_WEBHOOK_URL", "");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.stubGlobal("fetch", vi.fn(kv));
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); vi.restoreAllMocks(); });
describe("shared monthly budget admission", () => {
  it("admits only one parallel request when the remainder covers only one worst-case call", async () => {
    const results = await Promise.all(Array.from({ length: 20 }, () => checkMonthlyCostCap("gemini", budget)));
    expect(results.filter(r => r.allowed)).toHaveLength(1);
    expect(total()).toBeLessThanOrEqual(50000);
  });
  it("settles a reservation exactly once, including duplicate accounting callbacks", async () => {
    const result = await checkMonthlyCostCap("gemini", budget);
    expect(result).toHaveProperty("reservation");
    const cost = { ...budget, outputTokens: 1000, reservation: result.reservation };
    expect(await recordAiCost(cost)).toBe("recorded"); const once = total();
    expect(await recordAiCost(cost)).toBe("recorded");
    expect(total()).toBe(once);
    expect(total()).toBeCloseTo(49990.06);
  });
  it("does not start real work on an ambiguous/malformed store reply", async () => {
    vi.mocked(fetch).mockResolvedValue(Response.json({ result: [1, "NaN"] }));
    expect((await checkMonthlyCostCap("gemini", budget)).allowed).toBe(false);
  });

  it("admits concurrent image calls above ¥20,000 and enforces the shared ¥50,000 cap", async () => {
    store.set(key, "19994");
    const attempts = await Promise.all(Array.from({ length: 20 }, () => checkMonthlyCostCap("gemini", other)));
    expect(attempts.filter(r => r.allowed)).toHaveLength(20);
    expect(attempts.filter(r => r.reason === "cost_capped")).toHaveLength(0);
    expect(total()).toBe(20_114);
    const study = await checkMonthlyCostCap("gemini", { ...budget, outputTokens: 498_100_000 });
    expect(study).toMatchObject({ allowed: true, totalJpy: 50_000 });
    expect(heldReceipts()).toHaveLength(21);
    for (const input of [budget, other]) {
      expect(await checkMonthlyCostCap("gemini", input)).toMatchObject({ allowed: false, reason: "cost_capped" });
    }
    expect(total()).toBe(50_000);
  });

  it("uses one total for concurrent questions and images", async () => {
    store.clear();
    expect(await checkMonthlyCostCap("gemini", { ...budget, outputTokens: 833_200_000 })).toMatchObject({
      allowed: true, totalJpy: 49_992,
    });
    const results = await Promise.all([other, budget].map(input => checkMonthlyCostCap("gemini", input)));
    expect(results.filter(r => r.allowed)).toHaveLength(1);
    expect(total()).toBe(49_998);
    expect(heldReceipts()).toHaveLength(2);
  });

  it("attributes settlement by receipt, releases the difference once, and retains holds on failure", async () => {
    store.set(key, "49988");
    const study = await checkMonthlyCostCap("gemini", budget);
    const image = await checkMonthlyCostCap("gemini", other);
    expect(image.reservation).toBeDefined();
    expect(study.reservation).toBeDefined();
    const charge = { ...budget, outputTokens: 0, reservation: image.reservation };
    vi.mocked(fetch).mockRejectedValueOnce(new Error("offline"));
    expect(await recordAiCost(charge)).toBe("failed");
    expect(total()).toBe(50_000);
    expect(await recordAiCost({ ...charge, reservation: study.reservation })).toBe("recorded");
    expect(heldReceipts()).toEqual([image.reservation!.receipt]);
    expect((await checkMonthlyCostCap("gemini", { ...other, outputTokens: 200_001 })).allowed).toBe(false);
    vi.mocked(fetch).mockImplementationOnce(async (url, init) => {
      await kv(String(url), init);
      throw new Error("lost acknowledgement");
    });
    expect(await recordAiCost(charge)).toBe("failed");
    expect(await recordAiCost(charge)).toBe("recorded");
    expect(total()).toBe(49_988);
    expect((await checkMonthlyCostCap("gemini", { ...other, outputTokens: 200_000 })).allowed).toBe(true);
    expect((await checkMonthlyCostCap("gemini", other)).allowed).toBe(false);
  });

  it("counts old unclassified spend including pending receipts once even when learning goes first", async () => {
    const reservation = { key, receipt: key + ":reservation:legacy", amount: 6 };
    store.set(key, "49994");
    store.set(reservation.receipt, "6");
    expect((await checkMonthlyCostCap("gemini", budget)).allowed).toBe(true);
    expect(total()).toBe(50_000);
    expect(heldReceipts()).toHaveLength(2);
    expect((await checkMonthlyCostCap("gemini", other)).allowed).toBe(false);
    const cost = { ...budget, outputTokens: 0, reservation };
    await Promise.all([recordAiCost(cost), recordAiCost(cost)]);
    expect(total()).toBe(49_994);
    expect(heldReceipts()).toHaveLength(1);
    expect((await checkMonthlyCostCap("gemini", other)).allowed).toBe(true);
    expect((await checkMonthlyCostCap("gemini", other)).allowed).toBe(false);
  });

  it("settles into the original month across JST midnight", async () => {
    store.set(key, "19994");
    const image = await checkMonthlyCostCap("gemini", other);
    const study = await checkMonthlyCostCap("gemini", budget);
    vi.setSystemTime(new Date("2026-12-31T15:00:00Z"));
    expect(monthlyCostKey()).toBe("ai_cost:2027-01");
    expect((await checkMonthlyCostCap("gemini", other)).totalJpy).toBe(6);
    await recordAiCost({ ...budget, outputTokens: 1000, reservation: image.reservation });
    await recordAiCost({ ...budget, outputTokens: 1000, reservation: study.reservation });
    expect(total()).toBeCloseTo(19_994.12);
    expect(heldReceipts()).toHaveLength(1);
    expect(store.get(monthlyCostKey())).toBe("6");
    expect(store.has(monthlyCostKey() + ":learning")).toBe(false);
  });

  describe("Flash 3.8 price change at 09:00 JST", () => {
    const change = Date.UTC(2027, 0, 1);
    const flash = { ...other, tier: "flash-3.8" as const, inputTokens: 8_000, outputTokens: 32_768 };
    const january = "ai_cost:2027-01";

    beforeEach(() => {
      vi.setSystemTime(change - 1);
      store.clear();
    });

    it("keeps introductory pricing when the receipt expires before the change", async () => {
      vi.setSystemTime(new Date("2026-10-01T00:00:00Z"));
      const result = await checkMonthlyCostCap("gemini", flash);
      expect(result.reservation?.amount).toBeCloseTo(19.332, 8);
    });

    it("prices a delayed settlement at completion across both JST month and price changes", async () => {
      vi.setSystemTime(new Date("2026-12-31T14:59:59Z"));
      const study = { ...flash, label: "copilot" };
      const result = await checkMonthlyCostCap("gemini", study);
      expect(result.reservation?.amount).toBeCloseTo(19.332, 8);
      vi.setSystemTime(change);
      expect(await recordAiCost({ ...study, reservation: result.reservation })).toBe("recorded");
      expect(total()).toBe(38.664);
      expect(heldReceipts()).toHaveLength(0);
      expect(store.has(january)).toBe(false);
    });

    it.each([
      ["printapp-analyze", 49_981],
      ["reizoko", 49_999],
      ["copilot", 49_981],
    ] as const)("rejects an underfunded %s reservation at ¥%i", async (label, used) => {
      store.set(january, String(used));
      const before = new Map(store);
      expect(await checkMonthlyCostCap("gemini", { ...flash, label })).toMatchObject({
        allowed: false, reason: "cost_capped", totalJpy: used,
      });
      expect(store).toEqual(before);
    });

    it.each([
      [-1, -1, 11.475],
      [-1, 0, 22.95],
      [0, 1, 22.95],
    ])("reserves at %i ms and settles once at %i ms relative to the change", async (start, end, actual) => {
      const amount = start < 0 ? 19.332 : 38.664;
      const before = 50_000 - amount;
      store.set(january, String(before));
      vi.setSystemTime(change + start);
      const result = await checkMonthlyCostCap("gemini", flash);
      expect(result).toMatchObject({ allowed: true, totalJpy: 50_000, reservation: { amount: expect.closeTo(amount, 8) } });
      vi.setSystemTime(change + end);
      const charge = { ...flash, inputTokens: 2_000, outputTokens: 20_000, reservation: result.reservation };
      expect(await recordAiCost(charge)).toBe("recorded");
      expect(await recordAiCost(charge)).toBe("recorded");
      expect(Number(store.get(january))).toBeCloseTo(before + actual, 8);
      expect(heldReceipts()).toHaveLength(0);
    });
  });

  it.each(["corrupt", "-1", "Infinity"])("fails closed on an invalid monthly total (%s)", async value => {
    store.set(key, value);
    for (const input of [other, budget]) {
      expect(await checkMonthlyCostCap("gemini", input)).toMatchObject({ allowed: false, reason: "budget_unavailable" });
    }
    expect(store.get(key)).toBe(value);
    expect(store.size).toBe(1);
  });
});
