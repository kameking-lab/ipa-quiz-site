import "server-only";
import { createHash } from "node:crypto";
import { auth } from "@/lib/auth";
import { HISTORY_REQUEST_BYTES, SNAPSHOT_LIMITS, type SnapshotKind } from "./limits";

// One normal 2,000-answer restore takes eight pages. Pace sync can run every
// two seconds and does a read before each upload. Legacy history is a full dump.
export const SYNC_PER_MINUTE = { bookmarks: 20, tags: 20, plans: 90, history: 240, legacy: 6 };
type Counter = keyof typeof SYNC_PER_MINUTE;

const local = new Map<string, number>();
let localMinute = 0;
const increment = `
local hits = redis.call('INCR', KEYS[1])
if hits == 1 then redis.call('EXPIRE', KEYS[1], 120) end
return hits`;

async function hit(key: string, minute: number): Promise<number | null> {
  const url = process.env.KV_REST_API_URL?.replace(/\/$/, "");
  const token = process.env.KV_REST_API_TOKEN;
  if (!url && !token && (process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test")) {
    // Only local development and tests can assume a single process.
    if (minute !== localMinute) {
      local.clear();
      localMinute = minute;
    }
    const count = (local.get(key) ?? 0) + 1;
    local.set(key, count);
    return count;
  }
  if (!url || !token) return null;
  try {
    const response = await fetch(url, {
      method: "POST", cache: "no-store", signal: AbortSignal.timeout(1500),
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", increment, 1, key]),
    });
    if (!response.ok) return null;
    const { result } = await response.json();
    return Number.isSafeInteger(result) && result > 0 ? result : null;
  } catch {
    return null;
  }
}

export function syncError(error: string, status: number) {
  return Response.json({ error, ...(status === 413 && { limitReached: true }) }, { status });
}

export async function checkSyncRate(userId: string, kind: Counter) {
  const now = Date.now();
  const minute = Math.floor(now / 60_000);
  const account = createHash("sha256").update(userId).digest("hex");
  const count = await hit(`sync:${kind}:${account}:${minute}`, minute);
  if (count === null) return syncError("sync_unavailable", 503);
  if (count > SYNC_PER_MINUTE[kind]) {
    const seconds = Math.ceil(((minute + 1) * 60_000 - now) / 1000);
    return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(seconds) } });
  }
}

async function readBody(req: Request, maxBytes: number) {
  if (Number(req.headers.get("content-length")) > maxBytes) return syncError("request_too_large", 413);
  const reader = req.body?.getReader();
  if (!reader) return syncError("invalid_request", 400);
  try {
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel().catch(() => {});
        return syncError("request_too_large", 413);
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks, bytes).toString("utf8")) as Record<string, unknown> | null;
  } catch {
    return syncError("invalid_request", 400);
  } finally {
    reader.releaseLock();
  }
}

export async function readSyncRequest(req: Request, kind: SnapshotKind | "history") {
  if (!process.env.DATABASE_URL) return syncError("db_not_configured", 503);
  const userId = (await auth())?.user?.id;
  if (!userId) return syncError("unauthorized", 401);
  const denied = await checkSyncRate(userId, kind);
  if (denied) return denied;

  const body = await readBody(req, kind === "history" ? HISTORY_REQUEST_BYTES : SNAPSHOT_LIMITS[kind].requestBytes);
  if (body instanceof Response) return body;
  if (!body || typeof body.expectedUserId !== "string" || !body.expectedUserId) return syncError("expected_user_required", 400);
  if (body.expectedUserId !== userId) return syncError("account_changed", 409);
  const entries = body.entries === undefined ? [] : body.entries;
  if (!Array.isArray(entries)) return syncError("invalid_entries", 400);
  if (kind !== "history" && entries.length > SNAPSHOT_LIMITS[kind].batch) return syncError("too_many_entries", 413);
  return { userId, entries: entries as unknown[], body };
}
