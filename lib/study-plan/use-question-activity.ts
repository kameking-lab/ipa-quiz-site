"use client";

import { useCallback, useEffect, useRef } from "react";
import type { Question } from "@/lib/questions/types";
import { isReferenceOnlyQuestionId } from "@/lib/questions/assessment";
import { readSettings } from "@/lib/storage/settings";
import { createActiveClock } from "./activity";
import { recordLearningAction } from "./pace-storage";

interface QuestionAttempt {
  questionId: string;
  attemptId: string;
  answered: boolean;
  explanationRead: boolean;
  answerClock: ReturnType<typeof createActiveClock>;
  explanationClock: ReturnType<typeof createActiveClock> | null;
}

function isForeground() {
  return document.visibilityState === "visible" && document.hasFocus();
}

/** Invisible instrumentation; mounting/timers alone never award learning points. */
export function useQuestionActivity(question: { id: string; exam: string; type: Question["type"] } | null | undefined, revealed: boolean, retainAttempts = false) {
  const session = useRef<QuestionAttempt | null>(null);
  const attempts = useRef(new Map<string, QuestionAttempt>());
  const endRef = useRef<HTMLSpanElement>(null);
  const atEnd = useRef(false);
  const questionId = question?.id;
  const getAttempt = useCallback((id: string) => {
    const active = session.current;
    const current = (active?.questionId === id ? active : undefined)
      ?? (retainAttempts ? attempts.current.get(id) : undefined)
      ?? {
        questionId: id,
        attemptId: crypto.randomUUID(),
        answered: false,
        explanationRead: false,
        answerClock: createActiveClock(() => performance.now(), false),
        explanationClock: null,
      };
    if (retainAttempts) attempts.current.set(id, current);
    session.current = current;
    return current;
  }, [retainAttempts]);
  useEffect(() => {
    if (!questionId) {
      session.current = null;
      return;
    }
    const current = getAttempt(questionId);
    const visibility = () => {
      const visible = isForeground();
      current.answerClock.setVisible(visible);
      current.explanationClock?.setVisible(visible);
    };
    visibility();
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("focus", visibility);
    window.addEventListener("blur", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("focus", visibility);
      window.removeEventListener("blur", visibility);
      current.answerClock.setVisible(false);
      current.explanationClock?.setVisible(false);
    };
  }, [questionId, getAttempt]);
  const recordExplanation = useCallback(() => {
    const current = session.current;
    if (!question || !current || current.questionId !== question.id || !current.answered || current.explanationRead ||
      !atEnd.current || document.visibilityState !== "visible" || !document.hasFocus() || (current.explanationClock?.milliseconds() ?? 0) < 5000 ||
      !readSettings().recordHistory || isReferenceOnlyQuestionId(question.id)) return;
    current.explanationRead = true;
    recordLearningAction({ id: `${current.attemptId}:explanation`, questionId: question.id, exam: question.exam,
      at: Date.now(), kind: "explanation-read" });
  }, [question]);
  useEffect(() => {
    atEnd.current = false;
    if (!revealed || !endRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(entries => { atEnd.current = entries.some(entry => entry.isIntersecting); });
    observer.observe(endRef.current);
    // Visibility alone does not prove reading: require an actual learner interaction.
    window.addEventListener("scroll", recordExplanation, { passive: true, capture: true });
    window.addEventListener("keydown", recordExplanation);
    return () => { observer.disconnect(); window.removeEventListener("scroll", recordExplanation, true); window.removeEventListener("keydown", recordExplanation); };
  }, [questionId, revealed, recordExplanation]);
  const recordAnswer = useCallback((correct: boolean, at = Date.now()) => {
    if (!question || !readSettings().recordHistory || isReferenceOnlyQuestionId(question.id)) return;
    // An answer can arrive before the effect starts timing the question.
    const current = getAttempt(question.id);
    if (current.answered) return;
    current.answered = true;
    current.explanationClock = createActiveClock(() => performance.now(), isForeground());
    recordLearningAction({ id: `${current.attemptId}:answer`, questionId: question.id, exam: question.exam, at,
      kind: "answer", activeMs: current.answerClock.milliseconds(), questionType: question.type, correct });
  }, [question, getAttempt]);
  return { recordAnswer, recordExplanation, endRef };
}
