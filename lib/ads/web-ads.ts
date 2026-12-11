export const WEB_ADSENSE_CLIENT = "ca-pub-8751260838396451";
export const WEB_ADS_SCRIPT_ID = "web-adsense";
export const WEB_ADS_SCRIPT_FAILED = "data-web-ads-failed";
export const WEB_ADS_SCRIPT_URL = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${WEB_ADSENSE_CLIENT}`;
export const WEB_ADS_ERROR_PAGE_ID = "web-ads-excluded-page";
export const WEB_ADS_MEMBERSHIP_CHANNEL = "kakomon:ads-membership-changed";
export const WEB_ADS_QUESTION_READY = "data-web-ads-question-ready";
export const WEB_ADS_RELOADING = "data-web-ads-reloading";

// Set these public build inputs together after the AdSense page exclusion is active.
export function questionAfterChoicesSlot(): string | undefined {
  const slot = process.env.NEXT_PUBLIC_ADSENSE_QUESTION_AFTER_CHOICES_SLOT;
  return process.env.NEXT_PUBLIC_ADSENSE_Q_AUTO_ADS_EXCLUDED === "true" && slot && /^\d{10}$/.test(slot)
    ? slot : undefined;
}
export const QUESTION_AD_PLACEMENT = "question_after_choices_v1";

export function isProductionAdBrowser(): boolean {
  if (typeof window === "undefined") return false;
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

export async function hasFreeWebAccess(signal: AbortSignal): Promise<boolean> {
  const response = await fetch("/api/billing/status", {
    cache: "no-store", credentials: "same-origin", signal,
  });
  if (!response.ok && response.status !== 401) return false;
  const value: { entitled?: unknown; error?: unknown } | null = await response.json();
  // Only the billing API's explicit guest and free-member responses allow ads.
  return response.status === 401 ? value?.error === "sign_in_required" : value?.entitled === false;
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
