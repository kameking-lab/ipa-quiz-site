"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import Link from "@/components/navigation/IntentLink";
import { PracticeDailyLimit } from "@/components/quiz/PracticeTransition";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { QuestionSkeleton } from "@/components/quiz/QuestionSkeleton";
import { QualificationSelect } from "@/components/qualifications/QualificationSelect";
import { REVIEW_BATCH_SIZE } from "@/lib/learning/review-due";
import { advanceAppointment, buildReviewRequest } from "@/lib/learning/review-queue";
import { startSession } from "@/lib/motivation/session";
import { quizBackHref } from "@/lib/questions/practice-session";
import type { Question } from "@/lib/questions/types";
import { EXAM_LABELS, examLabel } from "@/lib/utils";
import { takeReturnedLimit } from "@/lib/billing/quiz-return";
import { fetchPracticeBatch, fetchPracticeQuestion, PracticeRequestError, reportPracticeLimit } from "@/lib/billing/guest-client";

type DueEntry = Pick<Question, "id" | "exam"> | Question;
type DueQueue = { questions: DueEntry[]; seenCount: number; nextReviewDate: string | null };

async function fetchDueQueue(
  { historyIds, reviewStore, today }: Omit<ReturnType<typeof buildReviewRequest>, "unscheduledIds">,
  exam: string, signal: AbortSignal,
): Promise<DueQueue | "daily_limit"> {
  const questions = new Map<string, DueEntry>();
  let seenCount = 0;
  let nextReviewDate: string | null = null;
  // historyIds is unique across the whole request. Scope appointments to
  // the same batch so exam filtering and future dates stay consistent.
  let offset = 0;
  do {
    const ids = historyIds.slice(offset, offset + REVIEW_BATCH_SIZE);
    const appointments = Object.fromEntries(ids.filter(id => Object.hasOwn(reviewStore, id))
      .map(id => [id, { nextReviewAt: reviewStore[id].nextReviewAt }]));
    const response = await fetchPracticeBatch("/api/review/due", {
      method: "POST", signal, headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ historyIds: ids, reviewStore: appointments, today, view: "queue", ...(exam ? { exam } : {}) }),
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      if (body?.error === "daily_limit") {
        if (!signal.aborted) reportPracticeLimit(body.access, "denied");
        return "daily_limit";
      }
      throw new Error("review_unavailable");
    }
    const batch: DueQueue = await response.json();
    for (const question of batch.questions) questions.set(question.id, question);
    seenCount += batch.seenCount;
    if (batch.nextReviewDate && (!nextReviewDate || batch.nextReviewDate < nextReviewDate)) {
      nextReviewDate = batch.nextReviewDate;
    }
    offset += REVIEW_BATCH_SIZE;
  } while (offset < historyIds.length);
  return { questions: [...questions.values()], seenCount, nextReviewDate };
}

function DueQuestion({ entry, resumeHref, allowFeedback, ...player }: { entry: DueEntry; resumeHref: string; allowFeedback?: boolean } & Omit<ComponentProps<typeof QuizPlayer>, "question">) {
  const [loaded, setLoaded] = useState<{ id: string; value: Question | "daily_limit" | "unavailable" }>();
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if ("question" in entry) return;
    const controller = new AbortController();
    void fetchPracticeQuestion(entry.id, false, controller.signal)
      .then(({ question }) => { if (!controller.signal.aborted) setLoaded({ id: entry.id, value: question }); })
      .catch(error => {
        if (!controller.signal.aborted) setLoaded({ id: entry.id, value: error instanceof PracticeRequestError && error.code === "daily_limit" ? "daily_limit" : "unavailable" });
      });
    return () => controller.abort();
  }, [entry, retry]);
  const value = "question" in entry ? entry : loaded?.id === entry.id ? loaded.value : undefined;
  return <>
    <div data-pull-refresh-disabled hidden={typeof value === "string"}>
      <QuizPlayer {...player} question={typeof value === "object" ? value : null} managesPracticeGrant={!("question" in entry)} />
    </div>
    {value === "daily_limit" && <><PracticeDailyLimit exam={entry.exam} resumeHref={resumeHref} allowFeedback={allowFeedback}
      onUnlocked={() => setRetry(n => n + 1)} />
      {player.index + 1 < player.total && <button className="study-link" onClick={player.onNext}>次の復習問題へ</button>}</>}
    {value === "unavailable" && <><p role="alert">復習問題を読み込めませんでした</p>
      <button className="study-link" onClick={() => { setLoaded(undefined); setRetry(n => n + 1); }}>再読み込み</button></>}
  </>;
}

