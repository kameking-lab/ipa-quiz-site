"use client";

import { DailyLimitActions, DailyLimitConditions, MonthlyPlanLink, MonthlyPrice, MonthlyTrialSummary } from "@/components/billing/MonthlyOffer";
import { useAccountStatus } from "@/components/account/AccountNavigation";
import { QrCode } from "lucide-react";
import { P3Mascot } from "@/components/ui/P3Mascot";
import { QuestionSkeleton } from "./QuestionSkeleton";
import { planStartHref, saveQuizReturn } from "@/lib/billing/quiz-return";
import { createTrialCheckoutHref } from "@/lib/billing/trial-checkout-client";
import { SiteAnchor } from "@/components/navigation/SiteLink";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { sendFunnelEvent } from "@/lib/billing/funnel-client";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { sendConversion } from "@/lib/billing/conversion-client";
import { posthogCapture } from "@/lib/posthog";
import { nativeClient } from "@/mobile/shared/contracts";
import { createHistoryStore } from "@/lib/storage/history";
import { useJapanDate } from "@/hooks/useJapanDate";
import { jstDateString } from "@/lib/streak/core";
import { latestAnswers } from "@/lib/study-plan/pace";
import { examDateLabel, firstCheckoutExamDate, publishedExamSessions } from "@/lib/billing/exam-end";
import { fetchExamSessions, readCheckoutExamPlan } from "@/lib/billing/exam-end-client";
import dynamic from "next/dynamic";
import { trackPaywall } from "@/lib/analytics/paywall-client";
import { LIMIT_DEFAULT_PLAN, PAYWALL_ACTIONS, PRACTICE_PAYWALL_VERSION } from "@/lib/billing/paywall";
import { paywallDevice, paywallQrHref } from "@/lib/billing/paywall-handoff";
import { APP_STORE } from "@/lib/app-store";
import { hasRegionalSchedule, paywallCountdown } from "@/lib/billing/paywall-countdown";
import type { ExamScheduleSession } from "@/lib/study-plan/schedule";
import { FreePracticeReminder } from "./FreePracticeReminder";
const PaywallQr = dynamic(() => import("@/components/billing/PaywallQr").then(m => m.PaywallQr), { ssr: false });
const FeedbackUnlock = dynamic(() => import("./FeedbackUnlock").then(m => m.FeedbackUnlock), { ssr: false });

export function PracticeLoading({ index = 0, total = 0, showSkeleton = true, reserveViewport = true }: {
  index?: number; total?: number; showSkeleton?: boolean; reserveViewport?: boolean;
}) {
  // Quick loads (the usual case) show nothing; slower ones show the outline of
  // the question (skeleton) instead of a message, so nothing jumps on arrival.
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!showSkeleton) return;
    const timer = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(timer);
  }, [showSkeleton]);
  return <div className={reserveViewport ? "min-h-[100dvh]" : undefined} role="status" aria-live="polite" aria-busy="true">
    <span className="sr-only">{total > 0 ? `${Math.min(index + 1, total)}問目 / ${total}問を読み込んでいます` : "問題を読み込んでいます"}</span>
    {showSkeleton && visible && <QuestionSkeleton />}
  </div>;
}

/** Mounted only after the client receives a daily-limit response. */
interface DailyLimitProps {
  resumeHref: string;
  exam?: string | null;
  freeDaily?: number;
  onUnlocked?: () => void;
  reserveViewport?: boolean;
  allowFeedback?: boolean;
  feedbackResumeHref?: string;
  children?: ReactNode;
}

export function PracticeDailyLimit(props: DailyLimitProps) {
  return <DailyLimitOffer key={props.exam} {...props} />;
}

