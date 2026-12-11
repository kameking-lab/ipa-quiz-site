"use client";

import { useEffect, useRef } from "react";
import { isProductionAdBrowser, mayHaveWebAds, QUESTION_AD_PLACEMENT, WEB_ADSENSE_CLIENT, WEB_ADS_QUESTION_READY, WEB_ADS_RELOADING } from "@/lib/ads/web-ads";
import { nativeClient } from "@/mobile/shared/contracts";
import { posthogCapture } from "@/lib/posthog";

export function QuestionAfterChoicesAd({ slot }: { slot: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !isProductionAdBrowser() || nativeClient()) return;
    const root = document.documentElement;
    const pathname = window.location.pathname;
    let near = typeof IntersectionObserver === "undefined";
    function request() {
      if (!host || host.firstChild || !mayHaveWebAds() ||
          root.getAttribute(WEB_ADS_QUESTION_READY) !== pathname || window.location.pathname !== pathname ||
          root.hasAttribute(WEB_ADS_RELOADING) || host.getBoundingClientRect().width === 0) return;
      if (!near) return;

      // Only mount the AdSense element for a confirmed free web visit. A blocked
      // or unfilled request keeps the same height for the rest of this visit.
      const ad = document.createElement("ins");
      ad.className = "adsbygoogle";
      ad.style.cssText = "display:block;width:100%;height:100px";
      ad.dataset.adClient = WEB_ADSENSE_CLIENT;
      ad.dataset.adSlot = slot;
      host.appendChild(ad);
      try {
        (window.adsbygoogle ??= []).push({});
        posthogCapture("question_ad_requested", { placement: QUESTION_AD_PLACEMENT });
      } catch { /* Ad blockers may disable the queue. */ }
    }

    const eligibility = new MutationObserver(request);
    eligibility.observe(root, { attributes: true, attributeFilter: [WEB_ADS_QUESTION_READY] });
    const proximity = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      request();
    }, { rootMargin: "300px 0px" });
    proximity?.observe(host);
    request();
    return () => { eligibility.disconnect(); proximity?.disconnect(); };
  }, [slot]);

  return <div ref={hostRef} data-ad-placement={QUESTION_AD_PLACEMENT} className="native-app-hidden print:hidden my-4 h-[100px]" />;
}
