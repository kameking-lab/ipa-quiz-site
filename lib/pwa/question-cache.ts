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
