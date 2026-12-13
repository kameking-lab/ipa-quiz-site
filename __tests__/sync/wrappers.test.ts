import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { syncBookmarks } from "@/lib/sync/bookmark-sync";
import { syncCustomTags } from "@/lib/sync/custom-tag-sync";
import { syncStudyPlans } from "@/lib/sync/study-plan-sync";
import { getAllBookmarks, clearAllBookmarks } from "@/lib/storage/bookmarks";
import { getCustomTags, getCustomTagColor } from "@/lib/storage/custom-tags";
import { LS_KEYS } from "@/lib/storage/keys";
import { listPlans } from "@/lib/study-plan/storage";
import type { StudyPlan } from "@/lib/study-plan/types";

/**
 * Characterization tests for the three opt-in sync wrappers
 * (bookmark-sync / custom-tag-sync / study-plan-sync). postSync itself is
 * covered by merge.test.ts; what these wrappers add is:
 *   1. routing to the correct /api/account/* endpoint, and
 *   2. the merge-only-on-`ok` gate — a non-ok status (signed-out / DB-absent /
 *      network error) must NOT merge anything into LocalStorage, so local data
 *      is never clobbered by a failed sync.
 */

const context = { userId: "user-a", ownerToken: "owner-token" };
vi.mock("@/lib/sync/ownership", () => ({ ownsSyncContext: () => true, isSyncContextCurrent: async () => true }));

function okFetch(entries: unknown[]) {
  return vi.fn().mockResolvedValue({
    status: 200,
    ok: true,
    json: async () => ({ entries, merged: entries.length, total: entries.length }),
  });
}

function lastEndpoint(mock: ReturnType<typeof vi.fn>): string {
  return mock.mock.calls[0]?.[0] as string;
}

beforeEach(() => {
  localStorage.clear();
  clearAllBookmarks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("syncBookmarks", () => {
  it("posts to the bookmark-sync endpoint and merges server bookmarks on ok", async () => {
    const fetchMock = okFetch([
      { questionId: "ap-2023h-am-q9", tags: ["重要"], bookmarkedAt: 9000, exam: "ap" },
    ]);
    vi.stubGlobal("fetch", fetchMock);

    const status = await syncBookmarks(context);

    expect(lastEndpoint(fetchMock)).toBe("/api/account/bookmark-sync");
    expect(status.state).toBe("ok");
    // Server-only bookmark is now present locally (merge ran).
    expect(getAllBookmarks().map((b) => b.questionId)).toContain("ap-2023h-am-q9");
  });

  it("does NOT merge server bookmarks when the server returns 401 (gate)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        status: 401,
        ok: false,
        // Even if the body somehow carried entries, the gate must skip the merge.
        json: async () => ({ entries: [{ questionId: "ghost", bookmarkedAt: 1 }] }),
      }),
    );

    const status = await syncBookmarks(context);

    expect(status.state).toBe("unauthenticated");
    expect(getAllBookmarks()).toHaveLength(0);
  });
});

describe("syncCustomTags", () => {
  it("posts to the custom-tag-sync endpoint and merges the server catalog on ok", async () => {
    const fetchMock = okFetch([
      { name: "ネットワーク", color: "red", sortOrder: 1, updatedAt: Date.now() + 10_000 },
    ]);
    vi.stubGlobal("fetch", fetchMock);

    const status = await syncCustomTags(context);

    expect(lastEndpoint(fetchMock)).toBe("/api/account/custom-tag-sync");
    expect(status.state).toBe("ok");
    expect(getCustomTags().map((t) => t.name)).toContain("ネットワーク");
    expect(getCustomTagColor("ネットワーク")).toBe("red");
  });

  it("does NOT merge the server catalog when the server returns 503 (gate)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        status: 503,
        ok: false,
        json: async () => ({ entries: [{ name: "ghost", color: "red", sortOrder: 1, updatedAt: 1 }] }),
      }),
    );

    const status = await syncCustomTags(context);

    expect(status.state).toBe("unavailable");
    expect(getCustomTags().some((t) => t.name === "ghost")).toBe(false);
  });
});

