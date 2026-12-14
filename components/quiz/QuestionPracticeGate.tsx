"use client";
import { createContext, useEffect, useRef, useState, type ReactNode } from "react";
import { finishExplanationContinuation } from "@/lib/analytics/explanation-continuation";
import { fetchPracticeQuestion, PracticeRequestError } from "@/lib/billing/guest-client";
import { PAYWALLED_CLASS, PAYWALLED_SELECTOR } from "@/lib/billing/paywall";
import type { PracticeAccess } from "@/lib/billing/practice-contract";
import { ExplanationAccess } from "./ExplanationContinuation";
import { nativeClient } from "@/mobile/shared/contracts";
import { RememberOfflineQuestion } from "@/components/offline/RememberOfflineQuestion";
import type { OfflineQuestionLink } from "@/lib/pwa/offline-questions";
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
export function QuestionPracticeGate({
  id, exam, enabled, startsAt, paper, offlineLink, declarePaywall = false, reserveHeight = false, children,
}: {
  id: string;
  exam?: string;
  enabled: boolean;
  startsAt?: number;
  paper?: string;
  offlineLink?: OfflineQuestionLink;
  declarePaywall?: boolean;
  reserveHeight?: boolean;
  children: ReactNode;
}) {
  const [quota, setQuota] = useState<{ id: string; access: PracticeAccess } | null>(null);
  const managesQuota = enabled || startsAt !== undefined;
  const frame = useRef<HTMLDivElement>(null);
  const [blocked, setBlocked] = useState<{ id: string; height: number } | null>(null);
  const limitedHeight = managesQuota && blocked?.id === id ? blocked.height : null;
  const limited = limitedHeight !== null;
  const [attempt, setAttempt] = useState(0);
  const [resumeHref, setResumeHref] = useState("/");
  useEffect(() => {
    if (!nativeClient() && CRAWLER_UA.test(navigator.userAgent)) return;
    if (!managesQuota) {
      finishExplanationContinuation(id);
      return;
    }
    setResumeHref(window.location.pathname + window.location.search);
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    function checkQuota() {
      // Online native sessions already require a grant before the web cutoff.
      const delay = !enabled && startsAt !== undefined && !nativeClient() ? startsAt - Date.now() : 0;
      if (delay > 0) {
        finishExplanationContinuation(id);
        timer = setTimeout(checkQuota, Math.min(delay, 2_147_483_647));
        return;
      }
      fetchPracticeQuestion(id, false, controller.signal, paper)
        .then(({ access }) => {
          if (controller.signal.aborted) return;
          setQuota({ id, access });
          setBlocked(null);
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          setQuota(null);
          const denied = error instanceof PracticeRequestError && error.code === "daily_limit";
          finishExplanationContinuation(id, !denied);
          setBlocked(denied ? { id, height: frame.current?.getBoundingClientRect().height ?? 0 } : null);
        });
    }
    checkQuota();
    function refresh() { setAttempt(n => n + 1); }
    window.addEventListener("mobile:entitlement-changed", refresh);
    return () => { clearTimeout(timer); controller.abort(); window.removeEventListener("mobile:entitlement-changed", refresh); };
  }, [id, enabled, startsAt, managesQuota, paper, attempt]);
  useEffect(() => {
    if (managesQuota && quota?.id === id && !limited) finishExplanationContinuation(id);
  }, [managesQuota, id, quota, limited]);
  const content = <>
    {offlineLink && !limited && (!enabled || quota?.id === id) &&
      <RememberOfflineQuestion link={offlineLink} before={quota?.id === id ? undefined : startsAt} />}
    {declarePaywall && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: PAGE_PAYWALL_JSON_LD }} />}
    <div className={PAYWALLED_CLASS} hidden={limited}>
      <PracticeGateQuestion.Provider value={managesQuota ? id : null}>
        <ExplanationAccess.Provider value={managesQuota && quota?.id === id ? quota.access : null}>
          {children}
        </ExplanationAccess.Provider>
      </PracticeGateQuestion.Provider>
    </div>
    {limited && <div className={reserveHeight ? "sticky top-0" : undefined} role="region" aria-label="本日の無料演習の終了">
      <PracticeDailyLimit exam={exam} resumeHref={resumeHref} reserveViewport={!reserveHeight} onUnlocked={() => setAttempt(n => n + 1)} />
    </div>}
  </>;
  if (!reserveHeight || !managesQuota) return content;
  return <div ref={frame} className="flow-root min-h-svh print:min-h-0" style={limited ? { minHeight: limitedHeight } : undefined}>
    {content}
  </div>;
}
