import { useEffect, useState, useSyncExternalStore } from "react";
import type { MobileEntitlement } from "../shared/contracts";
import { hasNativeBanner, NativeBanner, verifyFreeNativeAccess, type InterstitialResult, type NativeBannerBridge } from "./native-banner";
import { loadStudyFlags, studyListening, supportsStudyListening } from "./study-listening";

export const PRACTICE_BREAK_SIZE = 10;
const practiceRoutes = new Set(["/quiz", "/quiz/today", "/quiz/stream"]);
const pauseKey = "kakomon:practice-ad-pause-until";
const skipped = { dismissed: false };

export function isPracticeBreak(answers: number, hasNext: boolean) {
  return hasNext && answers > 0 && answers % PRACTICE_BREAK_SIZE === 0;
}

type InterstitialBridge = Pick<NativeBannerBridge, "config" | "preloadInterstitial" | "interstitialReady" | "showInterstitial">;
export type PracticeAds = { preload(): Promise<boolean>; show(): Promise<InterstitialResult> };

export async function practiceAdsFor(
  bridge: InterstitialBridge,
  productId: string,
  current: () => boolean,
  verifyFree: (timeoutMs: number) => Promise<boolean>,
  allowsInterstitial: () => Promise<boolean> = async () => true,
): Promise<PracticeAds | null> {
  const config = await bridge.config();
  if (!config.enabled || config.interstitialEnabled !== true || !current()) return null;
  const options = { productId };
  return {
    async preload() {
      try {
        if (!current() || !(await allowsInterstitial()) || !(await verifyFree(4000)) || !current()) return false;
        return (await bridge.preloadInterstitial(options)).loaded && current();
      } catch { return false; }
    },
    async show() {
      try {
        if (!current() || !(await bridge.interstitialReady(options)).ready || !current() ||
            !(await allowsInterstitial()) || !(await verifyFree(1800)) || !current()) return skipped;
        return await bridge.showInterstitial(options);
      } catch { return skipped; }
    },
  };
}

let activeAds: PracticeAds | null = null;
let supportsInterstitial = false;
let generation = 0;
let pauseUntil = 0;
const subscribers = new Set<() => void>();
const getAds = () => activeAds;
const getServerAds = () => null;
function subscribe(listener: () => void) {
  subscribers.add(listener);
  return () => { subscribers.delete(listener); };
}
function publish(ads: PracticeAds | null) {
  if (ads === activeAds) return;
  activeAds = ads;
  subscribers.forEach(listener => listener());
}

export function pausePracticeAds() {
  if (!hasNativeBanner()) return;
  pauseUntil = Date.now() + 300_000;
  try { sessionStorage.setItem(pauseKey, String(pauseUntil)); } catch { /* Native also keeps the pause. */ }
  generation += 1;
  if (supportsInterstitial) void NativeBanner.cancelInterstitial({ pause: true }).catch(() => {});
}

function inPauseWindow() {
  let storedUntil = 0;
  try { storedUntil = Number(sessionStorage.getItem(pauseKey)) || 0; } catch { /* In-memory pause still applies. */ }
  return Date.now() < Math.max(pauseUntil, storedUntil);
}

export function useNativeInterstitial(access: MobileEntitlement | null, productId: string, eligible: boolean, pathname: string) {
  const [activity, setActivity] = useState(0);
  const userId = access?.userId;
  const free = access?.entitled === false && access.source === "free";
  useEffect(() => {
    if (!hasNativeBanner() || !eligible || !free || userId === undefined || !productId || !practiceRoutes.has(pathname)) return;
    const scope = new AbortController();
    const attempt = generation;
    const onPage = () => !scope.signal.aborted && attempt === generation &&
      location.pathname === pathname && !document.hidden && navigator.onLine;
    const current = () => onPage() && !inPauseWindow();
    const reset = () => {
      scope.abort();
      publish(null);
      if (supportsInterstitial) void NativeBanner.cancelInterstitial({ pause: false }).catch(() => {});
    };
    const refresh = () => { reset(); setActivity(value => value + 1); };
    const restore = (event: PageTransitionEvent) => { if (event.persisted) refresh(); };
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pagehide", reset);
    window.addEventListener("pageshow", restore);
    window.addEventListener("offline", refresh);
    window.addEventListener("online", refresh);
    window.addEventListener("mobile:entitlement-changed", refresh);
    if (onPage()) void practiceAdsFor(NativeBanner, productId, onPage, async timeoutMs => {
      if (!current()) return false;
      const abort = new AbortController();
      const cancel = () => abort.abort();
      scope.signal.addEventListener("abort", cancel, { once: true });
      const timeout = window.setTimeout(cancel, timeoutMs);
      try {
        return await verifyFreeNativeAccess(userId, productId, abort.signal) && current();
      } finally {
        clearTimeout(timeout);
        scope.signal.removeEventListener("abort", cancel);
      }
    }, async () => {
      if (!supportsStudyListening() || !(await loadStudyFlags(scope.signal, "interstitial")).interstitial) return false;
      const playback = await studyListening.state();
      return !playback.playing && !playback.waiting;
    }).then(ads => {
      if (!onPage() || !ads) return;
      supportsInterstitial = true;
      publish(ads);
    }).catch(() => {});
    return () => {
      reset();
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pagehide", reset);
      window.removeEventListener("pageshow", restore);
      window.removeEventListener("offline", refresh);
      window.removeEventListener("online", refresh);
      window.removeEventListener("mobile:entitlement-changed", refresh);
    };
  }, [eligible, free, userId, productId, pathname, activity]);
}

export function usePracticeBreakAds(batch: number) {
  const ads = useSyncExternalStore(subscribe, getAds, getServerAds);
  const [loaded, setLoaded] = useState<{ ads: PracticeAds; batch: number } | null>(null);
  useEffect(() => {
    if (!batch || !ads) return;
    let active = true;
    void ads.preload().then(ready => { if (active && ready) setLoaded({ ads, batch }); });
    return () => { active = false; };
  }, [ads, batch]);
  return loaded?.ads === ads && loaded.batch === batch ? ads : null;
}
