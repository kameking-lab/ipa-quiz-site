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
import { loadPlanCatalog, paceAttempts } from "@/lib/study-plan/client";
import { practiceExam } from "@/lib/billing/practice-exam";
import { EXAM_LABELS } from "@/lib/utils";
import { findQualificationHub } from "@/lib/exam-qualification-hubs";
import { jstDateString } from "@/lib/streak/core";
import { dayNumber, latestAnswers } from "@/lib/study-plan/pace";
import { examDateLabel, firstCheckoutExamDate } from "@/lib/billing/exam-end";
import { fetchPublishedExamDates, readCheckoutExamPlan } from "@/lib/billing/exam-end-client";
import dynamic from "next/dynamic";
import { FreePracticeReminder } from "./FreePracticeReminder";
const FeedbackUnlock = dynamic(() => import("./FeedbackUnlock").then(m => m.FeedbackUnlock), { ssr: false });

export function PracticeLoading({ index = 0, total = 0, showSkeleton = true }: {
  index?: number; total?: number; showSkeleton?: boolean;
}) {
  // Quick loads (the usual case) show nothing; slower ones show the outline of
  // the question (skeleton) instead of a message, so nothing jumps on arrival.
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!showSkeleton) return;
    const timer = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(timer);
  }, [showSkeleton]);
  return <div className="min-h-[100dvh]" role="status" aria-live="polite" aria-busy="true">
    <span className="sr-only">{total > 0 ? `${Math.min(index + 1, total)}問目 / ${total}問を読み込んでいます` : "問題を読み込んでいます"}</span>
    {showSkeleton && visible && <QuestionSkeleton />}
  </div>;
}

interface LimitOfferProps {
  resumeHref: string;
  exam?: string | null;
  freeDaily?: number;
  onUnlocked?: () => void;
  sessionRemaining?: number;
}

/** Mounted only after the client receives a daily-limit response. */
export function PracticeDailyLimit(props: LimitOfferProps) {
  return <LimitOffer key={props.exam} {...props} />;
}

