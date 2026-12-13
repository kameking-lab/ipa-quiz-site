"use client";

import * as React from "react";
import { SiteAnchor } from "@/components/navigation/SiteLink";
import { checkFallbackRecovery, isOfflineDocument, watchConnectivity } from "@/lib/pwa/question-cache";
import { cn } from "@/lib/utils";
import { WifiOff } from "lucide-react";

export function OfflineIndicator() {
  // Until hydration, let the worker's HTML marker reveal the saved status
  // and native link without waiting for any JavaScript or an offline event.
  const [offline, setOffline] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    setOffline(isOfflineDocument());
    return watchConnectivity(setOffline);
  }, []);

  React.useEffect(() => {
    if (offline) return checkFallbackRecovery();
  }, [offline]);

  if (offline === false) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-3 z-[80] justify-center px-4 print:hidden",
        offline ? "flex" : "hidden [html[data-offline-document]_&]:flex",
      )}
    >
      <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50/95 px-3 py-1.5 text-xs font-medium text-amber-800 shadow-sm backdrop-blur dark:border-amber-900/40 dark:bg-amber-950/80 dark:text-amber-200">
        <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
        オフライン中
        <SiteAnchor
          href="/offline"
          className="ml-1 underline decoration-amber-400 underline-offset-2 hover:text-amber-900 dark:hover:text-amber-100"
        >
          演習可能な問題を見る
        </SiteAnchor>
      </div>
    </div>
  );
}
