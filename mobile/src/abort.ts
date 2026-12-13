// AbortSignal.throwIfAborted is absent on iOS 15.0–15.3.
export function checkCancelled(signal: AbortSignal) {
  if (signal.aborted) throw new DOMException("ダウンロードを中止しました。", "AbortError");
}
