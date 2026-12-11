"use client";
import { createContext, useEffect, useRef, useState, type ReactNode } from "react";
import { finishExplanationContinuation } from "@/lib/analytics/explanation-continuation";
import { fetchPracticeQuestion, PracticeRequestError } from "@/lib/billing/guest-client";
import { PAYWALLED_CLASS, PAYWALLED_SELECTOR } from "@/lib/billing/paywall";
import type { PracticeAccess } from "@/lib/billing/practice-contract";
import { ExplanationAccess } from "./ExplanationContinuation";
import { nativeClient } from "@/mobile/shared/contracts";
import { PracticeDailyLimit } from "./PracticeTransition";

export const PracticeGateQuestion = createContext<string | null>(null);

/** Search and preview crawlers read the full page (declared as paywalled content in JSON-LD). */
export const CRAWLER_UA = /bot|crawler|spider|slurp|crawl|bingpreview|mediapartners|google-inspectiontool|googleother|lighthouse|facebookexternalhit|embedly|preview/i;

// For pages whose own structured data does not describe the quota-limited part.
const PAGE_PAYWALL_JSON_LD = JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", isAccessibleForFree: false,
  hasPart: { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: PAYWALLED_SELECTOR } });

/**
 * Counts an individual question page toward the shared daily free 10 (same
 * endpoint, cookie and JST reset as the continuous quiz; a revisit of the same
 * question that day is free). The page is server-rendered in full; for a person
 * past the quota the question part is replaced by the limit screen. Any other
 * outcome (free gate off, paid, bonus, not a quota question, network error)
 * leaves the page as it is.
 */
export function QuestionPracticeGate({ id, exam, enabled, paper, declarePaywall = false, reserveHeight = false, children }: { id: string; exam?: string; enabled: boolean; paper?: string; declarePaywall?: boolean; reserveHeight?: boolean; children: ReactNode }) {
  const [quota, setQuota] = useState<{ id: string; access: PracticeAccess } | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [limitedHeight, setLimitedHeight] = useState<number | null>(null);
  const limited = limitedHeight !== null;
  const [attempt, setAttempt] = useState(0);
  const [resumeHref, setResumeHref] = useState("/");
  useEffect(() => {
    if (!nativeClient() && CRAWLER_UA.test(navigator.userAgent)) return;
    if (!enabled) {
      finishExplanationContinuation(id);
      return;
    }
    setResumeHref(window.location.pathname + window.location.search);
    const controller = new AbortController();
    fetchPracticeQuestion(id, false, controller.signal, paper)
      .then(({ access }) => {
        if (controller.signal.aborted) return;
        setQuota({ id, access });
        setLimitedHeight(null);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setQuota(null);
        const denied = error instanceof PracticeRequestError && error.code === "daily_limit";
        finishExplanationContinuation(id, !denied);
        setLimitedHeight(denied ? (frame.current?.getBoundingClientRect().height ?? 0) : null);
      });
    function refresh() { setAttempt(n => n + 1); }
    window.addEventListener("mobile:entitlement-changed", refresh);
    return () => { controller.abort(); window.removeEventListener("mobile:entitlement-changed", refresh); };
  }, [id, enabled, paper, attempt]);
  useEffect(() => {
    if (enabled && quota?.id === id && !limited) finishExplanationContinuation(id);
  }, [enabled, id, quota, limited]);
  const content = <>
    {declarePaywall && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: PAGE_PAYWALL_JSON_LD }} />}
    <div className={PAYWALLED_CLASS} hidden={limited}>
      <PracticeGateQuestion.Provider value={enabled ? id : null}>
        <ExplanationAccess.Provider value={enabled && quota?.id === id ? quota.access : null}>
          {children}
        </ExplanationAccess.Provider>
      </PracticeGateQuestion.Provider>
    </div>
    {limited && <div className={reserveHeight ? "sticky top-0" : undefined} role="region" aria-label="本日の無料演習の終了">
      <PracticeDailyLimit exam={exam} resumeHref={resumeHref} reserveViewport={!reserveHeight} onUnlocked={() => setAttempt(n => n + 1)} />
    </div>}
  </>;
  if (!reserveHeight || !enabled) return content;
  return <div ref={frame} className="flow-root min-h-svh print:min-h-0" style={limited ? { minHeight: limitedHeight } : undefined}>
    {content}
  </div>;
}
