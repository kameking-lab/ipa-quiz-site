"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { nativeClient } from "@/mobile/shared/contracts";
import { onBrowserIdle } from "@/lib/performance/browser-idle";
import { SYNC_SESSION_CHANGED } from "@/lib/sync/session-observation";
import {
  discardWebAds, isProductionAdBrowser, isWebAdPath, webAdAccess, WEB_ADS_ERROR_PAGE_ID,
  WEB_ADS_MEMBERSHIP_CHANNEL, WEB_ADS_PAUSED, WEB_ADS_READY, WEB_ADS_RELOADING,
  WEB_ADS_SCRIPT_FAILED, WEB_ADS_SCRIPT_ID, WEB_ADS_SCRIPT_LOADED, WEB_ADS_SCRIPT_URL,
} from "@/lib/ads/web-ads";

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

  useEffect(() => {
    if (!isProductionAdBrowser()) return;
    const root = document.documentElement;
    if (nativeClient() || root.classList.contains("native-app")) return;
    if (excluded) {
      discardWebAds();
      return;
    }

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

    function checkMembership() {
      if (!eligible() || document.readyState !== "complete") return;
      cancelLoad?.();
      request?.abort();
      const controller = new AbortController();
      request = controller;
      pauseAds();

      void webAdAccess(controller.signal).catch(() => "unknown" as const).then(access => {
        if (controller.signal.aborted) return;
        request = undefined;
        if (access === "paid" || !eligible()) {
          discardWebAds();
          return;
        }
        if (access !== "free") return;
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
          script.addEventListener("load", () => {
            script.setAttribute(WEB_ADS_SCRIPT_LOADED, "");
            markAdsReady(script);
          }, { once: true });
          script.addEventListener("error", () => script.setAttribute(WEB_ADS_SCRIPT_FAILED, ""), { once: true });
          document.head.appendChild(script);
        });
      });
    }

    const recheck = () => { if (!request) checkMembership(); };
    const visible = () => { if (!document.hidden) recheck(); };
    const restored = (event: PageTransitionEvent) => { if (event.persisted) checkMembership(); };
    const events = ["load", "focus", "online"];
    for (const event of events) window.addEventListener(event, recheck);
    window.addEventListener("pageshow", restored);
    window.addEventListener(SYNC_SESSION_CHANGED, checkMembership);
    document.addEventListener("visibilitychange", visible);

    const channel = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(WEB_ADS_MEMBERSHIP_CHANNEL);
    channel?.addEventListener("message", event => {
      if (event.data === "paid") checkMembership();
    });

    // A streamed notFound() or a React error can replace the page without
    // changing its pathname. Observe the content boundary for that transition.
    let errorPage = hasErrorPage();
    const observer = new MutationObserver(() => {
      const nextErrorPage = hasErrorPage();
      if (nextErrorPage === errorPage) return;
      errorPage = nextErrorPage;
      if (errorPage) {
        pauseAds();
        cancelLoad?.();
        request?.abort();
        request = undefined;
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
      request?.abort();
      cancelLoad?.();
      observer.disconnect();
      channel?.close();
      for (const event of events) window.removeEventListener(event, recheck);
      window.removeEventListener("pageshow", restored);
      window.removeEventListener(SYNC_SESSION_CHANGED, checkMembership);
      document.removeEventListener("visibilitychange", visible);
    };
  }, [excluded]);

  return null;
}
