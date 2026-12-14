import "server-only";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { ACTIVE_PLAN_LIMIT, MAX_ID_BYTES, SNAPSHOT_LIMITS, type SnapshotKind } from "./limits";
import { syncError } from "./request-server";

export class SyncConflict extends Error {}

// Use the same lock as history. A waiting transaction must see the previous
// writer's commit when it measures usage. Never hold this lock for a download.
export async function saveSnapshot(
  userId: string,
  save: (tx: Prisma.TransactionClient) => Promise<{ merged: number; limitReached: boolean }>,
) {
  const result = await prisma.$transaction(async tx => {
    await tx.$queryRaw`SELECT id FROM "User" WHERE id = ${userId} FOR UPDATE`;
    return save(tx);
  }, { isolationLevel: "ReadCommitted" }).catch((err: unknown) => {
    if (err instanceof SyncConflict) return syncError("sync_retry", 409);
    throw err;
  });
  if (result instanceof Response) return result;
  // Reductions can commit even if another entry did not fit. Retries are LWW.
  return result.limitReached ? syncError("storage_limit", 413) : result.merged;
}

// Charge UTF-8 bytes of the variable fields as compact JSON. Fixed-size
// columns are bounded by row count. Deleted plans retain a bounded marker.
export function snapshotChanges<Row extends { updatedAt: Date }>(
  kind: SnapshotKind,
  existing: Row[],
  incoming: Row[],
  key: (row: Row) => string,
  fields: (row: Row) => unknown[],
  deleted: (row: Row) => boolean = () => false,
) {
  const limits = SNAPSHOT_LIMITS[kind];
  const stored = new Map(existing.map(row => [key(row), row]));
  const latest = new Map<string, Row>();
  for (const row of incoming) {
    const id = key(row);
    const prev = latest.get(id) ?? stored.get(id);
    if (!prev || row.updatedAt > prev.updatedAt) latest.set(id, row);
  }

  const size = (row: Row) => Buffer.byteLength(JSON.stringify(fields(row)));
  let bytes = existing.reduce((sum, row) => sum + size(row), 0);
  let rows = stored.size;
  let active = kind === "plans" ? existing.filter(row => !deleted(row)).length : 0;
  const changes = Array.from(latest, ([id, row]) => {
    const prev = stored.get(id);
    const delta = size(row) - (prev ? size(prev) : 0);
    const slots = kind === "plans" ? Number(!deleted(row)) - Number(!!prev && !deleted(prev)) : 0;
    return { id, row, prev, delta, slots };
  });
  // Process deletions and shrinking replacements before spending their space.
  changes.sort((a, b) => Number(a.slots > 0) - Number(b.slots > 0) ||
    a.delta - b.delta || a.slots - b.slots);
  let limitReached = false;
  const accepted = changes.filter(({ id, prev, delta, slots }) => {
    if ((!prev && (rows >= limits.rows || Buffer.byteLength(id) > MAX_ID_BYTES)) ||
        (delta > 0 && bytes + delta > limits.bytes) ||
        (slots > 0 && active + slots > ACTIVE_PLAN_LIMIT)) {
      limitReached = true;
      return false;
    }
    bytes += delta;
    active += slots;
    if (!prev) rows++;
    return true;
  });
  return { accepted, merged: accepted.length, limitReached };
}
