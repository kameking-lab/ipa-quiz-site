"use client";

import * as React from "react";
import Link from "@/components/navigation/IntentLink";
import { getMockConfig, isMockExamCode, MOCK_EXAM_CONFIGS, type MockExamCode } from "@/lib/mock-exam/config";
import { quizBackHref } from "@/lib/questions/practice-session";
import { getMockExamHistoryByExam } from "@/lib/mock-exam/storage";
import {
  clearActiveSession,
  loadActiveSession,
  type MockExamActiveSession,
} from "@/lib/mock-exam/session";
import type {
  MockExamFetchResponse,
  SlimMockQuestion,
} from "@/lib/mock-exam/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { examLabel, EXAM_LABELS } from "@/lib/utils";
import { useRovingRadioGroup } from "@/lib/a11y/use-roving-radio";
import { Loader2, Timer, ChevronDown } from "lucide-react";
import { PracticeDailyLimit } from "@/components/quiz/PracticeTransition";
import { MockExamRunner } from "./MockExamRunner";
import { jstDateString } from "@/lib/streak/core";
import { useJapanDate } from "@/hooks/useJapanDate";
import { takeReturnedLimit } from "@/lib/billing/quiz-return";
import { fetchPracticeBatch, reportPracticeLimit } from "@/lib/billing/guest-client";
import { nativeClient, NATIVE_HEADER } from "@/mobile/shared/contracts";

const AVAILABLE_EXAMS = Object.keys(MOCK_EXAM_CONFIGS) as MockExamCode[];

export function MockExamLanding({ examFromQuery, returnTo, countFromQuery, allowFeedback = true }: { examFromQuery?: string; returnTo?: string; countFromQuery?: string; allowFeedback?: boolean }) {
  if (examFromQuery !== undefined && !isMockExamCode(examFromQuery)) {
    const knownExam = Object.hasOwn(EXAM_LABELS, examFromQuery);
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold">この資格の模試は未対応です</h1>
        <p className="mt-3 text-sm text-muted-foreground">{knownExam ? `${examLabel(examFromQuery)}の` : "指定された資格の"}本番形式の模試は提供していません。</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5" asChild variant="primary"><Link href={knownExam ? quizBackHref({ exam: examFromQuery, returnTo }) : "/search"}>{knownExam ? `${examLabel(examFromQuery)}に戻る` : "資格を選ぶ"}</Link></Button>
        </div>
      </main>
    );
  }
  const initialExam = examFromQuery ?? "ap";
  return <SupportedMockExamLanding key={JSON.stringify([initialExam, countFromQuery])} initialExam={initialExam} returnTo={returnTo} countFromQuery={countFromQuery} allowFeedback={allowFeedback} />;
}

