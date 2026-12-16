"use client";

import { SiteAnchor } from "@/components/navigation/SiteLink";
import { AnswerStudyShare, useAnswerStudyMoment } from "@/components/StudyAchievements";
import { StudyReviewAfterResult } from "@/components/StudyReviewAfterResult";
import { libraryQuestionSharePath, questionShareTitle } from "@/lib/sharing/links";
import Link from "@/components/navigation/IntentLink";
import { useQuestionActivity } from "@/lib/study-plan/use-question-activity";
import { createHistoryStore } from "@/lib/storage/history";
import { WeakMark } from "@/components/quiz/WeakMark";
import { FrequencyEvidence, FrequencyLevel } from "@/components/frequency/QuestionFrequency";
import { libraryChoiceFrequency } from "@/lib/frequency/display";
import type { LibraryFrequencyItem } from "@/lib/frequency/library-session";
import { writeFrequentPosition } from "@/lib/frequency/resume";
import { trackFrequencyEvent } from "@/lib/analytics/frequency";
import { trackEvent } from "@/lib/analytics/events";
import { PracticeDailyLimit } from "@/components/quiz/PracticeTransition";
import { PracticeRequestError } from "@/lib/billing/guest-client";
import { MEMBERSHIP_CHECK_PENDING, MEMBERSHIP_CHECK_PENDING_MESSAGE } from "@/lib/billing/domain";
import { readSettings } from "@/lib/storage/settings";
import { recordSessionAnswer } from "@/lib/motivation/session";
import { SignedOutOnly, useAccountStatus } from "@/components/account/AccountNavigation";
import { useNativeQuestionGrant, NativeAccessState } from "@/mobile/shared/NativeQuestionGate";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  MinusCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { isExamReferenceOnly, excludeSurveyAssistantReferenceAnswers } from "@/lib/exam-library/survey-assistant-reference-policy";
import { SurveyAssistantReferencePanel } from "@/components/exam-library/survey-assistant-reference-panel";
import { posthogCapture } from "@/lib/posthog";
import { sendConversion } from "@/lib/billing/conversion-client";
import { reportStudyAnswer } from "@/lib/study-presence-client";
import { observeJourney } from "@/lib/billing/journey-client";
import { findExamEntry } from "@/lib/exam-library-catalog";
import { qualificationHubForEntry } from "@/lib/exam-qualification-hubs";
import { paperPlaceholder, type PaperQuestionIndex } from "@/mobile/shared/paper-index";
import { answerFiguresFor } from "@/lib/learning-assets";
import { AnswerFigureView } from "./answer-figure";
import { ChihuahuaMascot } from "@/components/ChihuahuaMascot";
import { StudyRewardCorner } from "@/components/home/StudyRewardCorner";
import { recordStudyReward } from "@/lib/study-reward";
import { readExamTabProgress, writeExamTabProgress } from "@/lib/exam-library-session";
import { ChoiceButton } from "@/components/quiz/ChoiceButton";
import { buttonVariants } from "@/components/ui/button";
import { Markdown } from "@/components/ui/markdown";
import { extractExamChoices } from "@/lib/exam-library-choices";
import { ExamQuestionFigure } from "@/components/exam-library/exam-question-figure";
import { ChoiceExplanationPanel } from "@/components/exam-library/choice-explanation-panel";
import { ExamLibraryCopilot } from "@/components/exam-library/exam-copilot";
import { ExamDeviceSavePanel } from "@/components/exam-library/exam-device-save-panel";
import {
  boilerAnswerPage,
  gradeExamAnswer,
  isScorableQuestion,
  officialPdfPageUrl,
  type ExamQuestion,
  type ExamSourceMode,
} from "@/lib/exam-library-model";
import {
  EXAM_PROGRESS_MEMO_MAX_LENGTH,
  answerResult,
  clearExamProgress,
  createExamProgress,
  getBrowserStorage,
  parseExamProgress,
  readExamProgressRaw,
  resetAnswers,
  saveExamProgress,
  subscribeExamProgress,
  summarizeExamProgress,
  type ExamSessionAnswers,
} from "@/lib/exam-library-progress";

interface ExamQuestionPlayerProps {
  initialQuestionId?: string;
  initialView?: "question" | "summary";
  examId: string;
  examTitle: string;
  pdfUrl: string;
  sourceMode?: ExamSourceMode;
  indexUrl: string;
  questions: readonly ExamQuestion[];
  questionIndex?: readonly PaperQuestionIndex[];
  allowFeedback?: boolean;
  resolveQuestion?: (id: string, signal: AbortSignal) => Promise<ExamQuestion>;
  resolveResults?: (answers: {id:string;choice:number|null;proof?:string}[], signal:AbortSignal) => Promise<{id:string;choice:number|null;result:"correct"|"incorrect"|"unscored"}[]>;
  frequencySession?: { revision: string; byId: ReadonlyMap<string, LibraryFrequencyItem> };
  paceSession?: { exam: string; onComplete: (answered: number, correct: number) => void };
}

type AnswerStatus = ReturnType<typeof answerResult> | "pending";

const STATUS_LABEL: Record<AnswerStatus, string> = {
  pending: "採点確認待ち",
  correct: "正解",
  incorrect: "不正解",
  unscored: "回答済み・採点なし",
  unanswered: "未回答",
};

const STATUS_MARK: Record<AnswerStatus, string> = {
  pending: "待",
  correct: "正",
  incorrect: "誤",
  unscored: "済",
  unanswered: "",
};

const STATUS_CELL_CLASS: Record<AnswerStatus, string> = {
  pending: "border-slate-400 bg-slate-50 text-slate-700",
  correct:
    "border-emerald-800 bg-emerald-50 text-emerald-950 dark:border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-50",
  incorrect:
    "border-red-800 bg-red-50 text-red-950 dark:border-red-300 dark:bg-red-950/50 dark:text-red-50",
  unscored:
    "border-slate-600 bg-slate-100 text-slate-950 dark:border-slate-300 dark:bg-slate-800 dark:text-white",
  unanswered:
    "border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100",
};

const primaryButton = buttonVariants({ variant: "primary", size: "lg" });
const secondaryButton = buttonVariants({ variant: "outline", size: "lg" });
const linkClass =
  "inline-flex min-h-11 items-center gap-1 font-semibold text-sky-900 underline decoration-2 underline-offset-4 [overflow-wrap:anywhere] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 dark:text-sky-200 forced-colors:text-[LinkText]";

function choiceText(choice: number | null | undefined): string {
  return typeof choice === "number" ? `（${choice}）` : "なし";
}

