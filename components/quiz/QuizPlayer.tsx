"use client";
import { isSelfReviewedDescriptiveQuestion } from "@/lib/questions/descriptive";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { Markdown } from "@/components/ui/markdown";
import { NativeQuestionGate } from "@/mobile/shared/NativeQuestionGate";

import * as React from "react";
import dynamic from "next/dynamic";
import { LearningPetCorner } from "@/components/pet/LearningPetCorner";
import { isReferenceOnlyQuestionId } from "@/lib/questions/assessment";
import type { NativeBGrade } from "@/lib/questions/types";
import { gradeNativeB, serializeNativeBSelections, type NativeBSelections } from "@/lib/questions/native-b";
import { NativeBAnswerInput } from "./NativeBAnswer";
import { isAcceptedAnswer, CHOICE_SHORTCUTS, getChoiceKeys, requiredSelectionCount, isCompleteSelectionCorrect, formatSelection, selectionInstruction } from "@/lib/questions/answers";
import { useRouter } from "next/navigation";
import type { Question, ChoiceKey, ExamCode } from "@/lib/questions/types";
import { choiceDisplayLabel, choiceImageAlt, formatQuestionAnswerForDisplay } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { PracticeLoading } from "./PracticeTransition";
import { ChihuahuaMascot } from "@/components/ChihuahuaMascot";
import { recordStudyReward } from "@/lib/study-reward";
import { usePetLearning } from "@/components/pet/usePetLearning";
import type { PetLearningSubmission } from "@/lib/pet/client/learning-submission-contracts";
import { QuestionCard } from "./QuestionCard";
import { DescriptiveAnswerCard } from "./DescriptiveAnswerCard";
import { NumericAnswerInput } from "./NumericAnswerInput";
import { OrderingAnswerInput } from "./OrderingAnswerInput";
import { isOrderingAnswerCorrect } from "@/lib/questions/ordering";
import { isNumericAnswerCorrect } from "@/lib/questions/numeric";
import { FrequencyEvidence, FrequencyLevel } from "@/components/frequency/QuestionFrequency";
import { choiceFrequency } from "@/lib/frequency/display";
import { trackEvent } from "@/lib/analytics/events";
import { ChoiceButton } from "./ChoiceButton";
import { AfternoonEssayHint } from "./AfternoonEssayHint";
import { useQuizChoiceRoving } from "@/lib/a11y/use-quiz-choice-roving";
import { ExplanationContinuation, type ExplanationDestinations } from "./ExplanationContinuation";
import { ExplanationCard } from "./ExplanationCard";
import { AnswerStudyShare, PlanCompletionShare, useAnswerStudyMoment } from "@/components/StudyAchievements";
import { StudyReviewAfterResult } from "@/components/StudyReviewAfterResult";
import { questionShareTitle } from "@/lib/sharing/links";
import { questionPagePath } from "@/lib/seo/question-url";
import { createHistoryStore } from "@/lib/storage/history";
import { writeLastQuestion } from "@/lib/storage/last-question";

import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { ArrowLeft, Timer } from "lucide-react";
import { examLabel } from "@/lib/utils";
import { comboLevel } from "@/lib/motivation/combo";
import { recordSessionAnswer, sessionScore } from "@/lib/motivation/session";
import { recordStudyOnDate } from "@/lib/motivation/heatmap";
import { useQuestionActivity } from "@/lib/study-plan/use-question-activity";
import { finishExplanationContinuation, trackExplanationContinuation, type ContinuationVariant } from "@/lib/analytics/explanation-continuation";
import type { TopicContinuation } from "@/lib/questions/question-topic-practice";
import { posthogCapture } from "@/lib/posthog";
import { observeJourney } from "@/lib/billing/journey-client";
import { readSettings } from "@/lib/storage/settings";
import { evaluateAchievementsAfterAnswer } from "@/lib/gamification/achievements";
import { tsuginoScheduleUrl } from "@/lib/tsugino-qualification";
import { onBrowserIdle } from "@/lib/performance/browser-idle";
import { isPracticeBreak, PRACTICE_BREAK_SIZE, usePracticeBreakAds } from "@/mobile/src/native-interstitial";
import { PracticeBreak } from "./PracticeBreak";

// Decorations must not ship the animation runtime before the learner needs it.
const FireworksBurst = dynamic(() => import("@/components/motivation/FireworksBurst").then(module => module.FireworksBurst), { ssr: false });
const ComboCounter = dynamic(() => import("@/components/motivation/ComboCounter").then(module => module.ComboCounter), { ssr: false });
const AchievementToast = dynamic(() => import("@/components/motivation/AchievementToast").then(module => module.AchievementToast), { ssr: false });

export function quizModeLabel(mode: string): string {
  const labels: Record<string, string> = { random: "ランダム", year: "年度別", topic: "分野別", review: "復習", starred: "あとで復習", mock: "模試", sequential: "順番に解く", unanswered: "未回答", frequent: "頻出順" };
  return labels[mode] ?? "過去問演習";
}

