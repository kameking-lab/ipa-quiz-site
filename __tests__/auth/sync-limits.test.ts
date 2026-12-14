// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as bookmarks } from "@/app/api/account/bookmark-sync/route";
import { POST as tags } from "@/app/api/account/custom-tag-sync/route";
import { POST as plans } from "@/app/api/account/study-plan-sync/route";
import { POST as history } from "@/app/api/account/history-sync/route";
import { ACTIVE_PLAN_LIMIT, MAX_ID_BYTES, SNAPSHOT_LIMITS } from "@/lib/sync/limits";

const concurrentRequests = { bookmarks: 21, tags: 21, plans: 91, history: 241 };

const mock = vi.hoisted(() => ({
  auth: vi.fn(), transaction: vi.fn(), lock: vi.fn(), $executeRaw: vi.fn(),
  bookmark: { findMany: vi.fn(), createMany: vi.fn(), update: vi.fn() },
  customTag: { findMany: vi.fn(), createMany: vi.fn(), update: vi.fn() },
  studyPlan: { findMany: vi.fn(), findUnique: vi.fn(), create: vi.fn(), updateMany: vi.fn() },
  studyRecord: { findMany: vi.fn(), count: vi.fn(), createMany: vi.fn(), updateMany: vi.fn() },
}));
vi.mock("@/lib/auth", () => ({ auth: mock.auth }));
vi.mock("@/lib/db/prisma", () => ({ prisma: { ...mock, $transaction: mock.transaction } }));

let userId: string;
let serial = 0;
function request(entries: unknown[] = [], options: object = {}, user = userId) {
  return new Request("https://unit.invalid/sync", {
    method: "POST", body: JSON.stringify({ expectedUserId: user, entries, ...options }),
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("DATABASE_URL", "postgresql://unit.invalid/mock-only");
  vi.stubEnv("KV_REST_API_URL", undefined);
  vi.stubEnv("KV_REST_API_TOKEN", undefined);
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("no external calls")));
  userId = "user-" + ++serial;
  mock.auth.mockResolvedValue({ user: { id: userId } });
  mock.transaction.mockImplementation(work => work({ ...mock, $queryRaw: mock.lock }));
  for (const model of [mock.bookmark, mock.customTag, mock.studyPlan, mock.studyRecord]) model.findMany.mockResolvedValue([]);
  mock.studyPlan.updateMany.mockResolvedValue({ count: 1 });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe.each([["bookmarks", bookmarks], ["tags", tags], ["plans", plans], ["history", history]] as const)(
  "%s admission", (kind, handler) => {
    it("checks the session before reading and validates the account even under concurrent load", async () => {
      vi.useFakeTimers();
      mock.auth.mockResolvedValueOnce(null);
      const guest = request();
      expect((await handler(guest)).status).toBe(401);
      expect(guest.bodyUsed).toBe(false);
      const options = kind === "history" ? { historyPage: {} } : {};
      const calls = Array.from({ length: concurrentRequests[kind] }, () => handler(request([], options)));
      const responses = await Promise.all(calls);
      expect(responses.every(r => r.status === 200)).toBe(true);
      const overflow = request([], options, "other");
      const result = await handler(overflow);
      expect(result.status).toBe(409);
      expect(await result.json()).toEqual({ error: "account_changed" });
      expect(result.headers.has("Retry-After")).toBe(false);
      expect(overflow.bodyUsed).toBe(true);
      expect(fetch).not.toHaveBeenCalled();
      mock.auth.mockResolvedValueOnce({ user: { id: "other" } });
      expect((await handler(request([], options, "other"))).status).toBe(200);
      vi.advanceTimersByTime(60_000);
      expect((await handler(request([], options))).status).toBe(200);
      expect(mock.transaction).not.toHaveBeenCalled();
    });
    if (kind === "history") return;
    const { batch, requestBytes } = SNAPSHOT_LIMITS[kind];
    it("rejects excessive counts and streamed bytes without relying on Content-Length", async () => {
      const over = await handler(request(Array(batch + 1).fill(null)));
      expect(over.status).toBe(413);
      expect(await over.json()).toMatchObject({ limitReached: true });
      const size = Buffer.byteLength(await request([], { padding: "" }).text());
      const edge = "a".repeat(requestBytes - size);
      expect((await handler(request([], { padding: edge }))).status).toBe(200);
      const tooLarge = request([], { padding: edge + "字" });
      tooLarge.headers.set("content-length", "1");
      expect((await handler(tooLarge)).status).toBe(413);
      expect(mock.transaction).not.toHaveBeenCalled();
    });
  },
);

it.each([bookmarks, tags, plans, history])("requires a database in production before consuming the body", async handler => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("DATABASE_URL", undefined);
  const req = request();
  const response = await handler(req);
  expect(response.status).toBe(503);
  expect(await response.json()).toEqual({ error: "db_not_configured" });
  expect(req.bodyUsed).toBe(false);
  expect(fetch).not.toHaveBeenCalled();
  expect(mock.transaction).not.toHaveBeenCalled();
});

