// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { checkMonthlyCostCap, monthlyCostKey, recordAiCost } from "@/lib/ai/cost-guard";
const budget = { tier: "flash-lite" as const, inputTokens: 0, outputTokens: 100000, label: "test" }; // ¥6
const other = { ...budget, scope: "non-learning" as const };
const store = new Map<string, string>();
const key = "ai_cost:2026-12";
const learningKey = key + ":learning";
const total = () => Number(store.get(key));
const learning = () => Number(store.get(learningKey));
// Match Lua's integer arithmetic, including exact fits at both caps.
const units = (yen: number) => Math.round(yen * 100_000_000);
const yen = (amount: number) => String(amount / 100_000_000);

// A single EVAL is serialized by the simulated KV. scripts/security/verify-budget-lua.py
// separately exercises the actual Lua against a fake Redis command interface.
async function kv(url: string, init?: RequestInit) {
  if (url.includes("/get/")) return Response.json({ result: store.get(monthlyCostKey()) ?? null });
  if (!init?.body) return Response.json({ result: 1 });
  const [command, script, count, month, receipt, subtotal, amount, cap, ttl, otherCap, scope] = JSON.parse(String(init.body));
  if (command !== "EVAL" || count !== 3 || subtotal !== month + ":learning" || ttl !== 6048000) {
    throw new Error("Unexpected command");
  }
  const current = units(Number(store.get(month) ?? 0));
  const study = units(Number(store.get(subtotal) ?? 0));
  const charge = units(amount);
  if (!Number.isFinite(current) || !Number.isFinite(study) || study < 0 || study > current) {
    return Response.json({ error: "invalid budget" });
  }
  if (script.includes("SEC1_RESERVE")) {
    if (current + charge > units(cap)) return Response.json({ result: [0, yen(current)] });
    if (scope === "non-learning" && current - study + charge > units(otherCap)) return Response.json({ result: [-1, yen(current)] });
    store.set(month, yen(current + charge));
    store.set(subtotal, yen(study + (scope === "learning" ? charge : 0)));
    store.set(receipt, scope + ":" + amount);
    return Response.json({ result: [1, store.get(month)] });
  }
  if (script.includes("SEC1_SETTLE")) {
    const held = store.get(receipt);
    if (held) {
      const delta = charge - units(Number(held.split(":").at(-1)));
      store.set(month, yen(current + delta));
      if (held.startsWith("learning:")) store.set(subtotal, yen(study + delta));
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

  it("shares one non-learning allowance across concurrent calls and leaves the remainder for learning", async () => {
    store.set(key, "19994");
    const attempts = await Promise.all(Array.from({ length: 20 }, () => checkMonthlyCostCap("gemini", other)));
    expect(attempts.filter(r => r.allowed)).toHaveLength(1);
    expect(attempts.filter(r => r.reason === "cost_capped")).toHaveLength(19);
    expect(total()).toBe(20_000);
    const study = await checkMonthlyCostCap("gemini", { ...budget, outputTokens: 500_000_000 });
    expect(study).toMatchObject({ allowed: true, totalJpy: 50_000 });
    expect(learning()).toBe(30_000);
    for (const input of [budget, other]) {
      expect(await checkMonthlyCostCap("gemini", input)).toMatchObject({ allowed: false, reason: "cost_capped" });
    }
    expect(total()).toBe(50_000);
  });

  it("lets learning use more than the reserve while enforcing the total across both scopes", async () => {
    store.clear();
    expect(await checkMonthlyCostCap("gemini", { ...budget, outputTokens: 833_200_000 })).toMatchObject({
      allowed: true, totalJpy: 49_992,
    });
    const results = await Promise.all([other, budget].map(input => checkMonthlyCostCap("gemini", input)));
    expect(results.filter(r => r.allowed)).toHaveLength(1);
    expect(total()).toBe(49_998);
    expect(learning()).toBe(49_992);
  });

  it("attributes settlement by receipt, releases the difference once, and retains holds on failure", async () => {
    store.set(key, "19994");
    const study = await checkMonthlyCostCap("gemini", budget);
    const image = await checkMonthlyCostCap("gemini", other);
    expect(image.reservation).toBeDefined();
    expect(study.reservation).toBeDefined();
    const charge = { ...budget, outputTokens: 0, reservation: image.reservation };
    vi.mocked(fetch).mockRejectedValueOnce(new Error("offline"));
    expect(await recordAiCost(charge)).toBe("failed");
    expect(total()).toBe(20_006);
    expect(await recordAiCost({ ...charge, reservation: study.reservation })).toBe("recorded");
    expect(learning()).toBe(0);
    expect((await checkMonthlyCostCap("gemini", other)).allowed).toBe(false);
    vi.mocked(fetch).mockImplementationOnce(async (url, init) => {
      await kv(String(url), init);
      throw new Error("lost acknowledgement");
    });
    expect(await recordAiCost(charge)).toBe("failed");
    expect(await recordAiCost(charge)).toBe("recorded");
    expect(total()).toBe(19_994);
    expect((await checkMonthlyCostCap("gemini", other)).allowed).toBe(true);
    expect((await checkMonthlyCostCap("gemini", other)).allowed).toBe(false);
  });

  it("counts old unclassified spend including pending receipts once even when learning goes first", async () => {
    const reservation = { key, receipt: key + ":reservation:legacy", amount: 6 };
    store.set(key, "20000");
    store.set(reservation.receipt, "6");
    expect((await checkMonthlyCostCap("gemini", budget)).allowed).toBe(true);
    expect(total()).toBe(20_006);
    expect(learning()).toBe(6);
    expect((await checkMonthlyCostCap("gemini", other)).allowed).toBe(false);
    const cost = { ...budget, outputTokens: 0, reservation };
    await Promise.all([recordAiCost(cost), recordAiCost(cost)]);
    expect(total()).toBe(20_000);
    expect(learning()).toBe(6);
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
    expect(learning()).toBeCloseTo(.06);
    expect(store.get(monthlyCostKey())).toBe("6");
    expect(store.get(monthlyCostKey() + ":learning")).toBe("0");
  });

  describe("Flash 3.8 price change at 09:00 JST", () => {
    const change = Date.UTC(2027, 0, 1);
    const flash = { ...other, tier: "flash-3.8" as const, inputTokens: 8_000, outputTokens: 32_768 };
    const january = "ai_cost:2027-01";
    const studyKey = january + ":learning";

    beforeEach(() => {
      vi.setSystemTime(change - 1);
      store.clear();
    });

    it("keeps introductory pricing when the receipt expires before the change", async () => {
      vi.setSystemTime(new Date("2026-10-01T00:00:00Z"));
      const result = await checkMonthlyCostCap("gemini", flash);
      expect(result.reservation?.amount).toBe(19.332);
    });

    it("covers a delayed learning settlement across both JST month and price changes", async () => {
      vi.setSystemTime(new Date("2026-12-31T14:59:59Z"));
      const study = { ...flash, scope: "learning" as const };
      const result = await checkMonthlyCostCap("gemini", study);
      expect(result.reservation?.amount).toBe(38.664);
      vi.setSystemTime(change);
      expect(await recordAiCost({ ...study, reservation: result.reservation })).toBe("recorded");
      expect(total()).toBe(38.664);
      expect(learning()).toBe(38.664);
      expect(store.has(january)).toBe(false);
    });

    it.each([
      ["non-learning", 49_980, 30_000], // Both limits have ¥20 left.
      ["non-learning", 19_980, 0],      // Only the shared image allowance is tight.
      ["learning", 49_980, 49_980],    // Only the overall limit applies.
    ] as const)("rejects an underfunded %s reservation at ¥%i", async (scope, used, study) => {
      store.set(january, String(used));
      store.set(studyKey, String(study));
      const before = new Map(store);
      expect(await checkMonthlyCostCap("gemini", { ...flash, scope })).toMatchObject({
        allowed: false, reason: "cost_capped", totalJpy: used,
      });
      expect(store).toEqual(before);
    });

    it.each([
      [-1, -1, 11.475],
      [-1, 0, 22.95],
      [0, 1, 22.95],
    ])("reserves at %i ms and settles once at %i ms relative to the change", async (start, end, actual) => {
      store.set(january, "49961.336");
      store.set(studyKey, "30000");
      vi.setSystemTime(change + start);
      const result = await checkMonthlyCostCap("gemini", flash);
      expect(result).toMatchObject({ allowed: true, totalJpy: 50_000, reservation: { amount: 38.664 } });
      vi.setSystemTime(change + end);
      const charge = { ...flash, inputTokens: 2_000, outputTokens: 20_000, reservation: result.reservation };
      expect(await recordAiCost(charge)).toBe("recorded");
      expect(await recordAiCost(charge)).toBe("recorded");
      expect(Number(store.get(january))).toBeCloseTo(49_961.336 + actual, 8);
      expect(store.get(studyKey)).toBe("30000");
    });
  });

  it.each(["corrupt", "-1", "50000"])("fails closed on an invalid subtotal (%s)", async value => {
    store.set(learningKey, value);
    for (const input of [other, budget]) {
      expect(await checkMonthlyCostCap("gemini", input)).toMatchObject({ allowed: false, reason: "budget_unavailable" });
    }
    expect(total()).toBe(49_990);
    expect(store.size).toBe(2);
  });
});
