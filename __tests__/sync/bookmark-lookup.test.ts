// @vitest-environment node
import type { Bookmark } from "@prisma/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/account/bookmark-sync/route";

type Row = Omit<Bookmark, "id">;
type Key = Pick<Row, "userId" | "questionId">;
type Read = {
  where: { userId: string; questionId?: { in: string[] } };
  orderBy?: { bookmarkedAt: "desc" };
};
type Write = {
  where: { userId_questionId: Key };
  create: Row;
  update: Omit<Row, keyof Key | "version"> & { version: { increment: number } };
};

const { auth, bookmark } = vi.hoisted(() => ({
  auth: vi.fn(),
  bookmark: {
    findMany: vi.fn<(args: Read) => Promise<Row[]>>(),
    upsert: vi.fn<(args: Write) => Promise<void>>(),
  },
}));
vi.mock("@/lib/auth", () => ({ auth }));
vi.mock("@/lib/db/prisma", () => ({ prisma: { bookmark } }));

const userId = "user-a";
const rows: Row[] = [];
const readAll = { where: { userId }, orderBy: { bookmarkedAt: "desc" } };

function entry(questionId: string, updatedAt: number, bookmarkedAt = updatedAt) {
  return {
    questionId, updatedAt, bookmarkedAt, tags: [`tag-${updatedAt}`],
    questionSnippet: questionId, exam: "ap", year: 2023, season: "h",
    qNumber: 1, category: "テクノロジ",
  };
}

function seed(item: ReturnType<typeof entry>, owner = userId) {
  const row = {
    ...item, userId: owner, version: 4,
    bookmarkedAt: new Date(item.bookmarkedAt), updatedAt: new Date(item.updatedAt),
  };
  rows.push(row);
  return row;
}

function sync(entries: unknown, expectedUserId = userId) {
  return POST(new Request("https://unit.invalid/api/account/bookmark-sync", {
    method: "POST",
    body: JSON.stringify({ entries, expectedUserId, userId: "user-b" }),
  }));
}

function expectReads(ids: string[]) {
  expect(bookmark.findMany.mock.calls).toEqual([
    [{
      where: { userId, questionId: { in: ids } },
      select: { questionId: true, updatedAt: true },
    }],
    [readAll],
  ]);
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("DATABASE_URL", "postgresql://unit.invalid/mock-only");
  auth.mockResolvedValue({ user: { id: userId } });
  rows.length = 0;
  bookmark.findMany.mockImplementation(async ({ where, orderBy }) => {
    const matches = rows.filter((row) => row.userId === where.userId &&
      (!where.questionId || where.questionId.in.includes(row.questionId)));
    if (orderBy) matches.sort((a, b) => b.bookmarkedAt.getTime() - a.bookmarkedAt.getTime());
    return matches;
  });
  bookmark.upsert.mockImplementation(async ({ where, create, update }) => {
    const key = where.userId_questionId;
    const row = rows.find((r) => r.userId === key.userId && r.questionId === key.questionId);
    if (row) Object.assign(row, update, { version: row.version + update.version.increment });
    else rows.push({ ...create });
  });
});

afterEach(() => vi.unstubAllEnvs());

describe("bookmark sync lookup", () => {
  it("scopes the lookup to distinct incoming IDs and preserves write order and the full response", async () => {
    const untouched = entry("untouched", 80);
    const same = entry("same", 20);
    const newer = entry("newer", 60);
    const original = seed(entry("repeat", 10));
    seed(untouched);
    seed(same);
    seed(newer);
    const other = seed(entry("new", 100), "user-b");

    const first = entry("repeat", 50);
    const created = entry("new", 70, 15);
    // Both updates beat the initial timestamp, even though the second trails the first.
    const last = entry("repeat", 40);
    const response = await sync([
      first, { ...same, tags: ["changed"] }, created, entry("newer", 30), last,
    ]);

    expect(response.status).toBe(200);
    expectReads(["repeat", "same", "new", "newer"]);
    expect(bookmark.upsert.mock.calls.map(([{ where, update }]) => [
      where.userId_questionId, update.updatedAt.getTime(),
    ])).toEqual([first, created, last].map(({ questionId, updatedAt }) => [
      { userId, questionId }, updatedAt,
    ]));
    expect(original.version).toBe(6);
    expect(rows).toContainEqual(expect.objectContaining({ userId, questionId: "new", version: 1 }));
    expect(other.version).toBe(4);
    expect(await response.json()).toEqual({
      entries: [untouched, newer, last, same, created], merged: 3, total: 5,
    });
  });

  it.each([
    { entries: [] },
    { entries: [null, { ...entry("invalid", 1), tags: "invalid" }] },
    { entries: null },
  ])("skips the lookup when no valid entries remain ($entries)", async ({ entries }) => {
    const saved = entry("saved", 30);
    seed(saved);
    const response = await sync(entries);
    expect(bookmark.findMany.mock.calls).toEqual([[readAll]]);
    expect(bookmark.upsert).not.toHaveBeenCalled();
    expect(await response.json()).toEqual({ entries: [saved], merged: 0, total: 1 });
  });

  it.each([1999, 2000, 2001])("filters before capping %i valid entries and deduplicates only the lookup", async (count) => {
    const repeated = entry("repeat", 1);
    seed(repeated);
    const tail = [entry("q1999", 2), entry("q2000", 3), entry("q2001", 4)];
    const response = await sync([
      { ...entry("invalid", 1), updatedAt: "invalid" },
      ...Array(1998).fill(repeated),
      ...tail.slice(0, count - 1998),
    ]);
    const accepted = count === 1999 ? [tail[0]] : [tail[0], tail[1]];
    expectReads(["repeat", ...accepted.map((e) => e.questionId)]);
    expect(bookmark.upsert).toHaveBeenCalledTimes(accepted.length);
    expect(await response.json()).toEqual({
      entries: [...accepted].reverse().concat(repeated),
      merged: accepted.length, total: accepted.length + 1,
    });
  });

  it.each([
    { session: null, status: 401, error: "unauthorized" },
    { session: { user: { id: "user-b" } }, status: 409, error: "account_changed" },
  ])("rejects $error before touching bookmarks", async ({ session, status, error }) => {
    auth.mockResolvedValue(session);
    const response = await sync([entry("q1", 1)]);
    expect(response.status).toBe(status);
    expect(await response.json()).toEqual({ error });
    expect(bookmark.findMany).not.toHaveBeenCalled();
    expect(bookmark.upsert).not.toHaveBeenCalled();
  });
});