describe("syncStudyPlans", () => {
  function makePlan(id: string): StudyPlan {
    return {
      id,
      createdAt: new Date(1000).toISOString(),
      input: {} as StudyPlan["input"],
      summary: {} as StudyPlan["summary"],
      daily: [],
    };
  }

  it("posts to the study-plan-sync endpoint and merges server plans on ok", async () => {
    const fetchMock = okFetch([
      { id: "plan-a", payload: makePlan("plan-a"), progress: {}, createdAt: 1000, updatedAt: 9_000_000 },
    ]);
    vi.stubGlobal("fetch", fetchMock);

    const status = await syncStudyPlans(context);

    expect(lastEndpoint(fetchMock)).toBe("/api/account/study-plan-sync");
    expect(status.state).toBe("ok");
    expect(listPlans().map((p) => p.id)).toContain("plan-a");
  });

  it("filters out entries with a non-object payload before merging", async () => {
    const fetchMock = okFetch([
      { id: "plan-good", payload: makePlan("plan-good"), progress: {}, createdAt: 1000, updatedAt: 9_000_000 },
      { id: "plan-bad", payload: null, progress: {}, createdAt: 1000, updatedAt: 9_000_000 },
    ]);
    vi.stubGlobal("fetch", fetchMock);

    await syncStudyPlans(context);

    const ids = listPlans().map((p) => p.id);
    expect(ids).toContain("plan-good");
    expect(ids).not.toContain("plan-bad");
  });

  it("does NOT merge server plans when the server returns 401 (gate)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        status: 401,
        ok: false,
        json: async () => ({ entries: [{ id: "ghost", payload: makePlan("ghost"), updatedAt: 1 }] }),
      }),
    );

    const status = await syncStudyPlans(context);

    expect(status.state).toBe("unauthenticated");
    expect(listPlans()).toHaveLength(0);
  });
});

describe("split snapshot retries", () => {
  it("sends a shrinking tag in the tail even if the first batch exceeds capacity", async () => {
    const tags = Array.from({ length: 201 }, (_, sortOrder) => ({
      name: "t" + sortOrder, color: sortOrder === 200 ? "red" : "blue", sortOrder, updatedAt: 2,
    }));
    localStorage.setItem(LS_KEYS.customTags, JSON.stringify({ tags: Object.fromEntries(tags.map(t => [t.name, t])) }));
    const fetcher = okFetch([{ ...tags[0], name: "server" }])
      .mockResolvedValueOnce(new Response(null, { status: 413 }));
    vi.stubGlobal("fetch", fetcher);
    expect(await syncCustomTags(context)).toMatchObject({ state: "error", limitReached: true });
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(JSON.parse(fetcher.mock.calls[1][1].body).entries).toEqual([tags[200]]);
    expect(getCustomTags()).toEqual(tags);
    expect((await syncCustomTags(context)).state).toBe("ok");
    expect(fetcher.mock.calls[2][1].body).toEqual(fetcher.mock.calls[0][1].body);
    expect(getCustomTags().map(t => t.name)).toContain("server");
  });

  it.each([413, 429])("retains every tag after HTTP %i on a later batch and resends the tail", async code => {
    const tags = Array.from({ length: 201 }, (_, sortOrder) => ({
      name: "t" + sortOrder, color: "red", sortOrder, updatedAt: 1,
    }));
    localStorage.setItem(LS_KEYS.customTags, JSON.stringify({ tags: Object.fromEntries(tags.map(t => [t.name, t])) }));
    const good = () => ({ ok: true, status: 200, json: async () => ({
      entries: [{ ...tags[0], name: "server" }], merged: 1, total: 202,
    }) });
    const fetcher = vi.fn().mockResolvedValueOnce(good()).mockResolvedValueOnce({ ok: false, status: code })
      .mockResolvedValue(good());
    vi.stubGlobal("fetch", fetcher);
    expect(await syncCustomTags(context)).toMatchObject({ state: "error", ...(code === 413 && { limitReached: true }) });
    expect(getCustomTags()).toEqual(tags);
    expect(await syncCustomTags(context)).toEqual({ state: "ok", merged: 2, total: 202 });
    expect(getCustomTags().map(t => t.name)).toContain("server");
    const batches = fetcher.mock.calls.map(call => JSON.parse(call[1].body).entries);
    expect(batches.map(batch => batch.length)).toEqual([200, 1, 200, 1]);
    expect(batches[3]).toEqual([tags.at(-1)]);
  });

  it("sends all pace tombstones across manual plan batches and keeps them on refusal", async () => {
    const markers = Object.fromEntries(Array.from({ length: 51 }, (_, i) => ["deleted-" + i, 1]));
    localStorage.setItem(LS_KEYS.pacePlanDeleted, JSON.stringify(markers));
    const fetcher = okFetch([]).mockResolvedValueOnce({ ok: true, status: 200,
      json: async () => ({ entries: [], merged: 50, total: 50 }) }).mockResolvedValueOnce({ ok: false, status: 413 });
    vi.stubGlobal("fetch", fetcher);
    expect(await syncStudyPlans(context)).toMatchObject({ state: "error", limitReached: true });
    expect(JSON.parse(localStorage.getItem(LS_KEYS.pacePlanDeleted)!)).toEqual(markers);
    expect(fetcher.mock.calls.map(call => JSON.parse(call[1].body).entries.length)).toEqual([50, 1]);
  });
});
