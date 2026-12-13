import { readSyncRequest, checkSyncRate, syncError as error } from "@/lib/sync/request-server";
import { HISTORY_REQUEST_BYTES } from "@/lib/sync/limits";
import { answerKey, HISTORY_BATCH, isHistoryCursor, isTimestamp, type HistoryAnswer, type HistoryWindow } from "@/lib/sync/history-protocol";
import { readHistoryPage, saveHistoryBatch, streamHistory } from "@/lib/sync/history-server";

export const runtime = "nodejs";

// Even a single historical row gets one input envelope plus JSON metadata.
const MAX_PAGE_BYTES = HISTORY_REQUEST_BYTES + 1024;
const LEGACY_MAX_ENTRIES = 200_000;

function isEntry(value: unknown): value is HistoryAnswer {
  if (!value || typeof value !== "object") return false;
  const entry = value as Partial<HistoryAnswer>;
  return typeof entry.id === "string" && typeof entry.correct === "boolean" && isTimestamp(entry.at);
}

function isWindow(value: unknown): value is HistoryWindow {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const page = value as HistoryWindow;
  return (page.after === undefined || isTimestamp(page.after)) &&
    (page.through === undefined || isTimestamp(page.through)) &&
    (page.cursor === undefined || isHistoryCursor(page.cursor));
}

export async function POST(req: Request) {
  const request = await readSyncRequest(req, "history");
  if (request instanceof Response) return request;
  const { userId, body, entries } = request;
  const page = body.historyPage;
  if (page !== undefined && !isWindow(page)) return error("invalid_history_page", 400);
  if (!page) {
    const denied = await checkSyncRate(userId, "legacy");
    if (denied) return denied;
  }
  if (entries.length > (page ? HISTORY_BATCH : LEGACY_MAX_ENTRIES)) return error("too_many_entries", 413);
  if (!entries.every(isEntry)) return error("invalid_history_entry", 400);

  let merged = 0;
  let limitReached = false;
  if (!page?.cursor) {
    for (let offset = 0; offset < entries.length; offset += HISTORY_BATCH) {
      const saved = await saveHistoryBatch(userId, entries.slice(offset, offset + HISTORY_BATCH));
      merged += saved.merged;
      limitReached ||= saved.limitReached;
    }
  }
  // Legacy clients may only inspect HTTP status. Preserve their download
  // shape even when part of the upload could not be stored.
  if (!page) return streamHistory(userId, { merged, ...(limitReached && { limitReached }) },
    true, undefined, limitReached ? 413 : 200);

  const result = await readHistoryPage(userId, page);
  const known = new Map(entries.map(entry => [answerKey(entry), entry.correct]));
  const payload = JSON.stringify({
    entries: result.entries.filter(entry => known.get(answerKey(entry)) !== entry.correct),
    merged, total: result.entries.length, nextCursor: result.nextCursor, limitReached,
  });
  if (Buffer.byteLength(payload) > MAX_PAGE_BYTES) return error("history_page_too_large", 413);
  return new Response(payload, { headers: {
    "Content-Type": "application/json; charset=utf-8", "Cache-Control": "private, no-store",
  } });
}
