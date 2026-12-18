"use client";

import { DailyLimitActions, DailyLimitConditions, MonthlyHero, MonthlyPlanLink, MonthlyPrice, MonthlyTrialSummary } from "@/components/billing/MonthlyOffer";
import { useAccountStatus } from "@/components/account/AccountNavigation";
import { QrCode } from "lucide-react";
import { billingCard, billingSurface, billingTitle } from "@/components/billing/billingStyles";
import { P3Mascot } from "@/components/ui/P3Mascot";
import { QuestionSkeleton } from "./QuestionSkeleton";
import { saveQuizReturn } from "@/lib/billing/quiz-return";
import { createTrialCheckoutHref } from "@/lib/billing/trial-checkout-client";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { sendFunnelEvent } from "@/lib/billing/funnel-client";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { sendConversion } from "@/lib/billing/conversion-client";
import { posthogCapture } from "@/lib/posthog";
import { nativeClient } from "@/mobile/shared/contracts";
import { loadPlanCatalog, paceAttempts } from "@/lib/study-plan/client";
import { practiceExam } from "@/lib/billing/practice-exam";
import { EXAM_LABELS } from "@/lib/utils";
import { findQualificationHub } from "@/lib/exam-qualification-hubs";
import { useJapanDate } from "@/hooks/useJapanDate";
import { jstDateString } from "@/lib/streak/core";
import { latestAnswers } from "@/lib/study-plan/pace";
import { examDateLabel, examEndTimestamp, firstCheckoutExamDate, fullMonthExamFixedDates, publishedExamSessions } from "@/lib/billing/exam-end";
import { fetchExamSessions, readCheckoutExamPlan } from "@/lib/billing/exam-end-client";
import dynamic from "next/dynamic";
import { trackPaywall } from "@/lib/analytics/paywall-client";
import { LIMIT_DEFAULT_PLAN, PAYWALL_ACTIONS, PRACTICE_PAYWALL_VERSION, type PaywallPlan } from "@/lib/billing/paywall";
import { paywallDevice, paywallQrHref } from "@/lib/billing/paywall-handoff";
import { APP_STORE } from "@/lib/app-store";
import { hasRegionalSchedule, paywallCountdown } from "@/lib/billing/paywall-countdown";
import { dateCountdown } from "@/lib/study-plan/countdown";
import type { ExamScheduleSession } from "@/lib/study-plan/schedule";
import { FreePracticeReminder } from "./FreePracticeReminder";
const EXAM_FIRST_DAYS = 120;
const PAYWALL_PLANS = ["exam", "trial", "monthly", "choose"] as const satisfies readonly PaywallPlan[];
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
  sessionRemaining?: number;
  onUnlocked?: () => void;
  reserveViewport?: boolean;
  allowFeedback?: boolean;
  feedbackResumeHref?: string;
  children?: ReactNode;
}

export function PracticeDailyLimit(props: DailyLimitProps) {
  return <DailyLimitOffer key={props.exam} {...props} />;
}

