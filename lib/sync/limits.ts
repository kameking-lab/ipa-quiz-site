// Snapshot endpoints return the entire account after every upload. Keep their
// original batch sizes and leave space for the envelope when splitting locally.
export const SNAPSHOT_LIMITS = {
  bookmarks: { batch: 2000, requestBytes: 4 * 1024 * 1024, rows: 5000, bytes: 3 * 1024 * 1024 },
  tags: { batch: 200, requestBytes: 128 * 1024, rows: 1000, bytes: 128 * 1024 },
  plans: { batch: 50, requestBytes: 4 * 1024 * 1024, rows: 2000, bytes: 4 * 1024 * 1024 },
} as const;
export type SnapshotKind = keyof typeof SNAPSHOT_LIMITS;
export const ACTIVE_PLAN_LIMIT = 200;
export const HISTORY_REQUEST_BYTES = 8 * 1024 * 1024;
export const MAX_ID_BYTES = 256;

export function isDeletedPlan(payload: unknown): boolean {
  return !!payload && typeof payload === "object" && "kind" in payload &&
    payload.kind === "deleted-exam-pace-v1";
}

export function* snapshotBatches<T>(kind: SnapshotKind, entries: T[]): Generator<T[]> {
  const limits = SNAPSHOT_LIMITS[kind];
  const encoder = new TextEncoder();
  let batch: T[] = [];
  let bytes = 0;
  // Send tombstones before new plans even when they span separate requests.
  const ordered = kind === "plans" ? [...entries].sort((a, b) =>
    Number(isDeletedPlan((b as { payload: unknown }).payload)) -
    Number(isDeletedPlan((a as { payload: unknown }).payload))) : entries;
  for (const entry of ordered) {
    const size = encoder.encode(JSON.stringify(entry)).byteLength + 1;
    if (batch.length && (batch.length === limits.batch || bytes + size > limits.requestBytes - 1024)) {
      yield batch;
      batch = [];
      bytes = 0;
    }
    batch.push(entry);
    bytes += size;
  }
  yield batch;
}
