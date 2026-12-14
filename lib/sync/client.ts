"use client";

import { isHistoryCursor, type HistoryCursor, type HistoryWindow } from "./history-protocol";
import { snapshotBatches, type SnapshotKind } from "./limits";
import type { SyncResponse } from "./types";
import { isSyncContextCurrent, ownsSyncContext, type SyncContext } from "./ownership";

export type SyncStatus =
  | { state: "ok"; merged: number; total: number; limitReached?: boolean }
  | { state: "unauthenticated" } // 401 — not signed in, stay local-only
  | { state: "unavailable" } // 503 — DB not provisioned
  | { state: "deferred"; reason: "owner_unknown" | "owner_mismatch" | "account_changed" }
  | { state: "error"; message: string; limitReached?: boolean };

/**
 * POST a batch of local entries to a sync endpoint and return the server's
 * authoritative set plus a status. Network / auth / DB-absence failures are
 * returned as non-throwing statuses so callers can silently stay LocalStorage-
 * only (the opt-in contract: signed-out or offline users are unaffected).
 */
export async function postSync<T>(
  endpoint: string,
  entries: T[],
  context: SyncContext,
  options: { includePace?: boolean; historyPage?: HistoryWindow } = {},
): Promise<{ status: SyncStatus; entries: T[]; nextCursor?: HistoryCursor; fullHistory?: boolean; retryAfterMs?: number }> {
  try {
    if (!ownsSyncContext(context)) return { status: { state: "deferred", reason: "account_changed" }, entries };
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ ...options, entries, expectedUserId: context.userId }),
    });
    if (res.status === 401) return { status: { state: "unauthenticated" }, entries };
    if (res.status === 503) return { status: { state: "unavailable" }, entries };
    if (res.status === 409) return { status: { state: "deferred", reason: "account_changed" }, entries };
    if (!res.ok) {
      // Snapshot uploads can continue after 413. Recheck the session before
      // allowing the next batch, just as we do for a successful response.
      if (res.status === 413 && !(await isSyncContextCurrent(context))) {
        return { status: { state: "deferred", reason: "account_changed" }, entries };
      }
      const seconds = res.status === 429 ? Number(res.headers?.get("Retry-After")) : 0;
      return {
        status: { state: "error", message: `HTTP ${res.status}`, ...(res.status === 413 && { limitReached: true }) },
        entries,
        ...(seconds > 0 && seconds <= 60 && { retryAfterMs: seconds * 1000 }),
      };
    }
    const json = (await res.json()) as SyncResponse<T> & { nextCursor?: unknown; limitReached?: boolean };
    if (!json || !Array.isArray(json.entries) ||
      !Number.isFinite(json.merged) || json.merged < 0 ||
      !Number.isFinite(json.total) || json.total < 0 ||
      (options.historyPage && json.nextCursor != null && !isHistoryCursor(json.nextCursor))) {
      return { status: { state: "error", message: "invalid_sync_response" }, entries };
    }
    if (!(await isSyncContextCurrent(context))) {
      return { status: { state: "deferred", reason: "account_changed" }, entries };
    }
    return {
      status: { state: "ok", merged: json.merged, total: json.total, ...(json.limitReached && { limitReached: true }) },
      ...(options.historyPage && !("nextCursor" in json) && { fullHistory: true }),
      ...(isHistoryCursor(json.nextCursor) && { nextCursor: json.nextCursor }),
      entries: json.entries,
    };
  } catch (err) {
    return {
      status: { state: "error", message: err instanceof Error ? err.message : "network" },
      entries,
    };
  }
}

// Each reply is a full snapshot. Merge only the final one after every upload
// has succeeded, so a failed later batch cannot evict pending local changes.
export async function postSnapshot<T>(
  kind: SnapshotKind,
  endpoint: string,
  entries: T[],
  context: SyncContext,
  options: { includePace?: boolean } = {},
): Promise<{ status: SyncStatus; entries: T[] }> {
  let merged = 0;
  let total = 0;
  let server: T[] = [];
  let limited: SyncStatus | undefined;
  for (const batch of snapshotBatches(kind, entries)) {
    const reply = await postSync(endpoint, batch, context, options);
    // A later batch can free space. Keep the original local set for the
    // next sync, including batches that partially committed before a 413.
    if ("limitReached" in reply.status && reply.status.limitReached) {
      limited = reply.status;
      continue;
    }
    if (reply.status.state !== "ok") return { status: reply.status, entries };
    merged += reply.status.merged;
    total = reply.status.total;
    server = reply.entries;
  }
  if (limited) return { status: limited, entries };
  return { status: { state: "ok", merged, total }, entries: server };
}