function DailyLimitOffer({ resumeHref, exam, freeDaily = PLAN_OFFER.freeDaily, onUnlocked, reserveViewport = true, allowFeedback = true, feedbackResumeHref, children }: DailyLimitProps) {
  const free = Number.isFinite(freeDaily) && freeDaily > 0 ? freeDaily : PLAN_OFFER.freeDaily;
  const [snapshot] = useState(() => {
    const now = new Date();
    const today = jstDateString(now);
    const todayStart = Date.parse(`${today}T00:00:00+09:00`);
    const answers = latestAnswers(createHistoryStore().getAllEntries().filter(entry => entry.at >= todayStart), now.getTime());
    const correct = [...answers.values()].filter(answer => answer.correct).length;
    const root = typeof document === "undefined" ? undefined : document.documentElement;
    const examFullMonth = !root?.hasAttribute("data-exam-end-legacy");
    const firstExamDate = firstCheckoutExamDate(now, examFullMonth);
    const checkoutPlanDate = readCheckoutExamPlan(firstExamDate, exam)?.examDate;
    return {
      now,
      today,
      checkoutPlanDate,
      correct: free === PLAN_OFFER.freeDaily && answers.size === free && correct >= 5 ? correct : null,
      native: nativeClient() || root?.classList.contains("native-app") === true,
      examFullMonth,
      firstExamDate,
      planDate: today === firstExamDate ? checkoutPlanDate : readCheckoutExamPlan(today, exam)?.examDate,
    };
  });
  const [qrOpen, setQrOpen] = useState(false);
  const [sessions, setSessions] = useState<ExamScheduleSession[]>();
  const [examSignupsOpen, setExamSignupsOpen] = useState<boolean | null>(null);
  const { now, today, correct, native, examFullMonth, firstExamDate, planDate, checkoutPlanDate } = snapshot;
  const published = sessions && publishedExamSessions(sessions, firstExamDate, exam ?? undefined);
  const officialDate = published && (!hasRegionalSchedule(exam, sessions ?? []) && new Set(published.map(session => session.date)).size === 1 ? published[0].date : null);
  const checkoutDate = checkoutPlanDate ?? (exam ? officialDate : null);
  const accountStatus = useAccountStatus(!native);
  const [accountTrial, setAccountTrial] = useState<"available" | "unavailable" | "unknown">("unknown");
  const trial = accountStatus === "unauthenticated" ? "available" : accountStatus === "authenticated" ? accountTrial : "unknown";
  const startTrial = !native && trial === "available";
  useEffect(() => {
    setAccountTrial("unknown");
    if (native || accountStatus !== "authenticated") return;
    const controller = new AbortController();
    void fetch("/api/billing/status", { cache: "no-store", signal: controller.signal })
      .then(async response => {
        if (!response.ok) return;
        const { trialDays } = await response.json() as { trialDays?: unknown };
        if (!controller.signal.aborted && (trialDays === 0 || trialDays === PLAN_OFFER.trialDays))
          setAccountTrial(trialDays === 0 ? "unavailable" : "available");
      })
      .catch(() => {});
    return () => controller.abort();
  }, [native, accountStatus]);
  const currentDay = useJapanDate();
  const countdown = paywallCountdown(exam, currentDay ?? today, planDate, sessions);
  const device = typeof navigator === "undefined" ? null : paywallDevice(navigator, native);
  useEffect(() => {
    if (native) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      setExamSignupsOpen(false);
      controller.abort();
    }, 3000);
    void fetch("/api/billing/exam-signups", { signal: controller.signal, cache: "no-store" })
      .then(async response => response.ok && (await response.json() as { open?: boolean }).open === true)
      .catch(() => false)
      .then(open => {
        clearTimeout(timeout);
        if (!controller.signal.aborted) setExamSignupsOpen(open);
      });
    return () => { clearTimeout(timeout); controller.abort(); };
  }, [native]);
  useEffect(() => {
    if (!exam || checkoutPlanDate) return;
    const controller = new AbortController();
    void fetchExamSessions(exam, controller.signal).then(result => {
      if (!controller.signal.aborted) setSessions(result);
    });
    return () => controller.abort();
  }, [exam, checkoutPlanDate]);

  const cohort = checkoutDate === undefined ? undefined : native
    ? checkoutDate ? "ios_known" : "ios_unknown"
    : checkoutDate ? "web_known" : "web_unknown";
  const signupReady = native || !examFullMonth || examSignupsOpen !== null;
  const measured = useRef(false);
  useEffect(() => {
    if (!cohort || !signupReady || measured.current) return;
    measured.current = true;
    sendFunnelEvent("free_limit_reached", cohort);
    sendConversion("offer_viewed");
    trackPaywall("view", native, exam);
    posthogCapture("practice_limit_viewed", {
      freeDaily: free, platform: native ? "ios" : "web", exam_date_known: !!checkoutDate, paywall_version: PRACTICE_PAYWALL_VERSION,
      ...(!native ? { default_plan: LIMIT_DEFAULT_PLAN } : {}),
    });
  }, [cohort, checkoutDate, exam, free, native, signupReady]);

  if (!cohort || !signupReady) return <PracticeLoading reserveViewport={reserveViewport} />;

  function trackAction(event: MouseEvent<HTMLElement>) {
    const label = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-paywall-action]")?.dataset.paywallAction : null;
    const action = PAYWALL_ACTIONS.find(name => name === label);
    if (!action) return;
    trackPaywall(action, native, exam);
  }
  const start = () => {
    if (!native) sendConversion("plan_clicked");
    sendFunnelEvent("paywall_plan_click", cohort);
    posthogCapture("practice_upgrade_clicked", {
      source: "daily_limit", platform: native ? "ios" : "web", exam_date_known: !!checkoutDate, paywall_version: PRACTICE_PAYWALL_VERSION,
      ...(!native ? { default_plan: LIMIT_DEFAULT_PLAN } : {}),
    });
    try { saveQuizReturn(window.sessionStorage, resumeHref); } catch { /* The link itself carries the return path. */ }
  };
  function startMonthly(event: MouseEvent<HTMLAnchorElement>) {
    start();
    if (!startTrial || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const fallback = event.currentTarget.href;
    void createTrialCheckoutHref(resumeHref, PRACTICE_PAYWALL_VERSION).then(href => window.location.assign(href ?? fallback));
  }
  return <section onClickCapture={trackAction} data-native-banner-exclude aria-labelledby="practice-limit-title" className="p3-page p3-limit study-column space-y-3 pb-8">
    <div className="p3-landscape p3-hero min-h-[6.75rem]! grid-cols-[minmax(0,1fr)_4.75rem]! items-start! gap-2! overflow-hidden px-3! py-2! sm:grid-cols-[minmax(0,1fr)_5.5rem]! sm:px-4!">
      <div className="pt-2">
        <h2 id="practice-limit-title" className="text-lg leading-snug font-bold sm:text-xl">
          {native ? `今日の無料${free}問はここまで` : trial === "available"
            ? `${PLAN_OFFER.trialDays}日間無料で続きを解く` : "毎月更新で続きを解く"}
        </h2>
        {!native && <p className="mt-0.5 text-sm leading-5 font-medium">今日の無料{free}問はここまで</p>}
        {correct !== null && <p className="text-sm">{free}問中 {correct}問正解</p>}
        {countdown && <p className="text-sm font-semibold">
          {countdown.days === 0 ? "試験は今日です" : `試験日まであと${countdown.days}日`}
        </p>}
      </div>
      <P3Mascot exam="" />
    </div>
    <div className="p3-listed space-y-1 px-4 py-3">
      {native && <MonthlyPrice compact />}
      <div id={native ? undefined : "daily-limit-summary"} className="space-y-1 text-sm leading-5">
        <p className="font-semibold">何問でも解けて、広告なし。</p>
        {!native && <MonthlyTrialSummary trial={trial} />}
        {!native && device === "desktop" && <p>このPCで申し込めます。</p>}
        {startTrial && accountStatus === "unauthenticated" && <p>ログイン後に決済画面へ進みます。</p>}
      </div>
    </div>
    <DailyLimitActions free={free}>
      <MonthlyPlanLink returnTo={resumeHref} onClick={startMonthly} label={native ? "月額プランで続きを解く" : startTrial ? `${PLAN_OFFER.trialDays}日間無料で始める` : "毎月更新の申込へ"}
        startTrial={startTrial}
        describedBy={native ? undefined : "daily-limit-summary monthly-terms"} limitSource={PRACTICE_PAYWALL_VERSION} keepClickInApp />
    </DailyLimitActions>
    {!native && examSignupsOpen === true && <SiteAnchor href={planStartHref(resumeHref, PRACTICE_PAYWALL_VERSION, { intent: "exam" })}
      data-paywall-action="upgrade" onClick={start} className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">
      {checkoutDate ? `${examDateLabel(checkoutDate)}の試験後に自動終了するプランを見る` : "試験後に自動終了するプランを見る"}
    </SiteAnchor>}
    <DailyLimitConditions showTrial={trial === "available"} native={native} examFullMonth={examFullMonth && examSignupsOpen === true} examDate={checkoutDate} quotedAt={now} />
    {device === "desktop" && <div className="rounded-xl border border-border px-4">
      <button type="button" aria-expanded={qrOpen} aria-controls="paywall-qr" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4"
        data-paywall-action={qrOpen ? "hide_qr" : "show_qr"} onClick={() => setQrOpen(!qrOpen)}>
        <QrCode className="size-4" aria-hidden="true" />スマホで続ける
      </button>
      <div id="paywall-qr" hidden={!qrOpen} className="pb-3">
        {qrOpen && <>
          <p className="mb-2 text-xs text-muted-foreground">スマホのカメラで読み取ると、学習ページを開けます。</p>
          <PaywallQr href={paywallQrHref(location.origin, resumeHref, exam)} />
        </>}
      </div>
    </div>}
    {device === "iphone" && <div className="text-sm">
      <a href={APP_STORE.url} className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
        data-paywall-action="app_store">アプリで続ける</a>
      <p className="text-xs text-muted-foreground">App Storeの月額プランは購入時から課金されます。</p>
    </div>}
    {free === PLAN_OFFER.freeDaily && <FreePracticeReminder />}
    {allowFeedback && <FeedbackUnlock resumeHref={feedbackResumeHref ?? resumeHref} onUnlocked={onUnlocked ?? (() => window.location.reload())} />}
    {children}
  </section>;
}