function formatElapsed(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

interface Props {
  question: Question | null;
  index: number;
  total: number;
  mode: string;
  backHref?: string;
  backLabel?: string;
  exam?: string;
  onNext: () => void;
  onPrevious?: () => void;
  onFinish?: () => void;
  onFrequencyComplete?: () => void;
  showPlanInstall?: boolean;
  onReviewed?: (id: string, correct: boolean, at: number) => void;
  quiet?: boolean;
  managesPracticeGrant?: boolean;
  answerPending?: boolean;
  practiceBreaks?: boolean;
  explanationDestinations?: ExplanationDestinations;
  sessionNextQuestionId?: string;
  topicContinuation?: TopicContinuation;
}


export function QuizPlayer(props: Props) {
  if (isReferenceOnlyQuestionId(props.question?.id)) {
    return <p role="note">この問題は参照専用です。採点・学習記録・報酬の対象には含まれません。</p>;
  }
  const player = <ScoredQuizPlayer {...props} />;
  return props.managesPracticeGrant ? player : <NativeQuestionGate id={props.question?.id}>{player}</NativeQuestionGate>;
}

function ScoredQuizPlayer({
  question,
  index,
  total,
  mode,
  backHref = "/",
  backLabel = "モード選択に戻る",
  exam = "ap",
  onNext,
  onPrevious,
  onFinish,
  onFrequencyComplete,
  showPlanInstall,
  onReviewed,
  quiet = false,
  answerPending = false,
  practiceBreaks = false,
  explanationDestinations,
  sessionNextQuestionId,
  topicContinuation,
}: Props) {
  const pet = usePetLearning();
  const router = useRouter();
  const history = React.useMemo(() => createHistoryStore(), []);
  const questionId = question?.id;
  const [answers, setAnswers] = React.useState<Record<string, {
    selected?: ChoiceKey; picked?: ChoiceKey[]; numericSelected?: string;
    orderedSelected?: ChoiceKey[]; nativeBResult?: NativeBGrade; revealed?: boolean; finalized?: boolean;
  }>>({});
  const { selected, picked = [], numericSelected, orderedSelected, nativeBResult, revealed = false, finalized = false } = answers[questionId ?? ""] ?? {};
  const updateAnswer = React.useCallback((patch: Partial<(typeof answers)[string]>) => {
    if (questionId) setAnswers(previous => ({ ...previous, [questionId]: { ...previous[questionId], ...patch } }));
  }, [questionId]);
  // Keep the synchronous submission guard across visits, including events from
  // the same render. Navigation itself never creates another learning attempt.
  const finalizedAttempts = React.useRef(new Map<string, boolean>());
  const { recordAnswer: recordActivityAnswer, recordExplanation, endRef: explanationEndRef } = useQuestionActivity(question, revealed, true);
  const { moment, recordMoment } = useAnswerStudyMoment();
  const [preparedExplanationId, setPreparedExplanationId] = React.useState<string | null>(null);
  const [completed, setCompleted] = React.useState(false);
  const questionStartRef = React.useRef<HTMLDivElement>(null);
  const answerResultRef = React.useRef<HTMLDivElement>(null);
  const [stats, setStats] = React.useState(() => onFinish ? sessionScore() : { answered: 0, correct: 0 });
  const [breakScore, setBreakScore] = React.useState<number | null>(null);
  const lastBreak = React.useRef(0);
  const breakAds = usePracticeBreakAds(practiceBreaks && index + 1 < total ? Math.ceil(stats.answered / PRACTICE_BREAK_SIZE) : 0);
  const [showKeyboardHelp, setShowKeyboardHelp] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(0);
  const [combo, setCombo] = React.useState(0);
  const [burst, setBurst] = React.useState<{ level: "small" | "big"; nonce: number } | null>(null);
  const [pendingAchievement, setPendingAchievement] = React.useState<string | null>(null);
  const quizStartedFiredRef = React.useRef(false);

  React.useEffect(() => {
    if (question?.type !== "multiple-choice") return;
    const id = question.id;
    return onBrowserIdle(() => setPreparedExplanationId(id));
  }, [question?.id, question?.type]);

  React.useEffect(() => {
    if (!revealed) return;
    const result = answerResultRef.current;
    if (!result) return;
    let frame = 0, attempts = 0;
    // Touch/reduced-motion can ignore the first focus while a prepared result
    // becomes visible. Retry after paint only if focus was lost to the body;
    // never steal it from a learner who already chose another action.
    // Chromium may keep the formerly invisible result hidden for another
    // style/transition frame in reduced motion. Retry for a bounded interval.
    const recover = () => {
      if (!result.isConnected || document.activeElement !== document.body) return;
      result.focus({ preventScroll: true });
      if (document.activeElement === document.body && ++attempts < 8) frame = requestAnimationFrame(recover);
    };
    frame = requestAnimationFrame(() => {
      if (!result.isConnected) return;
      result.focus({ preventScroll: true });
      result.scrollIntoView({ block: "start", behavior: "instant" });
      frame = requestAnimationFrame(recover);
    });
    return () => cancelAnimationFrame(frame);
  }, [revealed, question?.id]);

  React.useEffect(() => {
    if (questionId && !answerPending) finishExplanationContinuation(questionId);
  }, [questionId, answerPending]);

  // 最初の問題がロードされた瞬間に quiz_started を一度だけ送信
  React.useEffect(() => {
    if (quizStartedFiredRef.current || !question || isReferenceOnlyQuestionId(question.id)) return;
    quizStartedFiredRef.current = true;
    posthogCapture("quiz_started", {
      exam: question.exam,
      mode,
      total,
    });
    if (mode === "frequent") trackEvent({ name: "quiz_start", exam: question.exam, mode });
  }, [question, mode, total]);

  React.useEffect(() => {
    if (completed) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [completed]);

  // Arrow-key roving for the answer radiogroup (focus-only; Enter/Space/click
  // commits via ChoiceButton's native activation). Called unconditionally before
  // the early returns below to respect the rules of hooks.
  const choiceRoving = useQuizChoiceRoving(
    getChoiceKeys(question?.choices).length,
    selected ? getChoiceKeys(question?.choices).indexOf(selected) : -1,
    revealed,
    question?.id ?? "",
  );

  const goPrevious = React.useCallback(() => {
    if (answerPending || index === 0 || !onPrevious) return;
    recordExplanation();
    onPrevious();
  }, [answerPending, index, onPrevious, recordExplanation]);

  const goNext = React.useCallback((variant: ContinuationVariant) => {
    if (answerPending || breakScore !== null) return;
    if (questionId) {
      const nextQuestionId = explanationDestinations?.nextQuestionId ?? sessionNextQuestionId;
      let destination = explanationDestinations?.nextHref;
      if (!destination && nextQuestionId) {
        const url = new URL(location.href);
        url.searchParams.set("question", nextQuestionId);
        destination = url.pathname + url.search;
      }
      if (destination) trackExplanationContinuation({
        action: nextQuestionId ? "next_question" : "paper_index",
        variant, exam: question?.exam ?? exam, questionId, destination, nextQuestionId,
        answered: finalizedAttempts.current.has(questionId),
      });
    }
    recordExplanation();
    if (explanationDestinations) {
      router.push(explanationDestinations.nextHref);
      return;
    }
    if (index + 1 >= total) {
      onFinish?.();
      onFrequencyComplete?.();
      setCompleted(true);
      window.scrollTo?.({ top: 0, behavior: "instant" });
      return;
    }
    if (practiceBreaks && revealed && lastBreak.current < stats.answered && isPracticeBreak(stats.answered, true)) {
      lastBreak.current = stats.answered;
      const recent = Array.from(finalizedAttempts.current.values()).slice(-PRACTICE_BREAK_SIZE);
      if (breakAds && recent.length === PRACTICE_BREAK_SIZE) {
        setBreakScore(recent.filter(Boolean).length);
        return;
      }
    }
    onNext();
  }, [answerPending, breakScore, index, total, onNext, onFinish, onFrequencyComplete, recordExplanation, practiceBreaks, revealed, stats.answered, breakAds, explanationDestinations, router, sessionNextQuestionId, questionId, question?.exam, exam]);

  const commitAnswer = React.useCallback(
    (selection: string, correct: boolean, petAnswer: Extract<PetLearningSubmission, { source: "question" }>["answer"], nativeBResult?: NativeBGrade) => {
      if (!question || answerPending || finalizedAttempts.current.has(question.id)) return;
      // Click, shortcut and form events can share the same ungraded render.
      finalizedAttempts.current.set(question.id, correct);
      updateAnswer({ revealed: true, finalized: true });
      const now = Date.now();
      recordActivityAnswer(correct, now);
      posthogCapture("question_answered", {
        questionId: question.id,
        exam: question.exam,
        correct,
        ...(mode === "frequent" ? { mode } : {}),
      });
      if (mode === "frequent") trackEvent({ name: "quiz_answer", exam: question.exam, correct, mode });
      observeJourney({ qualification: question.exam, answer: true });
      if (!nativeBResult || nativeBResult.slotResults.every(slot => Boolean(slot.selectedCandidateId))) {
        recordStudyReward({ scope: `quiz:${question.exam}`, questionId: question.id, exam: question.exam, label: examLabel(question.exam) });
      }
      if (readSettings().recordHistory) {
        history.record({ id: question.id, selected: selection, correct, at: now, ...(nativeBResult ? { nativeBResult } : {}) });
        onReviewed?.(question.id, correct, now);
      }
      writeLastQuestion({
        exam: question.exam,
        year: question.year,
        season: question.season,
        session: question.session,
        qNumber: question.qNumber,
        part: question.part,
        answeredAt: now,
      });
      recordSessionAnswer({
        id: question.id,
        correct,
        category: question.category ?? "未分類",
        at: now,
      });
      recordStudyOnDate();
      recordMoment(question.exam, question.id, correct, now);
      pet.answer(question, petAnswer);
      const nextCombo = correct ? combo + 1 : 0;
      const allStats = history.getStats();
      const newlyUnlocked = evaluateAchievementsAfterAnswer(allStats.total, allStats.correct, nextCombo);
      if (newlyUnlocked.length > 0 && !pendingAchievement) {
        setPendingAchievement(newlyUnlocked[0].id);
      }
      setStats((s) => ({ answered: s.answered + 1, correct: s.correct + (correct ? 1 : 0) }));
      setCombo(nextCombo);
      const level = comboLevel(nextCombo);
      if (level !== "none" && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        setBurst({ level, nonce: Date.now() });
      }
    },
    [question, answerPending, updateAnswer, history, onReviewed, combo, pendingAchievement, pet, recordActivityAnswer, recordMoment, mode],
  );

  const onNativeBAnswer = React.useCallback((selections: NativeBSelections) => {
    if (!question?.nativeB || question.type !== "native-b" || answerPending || finalizedAttempts.current.has(question.id)) return;
    const result = gradeNativeB(question.nativeB, selections);
    updateAnswer({ nativeBResult: result });
    const selectedSlots = Object.fromEntries(Object.entries(selections).filter((entry): entry is [string, string] => typeof entry[1] === "string"));
    commitAnswer(serializeNativeBSelections(question.nativeB, selections), result.isCorrect, { kind: "native-b", selections: selectedSlots }, result);
  }, [question, answerPending, updateAnswer, commitAnswer]);

  const onSelect = React.useCallback(
    (key: ChoiceKey) => {
      if (!question || answerPending || finalizedAttempts.current.has(question.id) || question.type === "ordering") return;
      const required = requiredSelectionCount(question);
      if (question.acceptedAnswerCombinations && !picked.includes(key) && picked.length >= required) return;
      if (required > 1) {
        const next = picked.includes(key) ? picked.filter((k) => k !== key) : [...picked, key];
        updateAnswer({ picked: next });
        if (!question.acceptedAnswerCombinations && next.length === required) commitAnswer(formatSelection(next), isCompleteSelectionCorrect(question.answer, next, required, question.acceptedAnswerCombinations), { kind: "multiple-choice", selected: [...next] });
        return;
      }
      updateAnswer({ selected: key });
      commitAnswer(key, isAcceptedAnswer(question.answer, key), { kind: "multiple-choice", selected: [key] });
    },
    [question, answerPending, updateAnswer, picked, commitAnswer],
  );

  const onNumericAnswer = React.useCallback((value: string) => {
    if (question?.type !== "numeric" || answerPending || finalizedAttempts.current.has(question.id)) return;
    updateAnswer({ numericSelected: value });
    commitAnswer(value, isNumericAnswerCorrect(question, value), { kind: "numeric", value });
  }, [question, answerPending, updateAnswer, commitAnswer]);

  const onOrderingAnswer = React.useCallback((value: ChoiceKey[]) => {
    if (question?.type !== "ordering" || answerPending || finalizedAttempts.current.has(question.id)) return;
    updateAnswer({ orderedSelected: value });
    commitAnswer(value.join("→"), isOrderingAnswerCorrect(question, value), { kind: "ordering", selected: [...value] });
  }, [question, answerPending, updateAnswer, commitAnswer]);

  React.useLayoutEffect(() => {
    let helpTimer: number | undefined;
    const handler = (e: KeyboardEvent) => {
      if (!question || answerPending || breakScore !== null || isSelfReviewedDescriptiveQuestion(question)) return;
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === "Escape") {
        window.clearTimeout(helpTimer);
        if (showKeyboardHelp) setShowKeyboardHelp(false);
        return;
      }
      if (e.target instanceof HTMLElement) {
        if (e.target.isContentEditable || e.target.closest('[contenteditable]:not([contenteditable="false"]), [role="textbox"], [role="combobox"]')) return;
        const control = e.target.closest('input, textarea, select, button, summary, a, [contenteditable="true"], [role="dialog"]');
        const choiceShortcut = !revealed && e.target.closest('[role="radio"], [role="checkbox"]') && CHOICE_SHORTCUTS.includes(e.key);
        if (control && !choiceShortcut) return;
      }
      // Leave browser/OS shortcuts alone. Shift is needed for "?".
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!revealed && question.type !== "ordering") {
        const i = CHOICE_SHORTCUTS.indexOf(e.key);
        if (i >= 0 && i < getChoiceKeys(question.choices).length) {
          e.preventDefault();
          onSelect(getChoiceKeys(question.choices)[i]);
          return;
        }
      } else if (revealed && (e.key === "Enter" || e.key === "ArrowRight" || e.key === " ")) {
        if (completed || e.defaultPrevented || e.repeat || e.shiftKey) return;
        const fromPage = e.target === document.body || e.target === document || e.target === window;
        // Only the focused result itself opts in. Keep Space available for scrolling there.
        const fromResult = e.key !== " " && e.target === answerResultRef.current && e.target === document.activeElement;
        if (!fromPage && !fromResult) return;
        if (document.querySelector(
          'dialog[open], :is([role="dialog"], [role="alertdialog"]):not(dialog, [hidden], [aria-hidden="true"], [data-state="closed"])',
        )) return;
        e.preventDefault();
        goNext("keyboard");
        return;
      }
      if (e.key === "?" && !e.repeat) {
        window.clearTimeout(helpTimer);
        if (showKeyboardHelp) {
          setShowKeyboardHelp(false);
        } else if (!e.defaultPrevented) {
          // The layout help can register after us. Wait for all keydown listeners
          // before opening the standalone player's fallback.
          helpTimer = window.setTimeout(() => {
            if (!e.defaultPrevented) setShowKeyboardHelp(true);
          }, 0);
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.clearTimeout(helpTimer);
      window.removeEventListener("keydown", handler);
    };
  }, [question, answerPending, breakScore, completed, revealed, onSelect, goNext, showKeyboardHelp]);

  const touchStart = React.useRef<{ x: number; y: number; at: number } | null>(null);
  const suppressClickUntil = React.useRef(0);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = null;
    if (e.touches.length !== 1) return;
    if (e.target instanceof Element) {
      if (e.target.closest('button, a, input, select, textarea, summary, [role="radio"], [role="checkbox"], [contenteditable="true"]')) return;
      // 解説や資料でも QuestionBody を使う。本文の横長の枠は左右端でもスクロールに任せる。
      const frame = e.target.closest("[data-quiz-question] [data-question-scroll-x]");
      if (frame && !frame.closest("[data-source-presentation]") && frame.scrollWidth > frame.clientWidth) return;
    }
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, at: Date.now() };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !e.changedTouches[0] || e.touches.length > 0 || Date.now() - start.at > 600 || window.getSelection()?.toString()) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) <= 60 || Math.abs(dy) > 30 || Math.abs(dx) <= Math.abs(dy) * 2) return;
    if (dx < 0 && index + 1 < total && (onPrevious || revealed)) {
      suppressClickUntil.current = Date.now() + 400;
      e.preventDefault();
      goNext("swipe");
    } else if (dx > 0 && index > 0 && onPrevious) {
      suppressClickUntil.current = Date.now() + 400;
      e.preventDefault();
      goPrevious();
    }
  };

  const isLastQuestion = index + 1 >= total;
  const nextLabel = isLastQuestion ? "結果を見る" : "次の問題へ";
  const renderNavigation = (showNext: boolean, fixed = false) => onPrevious && (
    <nav aria-label="問題の移動" className={`${fixed ? "fixed inset-x-0" : "sticky"} bottom-0 z-20 mx-auto flex w-full max-w-2xl gap-2 border-t border-hairline bg-card px-3 py-2 shadow-(--bar-shadow) pb-[max(0.75rem,var(--safe-bottom))]`}>
      <Button variant="outline" className="min-h-12 flex-1 px-2" disabled={index === 0 || answerPending} onClick={goPrevious}>前の問題</Button>
      {showNext && <Button variant="primary" className="min-h-12 flex-1 px-2" disabled={answerPending} onClick={() => goNext(revealed && topicContinuation ? "explanation_footer" : "quiz_navigation")}>{revealed || isLastQuestion ? nextLabel : "次の問題"}</Button>}
    </nav>
  );

  if (breakScore !== null) {
    return <PracticeBreak ads={breakAds} correct={breakScore} backHref={backHref} backLabel={backLabel} onContinue={() => {
      setBreakScore(null);
      onNext();
    }} />;
  }

  if (total === 0) {
    return (
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="text-center">
          <p className="mb-4 text-zinc-600 dark:text-zinc-400">
            該当する問題がありませんでした。
          </p>
          <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5" variant="outline" onClick={() => router.push(backHref)}>
            <ArrowLeft className="h-4 w-4" /> {backLabel}
          </Button>
        </div>
      </div>
    );
  }

  if (completed && isSelfReviewedDescriptiveQuestion(question) && stats.answered === 0) {
    return (
      <main className="mx-auto max-w-3xl space-y-5 px-4 py-6">
        <h1 className="text-xl font-semibold">記述の確認を終えました</h1>
        <p>記述答案は自動採点していません。独自解答例とご自身の答案を照らして確認してください。</p>
        <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5" variant="outline" onClick={() => router.push(backHref)}>{backLabel}</Button>
      </main>
    );
  }

  if (completed || (!question && index >= total && total > 0)) {
    return (
      <QuizCompleteScreen
        stats={stats}
        unanswered={onPrevious ? Math.max(0, total - stats.answered) : undefined}
        showBatchScore={!!onFinish}
        showPlanInstall={showPlanInstall}
        elapsed={elapsed}
        exam={exam}
        mode={mode}
        scheduleUrl={tsuginoScheduleUrl(question?.exam)}
        onBack={() => router.push(backHref)}
        backLabel={backLabel}
      />
    );
  }

  if (!question) {
    return (
      <PracticeLoading index={index} total={total} />
    );
  }

  if (isSelfReviewedDescriptiveQuestion(question)) {
    return (
      <main className="mx-auto max-w-3xl space-y-5 px-4 py-6">
        <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5" variant="outline" onClick={() => router.push(backHref)}>{backLabel}</Button>
        <div ref={questionStartRef} tabIndex={-1} className="scroll-mt-24 outline-none">
          <QuestionCard question={question} progress={{ current: index, total }} />
        </div>
        {!answerPending && <DescriptiveAnswerCard
          key={question.id}
          question={question}
          defaultOpen={revealed}
          showExplanation={!explanationDestinations}
          onReveal={open => updateAnswer({ revealed: open })}
          onNext={!explanationDestinations && !topicContinuation && (!onPrevious || revealed) ? () => goNext("explanation_footer") : undefined}
          nextLabel={nextLabel}
        />}
        {!answerPending && explanationDestinations && <>
          <section aria-label="解説" className="rounded-2xl border border-border bg-card p-5">
            <Markdown>{displayQuestionExplanation(question, question.explanation)}</Markdown>
          </section>
          <ExplanationContinuation destinations={explanationDestinations} questionId={question.id} exam={question.exam} onNavigate={recordExplanation} />
        </>}
        {!answerPending && revealed && !explanationDestinations && topicContinuation && (
          <ExplanationContinuation topic={topicContinuation} questionId={question.id} exam={question.exam}
            onNext={() => goNext("explanation_footer")} nextLabel={nextLabel} onNavigate={recordExplanation} />
        )}
        {renderNavigation(!revealed)}
      </main>
    );
  }

  if (answerInputIssue(question)) {
    // Practice pools leave these out. An old link still gets the explanation
    // and a way forward instead of a screen without any control.
    return (
      <main className="mx-auto max-w-3xl space-y-5 px-4 py-6">
        <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5" variant="outline" onClick={() => router.push(backHref)}>{backLabel}</Button>
        <div ref={questionStartRef} tabIndex={-1} className="scroll-mt-24 outline-none">
          <QuestionCard question={question} progress={{ current: index, total }} />
        </div>
        <section aria-label="解説" className="space-y-4 rounded-2xl border border-border bg-card p-5">
          <Markdown>{displayQuestionExplanation(question, question.explanation)}</Markdown>
          {explanationDestinations
            ? <ExplanationContinuation destinations={explanationDestinations} questionId={question.id} exam={question.exam} onNavigate={recordExplanation} />
            : <Button onClick={() => goNext("explanation_footer")} className="min-h-11">{nextLabel}</Button>}
        </section>
        {renderNavigation(false)}
      </main>
    );
  }

  const native = question.type === "native-b";
  const numeric = question.type === "numeric";
  const ordering = question.type === "ordering";
  const answerKey = formatQuestionAnswerForDisplay(question, question.answer);
  const requiredSelections = requiredSelectionCount(question);
  const multiSelect = !ordering && requiredSelections > 1;
  const isCorrect = native ? nativeBResult?.isCorrect === true : ordering ? isOrderingAnswerCorrect(question, orderedSelected ?? []) : numeric ? isNumericAnswerCorrect(question, numericSelected ?? "") : multiSelect
    ? isCompleteSelectionCorrect(question.answer, picked, requiredSelections, question.acceptedAnswerCombinations)
    : isAcceptedAnswer(question.answer, selected);
  const selectionLabel = native ? nativeBResult?.slotResults.map((slot) => `${slot.label}: ${slot.selectedCandidateId ?? "未回答"}`).join(" / ") : ordering ? (orderedSelected?.filter(Boolean).join("→")) : numeric ? numericSelected : multiSelect ? (picked.length > 0 ? formatSelection(picked) : undefined) : selected;
  const accuracy = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : null;
  const frequency = answerPending ? undefined : question.frequency;
  const frequencyRevealed = revealed && finalized ? frequency : undefined;

  return (
    <div className="p3-page p3-quiz flex min-h-[calc(100dvh-3.5rem)] flex-col bg-background" data-revealed={revealed || undefined}>
      <div role="region" aria-label="クイズナビゲーション" className="sticky top-0 z-20 flex flex-col border-b border-border bg-card">
        <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center gap-x-2 gap-y-1 px-3 sm:py-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push(backHref)}
            aria-label={backLabel}
            className="hover:bg-muted min-h-11 min-w-11 h-auto whitespace-normal py-2.5"
          >
            <ArrowLeft aria-hidden="true" className="h-5 w-5" />
          </Button>
          {!onFinish && <div className="text-sm font-medium text-foreground">モード: {quizModeLabel(mode)}</div>}
          <div className="ml-auto flex flex-wrap items-center justify-end gap-x-2 gap-y-1 text-sm font-medium text-foreground sm:gap-x-3">
            {combo >= 2 && <ComboCounter combo={combo} />}
            <span
              className="flex items-center gap-1"
              aria-label={`経過時間 ${formatElapsed(elapsed)}`}
            >
              <Timer aria-hidden="true" className="h-4 w-4" />
              <span aria-hidden="true" className="tabular-nums">{formatElapsed(elapsed)}</span>
            </span>
            {!answerPending && (accuracy !== null ? (
              <span
                aria-label={`過去問の正答 ${stats.correct} / 回答済み ${stats.answered}（正答率 ${accuracy}%）`}
                className="tabular-nums"
              >
                <span aria-hidden="true">
                  過去問 {stats.correct}/{stats.answered}
                  <span className="ml-1 text-xs text-muted-foreground">
                    ({accuracy}%)
                  </span>
                </span>
              </span>
            ) : <span>未回答</span>)}
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="クイズ進捗"
          aria-valuenow={index + 1}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuetext={`${index + 1}問目 / 全${total}問`}
          className="p3-quiz-progress h-1 bg-muted"
        >
          <div
            className="h-full bg-primary motion-safe:transition-all motion-safe:duration-300"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex flex-1">
        <main aria-label="問題と解説"
          className="min-w-0 w-full flex-1 px-3 pb-[calc(5rem+var(--safe-bottom))] pt-2 sm:px-6"
          onTouchStart={onTouchStart}
          onTouchMove={event => {
            if (touchStart.current && (event.touches.length !== 1 || Math.abs(event.touches[0].clientY - touchStart.current.y) > 30)) touchStart.current = null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={onTouchEnd}
          onClickCapture={event => {
            if (Date.now() < suppressClickUntil.current) { event.preventDefault(); event.stopPropagation(); }
          }}
        >
          <div ref={questionStartRef} tabIndex={-1} className="relative mx-auto max-w-2xl scroll-mt-24 space-y-2 outline-none sm:space-y-4">
            <FrequencyLevel frequency={frequency} />
            <div data-quiz-question>
              <QuestionCard
                illustrated
                question={question}
                progress={{ current: index, total }}
              />
            </div>

            {question.acceptedAnswerCombinations && !revealed && (
              <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5" disabled={answerPending || picked.length < 1 || picked.length > requiredSelections}
                onClick={() => commitAnswer(formatSelection(picked), isCompleteSelectionCorrect(question.answer, picked, requiredSelections, question.acceptedAnswerCombinations), { kind: "multiple-choice", selected: [...picked] })}>
                回答を確定
              </Button>
            )}
            {multiSelect && !revealed && (
              <p className="rounded-xl border border-amber-300/60 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900 dark:border-amber-700/50 dark:bg-amber-950/40 dark:text-amber-100" data-testid="multi-select-hint">
                {selectionInstruction(question.answer, requiredSelections)}（選択中 {picked.length}/{requiredSelections}）
              </p>
            )}
            {native ? (
              <NativeBAnswerInput initialValue={nativeBResult ? Object.fromEntries(nativeBResult.slotResults.map(slot => [slot.label, slot.selectedCandidateId ?? ""])) : undefined} key={question.id} data={question.nativeB!} displayedImageUrls={question.imageUrls} imageSizes={question.figureDimensions} disabled={revealed || answerPending} onAnswer={onNativeBAnswer} />
            ) : ordering ? (
              <OrderingAnswerInput initialValue={orderedSelected} key={question.id} question={question} disabled={revealed || answerPending} onAnswer={onOrderingAnswer} />
            ) : numeric ? (
              <NumericAnswerInput initialValue={numericSelected} key={question.id} unit={question.numericAnswer!.unit} specification={question.numericAnswer} disabled={revealed || answerPending} onAnswer={onNumericAnswer} />
            ) : <div
              role={multiSelect ? "group" : "radiogroup"}
              aria-label={multiSelect ? `選択肢（${requiredSelections}つ選ぶ。数字キー1〜9・0・Enter/スペースで選択・解除）` : "選択肢（矢印キーで移動、数字キー1〜9・0・Enter/スペースで選択）"}
              className="space-y-2"
            >
              {question.choices &&
                getChoiceKeys(question.choices).map((key, idx) => {
                  const evidence = choiceFrequency(frequencyRevealed, key);
                  return (
                    <ChoiceButton
                      key={key}
                      paper
                      choiceKey={key}
                      displayLabel={choiceDisplayLabel(question, key)}
                      text={question.choices![key]!}
                      imageUrl={question.choiceImageUrls?.[key]}
                      imageAlt={choiceImageAlt(question, key)}
                      imageExam={question.exam}
                      imageDimensions={question.figureDimensions?.[question.choiceImageUrls?.[key] ?? ""]}
                      frequency={frequencyRevealed && evidence ? { choice: evidence, years: frequencyRevealed.years } : undefined}
                      revealed={revealed}
                      selected={multiSelect ? picked.includes(key) : selected === key}
                      correct={isAcceptedAnswer(question.answer, key)}
                      disabled={revealed || answerPending}
                      onClick={() => onSelect(key)}
                      shortcutIndex={idx < 10 ? (idx + 1) % 10 : null}
                      multiSelect={multiSelect}
                      {...choiceRoving.getRadioProps(idx)}
                    />
                  );
                })}
            </div>}

            <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
              {revealed
                ? isCorrect
                  ? `正解です。解説が表示されました。`
                  : `不正解です。正解は ${answerKey} です。解説が表示されました。`
                : ""}
            </div>

            {/* Shape/layout the static explanation while the learner reads. Keep
                it invisible, out of flow and inert until the explicit answer. */}
            {(revealed || preparedExplanationId === question.id) && (
              <div key={`explanation:${question.id}`} ref={answerResultRef} tabIndex={-1} aria-hidden={!revealed} inert={!revealed}
                className={`scroll-mt-24 space-y-4 outline-none${revealed ? "" : " invisible pointer-events-none absolute inset-x-0 top-0 h-0 overflow-hidden"}`} aria-label="解答結果">
                {frequencyRevealed && <FrequencyEvidence frequency={frequencyRevealed} prompt={question.question} />}
                <ExplanationCard
                  question={question}
                  nativeBResult={nativeBResult}
                  selected={selectionLabel}
                  isCorrect={isCorrect}
                  onNext={() => goNext("explanation_footer")}
                  nextLabel={nextLabel}
                  continuation={explanationDestinations ? { destinations: explanationDestinations, onNavigate: recordExplanation } : undefined}
                  topic={topicContinuation}
                  onTopicNavigate={recordExplanation}
                  explanationEndRef={explanationEndRef}
                  navigation={revealed && !native && !explanationDestinations ? renderNavigation(true, true) : undefined}
                />
                {revealed && <AnswerStudyShare moment={moment} id={question.id} path={questionPagePath(question)} title={questionShareTitle(question.question)} />}
                {revealed && (native || explanationDestinations) && renderNavigation(false, true)}
              </div>
            )}

            {showKeyboardHelp && (
              <KeyboardShortcutHelp onClose={() => setShowKeyboardHelp(false)} />
            )}
            {!revealed && <LearningPetCorner qualificationId={question.exam} questionId={question.id} compact appearanceOnly />}
          </div>

        </main>

      </div>


      {!revealed && renderNavigation(true, true)}

      {!quiet && burst && <FireworksBurst
        active
        level={burst?.level ?? "small"}
        onDone={() => setBurst(null)}
        key={burst?.nonce ?? 0}
      />}

      {!quiet && pendingAchievement && (
        <AchievementToast
          achievementId={pendingAchievement}
          onClose={() => setPendingAchievement(null)}
        />
      )}
    </div>
  );
}

