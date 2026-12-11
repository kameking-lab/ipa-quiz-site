"use client";

import { DailyLimitActions, DailyLimitConditions, MonthlyPlanLink, MonthlyPrice } from "@/components/billing/MonthlyOffer";
import { P3Mascot } from "@/components/ui/P3Mascot";
import { QuestionSkeleton } from "./QuestionSkeleton";
import { saveQuizReturn } from "@/lib/billing/quiz-return";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { sendFunnelEvent } from "@/lib/billing/funnel-client";
import { useEffect, useRef, useState } from "react";
import { sendConversion } from "@/lib/billing/conversion-client";
import { posthogCapture } from "@/lib/posthog";
import { nativeClient } from "@/mobile/shared/contracts";
import { createHistoryStore } from "@/lib/storage/history";
import { jstDateString } from "@/lib/streak/core";
import { latestAnswers } from "@/lib/study-plan/pace";
import { examDateLabel, firstCheckoutExamDate } from "@/lib/billing/exam-end";
import { fetchPublishedExamDates, readCheckoutExamPlan } from "@/lib/billing/exam-end-client";
import dynamic from "next/dynamic";
import { FreePracticeReminder } from "./FreePracticeReminder";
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
export function PracticeDailyLimit({ resumeHref, exam, freeDaily = PLAN_OFFER.freeDaily, onUnlocked, reserveViewport = true }: {
  resumeHref: string; exam?: string | null; freeDaily?: number; onUnlocked?: () => void; reserveViewport?: boolean;
}) {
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
    return {
      now,
      correct: free === PLAN_OFFER.freeDaily && answers.size === free && correct >= 5 ? correct : null,
      native: nativeClient() || root?.classList.contains("native-app") === true,
      examFullMonth,
      firstExamDate,
      planDate: readCheckoutExamPlan(firstExamDate, exam)?.examDate,
    };
  });
  const [officialDate, setOfficialDate] = useState<string | null | undefined>();
  const [examSignupsOpen, setExamSignupsOpen] = useState<boolean | null>(null);
  const { now, correct, native, examFullMonth, firstExamDate, planDate } = snapshot;
  const date = planDate ?? (exam ? officialDate : null);
  useEffect(() => {
    if (native || !examFullMonth) return;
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
  }, [native, examFullMonth]);
  useEffect(() => {
    if (planDate || !exam) return;
    const controller = new AbortController();
    void fetchPublishedExamDates(exam, firstExamDate, controller.signal).then(sessions => {
      if (controller.signal.aborted) return;
      const dates = new Set(sessions.map(session => session.date));
      setOfficialDate(dates.size === 1 ? sessions[0].date : null);
    });
    return () => controller.abort();
  }, [exam, firstExamDate, planDate]);

  const cohort = date === undefined ? undefined : native
    ? date ? "ios_known" : "ios_unknown"
    : date ? "web_known" : "web_unknown";
  const signupReady = native || !examFullMonth || examSignupsOpen !== null;
  const measured = useRef(false);
  useEffect(() => {
    if (!cohort || !signupReady || measured.current) return;
    measured.current = true;
    sendFunnelEvent("free_limit_reached", cohort);
    sendConversion("offer_viewed");
    posthogCapture("practice_limit_viewed", { freeDaily: free, platform: native ? "ios" : "web", exam_date_known: !!date });
  }, [cohort, date, free, native, signupReady]);

  if (!cohort || !signupReady) return <PracticeLoading reserveViewport={reserveViewport} />;

  const start = () => {
    if (!native) sendConversion("plan_clicked");
    sendFunnelEvent("paywall_plan_click", cohort);
    posthogCapture("practice_upgrade_clicked", { source: "daily_limit", platform: native ? "ios" : "web", exam_date_known: !!date });
    try { saveQuizReturn(window.sessionStorage, resumeHref); } catch { /* The link itself carries the return path. */ }
  };
  return <section data-native-banner-exclude aria-labelledby="practice-limit-title" className="p3-page p3-limit study-column space-y-3 pb-8">
    <div className="p3-landscape p3-hero min-h-[6.75rem]! grid-cols-[minmax(0,1fr)_4.75rem]! items-start! gap-2! overflow-hidden px-3! py-2! sm:grid-cols-[minmax(0,1fr)_5.5rem]! sm:px-4!">
      <div className="pt-2">
        <h2 id="practice-limit-title" className="text-lg leading-snug font-bold sm:text-xl">
          {correct === null ? `今日の無料${free}問はここまで` : `${free}問中 ${correct}問正解`}
        </h2>
        {correct !== null && <p className="mt-0.5 text-sm leading-5 font-medium">今日の無料分はここまで。</p>}
      </div>
      <P3Mascot exam="" />
    </div>
    <div className="p3-listed space-y-1 px-4 py-3">
      <MonthlyPrice compact />
      <div className="text-sm leading-5">
        <p>何問でも解けて、広告なし。</p>
        {!native && examSignupsOpen && date && <p>{examDateLabel(date)}の試験後に自動終了できます。</p>}
      </div>
    </div>
    <DailyLimitActions free={free}>
      <MonthlyPlanLink returnTo={resumeHref} onClick={start} label="月額プランで続きを解く" fromLimit keepClickInApp />
    </DailyLimitActions>
    <DailyLimitConditions native={native} examFullMonth={examFullMonth && examSignupsOpen === true} examDate={date} quotedAt={now} />
    {free === 10 && <FreePracticeReminder />}
    <FeedbackUnlock onUnlocked={onUnlocked ?? (() => window.location.reload())} />
  </section>;
}
