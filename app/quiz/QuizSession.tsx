"use client";
import { deriveSessionPool } from "@/lib/questions/session-pool";

import * as React from "react";
import { ExplanationAccess } from "@/components/quiz/ExplanationContinuation";
import { finishExplanationContinuation } from "@/lib/analytics/explanation-continuation";
import { questionPracticeIndex, type TopicContinuation } from "@/lib/questions/question-topic-practice";
import type { QuizPlayer } from "@/components/quiz/QuizPlayer";
import type { Question, QuizMode } from "@/lib/questions/types";
import { trackFrequencyEvent } from "@/lib/analytics/frequency";
import { clearFrequentPosition, readFrequentPosition, writeFrequentPosition } from "@/lib/frequency/resume";
import { startSession } from "@/lib/motivation/session";
import { LS_KEYS } from "@/lib/storage/keys";
import { PracticeDailyLimit, PracticeLoading } from "@/components/quiz/PracticeTransition";
import Link from "@/components/navigation/IntentLink";
import { fetchPracticeQuestion, PracticeRequestError } from "@/lib/billing/guest-client";
import type { PracticeAccess } from "@/lib/billing/practice-contract";
import { MEMBERSHIP_CHECK_PENDING, MEMBERSHIP_CHECK_PENDING_MESSAGE } from "@/lib/billing/domain";
import { posthogCapture } from "@/lib/posthog";
import { nativeClient } from "@/mobile/shared/contracts";
import { clearBatchQuestion } from "@/lib/study-plan/client";
import { SignedOutOnly, useAccountStatus } from "@/components/account/AccountNavigation";
import { practiceExam } from "@/lib/billing/practice-exam";

const MAX_POOL = 80;
import { getMockExamHistory } from "@/lib/mock-exam/storage";

async function fetchQuestion(id: string, shuffle: boolean, start: boolean, signal: AbortSignal, mode: QuizMode): Promise<{ question: Question; access: PracticeAccess | null }> {
  if (start) {
    return fetchPracticeQuestion(id, shuffle, signal, undefined, mode === "frequent" ? mode : undefined);
  }
  const qs = new URLSearchParams({ id });
  if (shuffle) qs.set("shuffle", "1");
  const res = await fetch(`/api/questions/next?${qs.toString()}`, { signal });
  if (!res.ok) throw new Error(`fetch question failed: ${res.status}`);
  return { question: (await res.json()) as Question, access: null };
}

