// @vitest-environment node
import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clientNetwork, guestClaim, guestCookie, guestGrant, guestRealm, readGuestCookie } from "@/lib/billing/guest-practice";
import { practiceQuestion } from "@/lib/billing/practice-question";
import { LuaKv } from "./guest-lua-kv";
import { monthlyFixture } from "./monthly-fixture";

const session = vi.hoisted(() => ({ user: null as string | null, membership: vi.fn() }));
vi.mock("@/lib/questions/pool-server", () => ({ findQuestionById: async (id: string) => ({ id }) }));
vi.mock("@/lib/questions/filter", () => ({ isPracticeReadyQuestion: () => true }));
vi.mock("@/lib/billing/config", () => ({ billingConfig: () => ({ mode: "mock", freeDaily: 10 }), gateReady: () => true }));
vi.mock("@/lib/billing/subscription/config", () => ({ monthlySelected: () => false }));
vi.mock("@/lib/billing/study-membership", () => ({ studyMembership: session.membership }));
vi.mock("@/lib/billing/conversion", () => ({ recordConversion: async () => false, conversionChannel: () => "web" }));
vi.mock("@/lib/billing/runtime", () => ({
  optionalBillingSession: async () => session.user ? { user: { id: session.user } } : null,
  sameOrigin: () => {},
  json: (value: unknown, status = 200) => Response.json(value, { status }),
}));

