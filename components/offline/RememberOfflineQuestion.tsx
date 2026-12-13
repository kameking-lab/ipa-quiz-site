"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "@/components/navigation/IntentLink";
import { SiteAnchor } from "@/components/navigation/SiteLink";
import type { OfflineQuestionLink } from "@/lib/pwa/offline-questions";
import { cachedQuestionPaths, isOfflineDocument, watchConnectivity } from "@/lib/pwa/question-cache";
import { readOfflineQuestions, saveOfflineQuestions } from "@/lib/storage/offline-questions";
import { readSettings } from "@/lib/storage/settings";

export function RememberOfflineQuestion({ link }: { link: OfflineQuestionLink }) {
  useEffect(() => {
    if (!readSettings().recordHistory) return;
    saveOfflineQuestions([link], Date.now());
    const save = () => {
      if (!isOfflineDocument()) navigator.serviceWorker?.controller?.postMessage({type:"SAVE_QUESTION", path:link.href});
    };
    save();
    const unsubscribe = watchConnectivity(offline => { if (!offline) save(); });
    navigator.serviceWorker?.addEventListener("controllerchange", save);
    return () => {
      unsubscribe();
      navigator.serviceWorker?.removeEventListener("controllerchange", save);
    };
  }, [link]);
  return null;
}

// The cached document works without the Next router's network-only RSC request.
export function OfflineStudyLink({href, previous, children, className}: {
  href: string; previous?: boolean; children: ReactNode; className: string;
}) {
  const [offline, setOffline] = useState<string | null>(null);
  useEffect(() => {
    let generation = 0;
    function update() {
      const current = ++generation;
      if (!isOfflineDocument()) { setOffline(null); return; }
      setOffline("");
      const adjacent = [...readOfflineQuestions().values()].filter(row => row.href === href);
      void cachedQuestionPaths(adjacent).then(paths => {
        if (generation === current && paths.has(href)) setOffline(href);
      });
    }
    update();
    const unsubscribe = watchConnectivity(update);
    return () => {
      generation++;
      unsubscribe();
    };
  },[href]);
  if (offline === null) return <Link className={className} href={href} prefetch={false}>{children}</Link>;
  if (offline !== href) return previous ? null : <SiteAnchor className={className} href="/offline">保存した問題へ</SiteAnchor>;
  return <SiteAnchor className={className} href={href}>{children}</SiteAnchor>;
}
