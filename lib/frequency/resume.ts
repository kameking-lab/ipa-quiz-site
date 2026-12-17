import { LS_KEYS } from "@/lib/storage/keys";

const key = (exam: string, revision: string) => `${LS_KEYS.frequentPosition}${exam}:${revision}`;

export function readFrequentPosition(exam: string, revision: string) {
  try { return window.localStorage.getItem(key(exam, revision)); } catch { return null; }
}

export function writeFrequentPosition(exam: string, revision: string, id: string) {
  try { window.localStorage.setItem(key(exam, revision), id); } catch { /* The URL can still resume the session. */ }
}

export function clearFrequentPosition(exam: string, revision: string) {
  try { window.localStorage.removeItem(key(exam, revision)); } catch { /* Storage can be unavailable. */ }
}