export function DueReview({ initialExam, initialUnscheduled = false, returnTo, allowFeedback }: {
  initialExam: string;
  initialUnscheduled?: boolean;
  returnTo?: string;
  allowFeedback?: boolean;
}) {
  const [exam, setExam] = useState(initialExam);
  const [choices, setChoices] = useState<string[]>([]);
  const [revision, setRevision] = useState(0);
  const [queue, setQueue] = useState<DueQueue | "daily_limit" | null>();
  const [index, setIndex] = useState(0);
  const [unscheduled, setUnscheduled] = useState(initialUnscheduled);
  const [hasUnscheduled, setHasUnscheduled] = useState(false);
  const resumeQuestion = useRef<string | null>(null);
  const knownExam = !exam || Object.hasOwn(EXAM_LABELS, exam);
  useEffect(() => {
    if (!knownExam) return;
    const returned = takeReturnedLimit();
    if (returned?.pathname === "/review" && (returned.searchParams.get("exam") ?? "") === exam) {
      resumeQuestion.current = returned.searchParams.get("question");
    }
    const controller = new AbortController();
    setQueue(undefined);
    setIndex(0);
    const load = async () => {
      const { unscheduledIds, ...due } = buildReviewRequest();
      setHasUnscheduled(unscheduledIds.length > 0);
      const request = unscheduled ? { historyIds: unscheduledIds, reviewStore: {}, today: due.today } : due;
      const result = await fetchDueQueue(request, exam, controller.signal);
      if (controller.signal.aborted) return;
      if (result === "daily_limit") return setQueue(result);
      // Keep the new queue and its normal grants, but put the blocked ID first.
      const resumeIndex = result.questions.findIndex(q => q.id === resumeQuestion.current);
      resumeQuestion.current = null;
      if (resumeIndex > 0) result.questions.unshift(...result.questions.splice(resumeIndex, 1));
      if (!exam) setChoices([...new Set(result.questions.map(q => q.exam))]);
      if (result.questions.length) startSession("review");
      setQueue(result);
    };
    void load().catch(() => { if (!controller.signal.aborted) setQueue(null); });
    return () => controller.abort();
  }, [exam, knownExam, revision, unscheduled]);

  const resumeParams = new URLSearchParams();
  if (exam) resumeParams.set("exam", exam);
  if (unscheduled) resumeParams.set("mode", "unscheduled");
  if (returnTo && exam === initialExam) resumeParams.set("returnTo", returnTo);
  const blockedParams = new URLSearchParams(resumeParams);
  if (queue && queue !== "daily_limit" && queue.questions[index]) {
    blockedParams.set("question", queue.questions[index].id);
  }
  const resumeHref = resumeParams.size ? `/review?${resumeParams}` : "/review";
  const backHref = quizBackHref({ exam: exam || "search", returnTo: exam === initialExam ? returnTo : undefined });
  const options = [...new Set([...choices, ...(knownExam && exam ? [exam] : [])])]
    .map(key => ({ key, name: examLabel(key) }));
  return <div className="space-y-4">
    <div className="flex flex-wrap gap-x-5">
      <Link className="study-link" href={"/review?" + new URLSearchParams({ mode: "weak", ...(exam && knownExam ? { exam } : {}) })}>苦手リスト</Link>
      {knownExam && (hasUnscheduled || unscheduled) && <button type="button" className="study-link" onClick={() => {
        setQueue(undefined);
        setUnscheduled(!unscheduled);
      }}>{unscheduled ? "今日の復習に戻る" : "復習予定のない正解を解き直す"}</button>}
    </div>
    {(choices.length > 1 || !knownExam || exam) && <QualificationSelect items={options}
      value={exam} label="復習する資格" emptyLabel="すべての資格" fieldClass="mt-1 block min-h-11 w-full rounded border px-2"
      onChange={next => {
        if (next === exam) return;
        setQueue(undefined);
        setExam(next);
      }} />}
    {!knownExam ? <p role="alert">指定された資格を確認できません。復習する資格を選んでください。</p>
      : queue === undefined ? <div role="status"><span className="sr-only">復習問題を読み込み中…</span><QuestionSkeleton /></div>
      : queue === "daily_limit" ? <PracticeDailyLimit exam={exam} resumeHref={resumeHref} allowFeedback={allowFeedback} onUnlocked={() => setRevision(n => n + 1)} />
      : queue === null ? <><p role="alert">復習問題を読み込めませんでした</p><button className="study-link" onClick={() => setRevision(n => n + 1)}>再読み込み</button></>
      : queue.questions.length ? <DueQuestion resumeHref={`/review?${blockedParams}`} allowFeedback={allowFeedback} key={exam} quiet mode="review" exam={exam || queue.questions[index].exam}
          entry={queue.questions[index]} index={index} total={queue.questions.length}
          backHref={backHref} backLabel={exam ? examLabel(exam) + "に戻る" : "試験選択に戻る"}
          onNext={() => setIndex(index + 1)} onReviewed={advanceAppointment} />
      : unscheduled ? <p>復習予定のない正解はありません</p>
      : <><p>{queue.seenCount ? "今日の復習は完了です" : "復習キューはまだ空です"}</p>
          {queue.nextReviewDate && <p>次回復習予定　<time dateTime={queue.nextReviewDate}>{queue.nextReviewDate}</time></p>}
          <Link className="study-link" href={backHref}>{exam ? examLabel(exam) + "に戻る" : "資格を選ぶ"}</Link></>}
  </div>;
}
