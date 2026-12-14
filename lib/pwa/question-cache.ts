// Only the worker knows that a navigation fell back to a saved document.
// A new tab may miss the offline event entirely.
export function isOfflineDocument() {
  return !navigator.onLine || document.documentElement.hasAttribute("data-offline-document");
}

const RECOVERED = "pwa:network-recovered";

export function watchConnectivity(update: (offline: boolean) => void) {
  const online = () => {
    document.documentElement.removeAttribute("data-offline-document");
    update(false);
  };
  const offline = () => update(true);
  window.addEventListener("online", online);
  window.addEventListener("offline", offline);
  window.addEventListener(RECOVERED, online);
  return () => {
    window.removeEventListener("online", online);
    window.removeEventListener("offline", offline);
    window.removeEventListener(RECOVERED, online);
  };
}

// If the connection never went down at the OS level there is no online event.
// Only probe visible fallback documents. The worker bypasses the static manifest.
export function checkFallbackRecovery() {
  const isFallback = () => document.documentElement.hasAttribute("data-offline-document");
  if (!isFallback()) return;
  const controller = new AbortController();
  let pending = false;
  async function check() {
    // Focus can arrive after watchConnectivity clears the marker but before React cleans up.
    if (pending || document.hidden || !navigator.onLine || !isFallback()) return;
    pending = true;
    try {
      const response = await fetch("/manifest.webmanifest", {
        cache: "no-store", redirect: "error", signal: controller.signal,
      });
      if (response.ok && (await response.json()).start_url === "/" && navigator.onLine && !controller.signal.aborted) {
        window.dispatchEvent(new Event(RECOVERED));
      }
    } catch { /* Stay offline until the next successful check. */ }
    finally { pending = false; }
  }
  const timer = window.setInterval(check, 30000);
  window.addEventListener("focus", check);
  document.addEventListener("visibilitychange", check);
  void check();
  return () => {
    controller.abort();
    window.clearInterval(timer);
    window.removeEventListener("focus", check);
    document.removeEventListener("visibilitychange", check);
  };
}

// Also serialized into the HTML-only fallback. Keep this function self-contained.
export async function cachedQuestionPaths(entries: Iterable<{ href: string; viewedAt?: number }>): Promise<Set<string>> {
  // Bookmarks and synchronized history may restore a label without a visit.
  // The worker independently requires the granted document and all its files.
  const paths = Array.from(entries).filter(row => row.viewedAt).map(row => row.href);
  const worker = navigator.serviceWorker?.controller;
  if (!worker || !paths.length) return new Set();
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const finish = (result: unknown) => {
      clearTimeout(timer);
      channel.port1.close();
      resolve(new Set(Array.isArray(result) ? result : []));
    };
    const timer = setTimeout(() => finish([]), 10000);
    channel.port1.onmessage = event => finish(event.data);
    try { worker.postMessage({type:"CHECK_QUESTIONS", paths}, [channel.port2]); }
    catch { finish([]); }
  });
}
