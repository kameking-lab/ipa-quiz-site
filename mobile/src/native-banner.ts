import { Capacitor, registerPlugin } from "@capacitor/core";
import { useEffect, useState } from "react";
import type { MobileEntitlement } from "../shared/contracts";
import type { TrackingStatus } from "./tracking";
import { setStudyReviewAdActive, studyReviewAdDelay } from "./study-review";

type BannerMode = "personalized" | "nonPersonalized";
export type InterstitialResult = { dismissed: boolean; showPlanHint?: boolean };
export interface NativeBannerBridge {
  config(): Promise<{ enabled: boolean; privacyOptionsRequired: boolean; interstitialEnabled?: boolean }>;
  prepareBanner(options: { productId: string }): Promise<{ consent: boolean; tracking?: TrackingStatus }>;
  showBanner(options: { mode: BannerMode }): Promise<void>;
  hideBanner(options?: { retain: boolean }): Promise<void>;
  preloadInterstitial(options: { productId: string }): Promise<{ loaded: boolean }>;
  interstitialReady(options: { productId: string }): Promise<{ ready: boolean }>;
  showInterstitial(options: { productId: string }): Promise<InterstitialResult>;
  cancelInterstitial(options: { pause: boolean }): Promise<void>;
  privacyOptions(): Promise<void>;
}
export const NativeBanner = registerPlugin<NativeBannerBridge>("KakomonBannerAds");
let bannerGeneration = 0;
let preparation: Promise<unknown> = Promise.resolve();
const bannerHiddenEvent = "native:banner-hidden";

export function isBannerPage(root: { querySelector(selectors: string): Element | null }) {
  return !!root.querySelector("[data-native-banner-page]") &&
    !root.querySelector('meta[name="robots"][content*="noindex"], [data-native-banner-exclude]');
}

export async function loadFreeBanner(
  bridge: Pick<NativeBannerBridge, "config" | "prepareBanner" | "showBanner">,
  access: Pick<MobileEntitlement, "entitled" | "source"> | null,
  productId: string,
  current: () => boolean,
  verifyFree: () => Promise<boolean>,
  onRequest: () => void = () => {},
) {
  if (access?.entitled !== false || access.source !== "free" || !productId || !current() ||
    !(await bridge.config()).enabled || !current() || !(await verifyFree()) || !current()) return false;
  // 1.0.3 rejects overlapping prepare calls while its UMP/ATT flow is open.
  const prepared = preparation.then(() => current() ? bridge.prepareBanner({ productId }) : null);
  preparation = prepared.catch(() => {});
  const result = await prepared;
  if (!current() || !result?.consent || (result.tracking !== "authorized" && result.tracking !== "denied")) return false;
  onRequest();
  await bridge.showBanner({ mode: result.tracking === "authorized" ? "personalized" : "nonPersonalized" });
  return current();
}

export function hasNativeBanner() {
  return Capacitor.getPlatform() === "ios" && Capacitor.isPluginAvailable("KakomonBannerAds");
}

export async function verifyFreeNativeAccess(userId: string | null, productId: string, signal: AbortSignal) {
  // GET can fall back to cached study rights during a RevenueCat outage.
  const response = await fetch("/api/mobile/entitlement", { method: "POST", cache: "no-store", signal });
  if (!response.ok) return false;
  const result = await response.json() as {
    entitlement?: MobileEntitlement;
    requiresAppLogin?: boolean;
    configuration?: { sdkKey?: string; productId?: string };
  } | null;
  if (!result || result.requiresAppLogin) return false;
  const { entitlement, configuration } = result;
  return entitlement?.userId === userId && entitlement.entitled === false && entitlement.source === "free" &&
    (userId === null || !!entitlement.appUserId) && !!configuration?.sdkKey && configuration.productId === productId;
}

export function hideNativeBanner(retain = false) {
  bannerGeneration += 1;
  if (!hasNativeBanner()) return;
  setStudyReviewAdActive(false);
  window.dispatchEvent(new Event(bannerHiddenEvent));
  void (retain ? NativeBanner.hideBanner({ retain }) : NativeBanner.hideBanner()).catch(() => {});
}

