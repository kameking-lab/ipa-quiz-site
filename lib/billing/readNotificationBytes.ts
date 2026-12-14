export const MAX_NOTIFICATION_BYTES = 256 * 1024;

/** Return null only for oversized notifications. Read failures remain retryable. */
export async function readNotificationBytes(request: Request): Promise<Uint8Array | null> {
  if (Number(request.headers.get("content-length")) > MAX_NOTIFICATION_BYTES) {
    void request.body?.cancel().catch(() => {});
    return null;
  }
  const { signal, body } = request;
  signal.throwIfAborted();
  if (!body) return new Uint8Array();

  const reader = body.getReader();
  // A slow or failed transport cleanup must not delay the 413 response.
  const cancel = () => { void reader.cancel().catch(() => {}); };
  signal.addEventListener("abort", cancel);
  try {
    let bytes = new Uint8Array();
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      signal.throwIfAborted();
      if (done) return bytes.subarray(0, size);
      const next = size + value.byteLength;
      if (next > MAX_NOTIFICATION_BYTES) {
        cancel();
        return null;
      }
      // Bound storage even for a stream of many tiny chunks.
      if (next > bytes.length) {
        const capacity = Math.min(MAX_NOTIFICATION_BYTES, Math.max(next, bytes.length * 2));
        const grown = new Uint8Array(capacity);
        grown.set(bytes);
        bytes = grown;
      }
      bytes.set(value, size);
      size = next;
    }
  } finally {
    signal.removeEventListener("abort", cancel);
    reader.releaseLock();
  }
}