it("sync does not expose account identifiers to KV or depend on its availability", async () => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("KV_REST_API_URL", "https://unit.invalid");
  vi.stubEnv("KV_REST_API_TOKEN", "unit");
  expect((await tags(request())).status).toBe(200);
  expect((await tags(request([], {}, "other"))).status).toBe(409);
  expect((await tags(request())).status).toBe(200);
  expect(fetch).not.toHaveBeenCalled();
  expect(mock.customTag.findMany).toHaveBeenCalledTimes(2);
});

const date = new Date(1);
const plan = (id: string) => ({ id, createdAt: date, updatedAt: date, payload: { tasks: ["a"] }, progress: null });
const tombstone = { kind: "deleted-exam-pace-v1" };
const entry = { id: "new", updatedAt: 2, payload: { tasks: ["new"] } };

describe("storage under the account lock", () => {
  it("allows exactly one simultaneous insert at the active plan boundary, then reopens a slot after deletion", async () => {
    const rows: unknown[] = Array.from({ length: ACTIVE_PLAN_LIMIT - 1 }, (_, i) => plan(String(i)));
    let gate = Promise.resolve();
    mock.transaction.mockImplementation(async work => {
      let unlock!: () => void;
      const before = gate;
      gate = new Promise<void>(resolve => { unlock = resolve; });
      try {
        return await work({ ...mock, $queryRaw: async (sql: TemplateStringsArray, user: string) => {
          expect(sql.join("?")).toContain("FOR UPDATE");
          expect(user).toBe(userId);
          await before;
        } });
      } finally { unlock(); }
    });
    mock.studyPlan.findMany.mockImplementation(async () => rows.slice());
    mock.studyPlan.create.mockImplementation(async ({ data }) => { rows.push(data); });
    mock.studyPlan.updateMany.mockImplementation(async ({ data }) => {
      rows[0] = { ...plan("0"), ...data };
      return { count: 1 };
    });
    const results = await Promise.all([plans(request([entry])), plans(request([{ ...entry, id: "other" }]))]);
    expect(results.map(r => r.status).sort()).toEqual([200, 413]);
    expect(rows).toHaveLength(ACTIVE_PLAN_LIMIT);
    expect(mock.transaction).toHaveBeenCalledWith(expect.any(Function), { isolationLevel: "ReadCommitted" });
    const winner = mock.studyPlan.create.mock.calls[0][0].data.id;
    const loser = winner === entry.id ? "other" : entry.id;
    expect(await (await plans(request([{ ...entry, id: winner }]))).json()).toMatchObject({ merged: 0 });
    expect((await plans(request([{ id: "0", updatedAt: 3, payload: tombstone }]))).status).toBe(200);
    expect((await plans(request([{ ...entry, id: loser }]))).status).toBe(200);
    expect(mock.studyPlan.create).toHaveBeenCalledTimes(2);
    expect((await plans(request([{ ...entry, id: "0", updatedAt: 4 }]))).status).toBe(413);
  });

  it("counts inactive rows too, without preventing reads and reductions of existing excess", async () => {
    const rows = Array.from({ length: SNAPSHOT_LIMITS.plans.rows }, (_, i) => ({ ...plan(String(i)), payload: tombstone }));
    mock.studyPlan.findMany.mockResolvedValue(rows);
    expect((await plans(request([{ ...entry, payload: tombstone }]))).status).toBe(413);
    const read = await plans(request([], { includePace: true }));
    expect((await read.json()).total).toBe(rows.length);
    expect(mock.studyPlan.create).not.toHaveBeenCalled();
  });

  it("measures both JSON columns including hidden rows, accepts exact replacement and shrinking over quota", async () => {
    const hidden = { ...plan("activity"), payload: { kind: "study-activity-v1" }, progress: { log: "" } };
    const old = plan("a");
    const size = (row: typeof hidden | typeof old) => Buffer.byteLength(JSON.stringify([row.id, row.payload, row.progress]));
    hidden.progress.log = "x".repeat(SNAPSHOT_LIMITS.plans.bytes - size(hidden) - size(old));
    mock.studyPlan.findMany.mockImplementation(async q => q.select ? [hidden, old] : [old]);
    const change = { id: "a", updatedAt: 2, payload: old.payload };
    expect((await plans(request([change]))).status).toBe(200);
    expect((await plans(request([{ ...change, payload: { tasks: ["字"] } }]))).status).toBe(413);
    expect((await plans(request([{ ...change, progress: { extra: true } }]))).status).toBe(413);
    hidden.progress.log += "more than allowed";
    expect((await plans(request([{ ...change, payload: {} }]))).status).toBe(200);
    expect(mock.studyPlan.updateMany).toHaveBeenCalledTimes(2);
    expect(mock.studyPlan.updateMany.mock.lastCall?.[0].data).toMatchObject({ version: { increment: 1 }, payload: {} });
    expect(mock.lock.mock.invocationCallOrder[0]).toBeLessThan(mock.studyPlan.findMany.mock.invocationCallOrder[0]);
  });

  it("never updates another user's plan or acknowledges it as saved", async () => {
    mock.studyPlan.findUnique.mockResolvedValue({ userId: "someone-else" });
    expect((await plans(request([entry]))).status).toBe(409);
    expect(mock.studyPlan.updateMany).not.toHaveBeenCalled();
    expect(mock.studyPlan.create).not.toHaveBeenCalled();
  });

  it("applies a deletion before a smaller new plan in the same request at capacity", async () => {
    const rows = Array.from({ length: ACTIVE_PLAN_LIMIT }, (_, i) => plan(String(i)));
    mock.studyPlan.findMany.mockResolvedValue(rows);
    const result = await plans(request([
      { ...entry, payload: {} },
      { id: "0", updatedAt: 2, payload: tombstone },
    ]));
    expect(await result.json()).toMatchObject({ merged: 2 });
    expect(mock.studyPlan.create).toHaveBeenCalledTimes(1);
    expect(mock.studyPlan.updateMany).toHaveBeenCalledTimes(1);
  });

  it("imports and replays 2,000 bookmarks without serial inserts or version churn", async () => {
    const entries = Array.from({ length: SNAPSHOT_LIMITS.bookmarks.batch }, (_, i) => ({
      questionId: "ap-2023h-am-q" + i, tags: ["要復習"], updatedAt: 1, questionSnippet: "問".repeat(80),
    }));
    mock.bookmark.createMany.mockImplementation(async ({ data }) => {
      mock.bookmark.findMany.mockResolvedValue(data);
      return { count: data.length };
    });
    expect(await (await bookmarks(request(entries))).json()).toMatchObject({ merged: 2000, total: 2000 });
    expect(await (await bookmarks(request(entries))).json()).toMatchObject({ merged: 0, total: 2000 });
    expect(mock.bookmark.createMany).toHaveBeenCalledTimes(1);
    expect(mock.bookmark.update).not.toHaveBeenCalled();
    expect(mock.$executeRaw).not.toHaveBeenCalled();
  });

  it("updates 2,000 existing bookmarks in one guarded statement and skips the replay", async () => {
    const rows = Array.from({ length: SNAPSHOT_LIMITS.bookmarks.batch }, (_, i) => ({
      questionId: "q" + i, tags: ["old"], updatedAt: date, bookmarkedAt: date, version: i + 1,
    }));
    const entries = rows.map(({ questionId }, i) => ({
      questionId, tags: ["復習", String(i)], updatedAt: 1000 + i, bookmarkedAt: 2, questionSnippet: "例'文",
    }));
    mock.bookmark.findMany.mockImplementation(async () => rows);
    mock.$executeRaw.mockImplementation(async (sql: TemplateStringsArray, json: string, owner: string) => {
      expect(owner).toBe(userId);
      const statement = sql.join("?");
      expect(statement).toContain('UPDATE "Bookmark"');
      expect(statement).toContain('b."userId" = ? AND b."questionId" = u."questionId"');
      expect(statement).toContain('b."updatedAt" = u."previousAt"');
      expect(statement).toContain('b."updatedAt" < u."updatedAt"');
      expect(statement).toContain("b.version = u.version");
      expect(statement).toContain("version = b.version + 1");
      expect(statement).not.toContain("例'文");
      const updates = JSON.parse(json);
      expect(updates).toHaveLength(2000);
      const byId = new Map(rows.map(row => [row.questionId, row]));
      for (const update of updates) {
        const row = byId.get(update.questionId)!;
        expect(update.previousAt).toBe(row.updatedAt.toISOString());
        expect(update.version).toBe(row.version);
        row.tags = update.tags;
        row.updatedAt = new Date(update.updatedAt);
        row.bookmarkedAt = new Date(update.bookmarkedAt);
        row.version++;
      }
      return updates.length;
    });
    const result = await (await bookmarks(request(entries))).json();
    expect(result).toMatchObject({ merged: 2000, total: 2000 });
    expect(result.entries).toMatchObject(entries.map(({ questionId, tags, updatedAt, bookmarkedAt }) =>
      ({ questionId, tags, updatedAt, bookmarkedAt })));
    expect(await (await bookmarks(request(entries))).json()).toMatchObject({ merged: 0 });
    expect(mock.$executeRaw).toHaveBeenCalledTimes(1);
    expect(mock.bookmark.createMany).not.toHaveBeenCalled();
    expect(mock.bookmark.update).not.toHaveBeenCalled();
  });

  it("does not acknowledge an update if a bookmark changed after the quota check", async () => {
    mock.bookmark.findMany.mockResolvedValue([{ questionId: "q", tags: [], updatedAt: date, version: 7 }]);
    mock.$executeRaw.mockResolvedValue(0);
    expect((await bookmarks(request([{ questionId: "q", tags: [], updatedAt: 2 }]))).status).toBe(409);
  });

  it("allows only the newest bookmark version for a repeated id at capacity", async () => {
    const rows = Array.from({ length: SNAPSHOT_LIMITS.bookmarks.rows }, (_, i) => ({
      questionId: String(i), tags: [], updatedAt: date, bookmarkedAt: date, version: 4,
    }));
    mock.bookmark.findMany.mockResolvedValue(rows);
    mock.$executeRaw.mockResolvedValue(1);
    const latest = { questionId: "0", tags: ["最新"], updatedAt: 3 };
    const save = await bookmarks(request([latest, { ...latest, tags: [], updatedAt: 2 }, latest]));
    expect(await save.json()).toMatchObject({ merged: 1 });
    expect(mock.$executeRaw).toHaveBeenCalledExactlyOnceWith(expect.any(Array), expect.any(String), userId);
    expect(JSON.parse(mock.$executeRaw.mock.calls[0][1])).toMatchObject([
      { questionId: "0", tags: latest.tags, version: 4, updatedAt: new Date(3).toISOString() },
    ]);
    expect((await bookmarks(request([{ ...latest, questionId: "new" }]))).status).toBe(413);
    expect(mock.bookmark.createMany).not.toHaveBeenCalled();
  });

  it("counts distinct tags across batches, permits replay and never truncates an oversized name", async () => {
    const rows = Array.from({ length: SNAPSHOT_LIMITS.tags.rows - 1 }, (_, i) => ({
      name: String(i), updatedAt: date, color: "red", sortOrder: 0,
    }));
    mock.customTag.findMany.mockImplementation(async () => rows.slice());
    mock.customTag.createMany.mockImplementation(async ({ data }) => { rows.push(...data); });
    const tag = { name: "last", updatedAt: 2, color: "blue" };
    expect((await tags(request([tag, tag]))).status).toBe(200);
    expect((await tags(request([{ ...tag, name: "extra" }]))).status).toBe(413);
    expect(await (await tags(request([tag]))).json()).toMatchObject({ merged: 0 });
    expect((await tags(request([{ ...tag, name: "x".repeat(41) }]))).status).toBe(413);
    expect(mock.customTag.createMany).toHaveBeenCalledTimes(1);
    expect(mock.customTag.update).not.toHaveBeenCalled();
  });
});

