"use client";

import type { BeforeSendFn } from "posthog-js";
import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { POSTHOG_CONFIG, isPostHogConfigured, posthogCapture, setPostHogClient } from "@/lib/posthog";
import { nativeClient } from "@/mobile/shared/contracts";
import { markReferralVisit } from "@/lib/analytics/referral";
import { firstTouch } from "@/lib/analytics/first-touch";

const privateParams = ["order", "email", "returnTo", "callbackUrl"];

// The SDK's own mask skips document.referrer and initial person properties.
// Drop queries and fragments there, including nested $set / $set_once copies.
function sanitizeUrls(properties: Record<string, unknown>) {
  for (const [key, value] of Object.entries(properties)) {
    if (value && typeof value === "object") sanitizeUrls(value as Record<string, unknown>);
    else if (typeof value === "string" && /(?:^|[$_])(referrer|url|pathname)$/i.test(key)) {
      properties[key] = value.split(/[?#]/, 1)[0];
    }
  }
}

const beforeSend: BeforeSendFn = event => {
  if (!event) return null;
  sanitizeUrls(event.properties);
  if (event.$set) sanitizeUrls(event.$set);
  if (event.$set_once) sanitizeUrls(event.$set_once);
  return event;
};

/**
 * PostHog 初期化 + page_view 自動送信のクライアントプロバイダ。
 * NEXT_PUBLIC_POSTHOG_KEY 未設定時は完全 no-op。
 * UI は何も描画せず、副作用だけを担う初期化コンポーネント。
 */
export function PostHogProvider() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || nativeClient() || location.pathname.startsWith("/auth/")) return;
    firstTouch();
    markReferralVisit();
    if (!isPostHogConfigured) return;
    let cancelled = false;
    void (async () => {
      try {
        const mod = await import("posthog-js");
        if (cancelled) return;
        const client = mod.default;
        client.init(POSTHOG_CONFIG.key as string, {
          api_host: POSTHOG_CONFIG.host,
          capture_pageview: false,
          capture_pageleave: true,
          autocapture: false,
          mask_personal_data_properties: true,
          custom_personal_data_properties: privateParams,
          before_send: beforeSend,
          persistence: "localStorage",
        });
        setPostHogClient(client);
        setReady(true);
      } catch {
        // 失敗しても無視（アナリティクスは UI を壊さない）
      }
    })();
    return () => {
      cancelled = true;
      setPostHogClient(null);
    };
  }, []);

  return <PageViewTracker ready={ready} />;
}

function PageViewTracker({ ready }: { ready: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const utmFiredRef = useRef(false);

  useEffect(() => {
    if (!isPostHogConfigured || !ready || !pathname) return;
    // The SDK's URL mask does not apply to our own path property.
    const query = new URLSearchParams(searchParams?.toString());
    for (const key of privateParams) query.delete(key);
    const url = query.size && !pathname.startsWith("/billing") ? `${pathname}?${query}` : pathname;
    posthogCapture("page_view", { path: url });

    // UTM パラメータが存在する流入のみ一度だけ記録
    if (!utmFiredRef.current && searchParams) {
      const utmSource = searchParams.get("utm_source");
      const utmMedium = searchParams.get("utm_medium");
      const utmCampaign = searchParams.get("utm_campaign");
      if (utmSource || utmMedium || utmCampaign) {
        utmFiredRef.current = true;
        posthogCapture("referrer_with_utm", {
          utm_source: utmSource ?? null,
          utm_medium: utmMedium ?? null,
          utm_campaign: utmCampaign ?? null,
          landing_path: pathname,
        });
      }
    }
  }, [pathname, ready, searchParams]);

  return null;
}
