import type { OfflineQuestionLink } from "@/lib/pwa/offline-questions";
import { LS_KEYS } from "./keys";

interface SavedQuestion extends OfflineQuestionLink {
  viewedAt?: number;
}

export function readOfflineQuestions(): Map<string, SavedQuestion> {
  try {
    const rows: unknown = JSON.parse(localStorage.getItem(LS_KEYS.offlineQuestions) ?? "[]");
    if (!Array.isArray(rows)) return new Map();
    return new Map(rows.filter((row): row is SavedQuestion =>
      row && typeof row.id === "string" && typeof row.exam === "string" &&
      typeof row.label === "string" && typeof row.href === "string" &&
      /^\/q\/[\w/-]+(?:\?paper=1)?$/.test(row.href),
    ).map(row => [row.id, row]));
  } catch {
    return new Map();
  }
}

export function saveOfflineQuestions(links: readonly OfflineQuestionLink[], viewedAt?: number): void {
  if (!links.length) return;
  const saved = readOfflineQuestions();
  for (const link of links) {
    const previousVisit = saved.get(link.id)?.viewedAt;
    saved.delete(link.id);
    saved.set(link.id, { ...link, viewedAt: viewedAt ?? previousVisit });
  }
  try {
    // The worker can retain 100 question documents. Keep some extra labels for
    // history and bookmarks that are restored independently of those documents.
    localStorage.setItem(LS_KEYS.offlineQuestions, JSON.stringify([...saved.values()].slice(-400)));
  } catch { /* Storage can be unavailable. */ }
}

export function clearOfflineQuestions(): void {
  try { localStorage.removeItem(LS_KEYS.offlineQuestions); } catch { /* Storage can be unavailable. */ }
}
