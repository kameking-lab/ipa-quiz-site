import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { syncHistory } from "@/lib/sync/history-sync";
import { postSnapshot } from "@/lib/sync/client";
import { syncAll, readSyncMeta } from "@/lib/sync";
import { beginSync, readOwnership } from "@/lib/sync/ownership";
import { LS_KEYS } from "@/lib/storage/keys";

let current: string | null;
type Post = (url: string, options: RequestInit & { body: string }) => Promise<unknown>;
let post: ReturnType<typeof vi.fn<Post>>;
const entry = { id: "q1", at: 1000, selected: "ア", correct: true, nativeBResult: { score: 80, detail: "local" } };
const data = () => JSON.parse(localStorage.getItem(LS_KEYS.history)!);
const response = (entries: unknown[], merged = 0) => ({ ok: true, status: 200, json: async () => ({ entries, merged, total: entries.length }) });
function owner(userId = "A", token = "a-token") {
  localStorage.setItem(LS_KEYS.syncLocalOwner, JSON.stringify({ userId, token }));
}
function pending<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => { resolve = done; });
  return { promise, resolve };
}
it.each([true, false])("keeps the incorrect grade when devices disagree at the same timestamp (local correct=%s)", async localCorrect => {
  localStorage.setItem(LS_KEYS.history, JSON.stringify({ entries: [{ ...entry, correct: localCorrect }], starredIds: ["local-star"] }));
  post.mockResolvedValue(response([{ id: entry.id, at: entry.at, correct: !localCorrect }]));
  expect((await syncHistory()).state).toBe("ok");
  expect(data().entries).toMatchObject([{ id: entry.id, correct: false, at: entry.at }]);
  expect(data().starredIds).toEqual(["local-star"]);
});
beforeEach(() => {
  localStorage.clear();
  current = "A";
  owner();
  localStorage.setItem(LS_KEYS.history, JSON.stringify({ entries: [entry], starredIds: ["old-star"] }));
  localStorage.setItem(LS_KEYS.studyReward, "reward-sentinel");
  localStorage.setItem(LS_KEYS.xpState, "xp-sentinel");
  post = vi.fn<Post>().mockResolvedValue(response([]));
  vi.stubGlobal("fetch", vi.fn(async (url: string, options?: RequestInit) => {
    if (url === "/api/auth/session") return { ok: true, json: async () => current ? { user: { id: current } } : {} };
    return post(url, { ...options, body: String(options?.body ?? "") });
  }));
});
afterEach(() => {
  expect(localStorage.getItem(LS_KEYS.studyReward)).toBe("reward-sentinel");
  expect(localStorage.getItem(LS_KEYS.xpState)).toBe("xp-sentinel");
  vi.unstubAllGlobals();
});
describe("history merge and account ownership", () => {
  it("retains snapshot fields, new answers, same-question attempts and latest stars", async () => {
    const flight = pending<ReturnType<typeof response>>();
    post.mockReturnValueOnce(flight.promise);
    const result = syncHistory();
    await vi.waitFor(() => expect(post).toHaveBeenCalledTimes(1));
    expect(JSON.parse(post.mock.calls[0][1].body)).toEqual({ historyPage: {}, entries: [{ id: entry.id, at: entry.at, correct: true }], expectedUserId: "A" });
    localStorage.setItem(LS_KEYS.history, JSON.stringify({
      entries: [entry, { id: "q1", at: 2000, selected: "イ", correct: false }],
      starredIds: ["new-star"], customField: "kept",
    }));
    flight.resolve(response([{ id: "q1", at: 1000, correct: true }, { id: "cloud", at: 500, correct: false }]));
    expect((await result).state).toBe("ok");
    expect(data()).toEqual({
      entries: [{ id: "cloud", at: 500, correct: false }, entry, { id: "q1", at: 2000, selected: "イ", correct: false }],
      starredIds: ["new-star"], customField: "kept",
    });
  });
  it.each(["logout", "user", "owner"])("does not apply a response after in-flight %s change", async (change) => {
    const flight = pending<ReturnType<typeof response>>();
    post.mockReturnValueOnce(flight.promise);
    const original = localStorage.getItem(LS_KEYS.history);
    const result = syncHistory();
    await vi.waitFor(() => expect(post).toHaveBeenCalledTimes(1));
    if (change === "logout") current = null;
    if (change === "user") current = "B";
    if (change === "owner") owner("A", "new-token");
    flight.resolve(response([{ id: "cloud", at: 500, correct: false }]));
    expect((await result).state).toBe("deferred");
    expect(localStorage.getItem(LS_KEYS.history)).toBe(original);
    expect(readSyncMeta("A").lastSyncedAt).toBe(0);
  });
  it.each(["unknown", "different"])("holds all auto uploads for %s owner without changing data", async (kind) => {
    if (kind === "unknown") localStorage.removeItem(LS_KEYS.syncLocalOwner);
    else owner("B", "b-token");
    const original = localStorage.getItem(LS_KEYS.history);
    expect((await syncAll()).overall).toBe("deferred");
    expect(post).not.toHaveBeenCalled();
    expect(localStorage.getItem(LS_KEYS.history)).toBe(original);
  });
  it("imports unowned data only with consent tied to the current account", async () => {
    localStorage.removeItem(LS_KEYS.syncLocalOwner);
    expect((await syncHistory()).state).toBe("deferred");
    expect((await syncHistory({ confirmUnowned: true })).state).toBe("deferred");
    expect(post).not.toHaveBeenCalled();
    expect((await syncHistory({ expectedUserId: "A", confirmUnowned: true })).state).toBe("ok");
    expect(readOwnership("A")).toBe("matching");
    expect(data().entries).toEqual([entry]);
  });
  it("does not import into a newly switched account or override another owner", async () => {
    localStorage.removeItem(LS_KEYS.syncLocalOwner);
    current = "B";
    expect((await beginSync({ expectedUserId: "A", confirmUnowned: true })).status?.state).toBe("deferred");
    expect(localStorage.getItem(LS_KEYS.syncLocalOwner)).toBeNull();
    owner("A");
    expect((await syncAll({ expectedUserId: "B", confirmUnowned: true })).overall).toBe("deferred");
    expect(readOwnership("A")).toBe("matching");
    expect(post).not.toHaveBeenCalled();
  });
  it("uploads at most 256 answers and restores ties only after the last same-time batch", async () => {
    const local = Array.from({ length: 513 }, (_, i) => ({ id: String(i), at: i === 512 ? 300 : 100, correct: true }));
    localStorage.setItem(LS_KEYS.history, JSON.stringify({ entries: local, starredIds: [] }));
    post.mockImplementation(async (_url, options) => {
      const { historyPage, entries } = JSON.parse(options.body);
      expect(entries.length).toBeLessThanOrEqual(256);
      const scanned = local.filter(e => e.at > (historyPage.after ?? -Infinity) && e.at <= (historyPage.through ?? Infinity));
      const offset = historyPage.cursor ? 256 : 0;
      const page = scanned.slice(offset, offset + 256);
      const nextCursor = scanned.length > offset + 256 ? { at: 100, rowId: "row255" } : null;
      return { ok: true, status: 200, json: async () => ({ merged: 0, total: page.length, entries: [], nextCursor }) };
    });
    expect(await syncHistory()).toEqual({ state: "ok", merged: 0, total: 513 });
    const windows = post.mock.calls.map(([, opt]) => JSON.parse(opt.body).historyPage);
    expect(windows).toEqual([{ through: 99 }, { after: 99, through: 100 },
      { after: 99, through: 100, cursor: { at: 100, rowId: "row255" } }, { after: 100 }]);
  });

  it("keeps the original snapshot on a later page failure and restores all pages on retry", async () => {
    const original = localStorage.getItem(LS_KEYS.history);
    const first = { ok: true, status: 200, json: async () => ({ merged: 1, total: 1,
      entries: [{ id: "p1", at: 1, correct: true }], nextCursor: { at: 1, rowId: "x" }, limitReached: true }) };
    post.mockResolvedValueOnce(first).mockRejectedValueOnce(new Error("offline"));
    expect((await syncHistory()).state).toBe("error");
    expect(localStorage.getItem(LS_KEYS.history)).toBe(original);
    post.mockResolvedValueOnce(first).mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({
      merged: 0, total: 1, entries: [{ id: "p2", at: 2, correct: false }], nextCursor: null,
    }) });
    expect(await syncHistory()).toEqual({ state: "ok", merged: 1, total: 2, limitReached: true });
    expect(data().entries.map((e: typeof entry) => e.id)).toEqual(["p1", "p2", "q1"]);
  });
  it.each(["network", "bad-json", "bad-entries", "bad-counter"])("keeps local history on %s and permits retry", async (failure) => {
    const original = localStorage.getItem(LS_KEYS.history);
    if (failure === "network") post.mockRejectedValueOnce(new Error("offline"));
    if (failure === "bad-json") post.mockResolvedValueOnce({ ok: true, status: 200, json: async () => { throw new Error("json"); } });
    if (failure === "bad-entries") post.mockResolvedValueOnce(response([{ id: "broken" }]));
    if (failure === "bad-counter") post.mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({ entries: [], total: 0 }) });
    expect((await syncHistory()).state).toBe("error");
    expect(localStorage.getItem(LS_KEYS.history)).toBe(original);
    expect((await syncHistory()).state).toBe("ok");
    expect(post).toHaveBeenCalledTimes(2);
  });
  it("stops local application for all four wrappers when the account changes", async () => {
    const flights = Array.from({ length: 4 }, () => pending<ReturnType<typeof response>>());
    post.mockImplementation(() => flights[post.mock.calls.length - 1].promise);
    const original = localStorage.getItem(LS_KEYS.history);
    const result = syncAll();
    await vi.waitFor(() => expect(post).toHaveBeenCalledTimes(4));
    for (const [, options] of post.mock.calls) expect(JSON.parse(options.body).expectedUserId).toBe("A");
    current = "B";
    flights[0].resolve(response([{ id: "cloud", at: 500, correct: false }]));
    flights[1].resolve(response([{ questionId: "ghost", tags: [], updatedAt: 1, bookmarkedAt: 1 }]));
    flights[2].resolve(response([{ name: "ghost", color: "red", sortOrder: 0, updatedAt: 1 }]));
    flights[3].resolve(response([{ id: "ghost", payload: { id: "ghost" }, updatedAt: 1 }]));
    expect((await result).overall).toBe("deferred");
    expect(localStorage.getItem(LS_KEYS.history)).toBe(original);
    expect(localStorage.getItem(LS_KEYS.bookmarks) ?? "").not.toContain("ghost");
    expect(localStorage.getItem(LS_KEYS.customTags) ?? "").not.toContain("ghost");
    expect(readSyncMeta("A").lastSyncedAt).toBe(0);
  });
});