function DailyLimitOffer({ resumeHref, exam, freeDaily = PLAN_OFFER.freeDaily, onUnlocked, sessionRemaining, allowFeedback = true, feedbackResumeHref, children }: DailyLimitProps) {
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
    const checkoutPlanDate = exam ? readCheckoutExamPlan(firstExamDate, exam)?.examDate : undefined;
    return {
      now,
      today,
      checkoutPlanDate,
      name, answers, todayAnswers,
      native: nativeClient() || root?.classList.contains("native-app") === true,
      examFullMonth,
      firstExamDate,
      planDate: !exam || today === firstExamDate ? checkoutPlanDate : readCheckoutExamPlan(today, exam)?.examDate,
    };
  });
  const [qrOpen, setQrOpen] = useState(false);
  const [sessions, setSessions] = useState<ExamScheduleSession[]>();
  const [examSignupsOpen, setExamSignupsOpen] = useState<boolean | null>(null);
  const { now, today, name, answers, todayAnswers, native, examFullMonth, firstExamDate, planDate, checkoutPlanDate } = snapshot;
  const published = sessions && publishedExamSessions(sessions, firstExamDate, exam ?? undefined);
  const officialDate = published && (!hasRegionalSchedule(exam, sessions ?? []) && new Set(published.map(session => session.date)).size === 1 ? published[0].date : null);
  const checkoutDate = checkoutPlanDate ?? (exam ? officialDate : null);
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
  const date = checkoutDate;
  const loadingSchedule = !!exam && !checkoutPlanDate && sessions === undefined;
  let progress = sessionRemaining ? `この演習はあと${sessionRemaining}問` : "続きから演習できます";
  if (catalog && answered !== null) {
    const remaining = catalog.size - answered;
    if (!answered) progress = `演習できる問題 ${catalog.size.toLocaleString("ja-JP")}問`;
    else progress = remaining ? `未回答はあと${remaining.toLocaleString("ja-JP")}問` : "復習でもう一度解けます";
  }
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
  // Two plans side by side. A known exam date, or an exam within EXAM_FIRST_DAYS, puts the exam-end plan first.
  const offerExam = !native && examSignupsOpen !== false;
  const examDays = dateCountdown(checkoutDate, currentDay ?? today)?.days;
  const examFirst = !!checkoutPlanDate || (examDays !== undefined && examDays <= EXAM_FIRST_DAYS) || !!countdown;
  const plans: PaywallPlan[] = native ? ["choose"]
    : [...(offerExam ? ["exam" as const] : []), startTrial ? "trial" as const : "choose" as const]
      .sort((a, b) => examFirst ? 0 : (a === "exam" ? 1 : 0) - (b === "exam" ? 1 : 0));
  const firstPlan = plans[0];
  // The exam-end plan always states what is paid and how it ends: once if the exam
  // ends within the first paid month, otherwise every month until the exam.
  const examEnd = examFullMonth && checkoutDate ? examEndTimestamp(checkoutDate, now, true) : null;
  const singleCharge = examEnd !== null && fullMonthExamFixedDates(now.getTime() / 1000, examEnd, PLAN_OFFER.priceYen)?.renewal === null;
  const examTerms = `${singleCharge ? "" : "月"}${PLAN_OFFER.priceYen.toLocaleString("ja-JP")}円・試験後に自動終了`;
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

  // The first impression is immediate. A published date may arrive before the click.
  const cohort = native ? checkoutPlanDate ? "ios_known" : "ios_unknown" : checkoutPlanDate ? "web_known" : "web_unknown";
  const measured = useRef(false);
  useEffect(() => {
    if (measured.current) return;
    measured.current = true;
    sendFunnelEvent("free_limit_reached", cohort);
    sendConversion("offer_viewed");
    trackPaywall("view", native, exam);
    posthogCapture("practice_limit_viewed", {
      freeDaily: free, platform: native ? "ios" : "web", exam_date_known: !!checkoutPlanDate, paywall_version: PRACTICE_PAYWALL_VERSION,
      ...(!native ? { default_plan: LIMIT_DEFAULT_PLAN } : {}),
    });
  }, [cohort, checkoutPlanDate, exam, free, native]);

  function trackAction(event: MouseEvent<HTMLElement>) {
    const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-paywall-action]") : null;
    const action = PAYWALL_ACTIONS.find(name => name === target?.dataset.paywallAction);
    if (!action) return;
    const plan = PAYWALL_PLANS.find(name => name === target?.dataset.paywallPlan);
    trackPaywall(action, native, exam, plan ? { plan } : {});
  }
  const start = (plan: PaywallPlan) => {
    if (!native) sendConversion("plan_clicked");
    sendFunnelEvent("paywall_plan_click", cohort);
    posthogCapture("practice_upgrade_clicked", {
      source: "daily_limit", platform: native ? "ios" : "web", exam_date_known_at_view: !!checkoutPlanDate, exam_date_known: !!checkoutDate, paywall_version: PRACTICE_PAYWALL_VERSION,
      ...(!native ? { default_plan: LIMIT_DEFAULT_PLAN, plan, first_plan: firstPlan } : {}),
    });
    try { saveQuizReturn(window.sessionStorage, resumeHref); } catch { /* The link itself carries the return path. */ }
  };
  function startMonthly(event: MouseEvent<HTMLAnchorElement>) {
    start("trial");
    if (!startTrial || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const fallback = event.currentTarget.href;
    void createTrialCheckoutHref(resumeHref, PRACTICE_PAYWALL_VERSION).then(href => window.location.assign(href ?? fallback));
  }
  return <section onClickCapture={trackAction} data-native-banner-exclude aria-labelledby="practice-limit-title"
    className={`p3-page p3-limit study-column space-y-4 pt-4 pb-8 sm:pt-8 ${billingSurface}`}>
    <div className={billingCard}>
      <MonthlyHero mascot={<P3Mascot exam={name && exam ? exam : ""} />}>
        {name && <p className="text-[13px] font-semibold text-white/85">{name}</p>}
        <h2 id="practice-limit-title" className={billingTitle}>
          今日の無料{free}問はここまで
        </h2>
        {scored.length > 0 && <p className="text-[13px] font-semibold sm:text-base">
          {scored.length}問中{correct}問正解 · 正答率{Math.round(100 * correct / scored.length)}%
        </p>}
        {countdown && <p className="text-sm font-semibold">
          {countdown.days === 0 ? "試験は今日です" : `試験日まであと${countdown.days}日`}
        </p>}
      </MonthlyHero>
      <div className="space-y-3 px-4 pt-4 pb-2 sm:px-7 sm:pt-5">
        {name && <div role="status" aria-busy={loadingSchedule} className="flex min-h-5 flex-wrap items-center justify-between gap-x-2 text-[13px] font-semibold text-muted-foreground max-[360px]:min-h-[2lh]">
          <span>{progress}</span>
          {date && <time dateTime={date}>{planDate ? "受験日" : "公式試験日"} {examDateLabel(date)}</time>}
        </div>}
        <div id="daily-limit-summary" className="space-y-1">
          <MonthlyPrice compact />
          <p className="text-lg font-bold">何問でも解けて、広告なし。</p>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground max-sm:hidden">解説を読んで、わからない選択肢はAIに質問できます。</p>
          {/* The trial button states its own terms; keep the summary only where no button does. */}
          {!native && !plans.includes("trial") && <MonthlyTrialSummary trial={trial} />}
          {!native && device === "desktop" && <p>このPCで申し込めます。</p>}
        </div>
        <DailyLimitActions free={free}>
          {plans.map((plan, index) => plan === "exam"
            ? <MonthlyPlanLink key={plan} returnTo={resumeHref} onClick={() => start("exam")} intent="exam" examDate={checkoutDate} plan="exam" outline={index > 0}
              label={checkoutDate ? `${examDateLabel(checkoutDate)}の試験日まで使う` : "試験日まで使う"} describedBy="daily-limit-summary monthly-terms"
              limitSource={PRACTICE_PAYWALL_VERSION} keepClickInApp>
              <span className="text-[13px] font-medium opacity-90">{examTerms}</span>
            </MonthlyPlanLink>
            : plan === "trial"
              ? <MonthlyPlanLink key={plan} returnTo={resumeHref} onClick={startMonthly} plan="trial" outline={index > 0}
                label={`${PLAN_OFFER.trialDays}日間無料で始める（自動更新）`} startTrial
                describedBy="daily-limit-summary monthly-terms" limitSource={PRACTICE_PAYWALL_VERSION} keepClickInApp>
                <span className="text-[13px] font-medium opacity-90">その後は毎月{PLAN_OFFER.priceYen.toLocaleString("ja-JP")}円・いつでも解約可</span>
              </MonthlyPlanLink>
              : <MonthlyPlanLink key={plan} returnTo={resumeHref} onClick={() => start("choose")} plan="choose" outline={index > 0}
                label="月額プランで続きを解く" limitSource={PRACTICE_PAYWALL_VERSION} keepClickInApp />)}
        </DailyLimitActions>
      </div>
    </div>
    <DailyLimitConditions showTrial={trial === "available"} native={native} examFullMonth={examFullMonth}
      signupsOpen={examSignupsOpen} examDate={exam ? date : null} quotedAt={now} />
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
