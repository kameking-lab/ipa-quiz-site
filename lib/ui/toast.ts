/**
 * Tiny app-wide toast bus (no library). Any client code can call
 * `showToast("保存しました")`; the single <Toaster /> mounted from
 * DeferredLayoutWidgets renders it at the top for a moment.
 *
 * `showToastAcrossReload` is for actions that may reload or navigate right away
 * (for example the feedback bonus reloads the quiz): if the page goes away
 * while the toast is up, the message is parked in sessionStorage and the
 * Toaster shows it once on the next page.
 */
export type ToastTone = "success" | "info" | "error";

export interface ToastMessage {
  id: number;
  message: string;
  tone: ToastTone;
}

export const TOAST_EVENT = "kakomon:toast";
const FLASH_KEY = "kakomon:toast-flash:v1";
const FLASH_MAX_AGE_MS = 60_000;

let sequence = 0;

export function showToast(message: string, tone: ToastTone = "success"): void {
  if (typeof window === "undefined" || !message) return;
  sequence += 1;
  window.dispatchEvent(new CustomEvent<ToastMessage>(TOAST_EVENT, { detail: { id: sequence, message, tone } }));
}

export function flashToast(message: string, tone: ToastTone = "success"): void {
  try {
    window.sessionStorage.setItem(FLASH_KEY, JSON.stringify({ message, tone, at: Date.now() }));
  } catch {
    /* Storage is optional; the action itself already succeeded. */
  }
}

function isTone(value: unknown): value is ToastTone {
  return value === "success" || value === "info" || value === "error";
}

/** Shows now; if the page unloads within the toast's lifetime, shows it again after the reload. */
export function showToastAcrossReload(message: string, tone: ToastTone = "success"): void {
  if (typeof window === "undefined") return;
  showToast(message, tone);
  const park = () => flashToast(message, tone);
  window.addEventListener("pagehide", park, { once: true });
  window.setTimeout(() => window.removeEventListener("pagehide", park), 2500);
}

/** Returns and clears a parked flash message (ignored when stale). */
export function takeFlashToast(now = Date.now()): Omit<ToastMessage, "id"> | null {
  try {
    const raw = window.sessionStorage.getItem(FLASH_KEY);
    if (!raw) return null;
    window.sessionStorage.removeItem(FLASH_KEY);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const { message, tone, at } = parsed as Record<string, unknown>;
    if (typeof message !== "string" || !message || !isTone(tone) || typeof at !== "number") return null;
    if (now - at > FLASH_MAX_AGE_MS || at > now) return null;
    return { message, tone };
  } catch {
    return null;
  }
}
