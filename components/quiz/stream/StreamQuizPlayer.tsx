"use client";

import { practiceCategoryLabel } from "@/lib/questions/practice-session";

import { AnswerStudyShare, useAnswerStudyMoment } from "@/components/StudyAchievements";
import { questionShareTitle } from "@/lib/sharing/links";
import { questionPagePath } from "@/lib/seo/question-url";
import { readSettings } from "@/lib/storage/settings";
import { WeakMark } from "@/components/quiz/WeakMark";
import { isSelfReviewedDescriptiveQuestion } from "@/lib/questions/descriptive";
import { useNativeQuestionGrant, NativeAccessState } from "@/mobile/shared/NativeQuestionGate";
import { questionSourceEdition, questionSourceExam } from "@/lib/questions/source-label";


import * as React from "react";
import { usePetLearning } from "@/components/pet/usePetLearning";
import { LearningPetCorner } from "@/components/pet/LearningPetCorner";
import type { NativeBGrade } from "@/lib/questions/types";
import { gradeNativeB, serializeNativeBSelections, type NativeBSelections } from "@/lib/questions/native-b";
import { NativeBAnswerInput, NativeBFeedback } from "../NativeBAnswer";
import { DescriptiveAnswerCard } from "../DescriptiveAnswerCard";
import { QuestionCard } from "../QuestionCard";
import { QuestionBody } from "../QuestionBody";
import { QuestionFigures } from "../QuestionFigures";
import { isAcceptedAnswer, CHOICE_SHORTCUTS, getChoiceKeys } from "@/lib/questions/answers";
import Link from "@/components/navigation/IntentLink";
import { useRouter } from "next/navigation";
import type { ChoiceKey, Question } from "@/lib/questions/types";
import { choiceDisplayLabel, choiceImageAlt, formatQuestionAnswerForDisplay, questionNumberForLearner } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { isOrderingAnswerCorrect } from "@/lib/questions/ordering";
import { OrderingAnswerInput } from "../OrderingAnswerInput";
import { NumericAnswerInput } from "../NumericAnswerInput";
import { isNumericAnswerCorrect } from "@/lib/questions/numeric";
import { createHistoryStore } from "@/lib/storage/history";
import { FOCUSABLE_SELECTOR, trapTabTarget } from "@/lib/a11y/focus-trap";
import { ArrowLeft, ChevronUp, ChevronDown, Check, X, Flame } from "lucide-react";
import { StreamSummary } from "./StreamSummary";
import { ComboFireworks } from "./ComboFireworks";
import { useQuestionActivity } from "@/lib/study-plan/use-question-activity";
import { reportStudyAnswer } from "@/lib/study-presence-client";
import { isPracticeBreak, PRACTICE_BREAK_SIZE as SUMMARY_AT, usePracticeBreakAds } from "@/mobile/src/native-interstitial";


interface AnswerLog {
  questionId: string;
  selected: string | null;
  correct: boolean;
  nativeBResult?: NativeBGrade;
}

function StreamChoiceContent({ question, choiceKey }: { question: Question; choiceKey: ChoiceKey }) {
  const text = question.choices?.[choiceKey];
  const imageUrl = question.choiceImageUrls?.[choiceKey];
  return (
    <span className="min-w-0 flex-1 pt-0.5">
      {text}
      {imageUrl && (
        // Preserve the dimensions of the crop from the official question paper.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt={choiceImageAlt(question, choiceKey) ?? `選択肢${choiceDisplayLabel(question, choiceKey)}の図`} className="mt-2 h-auto max-w-full rounded border border-border bg-white p-2" loading="lazy" />
      )}
    </span>
  );
}