function KeyboardShortcutHelp({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-label="キーボードショートカット一覧"
      aria-modal="false"
      className="mt-4 rounded-xl border border-border bg-card p-4 shadow-sm"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
          キーボードショートカット
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="ショートカット一覧を閉じる"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
        >
          ✕
        </button>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-xs">
        <dt className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          1 / 2 / 3 / 4
        </dt>
        <dd className="self-center text-zinc-600 dark:text-zinc-400">選択肢を選ぶ</dd>
        <dt className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          Enter / →
        </dt>
        <dd className="self-center text-zinc-600 dark:text-zinc-400">次の問題へ（解答後）</dd>
        <dt className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          R
        </dt>
        <dd className="self-center text-zinc-600 dark:text-zinc-400">スターをつける / 外す</dd>
        <dt className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          Esc
        </dt>
        <dd className="self-center text-zinc-600 dark:text-zinc-400">ダイアログを閉じる</dd>
        <dt className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          ?
        </dt>
        <dd className="self-center text-zinc-600 dark:text-zinc-400">このヘルプを表示 / 非表示</dd>
      </dl>
    </div>
  );
}

export function QuizCompleteScreen({
  stats,
  unanswered,
  elapsed,
  exam,
  mode,
  onBack,
  backLabel = "モード選択に戻る",
  scheduleUrl,
  showBatchScore = false,
  showPlanInstall = false,
}: {
  stats: { answered: number; correct: number };
  unanswered?: number;
  elapsed: number;
  exam: string;
  mode: string;
  onBack: () => void;
  backLabel?: string;
  scheduleUrl?: string;
  showBatchScore?: boolean;
  showPlanInstall?: boolean;
}) {
  const resultHeadingRef = React.useRef<HTMLHeadingElement>(null);
  const frequencyCompletionTracked = React.useRef(false);
  React.useEffect(() => { resultHeadingRef.current?.focus({ preventScroll: true }); resultHeadingRef.current?.scrollIntoView?.({ block: "center", behavior: "instant" }); }, []);
  const hasScore = stats.answered > 0;
  const accuracy = hasScore ? Math.round((stats.correct / stats.answered) * 100) : 0;

  React.useEffect(() => {
    if (mode === "frequent") {
      if (frequencyCompletionTracked.current) return;
      frequencyCompletionTracked.current = true;
      trackEvent({ name: "quiz_complete", exam, mode, total: stats.answered, accuracy });
    }
    posthogCapture("quiz_completed", {
      exam,
      mode,
      total: stats.answered,
      correct: stats.correct,
      accuracy,
      elapsed_seconds: elapsed,
    });
    // fire once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-background px-4 py-12">
      {!unanswered && <StudyReviewAfterResult answered={stats.answered} correct={stats.correct} />}
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
        <div className="mb-6 text-center">
          <ChihuahuaMascot pose="celebrate" size={100} className="mx-auto mb-2" />
          <h1 ref={resultHeadingRef} tabIndex={-1} className="text-2xl font-bold text-zinc-900 outline-none dark:text-zinc-50">{showBatchScore && hasScore ? <>{stats.answered}問中{stats.correct}問正解</> : "クイズ完了！"}</h1>
          {!hasScore ? <p className="mt-1 text-sm text-muted-foreground">回答した問題はありません</p> : !showBatchScore && <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {accuracy >= 80 ? "素晴らしい！" : accuracy >= 60 ? "いい調子です！" : "次は満点を狙おう！"}
          </p>}
        </div>

        <div className={`mb-6 grid gap-2 text-center sm:gap-3 ${hasScore ? "grid-cols-3" : "grid-cols-1"}`}>
          {hasScore && <>
            <div className="flex flex-col items-center rounded-2xl bg-sky-50 p-3 dark:bg-sky-950/30">
              <ProgressRing value={accuracy} size={56} strokeWidth={5} className="text-sky-600 dark:text-sky-400">
                <span className="text-base font-bold tabular-nums">{accuracy}%</span>
              </ProgressRing>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">正答率</div>
            </div>
            <div className="rounded-2xl bg-zinc-100 p-3 dark:bg-zinc-800">
              <div className="text-xl font-bold tabular-nums text-zinc-800 sm:text-2xl dark:text-zinc-100">{stats.correct}/{stats.answered}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">正解数</div>
            </div>
          </>}
          <div className="rounded-2xl bg-zinc-100 p-3 dark:bg-zinc-800">
            <div className="text-xl font-bold tabular-nums text-zinc-800 sm:text-2xl dark:text-zinc-100">{`${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}`}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">経過時間</div>
          </div>
        </div>

        {unanswered !== undefined && unanswered > 0 && <p className="mb-4 text-center text-sm text-muted-foreground">未回答 {unanswered}問</p>}

        <Button variant="primary" onClick={onBack} className="w-full min-h-11 min-w-11 h-auto whitespace-normal py-2.5">
          <ArrowLeft className="h-4 w-4" /> {backLabel}
        </Button>

        {showPlanInstall && <PlanCompletionShare answered={stats.answered} />}

        {scheduleUrl && (
          <details className="mt-5 rounded-xl border border-border px-4 text-sm">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">試験日程</summary>
            <a href={scheduleUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline">
              試験日・申込締切を次の資格で確認
            </a>
          </details>
        )}

        {/* 旗艦＝午後II論述AI採点への導線。論述区分 (ST/SA/PM/SM/AU) を解き終えた
            読者にだけ 1 回だけ提示する（解説カードと違い問題ごとに繰り返さない）。
            ゲートは AfternoonEssayHint 内の ESSAY_EXAM_CODES 単一情報源。 */}
        <AfternoonEssayHint exam={exam as ExamCode} />
      </div>
    </main>
  );
}
