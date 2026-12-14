// POST /api/account/bookmark-sync
//
// ログインユーザーのみ。localStorage のブックマーク（タグ inline 込み）を DB に
// last-write-wins マージし、DB の全ブックマークを返す。
//
// Body: { entries: BookmarkSyncEntry[] }
// Response: { entries: BookmarkSyncEntry[], merged: number, total: number }
//
// マージルール:
//   - (userId, questionId) で一意
//   - incoming.updatedAt > 既存.updatedAt のときだけ上書き（version++）
//   - 既存にしか無いものは保持（union。削除同期は v1 非対応）
//
// 未ログイン → 401 / DB 未設定 → 503

import { NextResponse } from "next/server";
import { isTimestamp } from "@/lib/sync/history-protocol";
import { readSyncRequest, syncError } from "@/lib/sync/request-server";
import { saveSnapshot, snapshotChanges, SyncConflict } from "@/lib/sync/quota-server";
import { prisma } from "@/lib/db/prisma";
import type { BookmarkSyncEntry } from "@/lib/sync/types";

export const runtime = "nodejs";

function isEntry(x: unknown): x is BookmarkSyncEntry {
  if (!x || typeof x !== "object") return false;
  const e = x as Record<string, unknown>;
  return (
    typeof e.questionId === "string" &&
    Array.isArray(e.tags) && e.tags.every(tag => typeof tag === "string") &&
    (e.bookmarkedAt == null || isTimestamp(e.bookmarkedAt)) &&
    isTimestamp(e.updatedAt)
  );
}

export async function POST(req: Request) {
  const request = await readSyncRequest(req, "bookmarks");
  if (request instanceof Response) return request;
  const { userId, entries: incoming } = request;
  if (!incoming.every(isEntry)) return syncError("invalid_entry", 400);

  if (incoming.some(e => e.tags.length > 5 || e.tags.some(t => t.length > 40))) {
    return syncError("entry_too_large", 413);
  }
  const merged = incoming.length && await saveSnapshot(userId, async tx => {
    const existing = await tx.bookmark.findMany({
      where: { userId },
      select: { questionId: true, updatedAt: true, version: true, tags: true, questionSnippet: true,
        exam: true, season: true, category: true, year: true, qNumber: true, bookmarkedAt: true },
    });
    const rows = incoming.map(e => ({
      questionId: e.questionId,
      version: 1,
      tags: e.tags,
      questionSnippet: String(e.questionSnippet ?? "").slice(0, 200),
      exam: String(e.exam ?? "").slice(0, 8),
      year: Number.isFinite(e.year) ? Number(e.year) : 0,
      season: String(e.season ?? "").slice(0, 16),
      qNumber: Number.isFinite(e.qNumber) ? Number(e.qNumber) : 0,
      category: String(e.category ?? "").slice(0, 64),
      bookmarkedAt: new Date(e.bookmarkedAt ?? e.updatedAt),
      updatedAt: new Date(e.updatedAt),
    }));
    const { accepted, merged, limitReached } = snapshotChanges("bookmarks", existing, rows,
      r => r.questionId, r => [r.questionId, r.tags, r.questionSnippet, r.exam, r.season, r.category]);
    const fresh = accepted.filter(change => !change.prev).map(({ row }) => ({ ...row, userId }));
    if (fresh.length) await tx.bookmark.createMany({ data: fresh });
    const updates = accepted.flatMap(({ row, prev }) => prev
      ? [{ ...row, version: prev.version, previousAt: prev.updatedAt }] : []);
    if (updates.length) {
      // One parameterized update for the whole batch. Prisma DateTime columns
      // store UTC as timestamp(3), and JSON.stringify emits UTC ISO strings.
      const changed = await tx.$executeRaw`
        UPDATE "Bookmark" AS b SET
          tags = u.tags, "questionSnippet" = u."questionSnippet", exam = u.exam,
          year = u.year, season = u.season, "qNumber" = u."qNumber", category = u.category,
          "bookmarkedAt" = u."bookmarkedAt", "updatedAt" = u."updatedAt", version = b.version + 1
        FROM jsonb_to_recordset(${JSON.stringify(updates)}::jsonb) AS u(
          "questionId" text, tags text[], "questionSnippet" text, exam text,
          year integer, season text, "qNumber" integer, category text,
          "bookmarkedAt" timestamp(3), "updatedAt" timestamp(3), "previousAt" timestamp(3), version integer
        )
        WHERE b."userId" = ${userId} AND b."questionId" = u."questionId"
          AND b.version = u.version AND b."updatedAt" = u."previousAt"
          AND b."updatedAt" < u."updatedAt"`;
      if (changed !== updates.length) throw new SyncConflict();
    }
    return { merged, limitReached };
  });
  if (merged instanceof Response) return merged;

  const all = await prisma.bookmark.findMany({
    where: { userId },
    orderBy: { bookmarkedAt: "desc" },
  });
  const entries: BookmarkSyncEntry[] = all.map(
    (r: {
      questionId: string;
      tags: string[];
      questionSnippet: string;
      exam: string;
      year: number;
      season: string;
      qNumber: number;
      category: string;
      bookmarkedAt: Date;
      updatedAt: Date;
    }) => ({
      questionId: r.questionId,
      tags: r.tags,
      questionSnippet: r.questionSnippet,
      exam: r.exam,
      year: r.year,
      season: r.season,
      qNumber: r.qNumber,
      category: r.category,
      bookmarkedAt: r.bookmarkedAt.getTime(),
      updatedAt: r.updatedAt.getTime(),
    }),
  );

  return NextResponse.json({ entries, merged, total: all.length });
}
