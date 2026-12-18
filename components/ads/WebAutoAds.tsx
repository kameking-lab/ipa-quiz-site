"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nativeClient } from "@/mobile/shared/contracts";
import { onBrowserIdle } from "@/lib/performance/browser-idle";
import { SYNC_SESSION_CHANGED } from "@/lib/sync/session-observation";
import {
  discardWebAds, isProductionAdBrowser, isWebAdPath, readWebAdRetryAfterAt, rememberWebAdRetryAfterAt,
  webAdAccess, WEB_ADS_ERROR_PAGE_ID,
  WEB_ADS_MEMBERSHIP_CHANNEL, WEB_ADS_PAUSED, WEB_ADS_READY, WEB_ADS_RELOADING,
  WEB_ADS_OVERLAYS, WEB_ADS_SCRIPT_FAILED, WEB_ADS_SCRIPT_ID, WEB_ADS_SCRIPT_LOADED, WEB_ADS_SCRIPT_URL,
} from "@/lib/ads/web-ads";
import { watchBottomAnchor } from "@/lib/ads/anchor-space";

const MEMBERSHIP_RETRY_DELAYS_MS = [1_000, 2_000];
const FREE_RECHECK_INTERVAL_MS = 60_000;

function afterHomeEventArt(load: () => void): () => void {
  const slot = document.querySelector(".p3-event-art-slot");
  const paintedArt = "[data-home-event-ready]";
  if (!slot || !document.documentElement.dataset.homeEventLayout) {
    return onBrowserIdle(load);
  }

  // The seasonal hero image is requested after window.load and revealed
  // after decode. Give that first paint priority over an ad request.
  let cancelIdle: (() => void) | undefined;
  let fadeTimer: number | undefined;
  function stopWaiting() {
    window.clearTimeout(deadline);
    observer.disconnect();
    slot?.removeEventListener("error", ready, true);
  }
  function ready() {
    stopWaiting();
    // The ready flag starts the hero's 160 ms opacity transition.
    fadeTimer = window.setTimeout(() => { cancelIdle = onBrowserIdle(load); }, 250);
  }

  const observer = new MutationObserver(() => {
    if (slot.querySelector(paintedArt)) ready();
  });
  observer.observe(slot, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-home-event-ready"] });
  const deadline = window.setTimeout(() => {
    // A slow image can still become LCP. Only stop waiting when there is
    // no image to paint or the image could not be loaded.
    const image = slot.querySelector("img");
    if (!image || (image.complete && image.naturalWidth === 0)) ready();
  }, 4000);
  slot.addEventListener("error", ready, true);
  if (slot.querySelector(paintedArt)) ready();
  return () => { stopWaiting(); window.clearTimeout(fadeTimer); cancelIdle?.(); };
}

export function WebAutoAds() {
  const pathname = usePathname();
  const excluded = !pathname || !isWebAdPath(pathname);
  const recheckOnNavigation = useRef<(() => void) | null>(null);
  const retryAfterAt = useRef(0);

  useEffect(() => {
    if (!isProductionAdBrowser()) return;
    const root = document.documentElement;
    if (nativeClient() || root.classList.contains("native-app")) return;
    if (excluded) {
      discardWebAds();
      return;
    }
    retryAfterAt.current = Math.max(retryAfterAt.current, readWebAdRetryAfterAt());

    const hasErrorPage = () => !!document.getElementById(WEB_ADS_ERROR_PAGE_ID);
    const eligible = () => !root.hasAttribute(WEB_ADS_RELOADING) && isWebAdPath(window.location.pathname) && !hasErrorPage();
    const pauseAds = () => {
      root.setAttribute(WEB_ADS_PAUSED, "");
      root.removeAttribute(WEB_ADS_READY);
    };
    const markAdsReady = (script: HTMLElement) => {
      if (script.hasAttribute(WEB_ADS_SCRIPT_LOADED) && !root.hasAttribute(WEB_ADS_PAUSED) && eligible()) {
        root.setAttribute(WEB_ADS_READY, "");
      }
    };
    let request: AbortController | undefined;
    let cancelLoad: (() => void) | undefined;
    let access: Awaited<ReturnType<typeof webAdAccess>>["access"] | undefined;
    let lastFreeCheckAt = 0;
    let pendingCheck: { timer: number; attempt: number } | undefined;

    function cancelMembership() {
      request?.abort();
      request = undefined;
      window.clearTimeout(pendingCheck?.timer);
      pendingCheck = undefined;
    }

    function scheduleMembership(attempt: number, delay: number, keepVisible = false) {
      const timer = window.setTimeout(() => {
        pendingCheck = undefined;
        checkMembership(attempt, keepVisible);
      }, delay);
      pendingCheck = { timer, attempt };
    }

    // A routine recheck (load, tab return, focus) keeps ads that a confirmed free
    // visit already shows: hiding them on every return cut viewability. A purchase
    // notice, session change or unknown result still hides them first.
    function checkMembership(attempt: number, keepVisible = false) {
      if (!eligible() || document.readyState !== "complete") return;
      cancelLoad?.();
      cancelMembership();
      if (!keepVisible || access !== "free") pauseAds();
      const wait = retryAfterAt.current - Date.now();
      if (wait > 0) {
        scheduleMembership(attempt, wait, keepVisible);
        return;
      }
      const controller = new AbortController();
      request = controller;

      void webAdAccess(controller.signal).then(result => {
        if (controller.signal.aborted) return;
        request = undefined;
        access = result.access;
        if (result.access !== "unknown") retryAfterAt.current = 0;
        if (access === "paid" || !eligible()) {
          discardWebAds();
          return;
        }
        if (result.access === "unknown") {
          const now = Date.now();
          if (result.retryAfterMs !== undefined) {
            retryAfterAt.current = now + result.retryAfterMs;
            rememberWebAdRetryAfterAt(retryAfterAt.current);
          }
          const delay = MEMBERSHIP_RETRY_DELAYS_MS[attempt];
          if (delay === undefined) {
            discardWebAds();
            return;
          }
          scheduleMembership(attempt + 1, Math.max(delay, retryAfterAt.current - now));
          return;
        }
        lastFreeCheckAt = Date.now();
        root.removeAttribute(WEB_ADS_PAUSED);
        const existing = document.getElementById(WEB_ADS_SCRIPT_ID);
        if (existing) {
          markAdsReady(existing);
          return;
        }
        cancelLoad = afterHomeEventArt(() => {
          if (!eligible() || document.getElementById(WEB_ADS_SCRIPT_ID)) return;
          const script = document.createElement("script");
          script.id = WEB_ADS_SCRIPT_ID;
          script.src = WEB_ADS_SCRIPT_URL;
          script.async = true;
          script.crossOrigin = "anonymous";
          script.setAttribute("fetchpriority", "low");
          script.setAttribute("data-overlays", WEB_ADS_OVERLAYS);
          script.addEventListener("load", () => {
            script.setAttribute(WEB_ADS_SCRIPT_LOADED, "");
            markAdsReady(script);
          }, { once: true });
          script.addEventListener("error", () => script.setAttribute(WEB_ADS_SCRIPT_FAILED, ""), { once: true });
          document.head.appendChild(script);
        });
      });
    }

    const recheck = () => {
      if (request || !eligible()) return;
      checkMembership(pendingCheck?.attempt ?? 0, true);
    };
    const recheckOnFocusOrOnline = () => {
      if (request || pendingCheck || !eligible()) return;
      const freeCheckWait = lastFreeCheckAt + FREE_RECHECK_INTERVAL_MS - Date.now();
      if (access === "free" && freeCheckWait > 0) {
        // A purchase elsewhere may not send a notification to this tab.
        scheduleMembership(0, freeCheckWait, true);
        return;
      }
      recheck();
    };
    // A new page can recover from an unknown result without restarting a running
    // check or bypassing the server's Retry-After.
    recheckOnNavigation.current = () => {
      if (access === "unknown" && !request) {
        if (pendingCheck && Date.now() < retryAfterAt.current) return;
        checkMembership(pendingCheck?.attempt ?? 0);
      }
    };
    const forceRecheck = () => checkMembership(0);
    const visible = () => { if (!document.hidden) recheck(); };
    const restored = (event: PageTransitionEvent) => { if (event.persisted) forceRecheck(); };
    window.addEventListener("load", recheck);
    window.addEventListener("focus", recheckOnFocusOrOnline);
    window.addEventListener("online", recheckOnFocusOrOnline);
    window.addEventListener("pageshow", restored);
    window.addEventListener(SYNC_SESSION_CHANGED, forceRecheck);
    document.addEventListener("visibilitychange", visible);

    const channel = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(WEB_ADS_MEMBERSHIP_CHANNEL);
    channel?.addEventListener("message", event => {
      if (event.data === "paid") forceRecheck();
    });

    // A streamed notFound() or a React error can replace the page without
    // changing its pathname. Observe the content boundary for that transition.
    let errorPage = hasErrorPage();
    const observer = new MutationObserver(() => {
      const nextErrorPage = hasErrorPage();
      if (nextErrorPage === errorPage) return;
      errorPage = nextErrorPage;
      if (errorPage) {
        access = undefined;
        pauseAds();
        cancelLoad?.();
        cancelMembership();
        discardWebAds();
      } else {
        recheck();
      }
    });
    const content = document.getElementById("main-content");
    if (content) observer.observe(content, { childList: true, subtree: true });
    if (errorPage) discardWebAds();
    else recheck();

    return () => {
      root.removeAttribute(WEB_ADS_READY);
      recheckOnNavigation.current = null;
      cancelMembership();
      cancelLoad?.();
      observer.disconnect();
      channel?.close();
      window.removeEventListener("load", recheck);
      window.removeEventListener("focus", recheckOnFocusOrOnline);
      window.removeEventListener("online", recheckOnFocusOrOnline);
      window.removeEventListener("pageshow", restored);
      window.removeEventListener(SYNC_SESSION_CHANGED, forceRecheck);
      document.removeEventListener("visibilitychange", visible);
    };
  }, [excluded]);

  useEffect(() => { recheckOnNavigation.current?.(); }, [pathname]);

  // Reserve room for the bottom anchor ad so it never covers content or our bottom bars.
  useEffect(() => {
    if (!isProductionAdBrowser() || nativeClient()) return;
    return watchBottomAnchor();
  }, []);

  return null;
}
