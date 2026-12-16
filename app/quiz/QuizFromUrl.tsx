"use client";

import { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { PracticeLoading } from "@/components/quiz/PracticeTransition";
import { PracticeSessionTabs } from "@/components/quiz/PracticeSessionTabs";
import Link from "@/components/navigation/IntentLink";
import { PACKED_POOL_SUFFIX, parseQuizPoolQuery, QUIZ_POOL_PATH, QUIZ_POOL_YEARS, quizPoolSources, quizPoolVariant, selectQuizPool, type QuizPoolIndex } from "@/lib/questions/quiz-pool-index";
import { canonicalExamCode } from "@/lib/questions/exam-aliases";
import { indexedTopicContinuation } from "@/lib/questions/question-topic-practice";
import { requestedFrequentExam, SAFETY_FREQUENCY_EXAM } from "@/lib/frequency/config";
import { safetyFrequencyHub, type LibraryFrequencyItem } from "@/lib/frequency/library-session";
import type { Question } from "@/lib/questions/types";
import { QuizSession } from "./QuizSession";

const FrequentLibrary = dynamic(() => import("./FrequentLibrary").then(module => module.FrequentLibrary), {
  loading: () => <PracticeLoading showSkeleton={false} />,
});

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

type OrdinaryIndex = QuizPoolIndex | string[];
type Index = OrdinaryIndex | { libraryItems: LibraryFrequencyItem[] };
type IndexRequest = { promise: Promise<Index>; value?: Index };
declare global {
  interface Window {
    __quizPoolRequests?: Map<string, IndexRequest>;
  }
}

const poolUrl = (revision: string, pool: string) => `${QUIZ_POOL_PATH}/${revision}/${pool}`;

function readIndex(revision: string, pool: string): Promise<Index> {
  const url = poolUrl(revision, pool);
  const requests = window.__quizPoolRequests ??= new Map<string, IndexRequest>();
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
  const ready = new Map<string, OrdinaryIndex>();
  for (const pool of pools) {
    const value = window.__quizPoolRequests?.get(poolUrl(revision, pool + variant))?.value;
    if (!value || "libraryItems" in value) return null;
    ready.set(pool, value);
  }
  return ready;
}

function ObserveQuizUrl({ onChange }: { onChange: (search: string) => void }) {
  const search = useSearchParams();
  useLayoutEffect(() => onChange(search.toString()), [search, onChange]);
  return null;
}

export function QuizFromUrl({ revision, billingGateEnabled, frequencyModes, strictContentGate = false }: {
  revision: string; billingGateEnabled: boolean; frequencyModes: Readonly<Record<string, string>>; strictContentGate?: boolean;
}) {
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
  const validFrequent = query.get("mode") === "frequent" ? requestedFrequentExam(query) : null;
  const library = query.get("mode") === "frequent" && query.get("exam") === SAFETY_FREQUENCY_EXAM;
  if (query.get("mode") !== "frequent" || validFrequent) query.delete("question");
  else if (query.getAll("question").length > 1) query.set("invalid", "1");
  // Question-to-question movement updates the address bar without rebuilding the pool.
  const selection = query.toString();
  return (
    <>
      <Suspense fallback={null}><ObserveQuizUrl onChange={setSearch} /></Suspense>
      {search === null ? <>
        <h1 className="sr-only">過去問演習</h1>
        <PracticeLoading showSkeleton={false} />
      </> : library ? <LibrarySelection
        key={selection} question={question} revision={revision} allowFeedback={!strictContentGate}
        frequencyRevision={validFrequent ? frequencyModes[SAFETY_FREQUENCY_EXAM] : undefined} />
      : <QuizSelection key={selection} selection={selection} question={question}
        Player={renderer ?? PendingQuizRenderer} rendererError={rendererError}
        revision={revision} billingGateEnabled={billingGateEnabled} frequencyModes={frequencyModes}
        strictContentGate={strictContentGate} />}
    </>
  );
}

function QuizSelection({ selection, question, revision, billingGateEnabled, Player, rendererError, frequencyModes, strictContentGate }: {
  selection: string; question?: string; revision: string; billingGateEnabled: boolean; strictContentGate: boolean;
  Player: QuizRenderer; rendererError: boolean; frequencyModes: Readonly<Record<string, string>>;
}) {
  const router = useRouter();
  const query = useMemo(() => parseQuizPoolQuery(new URLSearchParams(selection), frequencyModes), [selection, frequencyModes]);
  const pools = useMemo(() => quizPoolSources(query), [query]);
  const variant = useMemo(() => quizPoolVariant(new URLSearchParams(selection), query.exam, QUIZ_POOL_YEARS), [selection, query.exam]);
  const resolveTopic = useCallback(async (question: Question) => {
    // Reuse the cache from quiz selection; filtered indexes may omit other sittings.
    const index = await readIndex(revision, canonicalExamCode(question.exam));
    return indexedTopicContinuation(question, Array.isArray(index) || "libraryItems" in index ? [] : index.rows);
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
    void Promise.all(pools.map(async pool => {
      const index = await readIndex(revision, pool + variant);
      if ("libraryItems" in index) throw new Error("404");
      return [pool, index] as const;
    })).then(entries => {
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
            strictContentGate={query.filter.mode === "frequent" && strictContentGate}
            poolIds={result.poolIds}
            frequencyRevision={query.filter.mode === "frequent" ? frequencyModes[query.exam] : undefined}
            initialQuestionId={question}
            followQuestionUrl
            mode={query.filter.mode}
            backHref={query.backHref}
            backLabel={query.backLabel}
            exam={query.isSearchPool ? "search" : query.exam}
            categoryById={result.categoryById}
            wrongOnly={query.wrongOnly}
            mockResultId={query.mockResultId}
            resolveTopic={query.filter.mode === "frequent" ? undefined : resolveTopic}
          />
        </>
      ) : <PracticeLoading showSkeleton={false} />}
    </>
  );
}

function LibrarySelection({ revision, question, frequencyRevision, allowFeedback }: {
  revision: string; question?: string; frequencyRevision?: string; allowFeedback: boolean;
}) {
  const router = useRouter();
  const [items, setItems] = useState<LibraryFrequencyItem[]>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!frequencyRevision) {
      router.replace(safetyFrequencyHub);
      return;
    }
    let active = true;
    void readIndex(revision, SAFETY_FREQUENCY_EXAM + ".frequent").then(index => {
      if (!("libraryItems" in index)) throw new Error("404");
      if (active) setItems(index.libraryItems);
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [frequencyRevision, revision, router]);

  if (failed) return <p role="alert" className="p-6 text-center">
    問題を読み込めませんでした。 <Link href={safetyFrequencyHub} className="study-link">資格トップに戻る</Link>
  </p>;
  return items && frequencyRevision ? <FrequentLibrary items={items} question={question}
    revision={frequencyRevision} allowFeedback={allowFeedback} /> : <PracticeLoading showSkeleton={false} />;
}
