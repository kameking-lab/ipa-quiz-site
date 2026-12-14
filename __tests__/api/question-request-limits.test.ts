// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { NormalUseStore } from "@/lib/ai/normal-use-kv";
import { nurseNumericQuestion as question } from "@/__tests__/fixtures/nurse-numeric-question";
import { GET } from "@/app/api/search/questions/route";
import { POST } from "@/app/api/review/due/route";

const { auth, admit, searchQuestions, findQuestionById } = vi.hoisted(() => ({
  auth: vi.fn(),
  admit: vi.fn<NormalUseStore["admit"]>(),
  searchQuestions: vi.fn(),
  findQuestionById: vi.fn(),
}));
vi.mock("@/lib/auth", () => ({ auth }));
vi.mock("@/lib/ai/normal-use-kv", () => ({ sharedNormalUseStore: { admit } }));
vi.mock("@/lib/search/question-index", () => ({ searchQuestions }));
vi.mock("@/lib/questions/pool-server", () => ({ findQuestionById }));

const start = Date.UTC(2026, 9, 10, 12);
const today = "2026-10-10";
const result = { total: 2, hits: [{ id: "b" }, { id: "a" }], facets: {} };
const network = { "x-vercel-forwarded-for": "192.0.2.1" };
const search = (query = "", headers: HeadersInit = network) =>
  GET(new Request(`https://example.test/api/search/questions?${query}`, { headers }));
const review = (body: object = {}, headers: HeadersInit = network) =>
  POST(new Request("https://example.test/api/review/due", {
    method: "POST", headers,
    body: JSON.stringify({ today, historyIds: [question.id], reviewStore: {}, ...body }),
  }));

beforeEach(() => {
  vi.stubEnv("VERCEL", "1");
  vi.useFakeTimers({ toFake: ["Date"], now: start });
  auth.mockResolvedValue({ user: { id: "learner-1" } });
  searchQuestions.mockResolvedValue(result);
  findQuestionById.mockResolvedValue(question);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.resetAllMocks();
});

function expectPrivate(response: Response, status: number) {
  expect(response.status).toBe(status);
  expect(response.headers.get("Cache-Control")).toBe("private, no-store");
}

const scopes = [
  { scope: "search", limit: 120, request: () => search(), work: searchQuestions },
  { scope: "review", limit: 30, request: () => review(), work: findQuestionById },
];

describe("next start without KV", () => {
  beforeEach(() => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL", undefined);
    vi.stubEnv("KV_REST_API_URL", undefined);
    vi.stubEnv("KV_REST_API_TOKEN", undefined);
    vi.stubEnv("AUTH_SECRET", undefined);
    vi.stubEnv("E2E_BASE_URL", undefined);
    vi.stubEnv("E2E_ADMIN_USER", "e2e-admin");
    vi.stubEnv("ADMIN_BASIC_USER", "e2e-admin");
  });

  it("serves both routes without a new per-minute quota in offline Playwright", async () => {
    for (const { limit, request, work } of scopes) {
      const responses = await Promise.all(Array.from({ length: limit + 1 }, request));
      expect(responses.every(r => r.status === 200)).toBe(true);
      expect(work).toHaveBeenCalledTimes(limit + 1);
    }
    vi.setSystemTime(start + 60_000);
    expect((await search("sort=random")).status).toBe(200);
    expect((await review()).status).toBe(200);
    expect(auth).not.toHaveBeenCalled();
    expect(admit).not.toHaveBeenCalled();
  });

  it.each(["production", "vercel", "partial KV"])("does not require a new shared store in %s", async mode => {
    if (mode === "production") vi.stubEnv("E2E_ADMIN_USER", undefined);
    if (mode === "vercel") vi.stubEnv("VERCEL", "1");
    if (mode === "partial KV") vi.stubEnv("KV_REST_API_URL", "https://example.invalid");
    expect(await (await search()).json()).toEqual(result);
    expectPrivate(await review(), 200);
    expect(admit).not.toHaveBeenCalled();
    expect(searchQuestions).toHaveBeenCalledTimes(1);
    expect(findQuestionById).toHaveBeenCalledTimes(1);
  });
});