export function StreamQuizPlayer({ questions, backHref = "/ipa" }: { questions: Question[]; backHref?: string }) {
  const pet = usePetLearning();
  const router = useRouter();
  const history = React.useMemo(() => createHistoryStore(), []);
  const [index, setIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<AnswerLog[]>([]);
  const [selected, setSelected] = React.useState<ChoiceKey | null>(null);
  const [nativeBResult, setNativeBResult] = React.useState<NativeBGrade | undefined>();
  const [revealed, setRevealed] = React.useState(false);
  const [combo, setCombo] = React.useState(0);
  const [showFireworks, setShowFireworks] = React.useState(false);
  const [showSummary, setShowSummary] = React.useState(false);
  const hasNext = index + 1 < questions.length;
  const breakAds = usePracticeBreakAds(hasNext ? Math.ceil(answers.length / SUMMARY_AT) : 0);
  const [transitioning, setTransitioning] = React.useState<"none" | "out">("none");
  const [reviewing, setReviewing] = React.useState(false);
  const answerFinalized = React.useRef(false);
  const advancingRef = React.useRef(false);
  const descriptiveStartRef = React.useRef<HTMLDivElement>(null);
  const questionStartRef = React.useRef<HTMLDivElement>(null);
  const explanationRef = React.useRef<HTMLDivElement>(null);
  // The review trigger unmounts while the overlay is open (canReview === false),
  // so restore focus to it when the overlay closes — otherwise keyboard users
  // are stranded at document.body (WCAG 2.4.3).
  const reviewTriggerRef = React.useRef<HTMLButtonElement | null>(null);
  const prevReviewingRef = React.useRef(reviewing);
  React.useEffect(() => {
    if (prevReviewingRef.current && !reviewing) {
      reviewTriggerRef.current?.focus({ preventScroll: true });
    }
    prevReviewingRef.current = reviewing;
  }, [reviewing]);

  const question = questions[index];
  const questionId = question?.id;
  React.useEffect(() => {
    answerFinalized.current = false;
  }, [index, questionId]);
  const { recordAnswer, recordExplanation, endRef } = useQuestionActivity(question, revealed);
  const { moment, recordMoment } = useAnswerStudyMoment();
  const nativePermission = useNativeQuestionGrant(question?.id);
  React.useEffect(() => {
    if (!nativePermission.allowed || showSummary || prevReviewingRef.current) return;
    const target = revealed ? explanationRef.current : questionStartRef.current;
    target?.focus({ preventScroll: true });
    if (target && revealed) target.closest("main")?.scrollTo?.({ top: target.offsetTop - 16, behavior: "instant" });
  }, [index, revealed, nativePermission.allowed, showSummary]);
  React.useEffect(() => {
    if (isSelfReviewedDescriptiveQuestion(question)) {
      descriptiveStartRef.current?.focus({ preventScroll: true });
      descriptiveStartRef.current?.scrollIntoView?.({ block: "start", behavior: "instant" });
    } else if (isSelfReviewedDescriptiveQuestion(questions[index - 1])) {
      window.scrollTo?.({ top: 0, behavior: "instant" });
    }
  }, [index, question, questions]);
  const lastAnswer = answers[answers.length - 1];
  const lastAnsweredQuestion = lastAnswer
    ? questions.find((q) => q.id === lastAnswer.questionId) ?? null
    : null;
  const canReview = !reviewing && lastAnsweredQuestion !== null && lastAnsweredQuestion.id !== question?.id;

  const goNext = React.useCallback(() => {
    if (advancingRef.current) return;
    recordExplanation();
    advancingRef.current = true;
    setTransitioning("out");
    window.setTimeout(() => {
      setNativeBResult(undefined);
      setSelected(null);
      setRevealed(false);
      setTransitioning("none");
      advancingRef.current = false;
      setIndex((prev) => {
        const next = prev + 1;
        if ((prev + 1) % SUMMARY_AT === 0) {
          setShowSummary(true);
          return prev;
        }
        if (next >= questions.length) {
          setShowSummary(true);
          return prev;
        }
        return next;
      });
    }, 280);
  }, [questions.length, recordExplanation]);

  const onNativeBAnswer = React.useCallback((selections: NativeBSelections) => {
    if (!question?.nativeB || question.type !== "native-b" || answerFinalized.current) return;
    answerFinalized.current = true;
    const result = gradeNativeB(question.nativeB, selections);
    const at = Date.now();
    recordAnswer(result.isCorrect, at);
    recordMoment(question.exam, question.id, result.isCorrect, at);
    reportStudyAnswer(question.exam);
    const selection = serializeNativeBSelections(question.nativeB, selections);
    setNativeBResult(result);
    setRevealed(true);
    setAnswers((previous) => [...previous, { questionId: question.id, selected: selection, correct: result.isCorrect, nativeBResult: result }]);
    if (readSettings().recordHistory) history.record({ id: question.id, selected: selection, correct: result.isCorrect, at, nativeBResult: result });
    pet.answer(question, { kind: "native-b", selections: Object.fromEntries(Object.entries(selections).filter((pair): pair is [string, string] => typeof pair[1] === "string")) });
    if (result.isCorrect) setCombo((previous) => previous + 1);
    else setCombo(0);
  }, [question, history, pet, recordAnswer, recordMoment]);

  const onSelect = React.useCallback(
    (key: ChoiceKey) => {
      if (!question || answerFinalized.current || question.type === "ordering" || question.type === "numeric") return;
      answerFinalized.current = true;
      const correct = isAcceptedAnswer(question.answer, key);
      const at = Date.now();
      recordAnswer(correct, at);
      recordMoment(question.exam, question.id, correct, at);
      reportStudyAnswer(question.exam);
      setSelected(key);
      setRevealed(true);
      setAnswers((prev) => [
        ...prev,
        { questionId: question.id, selected: key, correct },
      ]);
      if (readSettings().recordHistory) history.record({ id: question.id, selected: key, correct, at });
      pet.answer(question, { kind: "multiple-choice", selected: [key] });
      if (correct) {
        setCombo((c) => {
          const next = c + 1;
          if (next >= 3) {
            setShowFireworks(true);
            window.setTimeout(() => setShowFireworks(false), 1600);
          }
          return next;
        });
      } else {
        setCombo(0);
      }
    },
    [question, history, pet, recordAnswer, recordMoment],
  );

  const onOrderingAnswer = React.useCallback((value: ChoiceKey[]) => {
    if (!question || question.type !== "ordering" || answerFinalized.current) return;
    answerFinalized.current = true;
    const correct = isOrderingAnswerCorrect(question, value);
    const at = Date.now();
    recordAnswer(correct, at);
    recordMoment(question.exam, question.id, correct, at);
    reportStudyAnswer(question.exam);
    const display = value.filter(Boolean).join("→");
    setRevealed(true);
    setAnswers((previous) => [...previous, { questionId: question.id, selected: display, correct }]);
    if (readSettings().recordHistory) history.record({ id: question.id, selected: value.join("→"), correct, at });
    pet.answer(question, { kind: "ordering", selected: [...value] });
    if (correct) {
      setCombo((previous) => {
        const next = previous + 1;
        if (next >= 3) {
          setShowFireworks(true);
          window.setTimeout(() => setShowFireworks(false), 1600);
        }
        return next;
      });
    } else setCombo(0);
  }, [question, history, pet, recordAnswer, recordMoment]);

  const onNumericAnswer = React.useCallback((value: string) => {
    if (!question || question.type !== "numeric" || answerFinalized.current) return;
    answerFinalized.current = true;
    const correct = isNumericAnswerCorrect(question, value);
    const at = Date.now();
    recordAnswer(correct, at);
    recordMoment(question.exam, question.id, correct, at);
    reportStudyAnswer(question.exam);
    setRevealed(true);
    setAnswers(previous => [...previous, { questionId: question.id, selected: value, correct }]);
    if (readSettings().recordHistory) history.record({ id: question.id, selected: value, correct, at });
    pet.answer(question, { kind: "numeric", value });
    if (correct) setCombo(previous => previous + 1);
    else setCombo(0);
  }, [question, history, pet, recordAnswer, recordMoment]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!question || showSummary || reviewing || (isSelfReviewedDescriptiveQuestion(question))) return;
      if (e.target instanceof HTMLElement) {
        const tag = e.target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      }
      // Don't hijack browser/OS shortcuts: Ctrl/Cmd+1–4 switches tabs, etc.
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!revealed && question.type !== "ordering") {
        const i = CHOICE_SHORTCUTS.indexOf(e.key);
        if (i >= 0 && i < getChoiceKeys(question.choices).length) {
          e.preventDefault();
          onSelect(getChoiceKeys(question.choices)[i]);
        }
      } else if (revealed && e.key === "Enter" && !(e.target instanceof HTMLElement && e.target.closest("button, a, summary"))) {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onSelect, goNext, revealed, showSummary, reviewing, question]);

  if (!nativePermission.allowed) return <NativeAccessState permission={nativePermission}/>;
  if (!question) return null;

  if (showSummary && isSelfReviewedDescriptiveQuestion(question) && answers.length === 0) {
    return (
      <main className="mx-auto max-w-3xl space-y-5 px-4 py-6">
        <h1 className="text-xl font-semibold">記述の確認を終えました</h1>
        <p>記述答案は自動採点していません。独自解答例とご自身の答案を照らして確認してください。</p>
        <Link href={backHref} className="inline-block min-h-11 py-3 underline">戻る</Link>
      </main>
    );
  }

  if (showSummary) {
    const recent = answers.slice(-SUMMARY_AT);
    return (
      <StreamSummary
        backHref={backHref}
        recentAnswers={recent}
        totalAnswered={answers.length}
        onContinue={() => {
          if (index + 1 >= questions.length) {
            router.push(backHref);
            return;
          }
          setIndex((i) => i + 1);
          setShowSummary(false);
        }}
        canContinue={index + 1 < questions.length}
        breakAds={isPracticeBreak(answers.length, hasNext) ? breakAds : null}
      />
    );
  }

  if (isSelfReviewedDescriptiveQuestion(question)) {
    return (
      <main className="mx-auto max-w-3xl space-y-5 px-4 py-6">
        <Link href={backHref} className="inline-block min-h-11 py-3 underline">戻る</Link>
        <div ref={descriptiveStartRef} tabIndex={-1} className="scroll-mt-24 outline-none">
          <QuestionCard question={question} progress={{ current: index, total: questions.length }} />
        </div>
        <DescriptiveAnswerCard key={question.id} question={question} onNext={goNext} />
      </main>
    );
  }

  const answerKey = formatQuestionAnswerForDisplay(question, question.answer);

  return (
    <div
      data-study-presence-exam={question.exam}
      className="relative flex h-[calc(100dvh-3.5rem)] min-h-[calc(100dvh-3.5rem)] flex-col overflow-hidden bg-background text-foreground select-none"
    >
      <header className="relative z-20 flex items-center justify-between px-4 pt-4 pb-2">
        <Link
          href={backHref}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-muted p-2 backdrop-blur hover:bg-muted/80"
          aria-label="戻る"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full bg-muted px-3 py-1 backdrop-blur">
            {index + 1} / {questions.length}
          </span>
          {canReview && (
            <button
              ref={reviewTriggerRef}
              type="button"
              onClick={() => setReviewing(true)}
              className="flex min-h-11 items-center gap-1 rounded-full bg-muted px-3 py-1 text-foreground/85 backdrop-blur transition-colors hover:bg-muted/80"
              aria-label="直前に解いた問題に戻る"
            >
              <ChevronDown className="h-3 w-3" />
              直前の問題
            </button>
          )}
          {combo >= 2 && (
            <span className="flex items-center gap-1 rounded-full bg-amber-500/30 px-3 py-1 text-amber-200 backdrop-blur">
              <Flame className="h-3 w-3" />
              {combo} 連続正解
            </span>
          )}
        </div>
      </header>

      <main
        className={`relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-20 transition-all duration-300 ${
          transitioning === "out" ? "-translate-y-8 opacity-0" : "translate-y-0 opacity-100"
        }`}
        key={question.id}
      >
        <div className="mb-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-card px-2 py-0.5 ring-1 ring-border">
            {questionSourceExam(question)} {questionSourceEdition(question)}
          </span>
          <span className="rounded-full bg-card px-2 py-0.5 ring-1 ring-border">
            {questionNumberForLearner(question)}
          </span>
          <span className="rounded-full bg-primary-soft px-2 py-1 text-primary-soft-foreground">
            {practiceCategoryLabel(question.category, question.exam)}
          </span>
        </div>

        <div ref={questionStartRef} tabIndex={-1} role="region" aria-label="ストリームの問題" className="mb-4 shrink-0 rounded-2xl outline-none bg-card p-5 text-[15px] leading-relaxed ring-1 ring-border backdrop-blur">
          <QuestionBody text={question.question} />
          <QuestionFigures question={question} />
        </div>

        <WeakMark id={question.id} />
        <div className="space-y-2">
          {question.type === "native-b" ? <NativeBAnswerInput key={question.id} data={question.nativeB!} displayedImageUrls={question.imageUrls} disabled={revealed} onAnswer={onNativeBAnswer} /> : question.type === "ordering" ? <OrderingAnswerInput key={question.id} question={question} disabled={revealed} onAnswer={onOrderingAnswer} /> : question.type === "numeric" ? <div className="text-foreground"><NumericAnswerInput key={question.id} unit={question.numericAnswer!.unit} specification={question.numericAnswer} disabled={revealed} onAnswer={onNumericAnswer} /></div> : question.choices &&
            getChoiceKeys(question.choices).map((key) => {
              const isCorrect = isAcceptedAnswer(question.answer, key);
              const isSelected = selected === key;
              let cls =
                "border-border bg-card text-foreground hover:bg-muted active:bg-muted/80";
              if (revealed) {
                if (isCorrect) cls = "border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-100";
                else if (isSelected) cls = "border-red-500 bg-red-50 text-red-950 dark:border-red-400 dark:bg-red-950/50 dark:text-red-100";
                else cls = "border-border bg-muted/40 text-muted-foreground";
              } else if (isSelected) {
                cls = "border-sky-400 bg-sky-500/20 text-sky-50";
              }
              return (
                <button
                  key={key}
                  onClick={() => onSelect(key)}
                  disabled={revealed}
                  className={`flex w-full items-start gap-3 min-h-14 rounded-2xl border-2 px-4 py-3 text-left text-sm leading-snug backdrop-blur transition-all ${cls}`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      revealed && isCorrect
                        ? "bg-emerald-700 text-white dark:bg-emerald-400 dark:text-emerald-950"
                        : revealed && isSelected
                          ? "bg-red-700 text-white dark:bg-red-400 dark:text-red-950"
                          : isSelected
                            ? "bg-sky-500 text-white"
                            : "bg-muted"
                    }`}
                  >
                    {choiceDisplayLabel(question, key)}
                  </span>
                  <StreamChoiceContent question={question} choiceKey={key} />
                  {revealed && isCorrect && (
                    <Check className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
                  )}
                  {revealed && isSelected && !isCorrect && (
                    <X className="h-4 w-4 shrink-0 text-red-300" />
                  )}
                </button>
              );
            })}
        </div>

        {revealed && (
          <div ref={explanationRef} tabIndex={-1} role="region" aria-label="ストリームの解説" className="motion-safe:animate-in motion-safe:slide-in-from-bottom-4 mt-4 rounded-2xl outline-none bg-card p-4 text-sm ring-1 ring-border backdrop-blur">
            {question.type === "native-b" && <NativeBFeedback data={question.nativeB!} result={nativeBResult} />}
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                正解: {answerKey}
              </span>
              <span className="text-muted-foreground">読んだら次の問題へ</span>
            </div>
            <div className="mt-2 text-foreground/85"><QuestionBody text={displayQuestionExplanation(question, question.explanation, true) || "解説は準備中です。"} /></div>
            <AnswerStudyShare moment={moment} id={question.id} path={questionPagePath(question)} title={questionShareTitle(question.question)} />
            <span ref={endRef} aria-hidden="true" className="block h-px" />
          </div>
        )}
        <LearningPetCorner qualificationId={question.exam} questionId={question.id} compact />
      </main>

      {revealed && (
        <button
          onClick={goNext}
          className="pb-safe absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-2 border-t border-border bg-primary py-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          <ChevronUp className="h-4 w-4 motion-safe:animate-bounce" />
          次の問題へ
        </button>
      )}

      {reviewing && lastAnsweredQuestion && lastAnswer && (
        <ReviewOverlay
          question={lastAnsweredQuestion}
          answer={lastAnswer}
          onClose={() => setReviewing(false)}
        />
      )}

      {showFireworks && <ComboFireworks />}
    </div>
  );
}

function ReviewOverlay({
  question,
  answer,
  onClose,
}: {
  question: Question;
  answer: AnswerLog;
  onClose: () => void;
}) {
  const dialogRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Push focus into the overlay on open so keyboard users land inside this
  // aria-modal dialog instead of staying on the page behind it.
  React.useEffect(() => {
    const t = window.setTimeout(() => {
      dialogRef.current
        ?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
        ?.focus({ preventScroll: true });
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  // Trap Tab focus inside the overlay (WCAG 2.4.3). aria-modal alone does not
  // stop the browser from tabbing into the inert quiz behind it.
  const onDialogKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);
    const target = trapTabTarget(
      focusables,
      document.activeElement as HTMLElement | null,
      e.shiftKey,
    );
    if (target) {
      e.preventDefault();
      target.focus({ preventScroll: true });
    }
  };

  const answerKey = formatQuestionAnswerForDisplay(question, question.answer);

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur"
      role="dialog"
      aria-modal="true"
      aria-label="直前に解いた問題の復習"
      onKeyDown={onDialogKeyDown}
    >
      <header className="flex items-center justify-between px-4 pt-4 pb-2">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-muted p-2 text-foreground hover:bg-muted/80"
          aria-label="閉じる"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <span className="rounded-full bg-muted px-3 py-1 text-xs text-foreground/85">
          直前の問題（復習）
        </span>
        <span className="w-9" aria-hidden="true" />
      </header>

      <div className="flex-1 overflow-y-auto px-5 pb-8">
        <div className="mb-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-card px-2 py-0.5 ring-1 ring-border">
            {questionSourceExam(question)} {questionSourceEdition(question)}
          </span>
          <span className="rounded-full bg-card px-2 py-0.5 ring-1 ring-border">
            {questionNumberForLearner(question)}
          </span>
          <span className="rounded-full bg-primary-soft px-2 py-1 text-primary-soft-foreground">
            {practiceCategoryLabel(question.category, question.exam)}
          </span>
        </div>

        <div className="mb-4 rounded-2xl bg-card p-5 text-[15px] leading-relaxed text-foreground ring-1 ring-border">
          <QuestionBody text={question.question} />
          <QuestionFigures question={question} />
        </div>

        <div className="mb-4 space-y-2">
          {question.type === "native-b" ? <NativeBFeedback data={question.nativeB!} result={answer.nativeBResult} /> : question.type === "ordering" ? <div className="rounded-xl border border-border p-4 text-sm">あなたの回答: {answer.selected ? formatQuestionAnswerForDisplay(question, answer.selected) : "—"}</div> : question.choices &&
            getChoiceKeys(question.choices).map((key) => {
              const isCorrect = isAcceptedAnswer(question.answer, key);
              const isSelected = answer.selected === key;
              let cls = "border-border bg-muted/40 text-muted-foreground";
              if (isCorrect) cls = "border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-100";
              else if (isSelected) cls = "border-red-500 bg-red-50 text-red-950 dark:border-red-400 dark:bg-red-950/50 dark:text-red-100";
              return (
                <div
                  key={key}
                  className={`flex w-full items-start gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm leading-snug ${cls}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">
                    {choiceDisplayLabel(question, key)}
                  </span>
                  <StreamChoiceContent question={question} choiceKey={key} />
                  {isCorrect && <Check className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />}
                  {isSelected && !isCorrect && (
                    <X className="h-4 w-4 shrink-0 text-red-300" />
                  )}
                </div>
              );
            })}
        </div>

        <div className="rounded-2xl bg-card p-4 text-sm text-foreground ring-1 ring-border">
          <div className="mb-2 flex flex-wrap items-start justify-between gap-2 text-xs">
            <span className="font-semibold text-emerald-700 dark:text-emerald-300">正解: {answerKey}</span>
            <span className={answer.correct ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300"}>
              あなたの回答: {question.type === "native-b" ? `正答枠数 ${answer.nativeBResult?.correctSlots ?? 0}/5` : answer.selected ? formatQuestionAnswerForDisplay(question, answer.selected) : "—"} / {answer.correct ? "正解" : "不正解"}
            </span>
          </div>
          <div className="whitespace-pre-wrap leading-relaxed text-foreground/85">
            <QuestionBody text={displayQuestionExplanation(question, question.explanation, true) || "解説は準備中です。"} />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="pb-safe absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-2 min-h-12 border-t border-border bg-primary py-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
      >
        <ChevronUp className="h-4 w-4" />
        現在の問題に戻る
      </button>
    </div>
  );
}
