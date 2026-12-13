// @vitest-environment node
import { encode } from "next-auth/jwt";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const requestHeaders = vi.hoisted(() => vi.fn());
vi.mock("next/headers", () => ({ headers: requestHeaders }));
const findUser = vi.hoisted(() => vi.fn());
vi.mock("@/lib/db/prisma", () => ({ prisma: { user: { findUnique: findUser } } }));
vi.mock("@/lib/questions/get-questions", () => ({
  getQuestionCountsByExam: async () => ({}),
  getRegisteredExamCodes: () => [],
  getQuestionsForExam: async () => [],
}));
vi.mock("@/lib/questions/pool-server", () => ({ findQuestionById: async () => null }));
vi.mock("@/lib/billing/content-grant", () => ({
  permittedBatch: async () => ({ rows: [], response: null }),
}));

const IP = "192.0.2.1";
const SOURCE = { "x-vercel-forwarded-for": IP };
const SESSION = "__Secure-authjs.session-token";
const COOKIE = { cookie: `${SESSION}=fixture-cookie-marker` };
const AUTH_SECRET = "fixture-auth-secret-for-local-tests";
const SECRET = "fixture-start-marker" + "x".repeat(70) + "fixture-end-marker";
const MIDNIGHT = Date.parse("2026-10-30T15:00:00Z");

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();
  vi.setSystemTime(MIDNIGHT - 120_000);
  vi.stubEnv("VERCEL", "1");
  vi.stubEnv("VERCEL_ENV", "production");
  vi.stubEnv("KV_REST_API_URL", "");
  vi.stubEnv("KV_REST_API_TOKEN", "");
  vi.stubEnv("BETA_MINUTE_LIMIT", "");
  vi.stubEnv("AUTH_URL", "https://example.test");
  vi.stubEnv("AUTH_SECRET", AUTH_SECRET);
  vi.stubEnv("DATABASE_URL", "postgresql://unused.invalid/test");
  vi.stubGlobal("fetch", vi.fn(() => { throw new Error("Unexpected external request"); }));
  requestHeaders.mockReset();
  findUser.mockReset().mockResolvedValue({ id: "student-a" });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function req(headers: Record<string, string> = {}): Request {
  return new Request("https://example.test/api/v1/exams", { headers });
}

async function sessionCookie(id: string) {
  const token = await encode({ token: { id }, secret: AUTH_SECRET, salt: SESSION });
  return `${SESSION}=${token}`;
}

function captureLogs() {
  return (["debug", "info", "log", "warn", "error"] as const)
    .map(method => vi.spyOn(console, method).mockImplementation(() => {}));
}