it("stops a split snapshot before the next batch if the account changed during a 413", async () => {
  post.mockImplementationOnce(async () => {
    current = "B";
    return new Response(null, { status: 413 });
  });
  const entries = Array.from({ length: 201 }, (_, i) => ({ name: String(i), updatedAt: 1 }));
  const result = await postSnapshot("tags", "/api/account/custom-tag-sync", entries, { userId: "A", ownerToken: "a-token" });
  expect(result.status).toEqual({ state: "deferred", reason: "account_changed" });
  expect(result.entries).toEqual(entries);
  expect(post).toHaveBeenCalledTimes(1);
});

it.each([true, false])("resumes a throttled page only for the same owner (switch=%s)", async switched => {
  vi.useFakeTimers();
  try {
    const original = localStorage.getItem(LS_KEYS.history);
    const cursor = { at: 1, rowId: "x" };
    post.mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({
      entries: [{ id: "p1", at: 1, correct: true }], nextCursor: cursor, merged: 0, total: 1,
    }) }).mockResolvedValueOnce({ ok: false, status: 429, headers: new Headers({ "Retry-After": "1" }) })
      .mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({
        entries: [{ id: "p2", at: 2, correct: false }], nextCursor: null, merged: 0, total: 1,
      }) });
    const sync = syncHistory();
    await vi.advanceTimersByTimeAsync(999);
    expect(post).toHaveBeenCalledTimes(2);
    expect(localStorage.getItem(LS_KEYS.history)).toBe(original);
    if (switched) current = "B";
    await vi.advanceTimersByTimeAsync(1);
    const result = await sync;
    if (switched) {
      expect(result.state).toBe("deferred");
      expect(post).toHaveBeenCalledTimes(2);
      expect(localStorage.getItem(LS_KEYS.history)).toBe(original);
    } else {
      expect(result.state).toBe("ok");
      expect(post.mock.calls[2][1].body).toBe(post.mock.calls[1][1].body);
      expect(data().entries).toEqual([{ id: "p1", at: 1, correct: true }, { id: "p2", at: 2, correct: false }, entry]);
    }
  } finally { vi.useRealTimers(); }
});