const NOW = Date.parse("2026-11-09T03:00:00Z");
const REALM = guestRealm("mock", undefined);
const wifi = { "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1) Safari/604.1", "x-forwarded-for": "203.0.113.77" };
const mobile = { "user-agent": "Mozilla/5.0 (Linux; Android 14) Chrome/130.0", "x-forwarded-for": "2001:db8:aaaa:bbbb::1234" };
let kv: LuaKv;
beforeEach(() => {
  session.user = null;
  session.membership.mockReset();
  vi.spyOn(Date, "now").mockReturnValue(NOW);
  vi.stubEnv("WEB_STRICT_CONTENT_GATE", "false");
  vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", "false");
  vi.stubEnv("AUTH_SECRET", "test-secret");
  vi.stubEnv("KV_REST_API_URL", "https://kv.test.invalid");
  vi.stubEnv("KV_REST_API_TOKEN", "synthetic-kv-token");
  kv = new LuaKv();
  vi.stubGlobal("fetch", vi.fn(kv.fetch));
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

function request(cookie: string, id: string, network: HeadersInit = wifi) {
  const headers = new Headers(network);
  headers.set("cookie", cookie);
  return new Request("https://kakomon.test/api/billing/question", { method: "POST", headers, body: JSON.stringify({ id }) });
}
async function bootstrap(cookie = "") {
  const response = await practiceQuestion(request(cookie, "start"));
  expect(response.status).toBe(428);
  expect(await response.json()).toMatchObject({ error: "guest_cookie_required", access: { remaining: 10 } });
  const header = response.headers.get("set-cookie")!;
  expect(header).toContain("HttpOnly");
  expect(header).toContain("Secure");
  const issued = header.split(";")[0];
  expect(readGuestCookie(request(issued, "start"), REALM, NOW)).toBeTruthy();
  return issued;
}
async function open(cookie: string, id: string, remaining: number, network: HeadersInit = wifi) {
  const response = await practiceQuestion(request(cookie, id, network));
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({ question: { id }, access: { remaining } });
}

describe("signed guest daily allowance", () => {
  it("isolates usage, reopen IDs and login on a shared line with identical devices", async () => {
    const first = await bootstrap(), second = await bootstrap();
    expect(first).not.toBe(second);
    const ids = Array.from({ length: 10 }, (_, i) => `first-${i}`);
    for (const [i, id] of ids.entries()) await open(first, id, 9 - i);
    await open(second, "second-only", 9);
    await open(second, ids[0], 8);
    await open(second, ids[0], 8);
    const retryIds = new Set<string>();
    const denied = await practiceQuestion(request(first, "second-only"), retryIds);
    expect(denied.status).toBe(429);
    expect(await denied.json()).toMatchObject({ error: "daily_limit", access: { remaining: 0 } });
    expect(retryIds).toEqual(new Set(ids));
    await open(first, ids[0], 0);

    const fixture = await monthlyFixture();
    session.user = "alice";
    session.membership.mockResolvedValue({ source: "free", service: fixture.service });
    await open(second, "signed-in", 7, mobile);
    expect(new Set(fixture.account().grants["2026-11-09"])).toEqual(new Set(["second-only", ids[0], "signed-in"]));
    session.user = null;
    expect((await practiceQuestion(request(second, "second-only"))).status).toBe(401);
    await open(first, ids[9], 0);
  });

  it("retains usage on network and browser changes, including missing headers", async () => {
    const cookie = await bootstrap();
    for (let i = 0; i < 9; i++) await open(cookie, `q${i}`, 9 - i, i % 2 ? wifi : mobile);
    await open(cookie, "q0", 1, {});
    await open(cookie, "q9", 0, mobile);
    const denied = await practiceQuestion(request(cookie, "q10", { "x-real-ip": "198.51.100.9" }));
    expect(denied.status).toBe(429);
    expect((await denied.json()).error).toBe("daily_limit");
    await open(cookie, "q9", 0, wifi);
    expect(kv.keys().filter(key => key.endsWith(":ids"))).toHaveLength(1);
  });

  it("reissues invalid, expired and foreign cookies without granting or claiming their IDs", async () => {
    const original = await bootstrap();
    await open(original, "mine", 9);
    const invalid = [
      original.slice(0, -1) + (original.endsWith("0") ? "1" : "0"),
      `practice_guest=${guestCookie(REALM, NOW - 30 * 86400000)}`,
      `practice_guest=${guestCookie("another", NOW)}`,
    ];
    for (const cookie of invalid) {
      const before = kv.evalCount;
      const replacement = await bootstrap(cookie);
      expect(replacement.split(".")[0]).not.toBe(cookie.split(".")[0]);
      expect(kv.evalCount).toBe(before + 1);
      const command = JSON.parse(kv.bodies[before]) as string[];
      expect(command.slice(2)).toEqual(["1", expect.stringMatching(/^practice:v1:issue:[a-f0-9]{64}$/), "issue"]);
      await open(replacement, "new", 9);
    }
    const fixture = await monthlyFixture();
    session.user = "alice";
    session.membership.mockResolvedValue({ source: "free", service: fixture.service });
    const beforeLogin = kv.evalCount;
    for (const cookie of invalid) await open(cookie, "account", 9);
    expect(kv.evalCount).toBe(beforeLogin);
    expect(fixture.account().grants["2026-11-09"]).toEqual(["account"]);
    session.user = null;
    await open(original, "still-mine", 8);
  });

  it("reads an existing v1 cookie and day ledger without using the old shared set", async () => {
    const mac = (label: string, value: string) => createHmac("sha256", "test-secret").update(`practice:${label}:v1:${value}`).digest("hex");
    const guest = "582d0053-eed1-48b2-8eee-495ba3cd3d31";
    const data = `${guest}.${NOW / 1000 - 3600}`;
    const cookie = `practice_guest=${data}.${mac(`cookie:${REALM}`, data)}`;
    const prefix = `practice:v1:${mac("realm", REALM)}:2026-11-09`;
    const key = `${prefix}:${mac("guest", guest)}:ids`;
    const ids = Array.from({ length: 9 }, (_, i) => `old-${i}`);
    kv.data.set(key, new Set(ids));
    kv.data.set(`${prefix}:device:legacy:ids`, new Set([...ids, "unrelated"]));
    await open(cookie, ids[0], 1);
    await open(cookie, "tenth", 0);
    expect(kv.data.get(key)).toEqual(new Set([...ids, "tenth"]));
    expect(kv.bodies.join("")).not.toContain(":device:");
  });

  it("counts concurrent reopens once and grants exactly one of two distinct last questions", async () => {
    const cookie = await bootstrap();
    await Promise.all(Array.from({ length: 8 }, () => open(cookie, "same", 9)));
    for (let i = 1; i < 9; i++) await open(cookie, `q${i}`, 9 - i);
    const results = await Promise.all(["a", "b"].map(id => practiceQuestion(request(cookie, id))));
    expect(results.map(r => r.status).sort()).toEqual([200, 429]);
    const winner = await results.find(r => r.ok)!.json();
    expect(winner.access.remaining).toBe(0);
    expect((await results.find(r => !r.ok)!.json()).error).toBe("daily_limit");
    await open(cookie, winner.question.id, 0);
  });

  it.each(["grant", "claim"])("freezes exactly the successful grants when %s runs first", async first => {
    const cookie = await bootstrap();
    await open(cookie, "initial", 9);
    const guest = readGuestCookie(request(cookie, "initial"), REALM, NOW)!;
    // Hold the later command before LuaKv executes its script, including when
    // both sign-ins are still waiting for recovery of the previous day.
    const gate = Promise.withResolvers<void>();
    const delayed = first === "grant" ? "claim" : "grant";
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      const command = JSON.parse(String(init.body)) as string[];
      if (command[3 + Number(command[2])] === delayed) await gate.promise;
      return kv.fetch(url, init);
    });
    const claims = Promise.all([
      guestClaim(REALM, guest, "alice", 10, NOW),
      guestClaim(REALM, guest, "bob", 10, NOW),
    ]);
    const grant = guestGrant(REALM, guest, "concurrent", 10, NOW);
    await (first === "grant" ? grant : claims);
    gate.resolve();
    const [[alice, bob], concurrent] = await Promise.all([claims, grant]);
    expect([alice.length, bob.length].sort()).toEqual([0, 1]);
    expect(concurrent).toEqual(first === "grant" ? { status: "ok", used: 2 } : { status: "claimed" });
    const expected = first === "grant" ? ["initial", "concurrent"] : ["initial"];
    expect(new Set([...alice, ...bob][0].ids)).toEqual(new Set(expected));
    expect(await guestGrant(REALM, guest, "later", 10, NOW)).toEqual({ status: "claimed" });
    expect(await guestClaim(REALM, guest, "alice", 10, NOW)).toEqual(alice);
    expect(await guestClaim(REALM, guest, "bob", 10, NOW)).toEqual(bob);
  });

  it("resets at JST midnight and recovers only the owner's previous claim", async () => {
    const midnight = Date.parse("2026-11-09T15:00:00Z");
    const cookie = await bootstrap();
    const guest = readGuestCookie(request(cookie, "old"), REALM, NOW)!;
    vi.mocked(Date.now).mockReturnValue(midnight - 1);
    for (let i = 0; i < 10; i++) await open(cookie, `q${i}`, 9 - i);
    expect((await practiceQuestion(request(cookie, "new"))).status).toBe(429);
    const first = await guestClaim(REALM, guest, "alice", 10, midnight - 1);
    expect(first[0].ids).toHaveLength(10);
    vi.mocked(Date.now).mockReturnValue(midnight);
    await open(cookie, "new", 9);
    expect(await guestClaim(REALM, guest, "alice", 10, midnight)).toEqual([...first, { day: "2026-11-10", ids: ["new"] }]);
    expect(await guestClaim(REALM, guest, "bob", 10, midnight)).toEqual([]);
    const keys = kv.keys().filter(k => k.endsWith(":ids"));
    expect(keys).toHaveLength(2);
    for (const key of keys) {
      expect(kv.ttl.get(key)).toBeGreaterThanOrEqual(86400);
      expect(kv.ttl.get(key)).toBeLessThanOrEqual(2 * 86400);
    }
  });

  it("keeps the existing minute burst per ID independent of other guests", async () => {
    const cookie = await bootstrap();
    for (let i = 0; i < 60; i++) await open(cookie, "q", 9);
    const rate = await practiceQuestion(request(cookie, "q", mobile));
    expect(rate.status).toBe(429);
    expect(rate.headers.get("retry-after")).toBe("60");
    expect((await rate.json()).error).toBe("guest_rate_limited");
    await open(await bootstrap(), "q", 9);
  });

  it("limits concurrent issuance and reissuance only, leaving existing guests and other networks independent", async () => {
    const first = await bootstrap(), second = await bootstrap();
    await open(first, "q", 9);
    const expired = `practice_guest=${guestCookie(REALM, NOW - 30 * 86400000)}`;
    const results = await Promise.all(Array.from({ length: 59 }, (_, i) =>
      practiceQuestion(request(i % 2 ? expired : "", "start"))));
    expect(results.filter(r => r.status === 428)).toHaveLength(58);
    const denied = results.filter(r => r.status === 429);
    expect(denied).toHaveLength(1);
    expect(denied[0].headers.get("set-cookie")).toBeNull();
    expect(denied[0].headers.get("retry-after")).toBe("60");
    expect(await denied[0].json()).toMatchObject({ error: "guest_rate_limited", access: { kind: "guest", remaining: null, retryAfter: 60 } });

    const key = kv.keys().find(k => k.startsWith("practice:v1:issue:"))!;
    expect(kv.ttl.get(key)).toBe(60);
    kv.ttl.set(key, 17);
    const retry = await practiceQuestion(request("practice_guest=invalid", "start", {
      "x-real-ip": wifi["x-forwarded-for"], "user-agent": mobile["user-agent"],
    }));
    expect(retry.status).toBe(429);
    expect(retry.headers.get("set-cookie")).toBeNull();
    expect(retry.headers.get("retry-after")).toBe("17");
    await open(first, "q", 9);
    await open(second, "q", 9);
    expect((await practiceQuestion(request("", "start", mobile))).status).toBe(428);
    expect(kv.keys().filter(k => k.startsWith("practice:v1:issue:"))).toHaveLength(2);
    const before = kv.evalCount;
    expect((await practiceQuestion(request("", "start", {}))).status).toBe(428);
    expect(kv.evalCount).toBe(before);
    // Simulate expiry in the in-memory KV.
    kv.data.delete(key);
    kv.ttl.delete(key);
    await bootstrap();
    expect(kv.ttl.get(key)).toBe(60);
    await open(first, "q2", 8);
  });

  it("does not issue a cookie on a failed or unexpected issuance check", async () => {
    for (const result of [{ status: "ok", used: 1 }, { status: "rate", retry: -1 }, { status: "rate" }, null]) {
      vi.mocked(fetch).mockResolvedValueOnce(Response.json({ result: JSON.stringify(result) }));
      const response = await practiceQuestion(request("", "start"));
      expect(response.status).toBe(503);
      expect(response.headers.get("set-cookie")).toBeNull();
    }
    vi.mocked(fetch).mockRejectedValueOnce(new Error("offline"));
    const response = await practiceQuestion(request("", "start"));
    expect(response.status).toBe(503);
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  it("uses a daily opaque issuance key for the IPv6 prefix, independent of the browser", async () => {
    const issue = async (headers: HeadersInit) => {
      expect((await practiceQuestion(request("", "start", headers))).status).toBe(428);
      return (JSON.parse(kv.bodies.at(-1)!) as string[])[3];
    };
    const key = await issue(mobile);
    expect(key).toMatch(/^practice:v1:issue:[a-f0-9]{64}$/);
    expect(await issue({ ...wifi, "x-forwarded-for": "2001:db8:aaaa:bbbb::9, 10.0.0.1" })).toBe(key);
    expect(kv.data.get(key)).toBe("2");
    expect(await issue({ "x-real-ip": "2001:db8:aaaa:bbbc::9" })).not.toBe(key);
    vi.mocked(Date.now).mockReturnValue(Date.parse("2026-11-09T15:00:00Z"));
    expect(await issue(mobile)).not.toBe(key);
    expect(kv.bodies.join("")).not.toMatch(/2001:db8|Android|iPhone/);
  });

  it("uses one atomic evaluation per question without sending or logging network or device information", async () => {
    const spies = (["log", "info", "warn", "error", "debug"] as const).map(level => vi.spyOn(console, level).mockImplementation(() => {}));
    const cookie = await bootstrap();
    await open(cookie, "q0", 9);
    await open(cookie, "q1", 8, mobile);
    await open(cookie, "q1", 8);
    expect(kv.evalCount).toBe(4);
    expect(vi.mocked(fetch)).toHaveBeenCalledTimes(4);
    expect(kv.bodies.slice(1).join("")).not.toContain(":issue:");
    const persisted = [...kv.bodies, ...kv.keys(), ...[...kv.data.values()].flatMap(v => typeof v === "string" ? [v] : [...v.keys()].map(String))].join("\n");
    for (const secret of [wifi["x-forwarded-for"], mobile["x-forwarded-for"], "2001:db8:aaaa:bbbb", "iPhone", "Android", "Chrome", "Safari", "Mozilla", "ios18", "android14", cookie]) expect(persisted).not.toContain(secret);
    for (const spy of spies) expect(spy).not.toHaveBeenCalled();
  });

  it("fails closed when KV is down or unconfigured", async () => {
    const guest = readGuestCookie(request(await bootstrap(), "q"), REALM, NOW)!;
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    await expect(guestGrant(REALM, guest, "q", 10, NOW)).rejects.toMatchObject({ code: "billing_unavailable", status: 503 });
    vi.stubEnv("KV_REST_API_URL", "");
    await expect(guestGrant(REALM, guest, "q", 10, NOW)).rejects.toMatchObject({ code: "billing_unavailable", status: 503 });
  });
});

describe("client network normalization", () => {
  it("normalises the client address to IPv4 or the IPv6 /64", () => {
    expect(clientNetwork("203.0.113.7")).toBe("v4:203.0.113.7");
    expect(clientNetwork("::ffff:203.0.113.7")).toBe("v4:203.0.113.7");
    expect(clientNetwork("203.0.113.7:51234")).toBe("v4:203.0.113.7");
    expect(clientNetwork("2001:db8:0:1::5")).toBe(clientNetwork("[2001:0db8:0000:0001:ffff:1:2:3]:443"));
    expect(clientNetwork("2001:db8:0:1::5")).not.toBe(clientNetwork("2001:db8:0:2::5"));
    for (const bad of ["", null, "999.1.1.1", "not-an-ip", "1::2::3", "1:2:3:4:5:6:7:8:9"]) expect(clientNetwork(bad)).toBe("unknown");
  });
});
