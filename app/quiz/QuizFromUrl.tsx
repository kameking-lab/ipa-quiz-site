"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PracticeLoading } from "@/components/quiz/PracticeTransition";
import { PracticeSessionTabs } from "@/components/quiz/PracticeSessionTabs";
import Link from "@/components/navigation/IntentLink";
import { parseQuizPoolQuery, QUIZ_POOL_PATH, quizPoolSources, selectQuizPool, type QuizPoolIndex } from "@/lib/questions/quiz-pool-index";
import { QuizClient } from "./QuizClient";

type Index = QuizPoolIndex | string[];
declare global {
  interface Window {
    __quizPoolRequests?: Map<string, Promise<Index>>;
  }
}

function readIndex(revision: string, pool: string) {
  const url = `${QUIZ_POOL_PATH}/${revision}/${pool}`;
  const requests = window.__quizPoolRequests ??= new Map();
  let response = requests.get(url);
  if (!response) {
    response = fetch(url, { credentials: "omit" }).then(result => {
      if (!result.ok) throw new Error("Quiz index unavailable");
      return result.json() as Promise<Index>;
    });
    requests.set(url, response);
    response.catch(() => { if (requests.get(url) === response) requests.delete(url); });
  }
  return response;
}

export function QuizFromUrl({ revision, billingGateEnabled }: { revision: string; billingGateEnabled: boolean }) {
  const search = useSearchParams();
  const query = new URLSearchParams(search.toString());
  const question = query.get("question") ?? undefined;
  query.delete("question");
  // Question-to-question movement updates the address bar without rebuilding the pool.
  const selection = query.toString();
  return <QuizSelection key={selection} selection={selection} question={question}
    revision={revision} billingGateEnabled={billingGateEnabled} />;
}

function QuizSelection({ selection, question, revision, billingGateEnabled }: {
  selection: string; question?: string; revision: string; billingGateEnabled: boolean;
}) {
  const router = useRouter();
  const query = useMemo(() => parseQuizPoolQuery(new URLSearchParams(selection)), [selection]);
  const [result, setResult] = useState<ReturnType<typeof selectQuizPool> | null>(null);
  const [retry, setRetry] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (query.redirectHref) {
      router.replace(query.redirectHref);
      return;
    }
    let active = true;
    const pools = quizPoolSources(query);
    void Promise.all(pools.map(async pool => [pool, await readIndex(revision, pool)] as const)).then(entries => {
      if (active) setResult(selectQuizPool(query, new Map(entries)));
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [query, revision, retry, router]);

  return (
    <>
      <h1 className="sr-only">{query.heading}</h1>
      {failed ? (
        <div role="alert" className="mx-auto max-w-xl space-y-4 px-4 py-10 text-center">
          <p>問題を読み込めませんでした。</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className="min-h-11 rounded-xl bg-primary px-5 text-primary-foreground"
              onClick={() => { setFailed(false); setRetry(count => count + 1); }}>再読み込み</button>
            <Link href={query.backHref} className="inline-flex min-h-11 items-center rounded-xl border px-5">問題一覧へ戻る</Link>
          </div>
        </div>
      ) : result ? (
        <>
          {result.sessions.length > 1 && (
            <details className="mx-auto w-full max-w-2xl px-4 pt-3 text-sm [body:has([data-quiz-limit])_&]:hidden">
              <summary className="min-h-11 cursor-pointer py-3">試験科目を選ぶ</summary>
              <PracticeSessionTabs sessions={result.sessions} selected={query.filter.session} />
            </details>
          )}
          <QuizClient
            billingGateEnabled={billingGateEnabled}
            poolIds={result.poolIds}
            initialQuestionId={question}
            followQuestionUrl
            mode={query.filter.mode}
            backHref={query.backHref}
            backLabel={query.backLabel}
            exam={query.isSearchPool ? "search" : query.exam}
            categoryById={result.categoryById}
            wrongOnly={query.wrongOnly}
            mockResultId={query.mockResultId}
          />
        </>
      ) : <PracticeLoading />}
    </>
  );
}
