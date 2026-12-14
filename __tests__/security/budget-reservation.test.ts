// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  budgetCallerHash, cancelNonLearningReservation, checkMonthlyCostCap, monthlyCostKey, MONTHLY_COST_CAP_JPY, MONTHLY_COST_WARN_JPY, recordAiCost, retainNonLearningCost,
} from "@/lib/ai/cost-guard";
const budget = { tier: "flash-lite" as const, inputTokens: 0, outputTokens: 100000, label: "test" }; // ¥6
const other = { ...budget, scope: "non-learning" as const };
const store = new Map<string, string>();
const holds = new Map<string, { expires: number; amount: number; day: string; app: string }>();
const flags = new Map<string, number>();
const callers = new Map<string, Map<string, number>>();
const messages: string[] = [];
const webhookTimes: number[] = [];
const failures: (Response | Error)[] = [];
let slotUntil = 0;
let elapsed = 0;
const slack = "https://hooks.slack.test/budget";
const key = "ai_cost:2026-12";
const learningKey = key + ":learning";
const heldReceipts = () => [...store.keys()].filter(k => k.includes(":reservation:"));
const total = () => Number(store.get(key));
const learning = () => Number(store.get(learningKey));
// Match Lua's integer arithmetic, including exact fits at both caps.
const units = (yen: number) => Math.round(yen * 100_000_000);
const yen = (amount: number) => String(amount / 100_000_000);

