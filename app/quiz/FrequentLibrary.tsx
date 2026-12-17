"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "@/components/navigation/IntentLink";
import { ExamQuestionPlayer } from "@/components/exam-library/exam-question-player";
import { QuizCompleteScreen } from "@/components/quiz/QuizPlayer";
import { fetchPracticeQuestion } from "@/lib/billing/guest-client";
import type { ExamQuestion } from "@/lib/exam-library-model";
import { SAFETY_FREQUENCY_EXAM } from "@/lib/frequency/config";
import { safetyFrequencyHub, type LibraryFrequencyItem } from "@/lib/frequency/library-session";
import { clearFrequentPosition, readFrequentPosition } from "@/lib/frequency/resume";
import { startSession } from "@/lib/motivation/session";

const exam = SAFETY_FREQUENCY_EXAM;
const title = "労働安全コンサルタント 頻出順";

export function FrequentLibrary({ items, question, revision, allowFeedback }: {
  items: LibraryFrequencyItem[];
  question?: string;
  revision: string;
  allowFeedback: boolean;
}) {
  const byId = useMemo(() => new Map(items.map(item => [item.id, item])), [items]);
  const [initial] = useState(() => {
    const saved = readFrequentPosition(exam, revision);
    return question ?? (saved && byId.has(saved) ? saved : undefined);
  });
  useEffect(() => { startSession("frequent"); }, []);
  const [stats, setStats] = useState<{ answered: number; correct: number }>();
  const [startedAt] = useState(Date.now);
  const resolveQuestion = useCallback(async (id: string, signal: AbortSignal) => {
    const item = byId.get(id);
    if (!item) throw new Error("問題が見つかりませんでした。");
    const { question } = await fetchPracticeQuestion(id, false, signal, item.paperId, "frequent");
    return question as unknown as ExamQuestion;
  }, [byId]);
  const questionIndex = useMemo(() => items.map(item => ({ ...item, scorable: true })), [items]);
  const paceSession = useMemo(() => ({
    exam, onComplete: (answered: number, correct: number) => {
      clearFrequentPosition(exam, revision);
      setStats({ answered, correct });
    },
  }), [revision]);
  const frequencySession = useMemo(() => ({ revision, byId }), [revision, byId]);

  if (!items.length || (initial && !byId.has(initial))) return (
    <div role="alert" className="mx-auto max-w-xl space-y-4 p-6 text-center">
      <p>指定した問題はこの問題一覧にありません。</p>
      <Link href={safetyFrequencyHub} className="study-link">資格トップに戻る</Link>
    </div>
  );
  if (stats) return <QuizCompleteScreen exam={exam} mode="frequent" stats={stats}
    elapsed={Math.floor((Date.now() - startedAt) / 1000)} onBack={() => location.assign(safetyFrequencyHub)}
    backLabel="資格トップに戻る" showBatchScore />;
  return <main className="mx-auto max-w-2xl p-4 sm:p-6">
    <Link href={safetyFrequencyHub} className="study-link">資格トップに戻る</Link>
    <ExamQuestionPlayer examId={exam} examTitle={title} initialQuestionId={initial}
      questions={[]} questionIndex={questionIndex} resolveQuestion={resolveQuestion}
      pdfUrl="" indexUrl="" paceSession={paceSession} frequencySession={frequencySession} allowFeedback={allowFeedback} />
  </main>;
}
