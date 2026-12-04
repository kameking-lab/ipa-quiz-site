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
const FeedbackUnlock = dynamic(() => import("./FeedbackUnlock").then(m => m.FeedbackUnlock), { ssr: false });

export function PracticeLoading({ index = 0, total = 0 }: { index?: number; total?: number }) {
  // Quick loads (the usual case) show nothing; slower ones show the outline of
  // the question (skeleton) instead of a message, so nothing jumps on arrival.
  const [visible, setVisible] = useState(false);
  useEffect(() => { const timer = setTimeout(() => setVisible(true), 150); return () => clearTimeout(timer); }, []);
  return <div className="min-h-[100dvh]" role="status" aria-live="polite" aria-busy="true">
    <span className="sr-only">{total > 0 ? `${Math.min(index + 1, total)}問目 / ${total}問を読み込んでいます` : "問題を読み込んでいます"}</span>
    {visible && <QuestionSkeleton />}
  </div>;
}

/** Mounted only after the client receives a daily-limit response. */
export function PracticeDailyLimit({ resumeHref, exam, freeDaily = PLAN_OFFER.freeDaily, onUnlocked }: {
  resumeHref: string; exam?: string | null; freeDaily?: number; onUnlocked?: () => void;
}) {
  const free = Number.isFinite(freeDaily) && freeDaily > 0 ? freeDaily : PLAN_OFFER.freeDaily;
  const [snapshot] = useState(() => {
    const now = new Date();
    const today = jstDateString(now);
    const todayStart = Date.parse(`${today}T00:00:00+09:00`);
    const answers = latestAnswers(createHistoryStore().getAllEntries().filter(entry => entry.at >= todayStart), now.getTime());
    const correct = [...answers.values()].filter(answer => answer.correct).length;
    const examFullMonth = typeof document === "undefined" || !document.documentElement.hasAttribute("data-exam-end-legacy");
    const firstExamDate = firstCheckoutExamDate(now, examFullMonth);
    return {
      correct: free === PLAN_OFFER.freeDaily && answers.size === free && correct >= 5 ? correct : null,
      native: nativeClient(),
      examFullMonth,
      firstExamDate,
      planDate: readCheckoutExamPlan(firstExamDate, exam)?.examDate,
    };
  });
  const [officialDate, setOfficialDate] = useState<string | null | undefined>();
  const [examSignupsOpen, setExamSignupsOpen] = useState(false);
  const { correct, native, examFullMonth, firstExamDate, planDate } = snapshot;
  const date = planDate ?? (exam ? officialDate : null);
  useEffect(() => {
    if (native) return;
    const controller = new AbortController();
    void fetch("/api/billing/exam-signups", { signal: controller.signal, cache: "no-store" })
      .then(async response => {
        if (response.ok && (await response.json() as { open?: boolean }).open === true && !controller.signal.aborted)
          setExamSignupsOpen(true);
      }).catch(() => { /* Monthly renewal remains available. */ });
    return () => controller.abort();
  }, [native]);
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
  const measured = useRef(false);
  useEffect(() => {
    if (!cohort || measured.current) return;
    measured.current = true;
    sendFunnelEvent("free_limit_reached", cohort);
    sendConversion("offer_viewed");
    posthogCapture("practice_limit_viewed", { freeDaily: free, platform: native ? "ios" : "web", exam_date_known: !!date });
  }, [cohort, date, free, native]);

  if (!cohort) return <PracticeLoading />;

  const start = () => {
    if (!native) sendConversion("plan_clicked");
    sendFunnelEvent("paywall_plan_click", cohort);
    posthogCapture("practice_upgrade_clicked", { source: "daily_limit", platform: native ? "ios" : "web", exam_date_known: !!date });
    try { saveQuizReturn(window.sessionStorage, resumeHref); } catch { /* The link itself carries the return path. */ }
  };
  return <section aria-labelledby="practice-limit-title" className="p3-page p3-limit study-column space-y-3 pb-8">
    <div className="p3-landscape p3-hero min-h-[6.75rem]! grid-cols-[minmax(0,1fr)_4.75rem]! items-center! gap-2! overflow-hidden px-3! py-2! sm:grid-cols-[minmax(0,1fr)_5.5rem]! sm:px-4!">
      <div>
        <h2 id="practice-limit-title" className="text-lg font-bold sm:text-xl">
          {correct === null ? `今日の無料${free}問はここまで` : `${free}問中 ${correct}問正解`}
        </h2>
        {correct !== null && <p className="mt-1 text-sm">今日の無料分はここまで。</p>}
      </div>
      <P3Mascot exam="" />
    </div>
    <div className="p3-listed space-y-1 px-4 py-3">
      <MonthlyPrice compact />
      <p className="text-sm leading-5">
        {native ? "過去問を何問でも解けます。" : !examSignupsOpen ? "何問でも解けて、広告なし。" : date ? `${examDateLabel(date)}の試験まで、何問でも。広告なし。`
          : <>何問でも解けて、広告なし。<span className="inline-block max-w-full">試験日で自動終了もできます。</span></>}
      </p>
    </div>
    <DailyLimitActions free={free}>
      <MonthlyPlanLink returnTo={resumeHref} onClick={start} label="月額プランで続きを解く" fromLimit keepClickInApp />
    </DailyLimitActions>
    <DailyLimitConditions native={native} examFullMonth={examFullMonth && examSignupsOpen} />
    <FeedbackUnlock onUnlocked={onUnlocked ?? (() => window.location.reload())} />
  </section>;
}
