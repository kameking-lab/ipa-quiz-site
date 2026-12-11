"use client";

import { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PracticeLoading } from "@/components/quiz/PracticeTransition";
import { PracticeSessionTabs } from "@/components/quiz/PracticeSessionTabs";
import Link from "@/components/navigation/IntentLink";
import { PACKED_POOL_SUFFIX, parseQuizPoolQuery, QUIZ_POOL_PATH, QUIZ_POOL_YEARS, quizPoolSources, quizPoolVariant, selectQuizPool, type QuizPoolIndex } from "@/lib/questions/quiz-pool-index";
import { canonicalExamCode } from "@/lib/questions/exam-aliases";
import { indexedTopicContinuation } from "@/lib/questions/question-topic-practice";
import type { Question } from "@/lib/questions/types";
import { QuizSession } from "./QuizSession";

type QuizRenderer = typeof import("@/components/quiz/QuizPlayer").QuizPlayer;
let loadedRenderer: QuizRenderer | undefined;
let rendererRequest: Promise<QuizRenderer> | undefined;

function loadQuizRenderer() {
  rendererRequest ??= import("@/components/quiz/QuizPlayer").then(module => {
    loadedRenderer = module.QuizPlayer;
    return loadedRenderer;
  }).catch(error => {
    rendererRequest = undefined;
    throw error;
  });
  return rendererRequest;
}

if (typeof window !== "undefined") void loadQuizRenderer().catch(() => {});

function PendingQuizRenderer() {
  return <PracticeLoading showSkeleton={false} />;
}

type Index = QuizPoolIndex | string[];
type IndexRequest = { promise: Promise<Index>; value?: Index };
declare global {
  interface Window {
    __quizPoolRequests?: Map<string, IndexRequest>;
  }
}

const poolUrl = (revision: string, pool: string) => `${QUIZ_POOL_PATH}/${revision}/${pool}`;

function readIndex(revision: string, pool: string) {
  const url = poolUrl(revision, pool);
  const requests = window.__quizPoolRequests ??= new Map();
  const existing = requests.get(url);
  if (existing) return existing.promise;
  const compressed = typeof DecompressionStream === "function";
  const request: IndexRequest = {
    promise: fetch(url + (compressed ? PACKED_POOL_SUFFIX : ""), { credentials: "omit" }).then(result => {
      if (!result.ok) throw new Error(String(result.status));
      const payload = compressed && result.body
        ? new Response(result.body.pipeThrough(new DecompressionStream("gzip"))) : result;
      return payload.json() as Promise<Index>;
    }).then(value => {
      request.value = value;
      return value;
    }),
  };
  requests.set(url, request);
  request.promise.catch(() => { if (requests.get(url) === request) requests.delete(url); });
  return request.promise;
}

function readReadyIndexes(revision: string, pools: string[], variant: string) {
  const ready = new Map<string, Index>();
  for (const pool of pools) {
    const value = window.__quizPoolRequests?.get(poolUrl(revision, pool + variant))?.value;
    if (!value) return null;
    ready.set(pool, value);
  }
  return ready;
}

function ObserveQuizUrl({ onChange }: { onChange: (search: string) => void }) {
  const search = useSearchParams();
  useLayoutEffect(() => onChange(search.toString()), [search, onChange]);
  return null;
}

export function QuizFromUrl({ revision, billingGateEnabled }: { revision: string; billingGateEnabled: boolean }) {
  const [search, setSearch] = useState<string | null>(null);
  const [renderer, setRenderer] = useState<QuizRenderer | null>(() => loadedRenderer ?? null);
  const [rendererError, setRendererError] = useState(false);
  useLayoutEffect(() => setSearch(window.location.search.slice(1)), []);
  useEffect(() => {
    let active = true;
    // Keep the session alive while the renderer loads and commit it immediately
    // when the module is ready, without a second Suspense loading boundary.
    void loadQuizRenderer().then(Player => {
      if (active) setRenderer(() => Player);
    }).catch(() => {
      if (active) setRendererError(true);
    });
    return () => { active = false; };
  }, []);
  const query = new URLSearchParams(search ?? "");
  const question = query.get("question") ?? undefined;
  query.delete("question");
  // Question-to-question movement updates the address bar without rebuilding the pool.
  const selection = query.toString();
  return (
    <>
      <Suspense fallback={null}><ObserveQuizUrl onChange={setSearch} /></Suspense>
      {search === null ? <>
        <h1 className="sr-only">過去問演習</h1>
        <PracticeLoading showSkeleton={false} />
      </> : <QuizSelection key={selection} selection={selection} question={question}
        Player={renderer ?? PendingQuizRenderer} rendererError={rendererError}
        revision={revision} billingGateEnabled={billingGateEnabled} />}
    </>
  );
}

function QuizSelection({ selection, question, revision, billingGateEnabled, Player, rendererError }: {
  selection: string; question?: string; revision: string; billingGateEnabled: boolean;
  Player: QuizRenderer; rendererError: boolean;
}) {
  const router = useRouter();
  const query = useMemo(() => parseQuizPoolQuery(new URLSearchParams(selection)), [selection]);
  const pools = useMemo(() => quizPoolSources(query), [query]);
  const variant = useMemo(() => quizPoolVariant(new URLSearchParams(selection), query.exam, QUIZ_POOL_YEARS), [selection, query.exam]);
  const resolveTopic = useCallback(async (question: Question) => {
    // Reuse the cache from quiz selection; filtered indexes may omit other sittings.
    const index = await readIndex(revision, canonicalExamCode(question.exam));
    return indexedTopicContinuation(question, Array.isArray(index) ? [] : index.rows);
  }, [revision]);
  const [result, setResult] = useState(() => {
    if (query.redirectHref || typeof window === "undefined") return null;
    const ready = readReadyIndexes(revision, pools, variant);
    return ready ? selectQuizPool(query, ready) : null;
  });
  const [retry, setRetry] = useState(0);
  const [failed, setFailed] = useState<"retry" | "reload" | null>(null);

  useEffect(() => {
    if (query.redirectHref) {
      router.replace(query.redirectHref);
      return;
    }
    if (result) return;
    let active = true;
    void Promise.all(pools.map(async pool => [pool, await readIndex(revision, pool + variant)] as const)).then(entries => {
      if (active) setResult(selectQuizPool(query, new Map(entries)));
    }).catch((error: unknown) => {
      if (active) setFailed(error instanceof Error && error.message === "404" ? "reload" : "retry");
    });
    return () => { active = false; };
  }, [pools, query, result, revision, retry, router, variant]);

  return (
    <>
      <h1 className="sr-only">{query.heading}</h1>
      {failed || rendererError ? (
        <div role="alert" className="mx-auto max-w-xl space-y-4 px-4 py-10 text-center">
          <p>問題を読み込めませんでした。</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className="min-h-11 rounded-xl bg-primary px-5 text-primary-foreground"
              onClick={() => {
                if (failed === "reload" || rendererError) window.location.reload();
                else { setFailed(null); setRetry(count => count + 1); }
              }}>再読み込み</button>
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
          <QuizSession
            Player={Player}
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
            resolveTopic={resolveTopic}
          />
        </>
      ) : <PracticeLoading showSkeleton={false} />}
    </>
  );
}