function authorityBadge(question: ExamQuestion): string {
  if (isExamReferenceOnly(question)) return "参照専用・採点対象外";
  if (isScorableQuestion(question)) return "公式正答で採点";
  if (question.answerAuthority === "descriptive") return "記述・自己確認";
  if (question.officialAllCandidatesCorrect) return "採点なし（公式は全員正解）";
  return "採点なし（公式正答未登録）";
}

function focusLater(ref: { readonly current: HTMLElement | null }) {
  requestAnimationFrame(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView?.({ block: "start", behavior: "instant" });
  });
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (target.isContentEditable || tag === "textarea" || tag === "select") return true;
  return tag === "input" && (target as HTMLInputElement).type !== "radio";
}

export function ExamQuestionPlayer({
  initialQuestionId,
  initialView = "question",
  examId,
  examTitle,
  pdfUrl,
  sourceMode = "official-pdf",
  indexUrl,
  questions: sourceQuestions,
  questionIndex,
  resolveQuestion,
  resolveResults,
  allowFeedback,
  paceSession,
  frequencySession,
}: ExamQuestionPlayerProps) {
  // The paper's complete ID set owns progress; granted bodies are a separate cache.
  const [granted, setGranted] = useState<Record<string, ExamQuestion>>({});
  const grantedRef = useRef(granted);
  const contentGeneration = useRef(0);
  const [contentError, setContentError] = useState("");
  const accountStatus = useAccountStatus(!!contentError);
  const [freeDaily, setFreeDaily] = useState<number>();
  const [contentAttempt, setContentAttempt] = useState(0);
  const [reviewResults, setReviewResults] = useState<Record<string, {choice:number|null;result:"correct"|"incorrect"|"unscored"}>>({});
  const [reviewError, setReviewError] = useState("");
  const questions = useMemo(() => questionIndex
    ? questionIndex.map(item => granted[item.id] ?? paperPlaceholder(item))
    : sourceQuestions, [questionIndex, granted, sourceQuestions]);
  const practiceQuestions = useMemo(() => questions.filter(question => !isExamReferenceOnly(question)), [questions]);
  const allIds = useMemo(() => questions.map((question) => question.id), [questions]);
  const byId = useMemo(
    () => new Map(questions.map((question) => [question.id, question])),
    [questions],
  );
  const [answers, setAnswerState] = useState<ExamSessionAnswers>({});
  const answersRef = useRef(answers);
  const setAnswers = useCallback((next: ExamSessionAnswers) => {
    // Input handlers can run again while the render still shows an open question.
    answersRef.current = next;
    setAnswerState(next);
  }, []);
  const [roundIds, setRoundIds] = useState<string[]>(allIds);
  const [retryRound, setRetryRound] = useState(false);
  const [pendingRetries, setPendingRetries] = useState<string[]>([]);
  const [index, setIndex] = useState(Math.max(0, allIds.indexOf(initialQuestionId ?? "")));
  const [view, setView] = useState<"question" | "summary">(initialView);
  const [draftChoice, setDraftChoice] = useState<number | null>(null);
  const [saveEnabled, setSaveEnabled] = useState(false);
  const [restoreHandled, setRestoreHandled] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const feedbackRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLHeadingElement>(null);
  const tabRestoredRef = useRef(false);
  const [tabRestoreReady, setTabRestoreReady] = useState(false);
  const firstChoiceRef = useRef<HTMLButtonElement>(null);

  // admin/exam-usage の資格別集計キー。ハブが未対応のカタログ項目は null のまま送る
  // (examId だけは残るが、資格別ランキングには計上されない)。
  const hubSlug = useMemo(() => {
    const entry = findExamEntry(examId);
    return entry ? (qualificationHubForEntry(entry)?.slug ?? null) : null;
  }, [examId]);

  // 端末内の保存データはマウント後だけ読む（サーバー描画では常に「なし」）
  const savedRaw = useSyncExternalStore(
    subscribeExamProgress,
    () => {
      const storage = getBrowserStorage();
      return storage ? readExamProgressRaw(storage, examId) : null;
    },
    () => null,
  );
  const saved = useMemo(
    () => parseExamProgress(savedRaw, examId, questions),
    [examId, questions, savedRaw],
  );
  const savedSubmittedCount = saved
    ? Object.values(saved.answers).filter((answer) => answer.submitted).length
    : 0;

  const currentId = roundIds[index];
  const current = currentId ? byId.get(currentId) : undefined;
  const nativePermission = useNativeQuestionGrant(resolveQuestion ? undefined : current?.id, examId);
  const currentAnswer = currentId ? answers[currentId] : undefined;
  const referenceOnly = Boolean(current && isExamReferenceOnly(current));
  const paper = currentId ? frequencySession?.byId.get(currentId) : undefined;
  const currentPaperId = paper?.paperId ?? examId;
  const currentPaperTitle = paper?.paperTitle ?? examTitle;
  const currentPdfUrl = paper?.pdfUrl ?? pdfUrl;
  const currentIndexUrl = paper?.indexUrl ?? indexUrl;
  const contentPending = !!resolveQuestion && view === "question" && !!currentId && !granted[currentId];
  const startedExam = useRef<string | null>(null);
  useEffect(() => {
    if (!current || referenceOnly || contentPending || view !== "question" || startedExam.current === examId) return;
    startedExam.current = examId;
    const entry = findExamEntry(currentPaperId);
    if (frequencySession) {
      trackFrequencyEvent("frequent_mode_started", examId);
      trackEvent({ name: "quiz_start", exam: examId, mode: "frequent" });
    }
    posthogCapture("quiz_started", { exam: frequencySession ? examId : entry?.subject ?? examId, examId: currentPaperId,
      ...(frequencySession ? { mode: "frequent" } : {}),
      player: "exam_library", year: entry?.date.slice(0, 4), hubSlug, total: practiceQuestions.length, question_displayed: true });
  }, [current, referenceOnly, contentPending, view, examId, currentPaperId, hubSlug, practiceQuestions.length, frequencySession]);
  const submitted = !referenceOnly && Boolean(currentAnswer?.submitted);
  const { recordAnswer: recordPaceAnswer, recordExplanation: recordPaceExplanation, endRef: paceEndRef } = useQuestionActivity(
    current && isScorableQuestion(current) && (!resolveQuestion || granted[current.id])
      ? { id: current.id, exam: paceSession?.exam ?? hubSlug ?? examId, type: "multiple-choice" } : null, submitted);
  const status: AnswerStatus = current ? answerResult(current, currentAnswer) : "unanswered";
  const resultFor = useCallback((question: ExamQuestion, source = answers): AnswerStatus => {
    const answer = source[question.id];
    if (!resolveQuestion || granted[question.id] || !answer?.submitted) return answerResult(question, answer);
    const result = reviewResults[question.id];
    return result && result.choice === answer.choice ? result.result : "pending";
  }, [answers, granted, resolveQuestion, reviewResults]);
  const summaryFor = useCallback((source: ExamSessionAnswers) => {
    const next = {...summarizeExamProgress(questions, {}), pending:0};
    if (questionIndex) next.scorable = questionIndex.filter(q=>q.scorable).length;
    for (const question of practiceQuestions) {
      const result = resultFor(question, source);
      if (result !== "unanswered") { next.answered++; next[result]++; }
    }
    return next;
  }, [questions, questionIndex, practiceQuestions, resultFor]);
  const summary = summaryFor(answers);
  const wrongIds = practiceQuestions.filter(q=>resultFor(q)==="incorrect").map(q=>q.id);
  const firstUnansweredIndex = allIds.findIndex((id) => !isExamReferenceOnly(byId.get(id)!) && !answers[id]?.submitted);

  // Only an explicitly opened current body consumes the daily quota.
  const neededIds = resolveQuestion && tabRestoreReady ? [...new Set([
    ...(view === "question" && currentId ? [currentId] : []),
  ])] : [];
  const neededKey = neededIds.join("|");
  useEffect(() => {
    if (!paceSession || !currentId) return;
    const url = new URL(location.href);
    url.searchParams.set("question", currentId);
    window.history.replaceState(window.history.state, "", url);
    if (frequencySession) writeFrequentPosition(paceSession.exam, frequencySession.revision, currentId);
  }, [currentId, paceSession, frequencySession]);
  useEffect(() => {
    if (!resolveQuestion || !neededKey) return;
    const controller = new AbortController();
    const generation = contentGeneration.current;
    setContentError("");
    void Promise.all(neededKey.split("|").map(async id => {
      if (grantedRef.current[id]) return;
      const question = await resolveQuestion(id, controller.signal);
      if (question.id !== id) throw new Error("問題の一致を確認できません。");
      if (controller.signal.aborted || generation !== contentGeneration.current) return;
      grantedRef.current = {...grantedRef.current, [id]:question};
      setGranted(grantedRef.current);
    })).catch(error => {
      if (controller.signal.aborted) return;
      setFreeDaily(error instanceof PracticeRequestError ? error.access?.freeDaily : undefined);
      setContentError(error instanceof Error ? error.message : "利用枠を確認できません。");
    });
    return () => controller.abort();
  }, [neededKey, resolveQuestion, contentAttempt]);
  const reviewKey = JSON.stringify(Object.entries(answers).filter(([id,a])=>a.submitted && !granted[id])
    .map(([id,a])=>({id,choice:a.choice,...(a.reviewProof?{proof:a.reviewProof}:{})})));
  useEffect(() => {
    if (!resolveResults || reviewKey === "[]") return;
    const controller = new AbortController();
    setReviewError("");
    void resolveResults(JSON.parse(reviewKey), controller.signal).then(rows => {
      if (!controller.signal.aborted) {
        setReviewResults(Object.fromEntries(rows.map(r=>[r.id,r])));
        if (rows.length < JSON.parse(reviewKey).length) setReviewError("unverified_answers");
      }
    }).catch(error => {if (!controller.signal.aborted) setReviewError(error instanceof Error ? error.message : "結果を確認できません。");});
    return () => controller.abort();
  }, [reviewKey, resolveResults, contentAttempt]);
  useEffect(() => {
    if (!resolveQuestion) return;
    const clear = () => {contentGeneration.current++;grantedRef.current={};setGranted({});setReviewResults({});setContentAttempt(n=>n+1);};
    window.addEventListener("mobile:entitlement-changed", clear);
    window.addEventListener("mobile:account-deleted", clear);
    return () => {window.removeEventListener("mobile:entitlement-changed", clear);window.removeEventListener("mobile:account-deleted", clear);};
  }, [resolveQuestion]);

  useEffect(() => {
    if (tabRestoredRef.current) return;
    tabRestoredRef.current = true;
    setTabRestoreReady(true);
    if (paceSession) return;
    const disk = getBrowserStorage();
    const diskProgress = disk ? parseExamProgress(readExamProgressRaw(disk, examId), examId, questions) : null;
    const progress = readExamTabProgress(examId, questions) ?? (initialView === "summary" ? diskProgress : null);
    if (!progress) return;
    // Browser tab state is unavailable during server rendering; restore after hydration.
    setAnswers(progress.answers);
    setSaveEnabled(Boolean(diskProgress));
    const lastIndex = allIds.indexOf(initialQuestionId ?? progress.lastQuestionId ?? "");
    setIndex(Math.max(0, lastIndex));
    setRestoreHandled(true);
  }, [allIds, examId, initialQuestionId, initialView, questions, paceSession, setAnswers]);

  /** 状態更新と（オン時のみ）端末保存を同時に行う */
  const commit = useCallback(
    (next: ExamSessionAnswers, lastQuestionId: string | null) => {
      next = excludeSurveyAssistantReferenceAnswers(next);
      setAnswers(next);
      if (paceSession) return true;
      const nextSummary = summaryFor(next);
      writeExamTabProgress(createExamProgress(examId, next, lastQuestionId), questions, examTitle, nextSummary);
      if (!saveEnabled) return false;
      const storage = getBrowserStorage();
      const ok =
        storage !== null &&
        saveExamProgress(storage, { ...createExamProgress(examId, next, lastQuestionId), summary: { ...nextSummary, examTitle } });
      if (!ok) {
        setSaveEnabled(false);
        setSaveStatus("端末への保存に失敗したため、保存をオフにしました。回答はこの画面では続けられます。");
      }
      return ok;
    },
    [examId, examTitle, questions, saveEnabled, summaryFor, paceSession, setAnswers],
  );

  const showQuestion = useCallback(
    (nextIndex: number, ids: readonly string[], source: ExamSessionAnswers) => {
      const id = ids[nextIndex];
      setIndex(nextIndex);
      setDraftChoice(id ? (source[id]?.choice ?? null) : null);
      setView("question");
      focusLater(headingRef);
    },
    [],
  );

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= roundIds.length) return;
      showQuestion(nextIndex, roundIds, answers);
      commit(answers, roundIds[nextIndex] ?? null);
    },
    [answers, commit, roundIds, showQuestion],
  );

  const showSummary = useCallback(() => {
    setView("summary");
    focusLater(summaryRef);
  }, []);

  const moveNext = useCallback(() => {
    recordPaceExplanation();
    if (paceSession && !submitted) return;
    if (index >= roundIds.length - 1 && paceSession) paceSession.onComplete(summary.correct + summary.incorrect, summary.correct);
    else if (index >= roundIds.length - 1) showSummary();
    else goTo(index + 1);
  }, [goTo, index, roundIds.length, showSummary, paceSession, recordPaceExplanation, submitted, summary.correct, summary.incorrect]);

  const { moment, recordMoment } = useAnswerStudyMoment();
  const recordScoredAnswer = useCallback((question: ExamQuestion, choice: number | null, persisted: boolean) => {
    if (!isScorableQuestion(question) || choice === null) return;
    const correct = gradeExamAnswer(question, choice) === "correct";
    const at = Date.now();
    if (paceSession) recordSessionAnswer({ id: question.id, correct, at, category: currentPaperTitle });
    if (frequencySession) trackEvent({ name: "quiz_answer", exam: examId, correct, mode: "frequent" });
    const entry = findExamEntry(currentPaperId);
    const qualification = paceSession?.exam ?? hubSlug ?? (entry ? `${entry.group}-${entry.subject}` : "");
    if (qualification) recordMoment(qualification, question.id, correct, at);
    if (!persisted || !readSettings().recordHistory) return;
    createHistoryStore().record({ id: question.id, selected: String(choice), correct, at });
    recordPaceAnswer(correct, at);
  }, [examId, currentPaperId, currentPaperTitle, hubSlug, paceSession, frequencySession, recordPaceAnswer, recordMoment]);

  const selectChoice = useCallback(
    (choice: number) => {
      if (!current || contentPending || isExamReferenceOnly(current) || answersRef.current[current.id]?.submitted || choice < 1 || choice > current.choiceCount) return;
      const persisted = commit({
        ...answersRef.current,
        [current.id]: { choice, memo: currentAnswer?.memo ?? "", submitted: true, reviewProof: (current as ExamQuestion & {reviewProof?:string}).reviewProof },
      }, current.id);
      const entry = findExamEntry(currentPaperId);
      recordStudyReward({ scope: `library:${currentPaperId}`, questionId: current.id, exam: entry ? `library:${entry.subject}` : "unknown", label: entry?.subject ?? "学習のひと休み" });
      setDraftChoice(choice);
      recordScoredAnswer(current, choice, persisted);
      reportStudyAnswer(paceSession?.exam ?? hubSlug);
      posthogCapture("exam_library_answered", { examId: currentPaperId, hubSlug: hubSlug ?? undefined, ...(frequencySession ? { mode: "frequent" } : {}) });
      sendConversion("guest_answered");
      observeJourney({ qualification: hubSlug ?? undefined, answer: true });
      focusLater(feedbackRef);
    },
    [commit, current, currentAnswer?.memo, currentPaperId, hubSlug, contentPending, paceSession, frequencySession, recordScoredAnswer],
  );

  const submitAnswer = useCallback(() => {
    if (!current || contentPending || isExamReferenceOnly(current) || answersRef.current[current.id]?.submitted) return;
    if (current.choiceCount > 0 && draftChoice === null) {
      firstChoiceRef.current?.focus();
      return;
    }
    const persisted = commit(
      {
        ...answersRef.current,
        [current.id]: {
          choice: current.choiceCount > 0 ? draftChoice : null,
          memo: currentAnswer?.memo ?? "",
          submitted: true,
          reviewProof: (current as ExamQuestion & {reviewProof?:string}).reviewProof,
        },
      },
      current.id,
    );
    // Opening a model answer is not an answered question. Reward choices only.
    if (current.choiceCount > 0) {
      recordScoredAnswer(current, draftChoice, persisted);
      const entry = findExamEntry(examId);
      recordStudyReward({ scope: `library:${examId}`, questionId: current.id, exam: entry ? `library:${entry.subject}` : "unknown", label: entry?.subject ?? "学習のひと休み" });
    }
    posthogCapture("exam_library_answered", { examId, hubSlug: hubSlug ?? undefined });
    if (current.choiceCount > 0 || currentAnswer?.memo?.trim()) {
      reportStudyAnswer(paceSession?.exam ?? hubSlug);
      sendConversion("guest_answered");
    }
    observeJourney({ qualification: hubSlug ?? undefined, answer: true });
    focusLater(feedbackRef);
  }, [commit, current, currentAnswer?.memo, draftChoice, examId, hubSlug, contentPending, paceSession, recordScoredAnswer]);

  const retryCurrent = useCallback(() => {
    if (!current || isExamReferenceOnly(current)) return;
    commit(resetAnswers(answers, [current.id]), current.id);
    setDraftChoice(null);
    if (current.choiceCount > 0) focusLater(firstChoiceRef);
    else focusLater(headingRef);
  }, [answers, commit, current]);

  const updateMemo = (value: string) => {
    if (!current || isExamReferenceOnly(current)) return;
    commit(
      {
        ...answers,
        [current.id]: {
          choice: currentAnswer?.choice ?? null,
          memo: value.slice(0, EXAM_PROGRESS_MEMO_MAX_LENGTH),
          submitted: currentAnswer?.submitted ?? false,
          reviewProof: currentAnswer?.reviewProof,
        },
      },
      current.id,
    );
  };

  const startRound = (ids: string[], retry: boolean, source: ExamSessionAnswers, startIndex = 0) => {
    if (!retry) setPendingRetries([]);
    setRoundIds(ids);
    setRetryRound(retry);
    showQuestion(startIndex, ids, source);
  };

  const retryWrong = () => {
    if (wrongIds.length === 0) return;
    // A refused review body must not erase the learner's historical answers.
    // Gated rounds clear each answer only after its body has been permitted.
    const next = resolveQuestion ? answers : resetAnswers(answers, wrongIds);
    setPendingRetries(resolveQuestion ? wrongIds : []);
    commit(next, wrongIds[0] ?? null);
    startRound(wrongIds, true, next);
  };

  useEffect(() => {
    if (!retryRound || view !== "question" || !currentId || !granted[currentId] || !pendingRetries.includes(currentId)) return;
    commit(resetAnswers(answers, [currentId]), currentId);
    setDraftChoice(null);
    setPendingRetries(ids=>ids.filter(id=>id!==currentId));
  }, [retryRound, view, currentId, granted, pendingRetries, answers, commit]);

  const continueUnanswered = () => {
    if (firstUnansweredIndex < 0) return;
    startRound(allIds, false, answers, firstUnansweredIndex);
  };

  const restartAll = () => {
    commit({}, allIds[0] ?? null);
    startRound(allIds, false, {});
  };

  const openFromReview = (id: string) => {
    const target = allIds.indexOf(id);
    if (target >= 0) startRound(allIds, false, answers, target);
  };

  const restoreSaved = () => {
    if (!saved) return;
    const lastIndex = saved.lastQuestionId ? allIds.indexOf(saved.lastQuestionId) : -1;
    const unanswered = allIds.findIndex((id) => !isExamReferenceOnly(byId.get(id)!) && !saved.answers[id]?.submitted);
    const startIndex = lastIndex >= 0 ? lastIndex : Math.max(unanswered, 0);
    setAnswers(saved.answers);
    writeExamTabProgress(saved, questions, examTitle, summaryFor(saved.answers));
    setSaveEnabled(true);
    setRestoreHandled(true);
    setSaveStatus("保存した進捗を読み込みました。以降の回答もこの端末に保存します。");
    startRound(allIds, false, saved.answers, startIndex);
  };

  const discardSaved = () => {
    const storage = getBrowserStorage();
    if (storage) clearExamProgress(storage, examId);
    setRestoreHandled(true);
    setSaveStatus("この端末の保存データを削除しました。");
  };

  const toggleSave = (enabled: boolean) => {
    const storage = getBrowserStorage();
    if (enabled) {
      const ok =
        storage !== null &&
        saveExamProgress(storage, { ...createExamProgress(examId, answers, currentId ?? null), summary: { ...summary, examTitle } });
      if (ok) {
        const overwrote = saved !== null && savedSubmittedCount > 0 && !restoreHandled;
        setSaveEnabled(true);
        setRestoreHandled(true);
        setSaveStatus(
          overwrote
            ? "以前の保存データを現在の回答で上書きし、この端末への保存を始めました。"
            : "この端末に進捗を保存しています。",
        );
      } else {
        setSaveStatus("このブラウザでは端末内に保存できませんでした。");
      }
      return;
    }
    setSaveEnabled(false);
    if (storage) clearExamProgress(storage, examId);
    setSaveStatus("保存をオフにし、この端末の保存データを削除しました。");
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (view !== "question" || !current) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || event.isComposing) {
        return;
      }
      if (isEditableTarget(event.target)) return;
      if (isExamReferenceOnly(current)) {
        const tag = event.target instanceof HTMLElement ? event.target.tagName.toLowerCase() : "";
        if ((event.key === "Enter" || event.key === "ArrowRight") && tag !== "button" && tag !== "a" && tag !== "summary") {
          event.preventDefault(); moveNext();
        }
        return;
      }
      if (/^[1-9]$/u.test(event.key) && !submitted) {
        const choice = Number(event.key);
        if (choice > current.choiceCount) return;
        event.preventDefault();
        selectChoice(choice);
        return;
      }
      if (event.key !== "Enter" && event.key !== "ArrowRight") return;
      if (event.key === "ArrowRight" && !submitted) return;
      const tag = event.target instanceof HTMLElement ? event.target.tagName.toLowerCase() : "";
      if (tag === "button" || tag === "a" || tag === "summary") return;
      event.preventDefault();
      if (submitted) moveNext();

    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, moveNext, selectChoice, submitAnswer, submitted, view]);

  if (!nativePermission.allowed) return <NativeAccessState permission={nativePermission} exam={paceSession?.exam ?? hubSlug}/>;
  const blockedNavigation = !paceSession && <nav aria-label="問題と結果" className="flex flex-wrap gap-4">
    <button type="button" disabled={index <= 0} onClick={() => goTo(index - 1)}>前の問題</button>
    <button type="button" disabled={index >= roundIds.length - 1} onClick={() => goTo(index + 1)}>次の問題</button>
    <button type="button" onClick={showSummary}>結果を見る</button>
  </nav>;
  if (contentPending && contentError === "daily_limit") return <>
    <PracticeDailyLimit allowFeedback={allowFeedback} resumeHref={location.pathname + location.search} exam={paceSession?.exam ?? hubSlug} freeDaily={freeDaily}
      sessionRemaining={frequencySession ? roundIds.length - index : undefined} mode={frequencySession ? "frequent" : undefined}
      onUnlocked={() => setContentAttempt(n => n + 1)} />
    {!paceSession && <div className="study-column pb-6">{blockedNavigation}</div>}
  </>;
  if (contentPending && contentError === MEMBERSHIP_CHECK_PENDING) return <section className="space-y-4" aria-live="polite">
    <p role="status">{MEMBERSHIP_CHECK_PENDING_MESSAGE}</p>
    <button type="button" onClick={() => setContentAttempt(n => n + 1)}>再確認</button>
    {blockedNavigation}
  </section>;
  if (contentPending) return <section className="space-y-4" aria-live="polite">
    {contentError ? <p role="alert">{contentError === "sign_in_required" ? accountStatus === "unauthenticated" ? "無料枠を端末間で共有するためログインが必要です。" : "利用状態を確認できません。もう一度お試しください。" : contentError}</p> : <p role="status">利用枠と回答済みの問題を確認しています…</p>}
    {contentError && <><button type="button" onClick={()=>setContentAttempt(n=>n+1)}>再確認</button><p><SignedOutOnly><SiteAnchor href={`/auth/signin?callbackUrl=${encodeURIComponent(frequencySession ? location.pathname + location.search : `/e-learning/exams/${examId}?question=${currentId ?? ""}`)}`}>ログイン・本人確認</SiteAnchor> · </SignedOutOnly><Link href="/billing">有料会員・購入復元</Link></p></>}
    {blockedNavigation}
  </section>;
  if (questions.length === 0) return null;

  const scoredAnswered = summary.correct + summary.incorrect;
  const shownChoice = submitted ? (currentAnswer?.choice ?? null) : draftChoice;
  const scorable = current ? isScorableQuestion(current) : false;
  const frequency = scorable && !referenceOnly && !contentPending ? current?.frequency : undefined;
  const frequencyRevealed = submitted && currentAnswer?.choice != null ? frequency : undefined;
  const parsedChoices = current ? (current.presentation ?? extractExamChoices(current.text, current.choiceCount)) : null;
  const sourcePage = current?.sourcePages?.[0];
  const answerPage = current ? boilerAnswerPage(currentPaperId, current.number) : undefined;
  const showRestore =
    saved !== null && savedSubmittedCount > 0 && !saveEnabled && !restoreHandled;

  return (
    <div className="grid gap-6">
      <div className="min-w-0">
        {!paceSession && showRestore && saved ? (
          <div
            role="region"
            aria-labelledby="exam-restore-title"
            className="mb-5 rounded-2xl border-2 border-sky-800 bg-sky-50 p-4 text-sky-950 dark:border-sky-300 dark:bg-sky-950/40 dark:text-sky-50 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]"
          >
            <h2 id="exam-restore-title" className="font-semibold">
              この端末に保存した進捗があります
            </h2>
            <p className="mt-1 text-sm leading-6">
              {savedSubmittedCount}問回答済み
              {saved.updatedAt
                ? `（${new Date(saved.updatedAt).toLocaleString("ja-JP", { dateStyle: "medium", timeStyle: "short" })}保存）`
                : ""}
              。再開すると、以降の回答もこの端末に保存します。
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button type="button" onClick={restoreSaved} className={primaryButton}>
                続きから再開
              </button>
              <button type="button" onClick={discardSaved} className={secondaryButton}>
                保存データを削除
              </button>
            </div>
          </div>
        ) : null}

        {view === "summary" ? (
          <section
            aria-labelledby="exam-summary-title"
            className="rounded-3xl border-2 border-slate-800 bg-white p-5 text-slate-950 dark:border-slate-300 dark:bg-slate-950 dark:text-white forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText] sm:p-7"
          >
            <ChihuahuaMascot pose="celebrate" size={80} className="mb-2" />
            <h2
              ref={summaryRef}
              id="exam-summary-title"
              tabIndex={-1}
              className="text-2xl font-semibold outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
            >
              {retryRound ? "解き直しの結果" : "結果と見直し"}
            </h2>
            {initialView !== "summary" && summary.answered === summary.total && summary.pending === 0 &&
              <StudyReviewAfterResult answered={scoredAnswered} correct={summary.correct} />}
            {summary.pending > 0 && <p role="status">{reviewError ? `${summary.pending}問の採点を確認できません。問題を開くと再確認できます。` : `${summary.pending}問の採点を確認しています。`}<button type="button" onClick={()=>setContentAttempt(n=>n+1)}>結果を再確認</button></p>}
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["回答", `${summary.answered}／${summary.total}問`],
                ["正解", `${summary.correct}問`],
                ["不正解", `${summary.incorrect}問`],
                ["採点なし", `${summary.unscored}問`],
              ].map(([term, value]) => (
                <div
                  key={term}
                  className="rounded-2xl border-2 border-slate-300 p-3 dark:border-slate-600 forced-colors:border-[CanvasText]"
                >
                  <dt className="text-xs font-semibold text-slate-600 dark:text-slate-300">{term}</dt>
                  <dd className="mt-1 text-xl font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm font-bold leading-6">
              {summary.pending > 0 ? "確認済みの回答だけを集計しています。"
                : scoredAnswered > 0
                ? `公式正答で採点した${scoredAnswered}問のうち${summary.correct}問が正解（${Math.round((summary.correct / scoredAnswered) * 100)}%）。`
                : "公式正答で採点した問題はまだありません。"}
              {summary.scorable < summary.total
                ? ` 全${summary.total}問のうち${summary.total - summary.scorable}問は公式正答が未登録または記述式のため採点しません。`
                : ""}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {wrongIds.length > 0 ? (
                <button type="button" onClick={retryWrong} className={primaryButton}>
                  <RotateCcw className="h-5 w-5" aria-hidden="true" />
                  間違えた{wrongIds.length}問を解き直す
                </button>
              ) : null}
              {firstUnansweredIndex >= 0 ? (
                <button type="button" onClick={continueUnanswered} className={secondaryButton}>
                  未回答の問題から続ける
                </button>
              ) : null}
              <button type="button" onClick={restartAll} className={secondaryButton}>
                すべての回答を消して最初から
              </button>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-600 dark:text-slate-300">
              {saveEnabled
                ? "この結果はこの端末（ブラウザ）に保存されています。"
                : "このタブで結果を保持しています。タブを閉じた後も残すには「この端末に保存する」をオンにしてください。"}
            </p>

            <h3 className="mt-7 text-lg font-semibold">回答の見直し</h3>
            <ol className="mt-3 divide-y divide-slate-200 rounded-2xl border-2 border-slate-300 dark:divide-slate-700 dark:border-slate-600 forced-colors:border-[CanvasText]">
              {practiceQuestions.map((question) => {
                const answer = answers[question.id];
                const itemStatus = resultFor(question);
                return (
                  <li
                    key={question.id}
                    className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold">
                        問{question.number}
                        <span
                          className={`ml-2 inline-block rounded-full border px-2 py-0.5 text-xs ${STATUS_CELL_CLASS[itemStatus]}`}
                        >
                          {STATUS_LABEL[itemStatus]}
                        </span>
                      </p>
                      <p className="text-xs leading-5 text-slate-700 dark:text-slate-200">
                        {question.choiceCount > 0 ? `あなたの回答 ${choiceText(answer?.submitted ? answer.choice : null)}` : "記述・メモ"}
                        {isScorableQuestion(question) && answer?.submitted
                          ? ` ／ 公式正答 ${choiceText(question.correctChoice)}`
                          : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openFromReview(question.id)}
                      aria-label={`問${question.number}を開く`}
                      className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-sky-900 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 dark:text-sky-200 forced-colors:text-[LinkText]"
                    >
                      開く
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        ) : current ? (
          <section
            data-study-presence-exam={referenceOnly ? undefined : hubSlug}
            aria-labelledby="exam-question-heading"
            className="rounded-2xl border border-border bg-card p-4 text-foreground shadow-sm forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText] sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p id="exam-progress-text" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {retryRound ? "解き直し " : ""}
                {index + 1}問目／{roundIds.length}問
              </p>
              <span className="rounded-full border border-slate-500 px-3 py-1 text-xs font-semibold">
                {authorityBadge(current)}
              </span>
            </div>
            <div
              className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 forced-colors:border forced-colors:border-[CanvasText]"
              aria-hidden="true"
            >
              <div
                className="h-full bg-primary forced-colors:bg-[Highlight]"
                style={{ width: `${Math.round(((index + 1) / roundIds.length) * 100)}%` }}
              />
            </div>
            <h2
              ref={headingRef}
              id="exam-question-heading"
              tabIndex={-1}
              aria-describedby="exam-progress-text"
              className="mt-3 scroll-mt-24 text-2xl font-semibold outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
            >
              問{current.number}
              {current.sourceQuestionNumber && current.sourceQuestionNumber !== current.number ? <span className="ml-2 text-sm font-normal">（原文の問{current.sourceQuestionNumber}）</span> : null}
              <span className="sr-only">（{currentPaperTitle}）</span>
            </h2>

            <div className="mt-3 space-y-2">
              {paper && <p className="text-sm text-muted-foreground">{currentPaperTitle}</p>}
              <FrequencyLevel frequency={frequency} />
              <ExamQuestionFigure question={current} exam={hubSlug ?? examId} prompt={parsedChoices?.prompt} />
            </div>

            {referenceOnly ? (
              <div className="mt-5">
                <SurveyAssistantReferencePanel notice={current.referenceNotice ?? "参照専用です。採点・履歴・復習には算入しません。"} explanation={current.explanation ?? ""} reasons={current.referenceReasons ?? []} officialKey={current.officialKey} />
                <a href={officialPdfPageUrl(current.originalPdf ?? currentPdfUrl, sourcePage)} target="_blank" rel="noopener noreferrer" className={linkClass}>原本問題PDFを確認</a>
                {current.answerPdf ? <a href={current.answerPdf} target="_blank" rel="noopener noreferrer" className={linkClass}>公式解答PDFの記録を確認</a> : null}
              </div>
            ) : current.choiceCount > 0 ? (
              <fieldset className="mt-5" aria-describedby="exam-answer-help">
                <legend className="text-base font-semibold">選択肢を選んで解答</legend>
                <p id="exam-answer-help" className="mt-1 text-sm leading-6 text-muted-foreground">
                  {scorable ? "選ぶと正解と解説を表示します。" : "選ぶと回答を記録します。この問題は採点しません。"}
                  <span className="hidden sm:inline"> 数字キー1〜{current.choiceCount}でも選べます。</span>
                </p>
                <div className="mt-3 grid gap-3" role="radiogroup" aria-label="選択肢">
                  {Array.from({ length: current.choiceCount }, (_, offset) => offset + 1).map((choice) => {
                    const evidence = !current.choiceExplanation?.choices.some(item => item.number === choice)
                      ? libraryChoiceFrequency(frequencyRevealed, choice) : undefined;
                    return (
                      <ChoiceButton
                        key={choice}
                        ref={choice === 1 ? firstChoiceRef : undefined}
                        choiceKey={`${choice}`}
                        text={parsedChoices?.choices[choice - 1]?.text ?? `図の（${choice}）`}
                        selected={shownChoice === choice}
                        correct={scorable && current.correctChoice === choice}
                        frequency={frequencyRevealed && evidence ? { choice: evidence, years: frequencyRevealed.years } : undefined}
                        revealed={submitted && scorable}
                        disabled={submitted}
                        shortcutIndex={choice}
                        onClick={() => selectChoice(choice)}
                        onKeyDown={(event) => {
                          if (submitted || !["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
                          event.preventDefault();
                          event.stopPropagation();
                          const radios = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]');
                          const offset = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
                          radios?.[(choice - 1 + offset + current.choiceCount) % current.choiceCount]?.focus();
                        }}
                      />
                    );
                  })}
                </div>
              </fieldset>
            ) : (
              <div className="mt-5">
                <p className="text-sm leading-6 text-slate-700 dark:text-slate-200">
                  {current.answerAuthority === "descriptive"
                    ? "記述・複数選択式の問題です。自動採点はしません。自分の解答を考えたら、模範解答と照らし合わせましょう。メモを書かずに読むこともできます。"
                    : "この問題は解答番号ボタンを用意できていません。画像で問題を確認してください。採点はしません。"}
                </p>
                <label htmlFor={`exam-memo-${current.id}`} className="mt-3 block font-semibold">
                  解答メモ（下書き・任意）
                </label>
                <textarea
                  id={`exam-memo-${current.id}`}
                  value={currentAnswer?.memo ?? ""}
                  onChange={(event) => updateMemo(event.target.value)}
                  maxLength={EXAM_PROGRESS_MEMO_MAX_LENGTH}
                  rows={6}
                  aria-describedby={`exam-memo-help-${current.id}`}
                  className="mt-2 w-full rounded-xl border-2 border-slate-400 bg-white p-3 text-base leading-7 text-slate-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 dark:border-slate-500 dark:bg-slate-900 dark:text-white forced-colors:border-[CanvasText]"
                />
                <p id={`exam-memo-help-${current.id}`} className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">
                  {saveEnabled
                    ? "メモはこの端末（ブラウザ）に保存されます。送信はしません。"
                    : "長期保存はオフです。同じタブ内の移動ではメモを保持し、タブを閉じると消えます。"}
                </p>
                {!submitted ? (
                  <button type="button" onClick={submitAnswer} className={`${primaryButton} mt-3 w-full sm:w-auto`}>
                    模範解答を見る
                  </button>
                ) : null}
              </div>
            )}

            {scorable && !referenceOnly && <WeakMark id={current.id} />}
            {!referenceOnly ? <StudyRewardCorner scope={`library:${examId}`} questionId={current.id} answered={submitted} /> : null}
            {submitted ? (
              <div
                data-answer-state={status}
                className={`mt-6 rounded-2xl border-2 p-4 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText] ${
                  status === "correct"
                    ? "border-emerald-800 bg-emerald-50 text-emerald-950 dark:border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-50"
                    : status === "incorrect"
                      ? "border-red-800 bg-red-50 text-red-950 dark:border-red-300 dark:bg-red-950/40 dark:text-red-50"
                      : "border-slate-600 bg-slate-50 text-slate-950 dark:border-slate-300 dark:bg-slate-900 dark:text-white"
                }`}
              >
                <h3
                  ref={feedbackRef}
                  tabIndex={-1}
                  className="flex scroll-mt-64 items-center gap-2 text-lg font-semibold outline-none focus-visible:ring-4 focus-visible:ring-current"
                >
                  {status === "correct" ? (
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  ) : status === "incorrect" ? (
                    <XCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
                  ) : (
                    <MinusCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
                  )}
                  {status === "correct"
                    ? "正解"
                    : status === "incorrect"
                      ? "不正解"
                      : current.choiceCount > 0
                        ? "回答を記録しました（採点なし）"
                        : "確認済み（採点なし）"}
                </h3>
                <div role="status" aria-live="polite" aria-atomic="true" className="mt-1 text-sm leading-6">
                  {current.choiceCount > 0 ? (
                    <p className="font-bold">
                      あなたの回答 {choiceText(currentAnswer?.choice)}
                      {scorable ? ` ／ 公式正答 ${choiceText(current.correctChoice)}` : ""}
                    </p>
                  ) : null}
                  {!scorable && !current.officialAllCandidatesCorrect ? (
                    <p className="mt-1">
                      {current.answerAuthority === "descriptive"
                        ? "記述式のため、このサイトでは正誤を判定しません。"
                        : "この問題は公式正答が未登録のため、正誤を表示しません。正答は公表元の資料で確認してください。"}
                    </p>
                  ) : null}
                </div>

                {frequencyRevealed && <div className="mt-3">
                  <FrequencyEvidence frequency={frequencyRevealed} prompt={parsedChoices?.prompt ?? current.text} />
                </div>}
                <div className="mt-4 border-t border-current/25 pt-3">
                  <h4 className="font-semibold">{current.answerAuthority === "descriptive" ? "模範解答・解説（学習用）" : scorable ? "AIによる学習用解説" : "参考解説（採点なし）"}</h4>
                  {current.choiceExplanation || current.explanation ? <p className="mt-1 text-xs leading-5">{answerPage ? "公式の正答・正答例を参照して、このサイトが学習用に整理した解答と解説です。公式原文とは表現や計算の丸め方が異なる場合があります。" : current.answerAuthority === "descriptive" ? "このサイトが作成した模範解答例です。公式の正答例ではありません。別の適切な答え方もあり、法令は出題時点で確認してください。" : "公式解説ではありません。法令の時点や出典も確認しながら学習してください。"}</p> : null}
                  {current.choiceExplanation ? (
                    <ChoiceExplanationPanel
                      explanation={current.choiceExplanation}
                      selectedChoice={currentAnswer?.choice}
                      frequency={frequencyRevealed}
                    />
                  ) : current.explanation ? (
                    <Markdown className="mt-1 min-w-0 [overflow-wrap:anywhere] leading-7 [&_p]:whitespace-pre-line [&_a]:text-blue-700 [&_a]:underline dark:[&_a]:text-blue-300">{current.explanation}</Markdown>
                  ) : (
                    <p className="mt-1 text-sm leading-6">
                      この問題の解説は準備中です。出典は公式PDF
                      {sourcePage ? `（${sourcePage}ページ）` : ""}で確認できます。
                    </p>
                  )}
                  {answerFiguresFor(current).length ? (
                    <div className="mt-4 grid gap-4">
                      {answerFiguresFor(current).map(figure => <AnswerFigureView key={figure.src} figure={figure}/>)}
                    </div>
                  ) : null}
                  <div className="mt-1 flex flex-wrap gap-x-4">
                    {current.answerPdf ? <a href={current.answerPdf} target="_blank" rel="noopener noreferrer" className={linkClass}>公式解答PDFを確認</a> : null}
                    {answerPage ? (
                      <a href={officialPdfPageUrl(currentPdfUrl, answerPage)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        公式の正答・正答例を確認（PDF {answerPage}ページ）
                        <span className="sr-only">（新しいタブで開きます）</span>
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : null}
                    <a
                      href={officialPdfPageUrl(current.originalPdf ?? currentPdfUrl, sourcePage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {sourceMode === "official-archive-copy" ? "公表PDFの保存コピー" : "公式PDF"}で問{current.sourceQuestionNumber ?? current.number}を確認
                      <span className="sr-only">（新しいタブで開きます）</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    {!scorable && current.answerAuthority !== "descriptive" ? (
                      <a href={currentIndexUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        公表ページを開く
                        <span className="sr-only">（新しいタブで開きます）</span>
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>

                {currentAnswer?.submitted && <AnswerStudyShare moment={moment} id={current.id}
                  path={libraryQuestionSharePath(currentPaperId, current.id)} title={questionShareTitle(current.text)} />}
                {paceSession && <span ref={paceEndRef} aria-hidden="true" />}
                <ExamLibraryCopilot
                  key={current.id}
                  examId={currentPaperId}
                  questionId={current.id}
                  selectedChoice={currentAnswer?.choice ?? null}
                />

                {!paceSession && current.choiceCount > 0 && status !== "correct" ? (
                  <button type="button" onClick={retryCurrent} className={`${secondaryButton} mt-4`}>
                    <RotateCcw className="h-5 w-5" aria-hidden="true" />
                    {status === "incorrect" ? "この問題をもう一度解く" : "選び直す"}
                  </button>
                ) : null}

              </div>
            ) : null}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-700">
              {!paceSession && <button
                type="button"
                onClick={() => goTo(index - 1)}
                disabled={index === 0}
                className={secondaryButton}
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                前へ
              </button>}
              <button type="button" disabled={!!paceSession && !submitted} onClick={moveNext} className={`${submitted ? primaryButton : secondaryButton} flex-1`}>
                {index >= roundIds.length - 1 ? "結果を見る" : referenceOnly || submitted ? "次の問題へ" : "スキップして次へ"}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </section>
        ) : null}
      </div>

      {!paceSession && <aside className="grid min-w-0 gap-4" aria-label="演習の進み具合">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={showSummary} className={secondaryButton}>結果を見る</button>
          <button type="button" onClick={retryWrong} disabled={wrongIds.length === 0} className={secondaryButton}>間違えた問題を復習（{wrongIds.length}問）</button>
        </div>
        <details className="rounded-2xl border border-border bg-card p-4">
          <summary className="cursor-pointer py-2 text-sm font-medium">問題一覧・進捗（回答 {summary.answered}／{summary.total}）</summary>
        <nav
          aria-labelledby="exam-navigator-title"
          className="mt-3"
        >
          <h2 id="exam-navigator-title" className="flex items-center gap-2 font-semibold text-slate-950 dark:text-white">
            <ClipboardList className="h-5 w-5" aria-hidden="true" />
            {retryRound ? "解き直す問題" : "問題一覧"}
          </h2>
          <p className="mt-1 text-xs font-bold text-slate-700 dark:text-slate-200">
            回答 {summary.answered}／{summary.total}　正解 {summary.correct}　不正解 {summary.incorrect}
          </p>
          <ol className="mt-3 grid grid-cols-6 gap-1.5 sm:grid-cols-10">
            {roundIds.map((id, position) => {
              const question = byId.get(id);
              if (!question) return null;
              const cellStatus = resultFor(question);
              const active = view === "question" && position === index;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => goTo(position)}
                    aria-current={active ? "step" : undefined}
                    aria-label={`問${question.number}（${isExamReferenceOnly(question) ? "参照専用" : STATUS_LABEL[cellStatus]}）`}
                    className={`flex min-h-11 w-full flex-col items-center justify-center rounded-lg border-2 text-sm font-semibold leading-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 forced-colors:border-[ButtonText] ${STATUS_CELL_CLASS[cellStatus]} ${
                      active ? "ring-4 ring-sky-500 forced-colors:ring-[Highlight]" : ""
                    }`}
                  >
                    {question.number}
                    <span className="text-[10px]" aria-hidden="true">
                      {isExamReferenceOnly(question) ? "参照" : STATUS_MARK[cellStatus]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="mt-2 text-[11px] leading-4 text-slate-600 dark:text-slate-300">
            正＝正解、誤＝不正解、済＝回答済み（採点なし）
          </p>

        </nav>
        </details>

        <ExamDeviceSavePanel enabled={saveEnabled} status={saveStatus} onToggle={toggleSave} />
      </aside>}
    </div>
  );
}
