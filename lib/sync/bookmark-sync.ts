"use client";

import { getAllBookmarks, mergeServerBookmarks } from "@/lib/storage/bookmarks";
import { postSnapshot, type SyncStatus } from "./client";
import type { BookmarkSyncEntry } from "./types";
import { ownsSyncContext, type SyncContext } from "./ownership";

/**
 * Push local bookmarks to the server (opt-in, signed-in users only) and merge
 * the authoritative set back into LocalStorage. LocalStorage stays the source
 * of truth for signed-out users — this is a no-op (unauthenticated/unavailable)
 * for them.
 */
export async function syncBookmarks(context: SyncContext): Promise<SyncStatus> {
  const local = getAllBookmarks();
  const entries: BookmarkSyncEntry[] = local.map((b) => ({
    questionId: b.questionId,
    tags: b.tags,
    questionSnippet: b.questionSnippet,
    exam: b.exam,
    year: b.year,
    season: b.season,
    qNumber: b.qNumber,
    category: b.category,
    bookmarkedAt: b.bookmarkedAt,
    // BookmarkEntry has no dedicated updatedAt; bookmarkedAt is the stable
    // per-item timestamp used for last-write-wins (v1: tag-only edits are not
    // separately timestamped).
    updatedAt: b.bookmarkedAt,
  }));

  const { status, entries: server } = await postSnapshot<BookmarkSyncEntry>(
    "bookmarks",
    "/api/account/bookmark-sync",
    entries,
    context,
  );

  if (status.state === "ok" && !status.limitReached) {
    if (!ownsSyncContext(context)) return { state: "deferred", reason: "account_changed" };
    mergeServerBookmarks(server);
  }
  return status;
}
