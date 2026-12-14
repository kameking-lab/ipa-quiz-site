// iOS 15.0–15.3 has AbortSignal.aborted but lacks throwIfAborted().
export function checkAbort(signal: AbortSignal) {
  if (signal.aborted) throw new DOMException("Aborted", "AbortError");
}
