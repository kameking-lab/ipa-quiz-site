import { cachedQuestionPaths, isOfflineDocument } from "./question-cache";
import { LS_KEYS } from "@/lib/storage/keys";

// An HTML-only install has no copy of the offline page's Next.js chunk yet.
// Keep the saved links usable on that first offline navigation as well.
export function offlineBootstrap() {
  return `(${showSavedLinks.toString()})(${JSON.stringify([
    LS_KEYS.offlineQuestions, LS_KEYS.history, LS_KEYS.bookmarks, LS_KEYS.lastQuestion,
  ])}, ${cachedQuestionPaths.toString()}, ${isOfflineDocument.toString()});`;
}

function showSavedLinks([savedKey, historyKey, bookmarksKey, lastKey]: string[], check: typeof cachedQuestionPaths, offline: typeof isOfflineDocument) {
  const root = document.currentScript?.parentElement;
  if (!root) return;

  function read(key: string) {
    try { return JSON.parse(localStorage.getItem(key) ?? "null"); } catch { return null; }
  }

  async function show() {
    if (!root || root.hasAttribute("data-offline-ready")) return;
    root.querySelector("[data-offline-status]")!.textContent = "オフラインモード";
    const rows = read(savedKey);
    const saved = new Map<string, { href: string; label: string; viewedAt?: number }>();
    if (Array.isArray(rows)) {
      for (const row of rows) {
        if (row && typeof row.id === "string" && typeof row.label === "string" && /^\/q\/[\w/-]+(?:\?paper=1)?$/.test(row.href)) {
          saved.set(row.id, row);
        }
      }
    }
    const last = read(lastKey);
    const suffix = /^[ab]$/.test(last?.part) ? last.part : /^[1-5]$/.test(last?.part) ? `-${last.part}` : "";
    const path = typeof last?.qNumber === "number" ? `/q/${last.exam}/${last.year}-${last.season}/${last.session}/q${last.qNumber}${suffix}` : "";
    const available = await check(saved.values());
    if (root.hasAttribute("data-offline-ready")) return;
    for (const [id, link] of saved) if (!available.has(link.href)) saved.delete(id);
    const history = read(historyKey);
    const stars = Array.isArray(history?.starredIds) ? history.starredIds : [];
    const bookmarks = Object.keys(read(bookmarksKey)?.entries ?? {});
    const answers = Array.isArray(history?.entries) ? history.entries : [];
    const visits = [...saved].map(([id, row]) => ({ id, at: row.viewedAt }))
      .filter(row => typeof row.at === "number");
    const recent = [...answers, ...visits].filter(row => row && typeof row.at === "number")
      .sort((a, b) => b.at - a.at).map(row => row.id);

    function render(selector: string, ids: string[], limit: number) {
      const list = root?.querySelector(selector);
      if (!list) return 0;
      const links = [...new Set(ids)].flatMap(id => saved.get(id) ?? []).slice(0, limit);
      for (const link of links) {
        const item = document.createElement("li");
        const anchor = document.createElement("a");
        anchor.href = link.href;
        anchor.textContent = link.label;
        item.append(anchor);
        list.append(item);
      }
      return links.length;
    }

    const starCount = render("[data-offline-saved-stars]", [...stars, ...bookmarks], 30);
    const count = root.querySelector("[data-offline-bookmark-count]");
    if (count) count.textContent = String(starCount);
    render("[data-offline-saved-recent]", recent, 20);
    const href = available.has(path + "?paper=1") ? path + "?paper=1" : path;
    if (available.has(href) && /^\/q\/[\w/-]+(?:\?paper=1)?$/.test(href)) {
      const anchor = document.createElement("a");
      anchor.href = href;
      anchor.textContent = "最後の問題に戻る";
      root.querySelector("[data-offline-saved-last]")?.append(anchor);
    }
  }

  if (offline() || location.pathname !== "/offline") void show();
}
