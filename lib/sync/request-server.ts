import "server-only";
import { auth } from "@/lib/auth";
import { HISTORY_REQUEST_BYTES, SNAPSHOT_LIMITS, type SnapshotKind } from "./limits";

export function syncError(error: string, status: number) {
  return Response.json({ error, ...(status === 413 && { limitReached: true }) }, { status });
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

  const body = await readBody(req, kind === "history" ? HISTORY_REQUEST_BYTES : SNAPSHOT_LIMITS[kind].requestBytes);
  if (body instanceof Response) return body;
  if (!body || typeof body.expectedUserId !== "string" || !body.expectedUserId) return syncError("expected_user_required", 400);
  if (body.expectedUserId !== userId) return syncError("account_changed", 409);
  const entries = body.entries === undefined ? [] : body.entries;
  if (!Array.isArray(entries)) return syncError("invalid_entries", 400);
  if (kind !== "history" && entries.length > SNAPSHOT_LIMITS[kind].batch) return syncError("too_many_entries", 413);
  return { userId, entries: entries as unknown[], body };
}