function LimitOffer({ resumeHref, exam, freeDaily = PLAN_OFFER.freeDaily, onUnlocked, sessionRemaining }: LimitOfferProps) {
  const free = Number.isFinite(freeDaily) && freeDaily > 0 ? freeDaily : PLAN_OFFER.freeDaily;
  const [snapshot] = useState(() => {
    const now = new Date();
    const today = jstDateString(now);
    const todayStart = Date.parse(`${today}T00:00:00+09:00`);
    const answers = latestAnswers(paceAttempts(), now.getTime());
    const todayAnswers = [...answers.values()].filter(answer => answer.at >= todayStart);
    const name = exam && (Object.hasOwn(EXAM_LABELS, exam) ? EXAM_LABELS[exam] : findQualificationHub(exam)?.name);
    const root = typeof document === "undefined" ? undefined : document.documentElement;
    const examFullMonth = !root?.hasAttribute("data-exam-end-legacy");
    const firstExamDate = firstCheckoutExamDate(now, examFullMonth);
    return {
      now,
      name, answers, todayAnswers,
      native: nativeClient() || root?.classList.contains("native-app") === true,
      examFullMonth,
      firstExamDate,
      planDate: exam ? readCheckoutExamPlan(firstExamDate, exam)?.examDate : null,
    };
  });
  const [officialDate, setOfficialDate] = useState<string | null>(null);
  const [examSignupsOpen, setExamSignupsOpen] = useState(false);
  const { now, name, answers, todayAnswers, native, examFullMonth, firstExamDate, planDate } = snapshot;
  const [catalog, setCatalog] = useState<Set<string> | null>(null);
  useEffect(() => {
    if (!exam || !name) return;
    const controller = new AbortController();
    // Only the public catalog is fetched. Answer history stays on this device.
    void loadPlanCatalog(exam, controller.signal).then(questions => {
      if (controller.signal.aborted || !questions.length || questions.some(q => q.exam !== exam || !q.id)) return;
      setCatalog(new Set(questions.map(q => q.id)));
    }).catch(() => { /* Keep the current session count when offline. */ });
    return () => controller.abort();
  }, [exam, name]);
  const scored = todayAnswers.filter(answer => catalog ? catalog.has(answer.id) : name && practiceExam(answer.id) === exam);
  const correct = scored.filter(answer => answer.correct).length;
  const answered = catalog && [...catalog].filter(id => answers.has(id)).length;
  const date = planDate ?? officialDate;
  let progress = sessionRemaining ? `この演習はあと${sessionRemaining}問` : "続きから演習できます";
  if (catalog && answered !== null) {
    const remaining = catalog.size - answered;
    if (!answered) progress = `演習できる問題 ${catalog.size.toLocaleString("ja-JP")}問`;
    else progress = remaining ? `未回答はあと${remaining.toLocaleString("ja-JP")}問` : "復習でもう一度解けます";
  }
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
      const dates = new Set(sessions.map(session => session.date).filter(d => dayNumber(d) !== null));
      setOfficialDate(dates.size === 1 ? [...dates][0] : null);
    });
    return () => controller.abort();
  }, [exam, firstExamDate, planDate]);

  // The first impression is immediate. A published date may arrive before the click.
  const cohort = native ? planDate ? "ios_known" : "ios_unknown" : planDate ? "web_known" : "web_unknown";
  const measured = useRef(false);
  useEffect(() => {
    if (measured.current) return;
    measured.current = true;
    sendFunnelEvent("free_limit_reached", cohort);
    sendConversion("offer_viewed");
    posthogCapture("practice_limit_viewed", { freeDaily: free, platform: native ? "ios" : "web", exam_date_known: !!planDate });
  }, [cohort, free, native, planDate]);

  const start = () => {
    if (!native) sendConversion("plan_clicked");
    sendFunnelEvent("paywall_plan_click", native ? date ? "ios_known" : "ios_unknown" : date ? "web_known" : "web_unknown");
    posthogCapture("practice_upgrade_clicked", { source: "daily_limit", platform: native ? "ios" : "web",
      exam_date_known_at_view: !!planDate, exam_date_known: !!date });
    try { saveQuizReturn(window.sessionStorage, resumeHref); } catch { /* The link itself carries the return path. */ }
  };
  return <section data-native-banner-exclude aria-labelledby="practice-limit-title"
    className="p3-page p3-limit study-column space-y-4 pb-8 sm:pt-4 dark:[&_.p3-hero]:text-white!
      [&_.p3-listed]:p-4 sm:[&_.p3-listed]:p-5 [&_.p3-listed_p]:text-base [&_.p3-listed_p]:text-balance">
    <div className="p3-landscape p3-hero min-h-[6.75rem]! grid-cols-[minmax(0,1fr)_4.75rem]! items-start! gap-2! overflow-hidden px-3! py-2! sm:grid-cols-[minmax(0,1fr)_5.5rem]! sm:px-4!">
      <div className="space-y-1 py-1">
        {name && <p className="text-sm font-semibold">{name}</p>}
        <h2 id="practice-limit-title" className="text-lg leading-snug font-bold sm:text-xl">
          今日の無料{free}問はここまで
        </h2>
        {scored.length > 0 && <p className="text-sm tabular-nums">
          {scored.length}問中{correct}問正解 · 正答率{Math.round(100 * correct / scored.length)}%
        </p>}
      </div>
      <P3Mascot exam={name && exam ? exam : ""} />
    </div>
    <div className="p3-listed space-y-2 px-4 py-3">
      {name && <div className="flex min-h-5 flex-wrap justify-between gap-x-2 text-sm font-semibold">
        <span>{progress}</span>
        {date && <time dateTime={date}>{planDate ? "受験日" : "公式試験日"} {examDateLabel(date)}</time>}
      </div>}
      <MonthlyPrice compact />
      <div className="space-y-1 text-sm leading-5">
        <p className="font-semibold">何問でも解けて、広告なし。</p>
        <p>解説を読んで、わからない選択肢はAIに質問できます。</p>
      </div>
    </div>
    <DailyLimitActions free={free}>
      <MonthlyPlanLink returnTo={resumeHref} onClick={start} label="月額プランで続きを解く" fromLimit keepClickInApp />
    </DailyLimitActions>
    <DailyLimitConditions native={native} examFullMonth={examFullMonth && examSignupsOpen} examDate={date} quotedAt={now} />
    {free === 10 && <FreePracticeReminder />}
    <FeedbackUnlock onUnlocked={onUnlocked ?? (() => window.location.reload())} />
  </section>;
}