describe("legacy and paged history", () => {
  it("serves repeated full downloads followed by a paged retry", async () => {
    vi.useFakeTimers();
    for (let i = 0; i < 6; i++) {
      expect(await (await history(request())).json()).toMatchObject({ total: 0 });
    }
    expect((await history(request())).status).toBe(200);
    expect(fetch).not.toHaveBeenCalled();
    expect((await history(request([], { historyPage: {} }))).status).toBe(200);
  });

  it("rechecks capacity across legacy batches and accepts regrades of old long ids", async () => {
    const entries = Array.from({ length: 257 }, (_, at) => ({ id: "q", at, correct: true }));
    mock.studyRecord.count.mockResolvedValueOnce(499744).mockResolvedValue(500000);
    mock.studyRecord.createMany.mockResolvedValue({ count: 256 });
    const legacy = await history(request(entries));
    expect(legacy.status).toBe(413);
    expect(await legacy.json()).toMatchObject({ merged: 256, limitReached: true });
    expect(mock.studyRecord.createMany).toHaveBeenCalledTimes(1);
    const id = "q".repeat(MAX_ID_BYTES + 1);
    mock.studyRecord.findMany.mockResolvedValueOnce([{ questionId: id, answeredAt: date, correct: true }]);
    mock.studyRecord.updateMany.mockResolvedValue({ count: 1 });
    const reply = await history(request([{ id, at: 1, correct: false }], { historyPage: {} }));
    expect(await reply.json()).toMatchObject({ merged: 1, limitReached: false });
  });

  it("reserves bounded id slots even when there is ample row capacity", async () => {
    const entry = { id: "a".repeat(MAX_ID_BYTES), at: 1, correct: true };
    mock.studyRecord.count.mockResolvedValue(0);
    mock.studyRecord.createMany.mockResolvedValue({ count: 1 });
    const reply = await history(request([entry, { ...entry, id: entry.id + "b" }], { historyPage: {} }));
    expect(await reply.json()).toMatchObject({ merged: 1, limitReached: true });
    expect(mock.studyRecord.createMany.mock.calls[0][0].data).toHaveLength(1);
  });
});
