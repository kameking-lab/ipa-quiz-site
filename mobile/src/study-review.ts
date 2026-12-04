import { Capacitor, registerPlugin } from "@capacitor/core";
import { jstDateString } from "@/lib/streak/core";

interface StudyReviewPlugin {
  requestReview(): Promise<{ requested: boolean }>;
}

let studyReview: StudyReviewPlugin | undefined;
const purchaseKey = "kakomon:study-review:last-purchase";
const adKey = "kakomon:study-review:last-ad";
const promptKey = "kakomon:study-review:last-prompt";
const attemptDayKey = "kakomon:study-review:attempt-day";
const quietPeriod = 5 * 60_000;
let adActive = false;
let paid = false;
const timestamps = new Map<string, number>();

function remember(key: string) {
  const now = Date.now();
  timestamps.set(key, now);
  try { sessionStorage.setItem(key, String(now)); } catch { /* optional prompt */ }
}

function quietTimeLeft(key: string) {
  let at: number;
  try {
    at = Number(sessionStorage.getItem(key));
  } catch { at = timestamps.get(key) ?? 0; }
  return at > 0 ? Math.max(0, quietPeriod - (Date.now() - at)) : 0;
}

export function rememberStudyReviewPurchase() {
  remember(purchaseKey);
}

export function setStudyReviewAdActive(active: boolean) {
  if (active || adActive) remember(adKey);
  adActive = active;
}

export function setStudyReviewPaid(active: boolean) { paid = active; }
export function isStudyReviewPaid() { return paid; }

export function isStudyReviewQuiet() {
  return adActive || quietTimeLeft(adKey) > 0 || quietTimeLeft(purchaseKey) > 0;
}

export function studyReviewAdDelay() { return quietTimeLeft(promptKey); }

export async function requestStudyReview() {
  if (Capacitor.getPlatform() !== "ios" || !Capacitor.isPluginAvailable("StudyReview")) return false;
  if (isStudyReviewQuiet()) return false;
  const today = jstDateString();
  try {
    if (localStorage.getItem(attemptDayKey) === today) return false;
    localStorage.setItem(attemptDayKey, today);
  } catch { return false; }
  studyReview ??= registerPlugin<StudyReviewPlugin>("StudyReview");
  const { requested } = await studyReview.requestReview();
  if (requested) remember(promptKey);
  return requested;
}