describe("search and review preserve existing access without extra counters", () => {
  afterEach(() => {
    expect(auth).not.toHaveBeenCalled();
    expect(admit).not.toHaveBeenCalled();
  });

  it.each(scopes)("$scope serves concurrent requests across the minute boundary", async ({ limit, request, work }) => {
    const responses = await Promise.all(Array.from({ length: limit - 1 }, request));
    expect(responses.every(r => r.status === 200)).toBe(true);
    expect(work).toHaveBeenCalledTimes(limit - 1);
    const concurrent = await Promise.all([request(), request(), request()]);
    expect(concurrent.map(r => r.status)).toEqual([200, 200, 200]);
    for (const response of concurrent) expect(response.headers.has("Retry-After")).toBe(false);
    expect(work).toHaveBeenCalledTimes(limit + 2);
    vi.setSystemTime(start + 59_999);
    expect((await request()).status).toBe(200);
    auth.mockResolvedValue({ user: { id: "learner-2" } });
    expect((await request()).status).toBe(200);
    vi.setSystemTime(start + 60_000);
    expect((await request()).status).toBe(200);
    expect(work).toHaveBeenCalledTimes(limit + 5);
  });

  it.each(scopes)("$scope finishes an in-flight request after rollover", async ({ limit, request, work }) => {
    await Promise.all(Array.from({ length: limit - 1 }, request));
    vi.setSystemTime(start + 59_999);
    const pending = Promise.withResolvers<void>();
    const resume = Promise.withResolvers<void>();
    const apply = work.getMockImplementation()!;
    work.mockImplementationOnce(async (...args) => {
      pending.resolve();
      await resume.promise;
      return apply(...args);
    });
    const delayed = request();
    await pending.promise;
    expect((await request()).status).toBe(200);
    vi.setSystemTime(start + 61_000);
    expect((await request()).status).toBe(200);
    resume.resolve();
    const response = await delayed;
    expect(response.status).toBe(200);
    expect(response.headers.has("Retry-After")).toBe(false);
    expect(work).toHaveBeenCalledTimes(limit + 2);
  });

  it("keeps random search uncached across networks and independent of review", async () => {
    for (let i = 0; i < 119; i++) expect((await search()).status).toBe(200);
    const last = await search("sort=random");
    expect(await last.json()).toEqual(result);
    expect(last.headers.get("Cache-Control")).toBe("no-store");
    expect((await search("sort=random", { "x-vercel-forwarded-for": "192.0.2.2" })).status).toBe(200);
    expect((await search()).status).toBe(200);
    expect(searchQuestions).toHaveBeenCalledTimes(122);
    expectPrivate(await review(), 200);
  });

  it("does not require a guest to supply credentials or a particular forwarding chain", async () => {
    auth.mockResolvedValue(null);
    for (let i = 0; i < 30; i++) expectPrivate(await review(), 200);
    expectPrivate(await review({ exam: question.exam }, {
      ...network, "x-forwarded-for": "192.0.2.3", "x-user-id": "other", authorization: "Bearer other",
    }), 200);
    expect(findQuestionById).toHaveBeenCalledTimes(31);
    expectPrivate(await review({}, { "x-vercel-forwarded-for": "192.0.2.2" }), 200);
  });

  it("does not key search results by IPv6 or ambiguous addresses", async () => {
    auth.mockResolvedValue(null);
    for (const [key, address] of [
      ["x-real-ip", "2001:db8::1"], ["x-vercel-forwarded-for", "2001:0db8:0:0::2"],
      ["x-forwarded-for", "192.0.2.1"], ["x-vercel-forwarded-for", "192.0.2.2, 192.0.2.3"],
    ]) {
      expect(await (await search("", { [key]: address })).json()).toEqual(result);
    }
    expect(searchQuestions).toHaveBeenCalledTimes(4);
  });

  it("keeps both routes available during unrelated auth and KV failures", async () => {
    admit.mockRejectedValueOnce(new Error("offline"));
    auth.mockRejectedValueOnce(new Error("offline"));
    expect(await (await search()).json()).toEqual(result);
    expectPrivate(await review({ exam: question.exam }), 200);
    expect(searchQuestions).toHaveBeenCalledTimes(1);
    expect(findQuestionById).toHaveBeenCalledTimes(1);
  });
});

describe("request sizes", () => {
  it.each([59, 60])("passes limit=%i through without reordering results", async limit => {
    const response = await search(`limit=${limit}`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(result);
    expect(searchQuestions).toHaveBeenCalledWith(expect.objectContaining({ limit }));
  });

  it("rejects 61 before normal or random search", async () => {
    expectPrivate(await search("limit=61"), 400);
    expectPrivate(await search("sort=random&limit=61"), 400);
    expect(searchQuestions).not.toHaveBeenCalled();
  });

  it.each([4999, 5000])("retains all %i history IDs and appointments, including the last due question", async size => {
    const historyIds = Array.from({ length: size }, (_, i) => i === size - 1 ? question.id : String(i));
    const reviewStore = Object.fromEntries(historyIds.map(id => [
      id, { nextReviewAt: id === question.id ? today : "2026-10-11" },
    ]));
    const response = await review({ historyIds, reviewStore });
    expectPrivate(response, 200);
    expect(await response.json()).toEqual({
      seenCount: size, scheduledCount: size, nextReviewDate: "2026-10-11", questions: [question],
    });
  });

  it("rejects either collection at 5001 without looking up or trimming any IDs", async () => {
    const historyIds = Array.from({ length: 5001 }, (_, i) => String(i));
    const reviewStore = Object.fromEntries(historyIds.map(id => [id, { nextReviewAt: today }]));
    expectPrivate(await review({ exam: question.exam, historyIds }), 400);
    expectPrivate(await review({ exam: question.exam, reviewStore }), 400);
    expect(findQuestionById).not.toHaveBeenCalled();
  });
});