export function useNativeBanner(access: MobileEntitlement | null, productId: string, eligible: boolean, pathname: string) {
  const [foreground, setForeground] = useState(0);
  const [requestedPath, setRequestedPath] = useState<string | null>(null);
  const entitled = access?.entitled;
  const source = access?.source;
  const userId = access?.userId;
  useEffect(() => {
    if (!hasNativeBanner()) return;
    const refreshVisibility = () => {
      if (document.hidden) hideNativeBanner();
      setForeground(value => value + 1);
    };
    const restorePage = (event: PageTransitionEvent) => { if (event.persisted) refreshVisibility(); };
    const hideImmediately = () => hideNativeBanner();
    const hideLink = () => setRequestedPath(null);
    document.addEventListener("visibilitychange", refreshVisibility);
    window.addEventListener("offline", hideImmediately);
    window.addEventListener("online", refreshVisibility);
    window.addEventListener("pagehide", hideImmediately);
    window.addEventListener("pageshow", restorePage);
    window.addEventListener(bannerHiddenEvent, hideLink);
    return () => {
      document.removeEventListener("visibilitychange", refreshVisibility);
      window.removeEventListener("offline", hideImmediately);
      window.removeEventListener("online", refreshVisibility);
      window.removeEventListener("pagehide", hideImmediately);
      window.removeEventListener("pageshow", restorePage);
      window.removeEventListener(bannerHiddenEvent, hideLink);
    };
  }, []);
  useEffect(() => {
    if (!hasNativeBanner() || !eligible || document.hidden || !navigator.onLine ||
      entitled !== false || source !== "free" || userId === undefined) return;
    let abort: AbortController | undefined;
    let retryAfterReview: number | undefined;
    const canRetain = () => location.pathname !== pathname && navigator.onLine && !document.hidden;
    const isAllowed = () => location.pathname === pathname && isBannerPage(document) &&
      !document.querySelector("dialog[open]");
    const update = () => {
      if (!isAllowed()) {
        if (abort) { abort.abort(); abort = undefined; hideNativeBanner(canRetain()); }
        return;
      }
      if (abort) return;
      const reviewDelay = studyReviewAdDelay();
      if (reviewDelay > 0) {
        retryAfterReview ??= window.setTimeout(() => {
          retryAfterReview = undefined;
          update();
        }, reviewDelay);
        return;
      }
      const attempt = new AbortController();
      abort = attempt;
      const generation = bannerGeneration;
      const current = () => generation === bannerGeneration && !attempt.signal.aborted &&
        !document.hidden && navigator.onLine && isAllowed() && studyReviewAdDelay() === 0;
      void loadFreeBanner(NativeBanner, { entitled, source }, productId, current, async () => {
        const timeout = window.setTimeout(() => attempt.abort(), 12_000);
        return verifyFreeNativeAccess(userId, productId, attempt.signal).finally(() => clearTimeout(timeout));
      }, () => setStudyReviewAdActive(true)).then(requested => {
        if (requested && current()) setRequestedPath(pathname);
      }).catch(() => {
        if (current()) hideNativeBanner();
      });
    };
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["content", "data-native-banner-exclude", "data-native-banner-page", "open"],
    });
    update();
    return () => {
      observer.disconnect();
      window.clearTimeout(retryAfterReview);
      if (abort) { abort.abort(); hideNativeBanner(canRetain()); }
    };
  }, [eligible, entitled, source, userId, productId, pathname, foreground]);
  return eligible && entitled === false && source === "free" && requestedPath === pathname;
}

export function useAdPrivacyOptions(open: boolean) {
  const [required, setRequired] = useState(false);
  useEffect(() => {
    if (!open || !hasNativeBanner()) return;
    let current = true;
    void NativeBanner.config().then(config => {
      if (current) setRequired(config.enabled && config.privacyOptionsRequired);
    }).catch(() => {});
    return () => { current = false; };
  }, [open]);
  return open && required ? () => { void NativeBanner.privacyOptions().catch(() => {}); } : undefined;
}
