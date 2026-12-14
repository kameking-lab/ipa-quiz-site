import { vi } from "vitest";

const limit = 262_144;
export interface StreamCase {
  size: number;
  declared?: number;
  end?: "error" | "abort";
}

export const acceptedStreams = [
  { size: limit - 1 },
  { size: limit, declared: limit },
  { size: limit, declared: 1 },
];

export const rejectedStreams: (StreamCase & { name: string; status: number; pulls: number })[] = [
  { name: "oversized header", size: limit - 1, declared: limit + 1, status: 413, pulls: 0 },
  { name: "one extra byte without a length", size: limit + 1, status: 413, pulls: 3 },
  { name: "understated length with unread data", size: limit + 2, declared: 1, status: 413, pulls: 3 },
  { name: "read error", size: limit, end: "error", status: 503, pulls: 3 },
  { name: "abort before EOF", size: limit, end: "abort", status: 503, pulls: 3 },
];

export function streamedNotification(payload: object, { size, declared, end }: StreamCase) {
  const json = Buffer.from(JSON.stringify({ note: "通知", ...payload }, null, 2));
  const raw = Buffer.concat([json, Buffer.alloc(size - json.length, 0x20)]);
  // Split a UTF-8 character, then isolate the first excess byte from any tail.
  const split = raw.indexOf("通") + 1;
  const chunks = [raw.subarray(0, split), raw.subarray(split, limit)];
  if (size > limit) chunks.push(raw.subarray(limit, limit + 1));
  if (size > limit + 1) chunks.push(raw.subarray(limit + 1));

  const abort = new AbortController();
  const cancel = vi.fn(() => { throw new Error("transport already closed"); });
  const pull = vi.fn((controller: ReadableStreamDefaultController<Uint8Array>) => {
    const chunk = chunks.shift();
    if (chunk) controller.enqueue(chunk);
    else if (end === "error") controller.error(new Error("read failed"));
    else if (end === "abort") abort.abort();
    else controller.close();
  });
  // No prefetch, so each pull corresponds to a read by the handler.
  const body = new ReadableStream({ pull, cancel }, { highWaterMark: 0 });
  const init: RequestInit & { duplex: "half" } = { method: "POST", body, duplex: "half", signal: abort.signal };
  const request = new Request("http://localhost/", init);
  if (declared !== undefined) request.headers.set("content-length", String(declared));
  return { request, raw, pull, cancel };
}