function SupportedMockExamLanding({ initialExam, returnTo, countFromQuery, allowFeedback }: { initialExam: MockExamCode; returnTo?: string; countFromQuery?: string; allowFeedback: boolean }) {
  const [exam, setExam] = React.useState<MockExamCode>(initialExam);
  const [countChoice, setCountChoice] = React.useState(countFromQuery ?? "full");
  const [questions, setQuestions] = React.useState<SlimMockQuestion[] | null>(
    null,
  );
  const [resumeState, setResumeState] =
    React.useState<MockExamActiveSession | null>(null);
  const [running, setRunning] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [checkingAccess, setCheckingAccess] = React.useState(false);
  const [accessError, setAccessError] = React.useState(false);
  const [denial, setDenial] = React.useState<{ exam: MockExamCode; day: string } | null>(null);
  const today = useJapanDate();
  const limited = denial?.exam === exam && denial.day === today;
  const pending = React.useRef<AbortController | null>(null);
  const [history, setHistory] = React.useState<
    ReturnType<typeof getMockExamHistoryByExam>
  >([]);
  const [ready, setReady] = React.useState(false);
  const [savedSession, setSavedSession] =
    React.useState<MockExamActiveSession | null>(null);

  React.useEffect(() => {
    setHistory(getMockExamHistoryByExam(exam));
    setReady(true);
  }, [exam]);

  React.useEffect(() => {
    const saved = loadActiveSession();
    setSavedSession(saved && isMockExamCode(saved.exam) ? saved : null);
  }, [running]);

  const config = getMockConfig(exam);
  const countOptions = [...new Set([config.questions, Math.ceil(config.questions / 2), 20, 10])].filter((value) => value <= config.questions);
  const questionCount = countOptions.includes(Number(countChoice)) ? Number(countChoice) : config.questions;
  const examMinutes = Math.ceil(config.minutes * questionCount / config.questions);

  const resumeParams = new URLSearchParams({ exam, count: String(questionCount) });
  if (returnTo && exam === initialExam) resumeParams.set("returnTo", returnTo);
  const resumeHref = `/mock-exam?${resumeParams}`;

  const checkAccess = React.useCallback(async (exam: MockExamCode, day: string) => {
    pending.current?.abort();
    const request = new AbortController();
    pending.current = request;
    setCheckingAccess(true);
    setAccessError(false);
    try {
      const response = await fetch("/api/billing/practice-access", {
        headers: nativeClient() ? { [NATIVE_HEADER]: "ios" } : undefined,
        cache: "no-store",
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(10_000)]),
      });
      const body = response.ok ? await response.json() as { limited?: unknown } : null;
      if (typeof body?.limited !== "boolean") throw new Error("access_unavailable");
      if (request.signal.aborted) return;
      setDenial(body.limited && day === jstDateString() ? { exam, day } : null);
      if (!body.limited && location.hash === "#feedback-unlock") {
        const url = new URL(location.href);
        url.searchParams.delete("limitedOn");
        url.hash = "";
        window.history.replaceState(window.history.state, "", url);
      }
    } catch {
      if (!request.signal.aborted) setAccessError(true);
    } finally {
      if (!request.signal.aborted) setCheckingAccess(false);
    }
  }, []);

  // The callback URL identifies the previous step. The current account decides access.
  const returnedFromLimit = React.useRef(false);
  React.useEffect(() => {
    const returned = takeReturnedLimit();
    if (returned?.pathname === "/mock-exam" && returned.searchParams.get("exam") === initialExam &&
        returned.searchParams.get("count") === countFromQuery) returnedFromLimit.current = true;
    // The marker is single-use. Keep it across Strict Mode's abort and restart.
    if (returnedFromLimit.current) {
      void checkAccess(initialExam, jstDateString());
    } else if (allowFeedback && location.hash === "#feedback-unlock") {
      const day = new URLSearchParams(location.search).get("limitedOn");
      if (day === jstDateString()) void checkAccess(initialExam, day);
    }
    return () => pending.current?.abort();
  }, [allowFeedback, checkAccess, initialExam, countFromQuery]);

  const startMock = async () => {
    pending.current?.abort();
    const request = new AbortController();
    pending.current = request;
    setLoading(true);
    setCheckingAccess(false);
    setAccessError(false);
    setError(null);
    setDenial(null);
    setResumeState(null);
    try {
      const res = await fetchPracticeBatch(`/api/mock-exam/${exam}?mode=balanced&count=${questionCount}`, { signal: request.signal });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as
          | { error?: string; message?: string; access?: unknown }
          | null;
        if (request.signal.aborted) return;
        if (body?.error === "daily_limit") {
          reportPracticeLimit(body.access, "denied");
          setDenial({ exam, day: jstDateString() });
        } else setError(body?.message ?? "問題の取得に失敗しました。");
        return;
      }
      const data = (await res.json()) as MockExamFetchResponse;
      if (request.signal.aborted) return;
      if (!data.questions || data.questions.length === 0) {
        setError("問題が不足しています。");
        return;
      }
      reportPracticeLimit(data.access, "last_free_question", data.questions.at(-1)?.id);
      // Starting fresh: drop any previous saved session for any exam.
      if (location.hash === "#feedback-unlock") window.history.replaceState(window.history.state, "", location.pathname + location.search);
      clearActiveSession();
      setQuestions(data.questions);
      setRunning(true);
    } catch {
      if (!request.signal.aborted) setError("通信エラーが発生しました。再度お試しください。");
    } finally {
      if (!request.signal.aborted) setLoading(false);
    }
  };

  const resumeMock = (s: MockExamActiveSession) => {
    if (!isMockExamCode(s.exam)) return;
    setExam(s.exam);
    setQuestions(s.questions);
    setResumeState(s);
    setRunning(true);
  };

  const discardSavedSession = () => {
    clearActiveSession();
    setSavedSession(null);
  };

  const onFinish = () => {
    setRunning(false);
    setQuestions(null);
    setResumeState(null);
    setHistory(getMockExamHistoryByExam(exam));
    setSavedSession(null);
  };

  if (running && questions) {
    return (
      <MockExamRunner
        questions={questions}
        config={{ ...config, questions: questions.length, minutes: resumeState ? resumeState.totalSec / 60 : Math.ceil(config.minutes * questions.length / config.questions) }}
        onFinish={onFinish}
        resumeFrom={resumeState ?? undefined}
      />
    );
  }

  const trend = history.slice(-10);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-10 pt-8 sm:px-6 min-h-[640px]">
      <Breadcrumbs
        className="[&_a]:inline-flex [&_a]:min-h-11 [&_a]:min-w-11 [&_a]:items-center"
        items={[
          { name: examLabel(exam), href: quizBackHref({ exam, returnTo: exam === initialExam ? returnTo : undefined }) },
          { name: "模試モード", href: "/mock-exam" },
        ]}
      />
      <header className="mb-6">
        <div className="mb-2 flex items-center gap-2">
          <Timer className="h-5 w-5 text-sky-500" />
          <Badge variant="outline">{exam === "sg" ? "科目Aの収録問題で演習" : "本番形式"}</Badge>
        </div>
        <h1 className="text-2xl font-bold">{exam === "sg" ? "科目Aの演習" : "模試"}</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {exam === "sg" ? "演習対象の科目A 37問で練習します。科目Bは含みません。制限時間120分・正答率60%はこの演習の設定で、本試験全体の再現や合否判定ではありません。" : "本番と同じ問題数・時間配分で挑戦。終了後に学習の目安と分野別分析を表示します。"}
        </p>
      </header>

      {savedSession && (
        <Card className="mb-4 border-amber-300 bg-amber-50/60 dark:border-amber-800 dark:bg-amber-950/30">
          <CardContent className="pt-5">
            <div className="mb-2 flex items-center gap-2">
              <Badge variant="outline">中断中</Badge>
              <span className="text-xs font-medium">
                {getMockConfig(savedSession.exam)?.label}
              </span>
            </div>
            <p className="text-xs text-zinc-700 dark:text-zinc-300">
              {new Date(savedSession.startedAt).toLocaleString("ja-JP", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
              に開始した模試があります（
              {savedSession.answers.filter((a) => a !== undefined).length}/
              {savedSession.questions.length}問解答済）。
            </p>
            <div className="mt-3 flex gap-2">
              <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5"
                variant="primary"
                size="sm"
                onClick={() => resumeMock(savedSession)}
              >
                再開する
              </Button>
            </div>
            <details className="mt-2">
              <summary className="min-h-11 cursor-pointer py-3 text-sm">中断した模試の管理</summary>
              <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5"
                variant="ghost"
                size="sm"
                onClick={discardSavedSession}
              >
                破棄する
              </Button>
            </details>
          </CardContent>
        </Card>
      )}

      <ExamSelector
        exams={AVAILABLE_EXAMS}
        current={exam}
        defaultExam="ap"
        onSelect={(next) => {
          if (next === exam) return;
          pending.current?.abort();
          setLoading(false);
          setCheckingAccess(false);
          setAccessError(false);
          setExam(next);
          setCountChoice("full");
          setDenial(null);
        }}
      />

      <Card className="mb-4 min-h-[200px]">
        <CardContent className="pt-5">
          <h2 className="mb-3 line-clamp-2 text-base font-semibold">{config.label}</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <Stat label="問題数" value={`${questionCount}問`} />
            <Stat label="制限時間" value={`${examMinutes}分`} />
            <Stat
              label="合格基準"
              value={`${Math.round(config.passThreshold * 100)}%`}
            />
          </div>

          {questionCount < config.questions ? <p className="mt-2 text-xs text-muted-foreground">短時間演習です。制限時間は本番形式の問題数に比例して設定します。</p> : null}

          {limited && <PracticeDailyLimit exam={exam} resumeHref={resumeHref} allowFeedback={allowFeedback}
            feedbackResumeHref={`${resumeHref}&limitedOn=${denial.day}`} onUnlocked={startMock}>
            <button type="button" className="min-h-11 text-sm underline" disabled={checkingAccess}
              onClick={() => void checkAccess(exam, jstDateString())} data-paywall-action="access_recheck">模試の利用状態を再確認</button>
          </PracticeDailyLimit>}
          {checkingAccess && <p role="status" className="mt-2 text-sm text-muted-foreground">模試の利用状態を確認しています…</p>}
          {accessError && <div className="mt-2 text-sm">
            <p role="alert">模試の利用状態を確認できませんでした。</p>
            {!limited && <button type="button" className="min-h-11 underline" onClick={() => void checkAccess(exam, jstDateString())}>模試の利用状態を再確認</button>}
          </div>}
          {!savedSession && !limited && <div className="mt-5">
            <Button
              onClick={startMock}
              variant="primary"
              size="lg"
              className="w-full min-h-12 min-w-11 h-auto whitespace-normal py-2.5"
              disabled={loading || checkingAccess}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  問題を読み込み中…
                </>
              ) : (
                "模試を開始する"
              )}
            </Button>
            {error && (
              <p className="mt-2 text-center text-xs text-rose-600 dark:text-rose-400">
                {error}
              </p>
            )}
            <p className="mt-2 text-center text-[11px] text-zinc-500">
              中断してもブラウザを閉じるまでは再開できます。タイマーは経過時間で継続します。
            </p>
          </div>}
        </CardContent>
      </Card>

      {/* History area: reserve space to prevent CLS when localStorage history loads */}
      <div className="mt-6" aria-live="polite">
      {!ready ? (
        <div className="flex h-[200px] items-center justify-center" aria-hidden="true">
          <Loader2 className="h-4 w-4 animate-spin text-zinc-400" />
        </div>
      ) : history.length > 0 ? (
        <details className="rounded-xl border border-border px-4 pb-2">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">過去の模試 ({history.length}回)</summary>
          {trend.length >= 2 && <ScoreTrend results={trend} pass={config.passThreshold} />}
          <Card className="mt-3">
            <CardContent className="pt-5">
              <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {[...history].reverse().slice(0, 10).map((r) => (
                  <li
                    key={r.id}
                    className="flex items-center justify-between py-2 text-sm"
                  >
                    <div>
                      <div className="font-medium">
                        {new Date(r.finishedAt).toLocaleString("ja-JP", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        {r.correct}/{r.totalQuestions}問正解 ・{" "}
                        {Math.round(r.timeUsedSec / 60)}分使用
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-lg font-bold ${
                          r.passed
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {r.scorePct}%
                      </div>
                      <Badge variant={r.passed ? "success" : "danger"}>
                        {r.passed ? "合格" : "不合格"}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </details>
      ) : null}
      </div>

      <p className="mt-6 text-[11px] text-zinc-500">
        収録: 全13試験区分が利用可能です。問題数が少ない区分はプールから可能な範囲で抽出します。
      </p>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] text-zinc-500">{label}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}

function ScoreTrend({
  results,
  pass,
}: {
  results: ReturnType<typeof getMockExamHistoryByExam>;
  pass: number;
}) {
  const max = 100;
  const w = 320;
  const h = 80;
  const step = w / Math.max(1, results.length - 1);
  const points = results
    .map((r, i) => `${i * step},${h - (r.scorePct / max) * h}`)
    .join(" ");
  const passY = h - pass * 100 * (h / max);

  return (
    <Card>
      <CardContent className="pt-5">
        <div className="mb-2 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
          スコア推移
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="h-20 w-full">
          <line
            x1={0}
            x2={w}
            y1={passY}
            y2={passY}
            stroke="currentColor"
            strokeDasharray="4 4"
            className="text-zinc-300 dark:text-zinc-700"
          />
          <polyline
            points={points}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="text-sky-500"
          />
          {results.map((r, i) => (
            <circle
              key={r.id}
              cx={i * step}
              cy={h - (r.scorePct / max) * h}
              r={3}
              className={r.passed ? "fill-emerald-500" : "fill-rose-500"}
            />
          ))}
        </svg>
      </CardContent>
    </Card>
  );
}

interface ExamSelectorProps {
  exams: MockExamCode[];
  current: MockExamCode;
  defaultExam: MockExamCode;
  onSelect: (e: MockExamCode) => void;
}

function ExamSelector({ exams, current, defaultExam, onSelect }: ExamSelectorProps) {
  const [userPicked, setUserPicked] = React.useState(false);
  const handle = (e: MockExamCode) => {
    setUserPicked(true);
    onSelect(e);
  };
  const showingDefault = !userPicked && current === defaultExam;
  const { getRadioProps } = useRovingRadioGroup(exams, current, handle);

  return (
    <div className="mb-4">
      {/* Mobile: native select keeps the choice one-tap and avoids horizontal scroll. */}
      <label className="block sm:hidden">
        <span className="mb-1 block text-xs font-semibold text-zinc-600 dark:text-zinc-400">
          試験区分を選択
        </span>
        <div className="relative">
          <select
            aria-label="模試の試験区分"
            value={current}
            onChange={(ev) => handle(ev.target.value as MockExamCode)}
            className="h-11 w-full appearance-none rounded-xl border border-zinc-300 bg-white pl-3 pr-9 text-sm text-zinc-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          >
            {exams.map((e) => (
              <option key={e} value={e}>
                {examLabel(e)}
                {e === defaultExam ? "（既定）" : ""}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
        </div>
        {showingDefault && (
          <p className="mt-1 text-[11px] text-zinc-500">
            既定の応用情報を表示中です。タップで変更できます。
          </p>
        )}
      </label>

      {/* PC: 13-card grid, no horizontal scroll. Active state shows whether */}
      {/* it was user-picked vs the default fallback. */}
      <div
        role="radiogroup"
        aria-label="模試の試験区分"
        className="hidden grid-cols-3 gap-2 sm:grid lg:grid-cols-5"
      >
        {exams.map((e, index) => {
          const active = current === e;
          const isDefaultFallback = active && !userPicked && e === defaultExam;
          return (
            <button
              key={e}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => handle(e)}
              {...getRadioProps(index)}
              className={
                active
                  ? "relative min-h-[44px] rounded-xl border-2 border-sky-500 bg-sky-50 px-2 py-2 text-xs font-semibold text-sky-900 shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-sky-950/40 dark:text-sky-100"
                  : "min-h-[44px] rounded-xl border border-zinc-200 bg-white px-2 py-2 text-xs font-medium text-zinc-700 transition hover:border-sky-300 hover:bg-sky-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-sky-950/30"
              }
            >
              {examLabel(e)}
              {isDefaultFallback && (
                <span className="absolute right-1 top-1 rounded bg-zinc-200 px-1 py-0.5 text-[9px] font-bold uppercase text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200">
                  既定
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
