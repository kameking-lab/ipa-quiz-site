import { Capacitor, registerPlugin } from "@capacitor/core";
import { useEffect, useState } from "react";
import type { MobileEntitlement } from "../shared/contracts";
import type { TrackingStatus } from "./tracking";

type BannerMode = "personalized" | "nonPersonalized";
export type InterstitialResult = { dismissed: boolean; showPlanHint?: boolean };
export interface NativeBannerBridge {
  config(): Promise<{ enabled: boolean; privacyOptionsRequired: boolean; interstitialEnabled?: boolean }>;
  prepareBanner(options: { productId: string }): Promise<{ consent: boolean; tracking?: TrackingStatus }>;
  showBanner(options: { mode: BannerMode }): Promise<void>;
  hideBanner(): Promise<void>;
  preloadInterstitial(options: { productId: string }): Promise<{ loaded: boolean }>;
  interstitialReady(options: { productId: string }): Promise<{ ready: boolean }>;
  showInterstitial(options: { productId: string }): Promise<InterstitialResult>;
  cancelInterstitial(options: { pause: boolean }): Promise<void>;
  privacyOptions(): Promise<void>;
}
export const NativeBanner = registerPlugin<NativeBannerBridge>("KakomonBannerAds");
let bannerGeneration = 0;

const browseRoots = new Set(["/", "/ip", "/fe", "/sg", "/ap", "/sc", "/pm", "/db", "/es", "/au", "/nw", "/st", "/sa", "/sm"]);
export function isBannerPage(path: string) {
  return browseRoots.has(path) || /^\/(?:blog|qualifications|e-learning\/exams\/qualifications)\/[^/]+$/.test(path);
}

export async function loadFreeBanner(
  bridge: Pick<NativeBannerBridge, "config" | "prepareBanner" | "showBanner">,
  access: Pick<MobileEntitlement, "entitled" | "source"> | null,
  productId: string,
  current: () => boolean,
  verifyFree: () => Promise<boolean>,
) {
  if (access?.entitled !== false || access.source !== "free" || !productId ||
    !(await bridge.config()).enabled || !current() || !(await verifyFree()) || !current()) return;
  const { consent, tracking } = await bridge.prepareBanner({ productId });
  if (!current() || !consent) return;
  if (tracking === "authorized") await bridge.showBanner({ mode: "personalized" });
  if (tracking === "denied") await bridge.showBanner({ mode: "nonPersonalized" });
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

export function hideNativeBanner() {
  bannerGeneration += 1;
  if (hasNativeBanner()) void NativeBanner.hideBanner().catch(() => {});
}

export function useNativeBanner(access: MobileEntitlement | null, productId: string, eligible: boolean, pathname: string) {
  const [foreground, setForeground] = useState(0);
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
    document.addEventListener("visibilitychange", refreshVisibility);
    window.addEventListener("offline", hideNativeBanner);
    window.addEventListener("online", refreshVisibility);
    window.addEventListener("pagehide", hideNativeBanner);
    window.addEventListener("pageshow", restorePage);
    return () => {
      document.removeEventListener("visibilitychange", refreshVisibility);
      window.removeEventListener("offline", hideNativeBanner);
      window.removeEventListener("online", refreshVisibility);
      window.removeEventListener("pagehide", hideNativeBanner);
      window.removeEventListener("pageshow", restorePage);
    };
  }, []);
  useEffect(() => {
    if (!hasNativeBanner() || !eligible || document.hidden || !navigator.onLine || !isBannerPage(pathname) ||
      entitled !== false || source !== "free" || userId === undefined) return;
    const abort = new AbortController();
    const generation = bannerGeneration;
    const isExcluded = () => !!document.querySelector('meta[name="robots"][content*="noindex"], [data-native-banner-exclude]');
    let excluded = isExcluded();
    const observer = new MutationObserver(() => {
      const next = isExcluded();
      if (next === excluded) return;
      excluded = next;
      if (excluded) hideNativeBanner();
      else setForeground(value => value + 1);
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["content", "data-native-banner-exclude"],
    });
    const current = () => generation === bannerGeneration && !abort.signal.aborted && !document.hidden && !isExcluded();
    if (current()) void loadFreeBanner(NativeBanner, { entitled, source }, productId, current, async () => {
      const timeout = window.setTimeout(() => abort.abort(), 12_000);
      return verifyFreeNativeAccess(userId, productId, abort.signal).finally(() => clearTimeout(timeout));
    }).catch(() => {});
    return () => { observer.disconnect(); abort.abort(); hideNativeBanner(); };
  }, [eligible, entitled, source, userId, productId, pathname, foreground]);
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
