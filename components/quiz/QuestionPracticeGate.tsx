"use client";

import Link from "next/link";
import { useEffect, useState, type ComponentProps } from "react";
import { fetchPracticeQuestion, PracticeRequestError } from "@/lib/billing/guest-client";
import { PAYWALLED_CLASS, PRACTICE_CRAWLER_UA } from "@/lib/billing/paywall";
import type { Question } from "@/lib/questions/types";
import type { QuestionVideoMatch } from "@/lib/youtube/schema";
import { PracticeDailyLimit } from "./PracticeTransition";
import { QuestionChoicePreview } from "./QuestionChoicePreview";
import { QuestionSolution } from "./QuestionSolution";

type Result = { question: Question; explanationVideo?: QuestionVideoMatch } | { error: string; resumeHref: string };

/** Answers arrive through the shared practice grant. */
export function QuestionPracticeGate({ id, preview }: {
  id: string;
  preview: ComponentProps<typeof QuestionChoicePreview>;
}) {
  const [result, setResult] = useState<Result | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (PRACTICE_CRAWLER_UA.test(navigator.userAgent)) return;
    const resumeHref = window.location.pathname + window.location.search;
    const controller = new AbortController();
    fetchPracticeQuestion(id, false, controller.signal, undefined, true)
      .then(({ question, explanationVideo }) => {
        if (question.id !== id) throw new PracticeRequestError("billing_unavailable", null);
        if (!controller.signal.aborted) setResult({ question, explanationVideo });
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setResult({ error: error instanceof PracticeRequestError ? error.code : "billing_unavailable", resumeHref });
        }
      });
    return () => controller.abort();
  }, [id, attempt]);

  const retry = () => setAttempt(n => n + 1);
  const grant = result && "question" in result && result.question.id === id ? result : null;
  const question = grant?.question;
  const failure = result && "error" in result ? result : null;
  useEffect(() => {
    if (!question) return;
    const anchor = window.location.hash.slice(1);
    if (anchor === "explanation" || anchor === "question-source") document.getElementById(anchor)?.scrollIntoView();
  }, [question]);

  return (
    <>
      {!question && <QuestionChoicePreview {...preview} />}
      <div className={PAYWALLED_CLASS}>
        {grant && <QuestionSolution question={grant.question} showQuestionNotice explanationVideo={grant.explanationVideo} />}
      </div>
      {failure?.error === "daily_limit" ? (
        <div role="region" aria-label="本日の無料演習の終了">
          <PracticeDailyLimit resumeHref={failure.resumeHref} onUnlocked={retry} />
        </div>
      ) : failure && (
        <div role="alert" className="mt-4 space-y-2">
          <p>{failure.error === "sign_in_required" ? "利用枠を確認するにはログインしてください。" : "利用枠を確認できませんでした。"}</p>
          {failure.error === "sign_in_required" && (
            <Link href={`/auth/signin?callbackUrl=${encodeURIComponent(failure.resumeHref)}`} className="study-link">ログイン</Link>
          )}
          <button type="button" onClick={retry} className="study-link">再確認</button>
        </div>
      )}
    </>
  );
}
