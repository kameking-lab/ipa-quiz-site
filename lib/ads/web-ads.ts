export const WEB_ADSENSE_CLIENT = "ca-pub-8751260838396451";
export const WEB_ADS_SCRIPT_ID = "web-adsense";
export const WEB_ADS_SCRIPT_FAILED = "data-web-ads-failed";
export const WEB_ADS_SCRIPT_LOADED = "data-web-ads-loaded";
export const WEB_ADS_SCRIPT_URL = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${WEB_ADSENSE_CLIENT}`;
// AdSense: keep anchor ads at the bottom so they never cover the site header (support.google.com/adsense/answer/7478225).
export const WEB_ADS_OVERLAYS = "bottom";
export const WEB_ADS_ERROR_PAGE_ID = "web-ads-excluded-page";
export const WEB_ADS_MEMBERSHIP_CHANNEL = "kakomon:ads-membership-changed";
export const WEB_ADS_READY = "data-web-ads-ready";
export const WEB_ADS_PAUSED = "data-web-ads-paused";
export const WEB_ADS_RELOADING = "data-web-ads-reloading";

// Allow the billing endpoint time to finish its 8-second RevenueCat lookup.
const MEMBERSHIP_TIMEOUT_MS = 10_000;
const MAX_RETRY_AFTER_MS = 60_000;
const RETRY_AFTER_STORAGE_KEY = "kakomon:web-ads-retry-after";
type WebAdAccess =
  | { access: "free" | "paid" }
  | { access: "unknown"; retryAfterMs?: number };

export function isProductionAdBrowser(): boolean {
  if (typeof window === "undefined" || window.navigator.webdriver === true) return false;
  const { hostname } = window.location;
  return hostname === "www.kakomon-ai.jp" || hostname === "kakomon-ai.jp";
}

const excludedSegments = new Set([
  "quiz", "account", "auth", "login", "logout", "signin", "signout", "signup",
  "me", "settings", "billing", "checkout", "admin", "api", "api-docs",
  "error", "404", "500", "_not-found", "offline", "search", "modes",
]);

export function isWebAdPath(pathname: string): boolean {
  try {
    const segment = decodeURIComponent(pathname).split("/", 2)[1];
    return segment !== undefined && !excludedSegments.has(segment.toLowerCase());
  } catch {
    return false;
  }
}

function retryAfterMs(header: string | null): number | undefined {
  const value = header?.trim();
  if (!value || /^[+-]/.test(value)) return;
  const delay = /^\d+$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now();
  if (delay > 0) return Math.min(delay, MAX_RETRY_AFTER_MS);
}

export function readWebAdRetryAfterAt(): number {
  try {
    const deadline = Number(sessionStorage.getItem(RETRY_AFTER_STORAGE_KEY));
    if (Number.isFinite(deadline) && deadline > Date.now()) {
      return Math.min(deadline, Date.now() + MAX_RETRY_AFTER_MS);
    }
  } catch { /* Storage can be unavailable in this browser. */ }
  return 0;
}

export function rememberWebAdRetryAfterAt(deadline: number) {
  try { sessionStorage.setItem(RETRY_AFTER_STORAGE_KEY, String(deadline)); }
  catch { /* The current document still enforces the deadline. */ }
}

export async function webAdAccess(signal: AbortSignal): Promise<WebAdAccess> {
  if (signal.aborted) return { access: "unknown" };
  const controller = new AbortController();
  const abort = () => controller.abort();
  signal.addEventListener("abort", abort, { once: true });
  const timeout = setTimeout(abort, MEMBERSHIP_TIMEOUT_MS);

  try {
    const response = await fetch("/api/billing/status", {
      cache: "no-store", credentials: "same-origin", signal: controller.signal,
    });
    if (controller.signal.aborted) return { access: "unknown" };
    if (response.status === 429) {
      return { access: "unknown", retryAfterMs: retryAfterMs(response.headers.get("Retry-After")) };
    }
    if (!response.ok && response.status !== 401) return { access: "unknown" };
    const value: { entitled?: unknown; error?: unknown } | null = await response.json();
    if (controller.signal.aborted) return { access: "unknown" };
    // Only the billing API's explicit guest and free-member responses allow ads.
    if (response.status === 401) return { access: value?.error === "sign_in_required" ? "free" : "unknown" };
    if (value?.entitled === false) return { access: "free" };
    return { access: value?.entitled === true ? "paid" : "unknown" };
  } catch {
    return { access: "unknown" };
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener("abort", abort);
  }
}

export const webAdsNavigation = { reload: () => window.location.reload() };

export function mayHaveWebAds(): boolean {
  const script = document.getElementById(WEB_ADS_SCRIPT_ID);
  return !!script && !script.hasAttribute(WEB_ADS_SCRIPT_FAILED);
}

export function discardWebAds() {
  const root = document.documentElement;
  if (root.hasAttribute(WEB_ADS_RELOADING) || !mayHaveWebAds()) return;
  // A running third-party script survives an App Router transition or removal
  // of its <script> tag. A fresh document also clears ads it inserted itself.
  root.setAttribute(WEB_ADS_RELOADING, "");
  webAdsNavigation.reload();
}

export function notifyWebAdPurchase() {
  if (typeof BroadcastChannel === "undefined") return;
  try {
    const channel = new BroadcastChannel(WEB_ADS_MEMBERSHIP_CHANNEL);
    try { channel.postMessage("paid"); }
    finally { channel.close(); }
  } catch { /* The next page load or focus will check membership. */ }
}