export function QuizSession({
  Player,
  poolIds,
  mode,
  backHref,
  backLabel,
  exam = "ap",
  categoryById,
  wrongOnly = false,
  mockResultId,
  initialQuestionId,
  followQuestionUrl = false,
  billingGateEnabled = false,
  strictContentGate = false,
  fixedBatch = false,
  showPlanInstall = false,
  resolveTopic,
  frequencyRevision,
}: {
  Player: React.ComponentType<React.ComponentProps<typeof QuizPlayer>>;
  poolIds: string[];
  mode: QuizMode;
  backHref: string;
  backLabel?: string;
  exam?: string;
  categoryById?: Record<string, string>;
  wrongOnly?: boolean;
  mockResultId?: string;
  initialQuestionId?: string;
  followQuestionUrl?: boolean;
  billingGateEnabled?: boolean;
  strictContentGate?: boolean;
  fixedBatch?: boolean;
  showPlanInstall?: boolean;
  resolveTopic?: (question: Question) => Promise<TopicContinuation>;
  frequencyRevision?: string;
}) {
  const [sessionIds, setSessionIds] = React.useState<string[] | null>(null);
  const [index, setIndex] = React.useState(0);
  const [current, setCurrent] = React.useState<Question | null>(null);
  const [topic, setTopic] = React.useState<{ id: string; destination: TopicContinuation } | null>(null);
  React.useEffect(() => {
    if (!current || !resolveTopic) return;
    let active = true;
    void resolveTopic(current).then(destination => {
      if (active) setTopic({ id: current.id, destination });
    }).catch(() => { /* The topic index remains available. */ });
    return () => { active = false; };
  }, [current, resolveTopic]);
  const [loadError, setLoadError] = React.useState(false);
  const [accessError, setAccessError] = React.useState<string | null>(null);
  const accountStatus = useAccountStatus(!!accessError);
  const [access, setAccess] = React.useState<PracticeAccess | null>(null);
  const frequentStarted = React.useRef(false);
  React.useEffect(() => {
    if (mode !== "frequent" || !current || frequentStarted.current) return;
    frequentStarted.current = true;
    trackFrequencyEvent("frequent_mode_started", current.exam);
  }, [current, mode]);
  const latestAccess = React.useRef<PracticeAccess | null>(null);
  const [invalidQuestionId, setInvalidQuestionId] = React.useState(false);
  const [retryCount, setRetryCount] = React.useState(0);
  const requiresGrant = mode === "frequent" || nativeClient() || billingGateEnabled;
  const cache = React.useRef<Map<string, Question>>(new Map());
  const grants = React.useRef(new Map<string, PracticeAccess | null>());
  const [grantGeneration, setGrantGeneration] = React.useState(0);
  const suspended = React.useRef(false);
  const activeRequest = React.useRef<AbortController | null>(null);
  const retryQuestion = React.useCallback(() => {
    activeRequest.current?.abort();
    setAccess(null);
    setRetryCount(count => count + 1);
  }, []);
  React.useLayoutEffect(() => {
    if (!requiresGrant) return;
    let signingOut = false;
    const reset = () => {
      activeRequest.current?.abort();
      cache.current.clear();
      grants.current.clear();
      latestAccess.current = null;
      setCurrent(null);
      setAccess(null);
      setAccessError(null);
      setLoadError(false);
      setGrantGeneration(n => n + 1);
    };
    // Do not grant again with a cookie that is about to be replaced.
    const pause = () => { suspended.current = true; reset(); };
    const stop = () => { signingOut = true; pause(); };
    const resume = () => { if (!signingOut) { suspended.current = false; reset(); } };
    window.addEventListener("mobile:entitlement-changed", reset);
    window.addEventListener("mobile:offline-rights-changed", reset);
    window.addEventListener("mobile:signing-out", stop);
    window.addEventListener("mobile:account-deleted", stop);
    window.addEventListener("mobile:session-changing", pause);
    window.addEventListener("mobile:session-unchanged", resume);
    return () => {
      window.removeEventListener("mobile:entitlement-changed", reset);
      window.removeEventListener("mobile:offline-rights-changed", reset);
      window.removeEventListener("mobile:signing-out", stop);
      window.removeEventListener("mobile:account-deleted", stop);
      window.removeEventListener("mobile:session-changing", pause);
      window.removeEventListener("mobile:session-unchanged", resume);
    };
  }, [requiresGrant]);
  const transitionHost = React.useRef<HTMLDivElement>(null);
  const navigating = React.useRef(false);
  // Layout timing prevents a paint at the old footer after the question collapses.
  React.useLayoutEffect(() => {
    if (!navigating.current) return;
    transitionHost.current?.focus({ preventScroll: true });
    transitionHost.current?.scrollIntoView({ block: "start", behavior: "instant" });
    if (current || loadError) navigating.current = false;
  }, [index, current, loadError]);
  const initializedPool = React.useRef<string | null>(null);
  const writtenQuestionId = React.useRef<string | undefined>(undefined);
  const sessionSignature = JSON.stringify([mode, wrongOnly, poolIds, followQuestionUrl ? undefined : initialQuestionId, mockResultId, fixedBatch, frequencyRevision]);

  // Derive session pool once on mount (needs localStorage for history modes).
  React.useLayoutEffect(() => {

    const url = new URL(window.location.href);
    const signature = sessionSignature;
    if (initializedPool.current === signature &&
        (!followQuestionUrl || writtenQuestionId.current === initialQuestionId)) return;
    initializedPool.current = signature;
    writtenQuestionId.current = initialQuestionId;
    const currentId = initialQuestionId ?? url.searchParams.get("question");
    if (currentId && !poolIds.includes(currentId)) {
      setInvalidQuestionId(true);
      setSessionIds([]);
      setCurrent(null);
      return;
    }
    setInvalidQuestionId(false);
    if (fixedBatch) {
      // TodayQuiz has already validated the order and the first ungraded ID for this tab.
      setSessionIds(poolIds);
      setIndex(currentId ? poolIds.indexOf(currentId) : 0);
      setLoadError(false);
      cache.current.clear();
      grants.current.clear();
      latestAccess.current = null;
      return;
    }
    url.searchParams.delete("question");
    if (mode === "frequent") {
      const saved = frequencyRevision && readFrequentPosition(exam, frequencyRevision);
      const start = currentId ?? saved;
      setSessionIds(deriveSessionPool(poolIds, mode));
      setIndex(start ? Math.max(0, poolIds.indexOf(start)) : 0);
      setLoadError(false);
      cache.current.clear();
      grants.current.clear();
      latestAccess.current = null;
      startSession(mode);
      return;
    }
    const sessionKey = `${LS_KEYS.activeQuizPool}${url.pathname}${url.search}`;
    let ids = mockResultId
      ? (getMockExamHistory().find((result) => result.id === mockResultId)?.wrongQuestionIds ?? [])
        .filter((id) => poolIds.includes(id))
      : deriveSessionPool(poolIds, mode, categoryById, wrongOnly);
    if (mockResultId && currentId && !ids.includes(currentId)) {
      setInvalidQuestionId(true);
      setSessionIds([]);
      setCurrent(null);
      return;
    }
    const sessionLimit = mode === "year" ? poolIds.length : MAX_POOL;
    try {
      const saved: unknown = JSON.parse(window.sessionStorage.getItem(sessionKey) ?? "null");
      const relatedOrder = window.sessionStorage.getItem(`${sessionKey}:related-order`);
      const available = new Set(poolIds);
      if (currentId && Array.isArray(saved) && saved.length > 0 && saved.length <= sessionLimit &&
          saved.every((id) => typeof id === "string" && available.has(id)) && new Set(saved).size === saved.length && saved.includes(currentId) &&
          // Ordinary annual sessions retain source order. An explicit related
          // selection may reorder the same complete set, and is marked separately.
          (mode !== "year" || (saved.length === ids.length && ids.every((id) => saved.includes(id)) &&
            (saved.every((id, i) => id === ids[i]) || relatedOrder === JSON.stringify(saved))))) {
        ids = saved as string[];
      } else if (currentId && poolIds.includes(currentId) && !ids.includes(currentId)) {
        ids = [currentId, ...ids].slice(0, sessionLimit);
      }
      window.sessionStorage.setItem(sessionKey, JSON.stringify(ids));
    } catch { /* Unavailable storage still allows an exact question URL. */ }
    if (currentId && poolIds.includes(currentId) && !ids.includes(currentId)) {
      ids = [currentId, ...ids].slice(0, sessionLimit);
    }
    const startIndex = currentId ? Math.max(0, ids.indexOf(currentId)) : 0;
    setSessionIds(ids);
    setIndex(startIndex);
    setLoadError(false);
    cache.current.clear();
    grants.current.clear();
    latestAccess.current = null;
    startSession(mode);
  }, [poolIds, mode, categoryById, wrongOnly, initialQuestionId, mockResultId, fixedBatch, followQuestionUrl, sessionSignature, exam, frequencyRevision]);

  React.useEffect(() => {
    if (fixedBatch || mode === "frequent" || !sessionIds?.length) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("question");
    try {
      window.sessionStorage.setItem(`${LS_KEYS.activeQuizPool}${url.pathname}${url.search}`, JSON.stringify(sessionIds));
    } catch { /* Practice remains usable without session storage. */ }
  }, [sessionIds, fixedBatch, mode]);

  // Prefetch the next question only while the practice gate is off.
  React.useLayoutEffect(() => {
    if (suspended.current || !sessionIds || sessionIds.length === 0) return;
    const currentId = sessionIds[index];
    if (!currentId) return;
    const url = new URL(window.location.href);
    url.searchParams.set("question", currentId);
    writtenQuestionId.current = currentId;
    window.history.replaceState(null, "", url);
    if (mode === "frequent" && frequencyRevision) writeFrequentPosition(exam, frequencyRevision, currentId);

    const controller = new AbortController();
    activeRequest.current = controller;
    const shuffle = mode === "random";

    const loadInto = async (id: string, setActive: boolean) => {
      // Gate off keeps the existing GET/cache path independent of the billing API.
      if (cache.current.has(id) && (!setActive || !requiresGrant || grants.current.has(id))) {
        if (setActive && !controller.signal.aborted) {
          setCurrent(cache.current.get(id)!);
          setAccess(latestAccess.current ?? grants.current.get(id) ?? null);
          setAccessError(null);
        }
        return;
      }
      try {
        const result = await fetchQuestion(id, shuffle, setActive && requiresGrant, controller.signal, mode);
        if (controller.signal.aborted) return;
        if (setActive && result.access?.feedbackBonus?.newlyUsed) posthogCapture("practice_feedback_bonus_used", { remaining: result.access.feedbackBonus.remaining });
        cache.current.set(id, result.question);
        if (setActive) latestAccess.current = result.access;
        if (setActive && requiresGrant) grants.current.set(id, result.access);
        if (setActive) {
          // Keep the order of choices if the question is already on screen.
          setCurrent((shown) => shown?.id === result.question.id ? shown : result.question);
          setAccess(result.access); setLoadError(false); setAccessError(null);
        }
      } catch (error) {
        if (setActive && !controller.signal.aborted) {
          setCurrent(null);
          setLoadError(true);
          latestAccess.current = error instanceof PracticeRequestError ? error.access : null;
          setAccess(latestAccess.current);
          if (error instanceof PracticeRequestError && error.code === "daily_limit") {
            finishExplanationContinuation(id, false);
          }
          setAccessError(error instanceof Error ? error.message : null);
        }
      }
    };

    setCurrent((shown) => shown?.id === currentId ? shown : null);
    setAccess(null);
    setLoadError(false);
    const nextId = sessionIds[index + 1];
    // The next-question API now grants access, so an online prefetch would use a free slot before navigation.
    void loadInto(currentId, true).then(() => {
      if (!controller.signal.aborted && cache.current.has(currentId) && nextId && !requiresGrant) {
        void loadInto(nextId, false);
      }
    });

    return () => {
      controller.abort();
      activeRequest.current = null;
    };
  }, [sessionIds, index, mode, retryCount, requiresGrant, grantGeneration, exam, frequencyRevision]);

  const navigate = React.useCallback((offset: number) => {
    const targetIndex = index + offset;
    if (navigating.current || !sessionIds || targetIndex < 0 || targetIndex >= sessionIds.length) return;
    navigating.current = true;
    transitionHost.current?.scrollIntoView({ block: "start", behavior: "instant" });
    const nextId = sessionIds[targetIndex];
    setCurrent(!requiresGrant || grants.current.has(nextId) ? cache.current.get(nextId) ?? null : null);
    setAccess(latestAccess.current ?? grants.current.get(nextId) ?? null);
    setAccessError(null);
    setLoadError(false);
    setIndex(targetIndex);
  }, [sessionIds, index, requiresGrant]);
  const handleNext = React.useCallback(() => navigate(1), [navigate]);
  const handlePrevious = React.useCallback(() => navigate(-1), [navigate]);

  if (!sessionIds) {
    return (
      <PracticeLoading />
    );
  }

  if (invalidQuestionId) {
    return (
      <div role="alert" className="mx-auto max-w-xl space-y-4 px-4 py-10 text-center">
        <p className="font-semibold">指定した問題はこの問題一覧にありません。</p>
        <Link href={backHref} className="inline-flex min-h-11 items-center rounded-xl border border-border px-5 py-2 font-semibold">
          問題一覧へ戻る
        </Link>
      </div>
    );
  }

  const renderLoadError = () => {
    const loginHref = `/auth/signin?callbackUrl=${encodeURIComponent(window.location.pathname + window.location.search)}`;
    if (accessError === "daily_limit") {
      return <div data-quiz-limit ref={transitionHost} tabIndex={-1} aria-label="本日の無料演習の終了" className="min-h-[100dvh] scroll-mt-24 outline-none">
        <PracticeDailyLimit resumeHref={window.location.pathname + window.location.search} exam={practiceExam(sessionIds[index], exam) ?? (exam === "search" ? null : exam)}
          sessionRemaining={sessionIds.length - index} mode={mode === "frequent" ? mode : undefined} freeDaily={access?.freeDaily}
          allowFeedback={!strictContentGate} onUnlocked={retryQuestion} />
      </div>;
    }
    const checkingMembership = accessError === MEMBERSHIP_CHECK_PENDING;
    const message = checkingMembership
      ? MEMBERSHIP_CHECK_PENDING_MESSAGE
      : accessError === "sign_in_required"
        ? accountStatus === "unauthenticated"
          ? "この端末の本日の演習枠はアカウントへの引継ぎが開始されています。続きは同じアカウントでログインして再試行してください。"
          : "利用状態を確認できません。もう一度お試しください。"
        : accessError === "guest_cookie_required"
          ? "このブラウザーでCookieを保存できませんでした。Cookieの設定をご確認ください。公開問題や無料復習もご利用いただけます。"
          : accessError === "guest_rate_limited"
            ? `短時間の操作が続いています。${access?.retryAfter != null ? `${access.retryAfter}秒ほど待ってから` : "少し待ってから"}もう一度お試しください。`
            : "問題を読み込めませんでした。少し待ってからもう一度お試しください。";
    return <div ref={transitionHost} tabIndex={-1} role="alert" className="mx-auto min-h-[100dvh] max-w-xl scroll-mt-24 space-y-4 px-4 py-10 text-center outline-none">
      <p className="font-semibold">{message}</p>
      <p>この端末に保存した学習記録は削除されません。<SignedOutOnly>履歴の同期などは無料ログインで利用できます。</SignedOutOnly></p>
      <nav aria-label="無料で続ける・保存と利用条件" className="flex flex-wrap justify-center gap-3">
        <Link href="/review" className="underline">保存済みの履歴・無料復習</Link>
        <SignedOutOnly><Link className="underline" href={loginHref}>この問題から再開するためにログイン</Link></SignedOutOnly>
        {!checkingMembership && <Link href="/billing" className="underline">無料試用・料金と利用条件</Link>}
      </nav>
      <div className="flex flex-wrap justify-center gap-3">
        {accessError !== "daily_limit" ? <button type="button" onClick={retryQuestion} className="min-h-11 rounded-xl bg-primary px-5 py-2 font-semibold text-primary-foreground">再読み込み</button> : null}
        <Link href={backHref} className="inline-flex min-h-11 items-center rounded-xl border border-border px-5 py-2 font-semibold">科目選択へ戻る</Link>
      </div>
    </div>;
  };

  return (
    <>
    {loadError && <>{renderLoadError()}{index > 0 && <button type="button" onClick={handlePrevious} className="mx-auto mb-4 flex min-h-12 items-center rounded-xl border border-border px-5">前の問題</button>}</>}
    <div hidden={loadError} ref={loadError ? undefined : transitionHost} tabIndex={-1} aria-label={`${index + 1}問目 / ${sessionIds.length}問`} className="min-h-[100dvh] scroll-mt-24 outline-none">
      {access?.feedbackBonus && <p role="status" className="mx-auto max-w-4xl px-4 py-3 text-sm">意見による追加10問を利用中です。追加枠は残り{access.feedbackBonus.remaining}問です。</p>}
      <ExplanationAccess.Provider value={access}>
        <Player
          key={sessionSignature + grantGeneration}
          quiet
          managesPracticeGrant
          practiceBreaks
          answerPending={requiresGrant && !access}
          question={current}
          index={index}
          total={sessionIds.length}
          mode={mode}
          backHref={backHref}
          backLabel={backLabel}
          exam={exam}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onFinish={fixedBatch ? clearBatchQuestion : undefined}
          onFrequencyComplete={mode === "frequent" && frequencyRevision ? () => clearFrequentPosition(exam, frequencyRevision) : undefined}
          showPlanInstall={showPlanInstall}
          sessionNextQuestionId={sessionIds[index + 1]}
          topicContinuation={current ? (topic?.id === current.id ? topic.destination : questionPracticeIndex(current)) : undefined}
        />
      </ExplanationAccess.Provider>
    </div>
    </>
  );
}