describe("checkApiRateLimit — 集計対象", () => {
  it("未確認のヘッダーや Cookie の有無・長さにかかわらず同じ接続元の残数を減らす", async () => {
    const { checkApiRateLimit } = await import("@/lib/api/rate-limit");
    const headers: Record<string, string>[] = [
      {},
      { authorization: "Bearer    short   " },
      { authorization: "Bearer 12345678901" },
      { authorization: "Bearer 123456789012" },
      { authorization: `bEaReR ${SECRET}` },
      { authorization: `Basic ${SECRET}`, "x-api-key": SECRET },
      { ...COOKIE, "x-user-id": "student", "x-api-key-id": "test", "x-forwarded-for": "192.0.2.2" },
    ];
    for (const [i, extra] of headers.entries()) {
      expect(await checkApiRateLimit(req({ ...SOURCE, ...extra }))).toEqual({
        keyId: `ip:${IP}`, ok: true, remaining: 9 - i, limit: 10, resetAt: MIDNIGHT,
      });
    }
    expect(findUser).not.toHaveBeenCalled();
  });

  it("Vercel で確認できる接続元を分け、同じ IP の別表記はまとめる", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    const { checkApiRateLimit } = await import("@/lib/api/rate-limit");
    const check = (address: string) => checkApiRateLimit(req({ "x-vercel-forwarded-for": address }));
    expect(await check(IP)).toMatchObject({ keyId: `ip:${IP}`, remaining: 9 });
    expect(await check("::ffff:c000:201")).toMatchObject({ keyId: `ip:${IP}`, remaining: 8 });
    expect(await check("192.0.2.2")).toMatchObject({ keyId: "ip:192.0.2.2", remaining: 9 });
    expect(await check("2001:0DB8:0::1")).toMatchObject({ keyId: "ip:2001:db8::1", remaining: 9 });
    expect(await check("2001:db8::1")).toMatchObject({ keyId: "ip:2001:db8::1", remaining: 8 });
  });

  it("接続元不明・不正・複数・信頼できない環境では従来の共通枠にまとめる", async () => {
    const { checkApiRateLimit } = await import("@/lib/api/rate-limit");
    const check = (value: string) => checkApiRateLimit(req({
      "x-vercel-forwarded-for": value, "x-real-ip": IP, "x-forwarded-for": "192.0.2.2",
    }));
    expect(await checkApiRateLimit(req())).toMatchObject({ keyId: "ip:0.0.0.0", remaining: 9 });
    for (const [i, value] of ["", SECRET, "192.0.2.2, 192.0.2.1", "fe80::1%eth0"].entries()) {
      expect(await check(value)).toMatchObject({ keyId: "ip:0.0.0.0", remaining: 8 - i });
    }
    vi.stubEnv("VERCEL_ENV", "development");
    expect(await check(IP)).toMatchObject({ keyId: "ip:0.0.0.0", remaining: 4 });
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("VERCEL", undefined);
    expect(await check("192.0.2.2")).toMatchObject({ keyId: "ip:0.0.0.0", remaining: 3 });
  });

  it("確認済みの利用者ごとに枠を分け、接続元や認証文字列が変わっても同じ ID は同じ枠を使う", async () => {
    const { checkApiRateLimit } = await import("@/lib/api/rate-limit");
    const request = req({ ...SOURCE, cookie: await sessionCookie("student-a"), authorization: `Bearer ${SECRET}` });
    const first = await checkApiRateLimit(request);
    expect(first.keyId).toMatch(/^user:[0-9a-f]{64}$/);
    expect(first.remaining).toBe(9);
    expect(await checkApiRateLimit(req({ cookie: await sessionCookie("student-a") })))
      .toMatchObject({ keyId: first.keyId, remaining: 8 });
    const second = await checkApiRateLimit(req({ ...SOURCE, cookie: await sessionCookie("student-b") }));
    expect(second.keyId).not.toBe(first.keyId);
    expect(second.remaining).toBe(9);
    findUser.mockResolvedValueOnce(null);
    expect(await checkApiRateLimit(request)).toMatchObject({ keyId: `ip:${IP}`, remaining: 9 });
  });

  it("実際の Auth.js には分割セッションだけを渡し、他の Cookie や無効な認証情報をログに残さない", async () => {
    const { checkApiRateLimit } = await import("@/lib/api/rate-limit");
    const { handlers } = await import("@/lib/auth");
    const session = vi.spyOn(handlers, "GET");
    const logs = captureLogs();
    const token = await encode({ token: { id: "student-a" }, secret: AUTH_SECRET, salt: SESSION });
    const chunks = `${SESSION}.1=${token.slice(100)}; ${SESSION}.0=${token.slice(0, 100)}`;
    const unrelated = `__Secure-authjs.callback-url=${SECRET}; ${SESSION}.other=${SECRET}; other=${SECRET}`;
    const check = (cookie: string) => {
      const request = req({ ...SOURCE, cookie, authorization: `Bearer ${token}` });
      requestHeaders.mockResolvedValue(request.headers);
      return checkApiRateLimit(request);
    };
    expect(await check(unrelated)).toMatchObject({ keyId: `ip:${IP}`, remaining: 9 });
    expect(await check(`${unrelated}; ${COOKIE.cookie}`)).toMatchObject({ keyId: `ip:${IP}`, remaining: 8 });
    expect(await check(`${unrelated}; ${chunks}`)).toMatchObject({
      keyId: expect.stringMatching(/^user:[0-9a-f]{64}$/), remaining: 9,
    });
    expect(session).toHaveBeenCalledTimes(1);
    expect([...session.mock.calls[0][0].headers]).toEqual([["cookie", chunks]]);
    for (const log of logs) expect(log).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("確認失敗時は接続元に数え、秘密を含み得る例外を出力しない", async () => {
    const { checkApiRateLimit } = await import("@/lib/api/rate-limit");
    const { handlers } = await import("@/lib/auth");
    const logs = captureLogs();
    vi.spyOn(handlers, "GET").mockRejectedValueOnce(new Error(SECRET));
    const request = req({ ...SOURCE, cookie: await sessionCookie(" "), authorization: `Bearer ${SECRET}` });
    expect(await checkApiRateLimit(request)).toMatchObject({ keyId: `ip:${IP}`, remaining: 9 });
    expect(await checkApiRateLimit(request)).toMatchObject({ keyId: `ip:${IP}`, remaining: 8 });
    for (const log of logs) expect(log).not.toHaveBeenCalled();
  });
});

describe("Public API v1 — 3 経路で共有する回数と応答", () => {
  async function routes(cookie = COOKIE.cookie) {
    const { GET: exams } = await import("@/app/api/v1/exams/route");
    const { GET: questions } = await import("@/app/api/v1/questions/route");
    const { POST: grade } = await import("@/app/api/v1/grade/route");
    const headers = { ...SOURCE, cookie, authorization: `Bearer ${SECRET}` };
    return [
      () => exams(req(headers)),
      () => questions(new Request("https://example.test/api/v1/questions?exam=ap", { headers })),
      () => grade(new Request("https://example.test/api/v1/grade", {
        method: "POST", headers, body: JSON.stringify({ questionId: "missing", answer: "ア" }),
      })),
    ];
  }

  async function checkResponse(response: Response, status: number, remaining: number, resetAt: number, limit = 10) {
    expect(response.status).toBe(status);
    expect(response.headers.get("X-RateLimit-Limit")).toBe(String(limit));
    expect(response.headers.get("X-RateLimit-Remaining")).toBe(String(remaining));
    expect(response.headers.get("X-RateLimit-Reset")).toBe(String(resetAt));
    expect(response.headers.has("set-cookie")).toBe(false);
    const body = await response.json();
    expect(JSON.stringify([body, [...response.headers]])).not.toMatch(/fixture-|Bearer|keyId|student-a|user:|ip:/);
    return body;
  }

  it("匿名のまま日次上限まで利用でき、全経路で 429 になった後に日本時間の午前 0 時に解除される", async () => {
    const calls = await routes();
    for (let i = 0; i < 10; i++) {
      const response = await calls[i % 3]();
      if (i === 0) expect(response.headers.get("Cache-Control")).toBe("private, no-store");
      await checkResponse(response, [200, 200, 404][i % 3], 9 - i, MIDNIGHT);
    }
    vi.advanceTimersByTime(119_999);
    for (const call of calls) {
      expect(await checkResponse(await call(), 429, 0, MIDNIGHT)).toEqual({
        error: "rate_limited", message: "1 日あたりのリクエスト上限に達しました。", resetAt: MIDNIGHT,
      });
    }
    vi.advanceTimersByTime(1);
    await checkResponse(await calls[0](), 200, 9, MIDNIGHT + 86_400_000);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("確認済みの同一 ID で分次上限・解除と拒否時の日次残数を守る", async () => {
    vi.stubEnv("BETA_MINUTE_LIMIT", "2");
    const calls = await routes(await sessionCookie("student-a"));
    await checkResponse(await calls[0](), 200, 9, MIDNIGHT);
    await checkResponse(await calls[1](), 200, 8, MIDNIGHT);
    for (const call of calls) {
      const resetAt = Date.now() + 60_000;
      expect(await checkResponse(await call(), 429, 0, resetAt, 2)).toEqual({
        error: "rate_limited", message: "1 分あたりのリクエスト上限に達しました。", resetAt,
      });
    }
    const other = await routes(await sessionCookie("student-b"));
    await checkResponse(await other[0](), 200, 9, MIDNIGHT);
    vi.advanceTimersByTime(60_000);
    await checkResponse(await calls[2](), 404, 7, MIDNIGHT);
  });
});

describe("buildRateLimitHeaders — ヘッダ整形", () => {
  it("X-RateLimit-Limit/Remaining/Reset を文字列で返す", async () => {
    const { buildRateLimitHeaders } = await import("@/lib/api/rate-limit");
    expect(
      buildRateLimitHeaders({ ok: true, remaining: 9, limit: 10, resetAt: 1_700_000 }),
    ).toEqual({
      "X-RateLimit-Limit": "10",
      "X-RateLimit-Remaining": "9",
      "X-RateLimit-Reset": "1700000",
    });
  });
});