// A single EVAL is serialized by the simulated KV. scripts/security/verify-budget-lua.py
// separately exercises the actual Lua against a fake Redis command interface.
async function kv(url: string, init?: RequestInit) {
  if (url === slack) {
    webhookTimes.push(elapsed);
    const failure = failures.shift();
    if (failure instanceof Error) throw failure;
    if (failure) return failure;
    messages.push(JSON.parse(String(init?.body)).text);
    return new Response("ok");
  }
  const [, operation, bucket, ...fields] = decodeURIComponent(new URL(url).pathname).split("/");
  if (operation === "set" && bucket === "ai_cost:non-learning:slack-slot") {
    if (fields.includes("NX") && elapsed < slotUntil) return Response.json({ result: null });
    slotUntil = elapsed + Number(fields.at(-1)) * 1000;
    return Response.json({ result: "OK" });
  }
  if (operation === "set" && bucket.includes(":notified:non-learning-") && fields.join("/") === "1/NX/EX/60") {
    if (flags.has(bucket)) return Response.json({ result: null });
    flags.set(bucket, 1);
    return Response.json({ result: "OK" });
  }
  if (operation === "pttl") return Response.json({ result: slotUntil - elapsed });
  if (operation === "del") return Response.json({ result: Number(flags.delete(bucket)) });
  if (operation === "incr") {
    flags.set(bucket, (flags.get(bucket) ?? 0) + 1);
    return Response.json({ result: flags.get(bucket) });
  }
  if (operation === "hmget") return Response.json({ result: fields.map(field => store.get(bucket + ":" + field) ?? null) });
  if (operation === "zrevrange") {
    const ranked = Array.from(callers.get(bucket) ?? []).sort((a, b) => b[1] - a[1]);
    return Response.json({ result: ranked.slice(0, Number(fields[1]) + 1).flat() });
  }
  if (url.includes("/get/")) return Response.json({ result: store.get(monthlyCostKey()) ?? null });
  if (!init?.body) return Response.json({ result: 1 });
  const [command, script, count, month, receipt, subtotal, ...rest] = JSON.parse(String(init.body));
  const [apps, ranking, index] = rest;
  const [amount, cap, ttl, otherCap, scope, app, day, caller, mode] = rest.slice(count - 3);
  const withIndex = count === 6 && apps === month + ":apps" && ranking === month + ":callers" && index === month + ":holds";
  const withStats = script.includes("SEC1_SETTLE") && withIndex;
  const withPending = script.includes("SEC1_RESERVE") && withIndex && scope === "non-learning";
  if (command !== "EVAL" || (count !== 3 && !withStats && !withPending) || subtotal !== month + ":learning" || cap !== 50_000 || ttl !== 6048000) {
    throw new Error("Unexpected command");
  }
  const current = units(Number(store.get(month) ?? 0));
  const study = units(Number(store.get(subtotal) ?? 0));
  const charge = units(amount);
  if (!Number.isFinite(current) || !Number.isFinite(study) || study < 0 || study > current) {
    return Response.json({ error: "invalid budget" });
  }
  const add = (field: string, value: number) => {
    const k = apps + ":" + field;
    const sum = Number(store.get(k) ?? 0) + value;
    store.set(k, String(sum));
    return sum;
  };
  if (script.includes("SEC1_RESERVE")) {
    const [now, timeout] = [caller, mode];
    function admission(status: number) {
      const result = [status, store.get(month) ?? "0"];
      if (withPending) {
        for (const [id, hold] of holds) {
          if (!id.startsWith(month + ":") || hold.expires > now) continue;
          holds.delete(id);
          add("pending", -hold.amount);
          add(hold.app, hold.amount);
          add(hold.day, hold.amount);
          store.set(apps + ":recoveredDay", hold.day);
        }
        const recovered = store.get(apps + ":recoveredDay");
        if (recovered) {
          const used = yen(units(Number(store.get(month))) - study - Number(store.get(apps + ":pending")));
          result.push(used, yen(Number(store.get(apps + ":" + recovered))), recovered);
        }
      }
      return Response.json({ result });
    }
    if (current + charge > units(cap)) return admission(0);
    if (scope === "non-learning" && current - study + charge > units(otherCap)) return admission(-1);
    store.set(month, yen(current + charge));
    store.set(subtotal, yen(study + (scope === "learning" ? charge : 0)));
    store.set(receipt, scope + ":" + amount);
    if (withPending) {
      add("pending", charge);
      holds.set(receipt, { expires: now + timeout, amount: charge, day, app });
    }
    return admission(1);
  }
  if (script.includes("SEC1_SETTLE")) {
    const held = store.get(receipt);
    const retained = held?.startsWith("non-learning:retained:");
    if (held && !(retained && mode === "retain")) {
      const reserved = units(Number(held.split(":").at(-1)));
      const delta = charge - reserved;
      if (mode === "retain") {
        store.set(receipt, "non-learning:retained:" + held.split(":").at(-1));
      } else {
        store.set(month, yen(current + delta));
        if (held.startsWith("learning:")) store.set(subtotal, yen(study + delta));
        store.delete(receipt);
      }
      if (held.startsWith("non-learning:") && withStats) {
        const expired = !retained && !holds.delete(receipt);
        const billed = (mode === "retain" ? reserved : charge) - (retained || expired ? reserved : 0);
        const pending = add("pending", retained || expired ? 0 : -reserved);
        if (mode === "cancel") return Response.json({ result: store.get(month) });
        add(app, billed);
        if (!retained) add(app + ":count", 1);
        const daily = add(day, billed);
        if (caller && !retained) {
          const counts = callers.get(ranking) ?? new Map<string, number>();
          counts.set(caller, (counts.get(caller) ?? 0) + 1);
          callers.set(ranking, counts);
        }
        const used = yen(units(Number(store.get(month))) - study - pending);
        store.set(apps + ":used", used);
        store.set(apps + ":total", store.get(month)!);
        return Response.json({ result: [store.get(month), used, yen(daily)] });
      }
    } else if (!held && mode === "retain") {
      return Response.json({ result: [store.get(month), store.get(apps + ":used"), yen(Number(store.get(apps + ":" + day)))] });
    }
    return Response.json({ result: store.get(month) });
  }
  throw new Error("Unexpected script");
}
beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-31T14:59:59Z"));
  store.clear();
  flags.clear();
  holds.clear();
  callers.clear();
  messages.length = 0;
  webhookTimes.length = failures.length = slotUntil = elapsed = 0;
  // Advance the simulated Redis clock when waiting for a Slack sending slot.
  const timer = globalThis.setTimeout;
  vi.stubGlobal("setTimeout", (fn: () => void, ms: number) => {
    elapsed += ms;
    return timer(fn, 0);
  });
  vi.stubEnv("AI_NON_LEARNING_CAP_JPY", undefined);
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
    expect(heldReceipts()).toHaveLength(2);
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
    expect(heldReceipts()).toHaveLength(2);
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
    expect(heldReceipts()).toHaveLength(2);
    expect(await recordAiCost({ ...charge, reservation: study.reservation })).toBe("recorded");
    expect(learning()).toBe(0);
    expect(heldReceipts()).toEqual([image.reservation!.receipt]);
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
      expect(heldReceipts()).toHaveLength(0);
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

  it.each(["corrupt", "-1", "50000"])("fails closed on an invalid subtotal (%s)", async value => {
    store.set(learningKey, value);
    for (const input of [other, budget]) {
      expect(await checkMonthlyCostCap("gemini", input)).toMatchObject({ allowed: false, reason: "budget_unavailable" });
    }
    expect(total()).toBe(49_990);
    expect(store.size).toBe(2);
  });
});

describe("non-learning budget alerts", () => {
  beforeEach(() => {
    store.clear();
    vi.stubEnv("SLACK_WEBHOOK_URL", slack);
  });

  async function settle(label = "printapp-analyze", ip = "", outputTokens = budget.outputTokens) {
    const { reservation } = await checkMonthlyCostCap("gemini", { ...other, outputTokens });
    expect(reservation).toBeDefined();
    const cost = { ...budget, label, outputTokens, reservation, callerHash: budgetCallerHash(ip, reservation) };
    expect(await recordAiCost(cost)).toBe("recorded");
    return cost;
  }

  it.each([undefined, "20000", "20001", "31000", "40000"])("enforces the actual allowance (%s) and keeps the global cap and warning fixed", async value => {
    vi.stubEnv("AI_NON_LEARNING_CAP_JPY", value);
    vi.stubEnv("MONTHLY_COST_CAP_JPY", "90000");
    vi.stubEnv("MONTHLY_COST_WARN_JPY", "80000");
    const cap = Number(value ?? 20_000);
    expect([MONTHLY_COST_CAP_JPY, MONTHLY_COST_WARN_JPY]).toEqual([50_000, 40_000]);
    store.set(key, String(cap - 6));
    expect((await checkMonthlyCostCap("gemini", other)).allowed).toBe(true);
    expect((await checkMonthlyCostCap("gemini", other)).reason).toBe("cost_capped");
    expect(messages).toContainEqual(expect.stringContaining(`月額 ¥${cap.toLocaleString()}）の残額が不足`));
    expect(console.warn).not.toHaveBeenCalled();
    store.set(key, "49994");
    store.set(learningKey, String(49994 - cap));
    expect(await checkMonthlyCostCap("gemini", budget)).toMatchObject({ allowed: true, totalJpy: 50_000 });
    expect((await checkMonthlyCostCap("gemini", budget)).allowed).toBe(false);
    expect(messages).toContainEqual(expect.stringContaining("上限 ¥50,000 に到達"));
  });

  it.each(["19999", "40001", "20000.5", "25000.0", "2.5e4", "30000円", " 30000", "", "abc@example.test"])(
    "warns without echoing invalid input and defaults to 20,000 (%s)", async value => {
      vi.stubEnv("AI_NON_LEARNING_CAP_JPY", value);
      store.set(key, "19995");
      expect((await checkMonthlyCostCap("gemini", other)).reason).toBe("cost_capped");
      expect(console.warn).toHaveBeenCalledWith(expect.stringContaining("AI_NON_LEARNING_CAP_JPY"));
      expect(messages[0]).toContain("¥20,000");
      expect(JSON.stringify([messages, vi.mocked(console.warn).mock.calls])).not.toContain("abc@example.test");
    },
  );

  it("notifies once per percentage, including parallel crossings and duplicate callbacks", async () => {
    store.set(key, "11988");
    store.set(learningKey, "2000");
    await settle();
    expect(messages).toEqual([]);
    const cost = await settle();
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain("50%");
    expect(messages[0]).toContain("¥10,000 / ¥20,000");
    expect(messages[0]).toContain("¥12,000 / ¥50,000");
    expect(messages[0]).toContain("上位呼び出し元: 記録なし");
    expect(messages[0]).toContain("AI_NON_LEARNING_CAP_JPY");
    await recordAiCost(cost);
    store.set(key, "17994");
    await Promise.all([settle(), settle(), settle()]);
    expect(messages).toHaveLength(2);
    expect(messages[1]).toContain("80%");
    expect(store.get(key + ":apps:printapp:count")).toBe("5");
    expect(messages[1]).toContain("¥16,012 / ¥20,000");
  });

  const imageBudget = { ...other, tier: "flash-3.8" as const, inputTokens: 1_048_576, outputTokens: 32_768 };

  it("recovers a lost admission reply for alerts while excluding a newer live hold", async () => {
    vi.setSystemTime(new Date("2026-12-30T14:59:00Z"));
    store.set(key, "15728");
    vi.mocked(fetch).mockImplementationOnce(async (url, init) => {
      await kv(String(url), init);
      throw new Error("lost reservation reply");
    });
    expect(await checkMonthlyCostCap("gemini", { ...imageBudget, label: "reizoko-image" }))
      .toMatchObject({ allowed: false, reason: "budget_unavailable" });
    expect(total()).toBe(16000.7936);
    vi.setSystemTime(Date.now() + 179_999);
    const live = await checkMonthlyCostCap("gemini", imageBudget);
    expect(messages).toEqual([]);
    vi.setSystemTime(Date.now() + 1);
    const next = await checkMonthlyCostCap("gemini", other);
    expect(next.allowed).toBe(true);
    expect(messages).toHaveLength(2);
    expect(messages[1]).toContain("80%");
    expect(messages[1]).toContain("¥16,000.7936 / ¥20,000");
    expect(messages[1]).toContain("2026-12-30 JST）¥272.7936");
    expect(messages[1]).toContain("reizoko ¥272.7936（0回）");
    await cancelNonLearningReservation(live.reservation);
    await cancelNonLearningReservation(next.reservation);
    expect(total()).toBe(16000.7936);
    expect(store.get(key + ":apps:pending")).toBe("0");
  });

  it("cancels exactly once even after losing the cancellation reply, without attributing a call", async () => {
    const { reservation } = await checkMonthlyCostCap("gemini", imageBudget);
    expect(reservation).toBeDefined();
    vi.mocked(fetch).mockImplementationOnce(async (url, init) => {
      await kv(String(url), init);
      throw new Error("lost cancellation reply");
    });
    await cancelNonLearningReservation(reservation);
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(total()).toBe(0);
    expect(heldReceipts()).toEqual([]);
    expect(holds.size).toBe(0);
    expect(store.get(key + ":apps:pending")).toBe("0");
    expect([...store.keys()].some(k => k.endsWith(":count"))).toBe(false);
    expect(messages).toEqual([]);
  });

  it("alerts on retained image charges before denial, once per threshold and once per receipt", async () => {
    const ip = "192.0.2.9";
    for (let i = 1; i <= 73; i++) {
      const { reservation } = await checkMonthlyCostCap("gemini", imageBudget);
      expect(reservation?.amount).toBe(272.7936);
      const callerHash = budgetCallerHash(ip, reservation);
      const attribution = { label: "reizoko-image", callerHash };
      await retainNonLearningCost(reservation, attribution);
      await retainNonLearningCost(reservation, attribution);
      expect(messages).toHaveLength(Number(i >= 8) + Number(i >= 37) + Number(i >= 59));
      if ([8, 37, 59].includes(i)) {
        const alert = messages.at(-1)!;
        const amount = (i * 272.7936).toLocaleString("ja-JP", { maximumFractionDigits: 4 });
        expect(alert).toContain(i === 8 ? "10%" : i === 37 ? "50%" : "80%");
        expect(alert).toContain(`reizoko ¥${amount}（${i}回）`);
        expect(alert).toContain(`2026-12-31 JST）¥${amount}`);
        expect(alert).toContain(`${callerHash}（${i}回）`);
      }
    }
    expect((await checkMonthlyCostCap("gemini", imageBudget)).reason).toBe("cost_capped");
    expect(messages).toHaveLength(4);
    expect(messages[3]).toContain("停止しました");
    expect(JSON.stringify(vi.mocked(fetch).mock.calls)).not.toContain(ip);
  });

  it("excludes other in-flight image holds without consuming the real crossing", async () => {
    store.set(key, "9900");
    const pair = await Promise.all([imageBudget, imageBudget].map(b => checkMonthlyCostCap("gemini", b)));
    for (const { reservation } of pair) {
      expect(reservation).toBeDefined();
      await recordAiCost({ ...budget, outputTokens: 18_750, reservation });
      expect(messages).toEqual([]);
    }
    expect(total()).toBe(9902.25);
    await settle("printapp-analyze", "", 1_650_000);
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain("50%");
    expect(messages[0]).toContain("¥10,001.25 / ¥20,000");
  });

  it("counts repeated settlement failures and recovers a lost acknowledgement exactly once", async () => {
    store.set(key, "9988");
    for (let i = 0; i < 2; i++) {
      const { reservation } = await checkMonthlyCostCap("gemini", other);
      vi.mocked(fetch).mockRejectedValueOnce(new Error("offline"));
      expect(await recordAiCost({ ...budget, reservation, outputTokens: 1 })).toBe("failed");
    }
    expect(messages[0]).toContain("その他 ¥12（2回）");
    store.set(key, "15999.94");
    const { reservation } = await checkMonthlyCostCap("gemini", other);
    vi.mocked(fetch).mockImplementationOnce(async (url, init) => {
      await kv(String(url), init);
      throw new Error("lost acknowledgement");
    });
    expect(await recordAiCost({ ...budget, reservation, outputTokens: 1000 })).toBe("failed");
    expect(messages).toHaveLength(2);
    expect(messages[1]).toContain("80%");
    expect(messages[1]).toContain("その他 ¥12.06（3回）");
    expect(total()).toBe(16000);
  });

  it("spaces simultaneous alerts and honors Slack Retry-After before retrying", async () => {
    store.set(key, "13900");
    failures.push(new Response(null, { status: 429, headers: { "Retry-After": "2" } }));
    await settle("printapp-analyze", "", 35_000_000);
    await settle();
    expect(webhookTimes).toEqual([0, 2000, 3000, 4000]);
    expect(messages).toHaveLength(3);
    for (const percent of ["50%", "80%", "10%"]) {
      expect(messages.filter(message => message.includes(percent))).toHaveLength(1);
    }
  });

  it("leaves HTTP failures and network errors retryable while preserving successful flags", async () => {
    store.set(key, "15994");
    failures.push(new Response(null, { status: 500 }));
    await settle();
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain("80%");
    failures.push(new Error("offline"));
    await settle();
    await Promise.all([settle(), settle()]);
    await settle();
    expect(messages).toHaveLength(2);
    expect(messages[1]).toContain("50%");
    expect(webhookTimes).toEqual([0, 1000, 2000, 3000]);
  });

  it("respects a long Slack backoff across requests without blocking the AI response", async () => {
    store.set(key, "9994");
    failures.push(new Response(null, { status: 429, headers: { "Retry-After": "30" } }));
    await settle();
    await settle();
    expect(messages).toEqual([]);
    expect(webhookTimes).toEqual([0]);
    elapsed += 30_000;
    await settle();
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain("50%");
  });

  it("keeps the admission cap for settlement and resets all three flags by JST month", async () => {
    store.set(key, "13900");
    const { reservation } = await checkMonthlyCostCap("gemini", { ...other, outputTokens: 35_000_000 });
    expect(reservation).toBeDefined();
    vi.stubEnv("AI_NON_LEARNING_CAP_JPY", "40000");
    await recordAiCost({ ...budget, reservation, outputTokens: 35_000_000 });
    expect(messages).toHaveLength(3);
    expect(messages.every(message => message.includes("¥16,000 / ¥20,000"))).toBe(true);
    vi.setSystemTime(new Date("2026-12-31T15:00:00Z"));
    store.set(monthlyCostKey(), "27800");
    await settle("test", "", 70_000_000);
    await settle();
    expect(messages).toHaveLength(6);
    for (const threshold of ["50%", "80%", "10%"]) {
      expect(messages.filter(message => message.includes(threshold))).toHaveLength(2);
    }
    expect(messages.slice(3).every(message => message.includes("¥32,000 / ¥40,000"))).toBe(true);
  });

  it("uses the raised cap for both percentages and the strict daily threshold, resetting only the amount at JST midnight", async () => {
    vi.stubEnv("AI_NON_LEARNING_CAP_JPY", "24000");
    vi.setSystemTime(new Date("2026-12-29T14:59:59Z"));
    store.set(key, "9594");
    await settle("reizoko-analyze", "", 40_000_000); // exactly ¥2,400
    expect(messages).toEqual([]);
    await settle();
    expect(messages).toHaveLength(2);
    expect(messages.join("\n")).toContain("50%");
    expect(messages.join("\n")).toContain("10%");
    expect(messages[0]).toContain("¥12,000 / ¥24,000");
    expect(messages[0]).toContain("2026-12-29 JST）¥2,406");
    vi.setSystemTime(new Date("2026-12-29T15:00:00Z"));
    await settle("reizoko-analyze", "", 41_000_000);
    expect(messages).toHaveLength(2);
    store.set(key, "19194");
    await settle();
    expect(messages).toHaveLength(3);
    expect(messages[2]).toContain("80%");
    expect(messages[2]).toContain("2026-12-30 JST）¥2,466");
    vi.setSystemTime(new Date("2026-12-31T15:00:00Z"));
    await settle("reizoko-analyze", "", 41_000_000);
    expect(messages).toHaveLength(4);
    expect(messages[3]).toContain("10%");
    expect(messages[3]).toContain("2027-01-01 JST）¥2,460");
  });

  it("uses measured daily spend in the reservation's JST day, never image holds or learning calls", async () => {
    const { reservation } = await checkMonthlyCostCap("gemini", { ...other, outputTokens: 40_000_000 });
    expect(reservation).toBeDefined();
    await checkMonthlyCostCap("gemini", { ...budget, outputTokens: 300_000_000 });
    expect(messages).toEqual([]);
    store.set(key + ":apps:2026-12-31", String(units(1999.94)));
    vi.setSystemTime(new Date("2026-12-31T15:00:00Z"));
    await recordAiCost({ ...budget, outputTokens: 1000, reservation });
    expect(store.get(key + ":apps:2026-12-31")).toBe(String(units(2000)));
    expect(messages).toEqual([]);
    vi.setSystemTime(new Date("2026-12-31T14:59:59Z"));
    await settle("test", "", 1);
    await settle();
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain("10%");
    expect(messages[0]).toContain("¥2,000.00006");
  });

  it("reports only fixed app categories and the five most frequent monthly HMACs", async () => {
    const ip = "192.0.2.1";
    const email = "secret@example.test";
    const first = await settle("printapp-analyze", ip);
    const hash = first.callerHash;
    expect(hash).toMatch(/^[a-f0-9]{16}$/);
    expect(budgetCallerHash(ip, { ...first.reservation!, key: "ai_cost:2027-01" })).not.toBe(hash);
    expect(budgetCallerHash(email, first.reservation)).toBeUndefined();
    expect(budgetCallerHash("0.0.0.0", first.reservation)).toBeUndefined();
    const low = await settle("reizoko-recipe", "192.0.2.6");
    for (let i = 1; i <= 5; i++) {
      await settle("reizoko-recipe", "192.0.2." + i);
      await settle("printapp-analyze", "192.0.2." + i);
    }
    store.set(key, "9994");
    const { reservation } = await checkMonthlyCostCap("gemini", other);
    await recordAiCost({ ...budget, label: email, callerHash: ip, reservation });
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain("printapp ¥36（6回）、reizoko ¥36（6回）、その他 ¥6（1回）");
    expect(messages[0]).toContain(`${hash}（3回）`);
    expect(messages[0].match(/[a-f0-9]{16}（\d+回）/g)).toHaveLength(5);
    expect(messages[0]).not.toContain(low.callerHash);
    expect(JSON.stringify(vi.mocked(fetch).mock.calls)).not.toContain(ip);
    expect(JSON.stringify(vi.mocked(fetch).mock.calls)).not.toContain(email);
    callers.set(key + ":callers", new Map([[email, 999], [ip, 888]]));
    store.set(key, "15994");
    await settle();
    expect(messages[1]).toContain("上位呼び出し元: 記録なし");
    expect(messages.join("")).not.toMatch(/192\.0\.2|secret@|synthetic-kv-token/);
  });
});
