import { defaultPracticeSession, parsePracticeSession, quizBackHref, PRACTICE_SESSIONS } from "@/lib/questions/practice-session";
import { PracticeSessionTabs } from "@/components/quiz/PracticeSessionTabs";
import { ALL_QUIZ_EXAM_CODES, EXAM_CONFIGS } from "@/lib/exam-config";
import type { Metadata } from "next";
import type { ExamCode, QuizFilter, QuizMode, Season } from "@/lib/questions/types";
import { getExplicitPoolIds, getPoolIds } from "@/lib/questions/pool-server";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { QuizClient } from "./QuizClient";
import { redirect } from "next/navigation";
import { practiceGateEnabled } from "@/lib/billing/practice-access";

// /quiz is the interactive quiz player (app shell), not an SEO landing.
// next.config.ts 308-redirects bare /quiz to "/" (no `mode` query), so the
// previous `canonical:/quiz` + `index:true` pair was self-defeating: Google
// resolved the declared canonical, followed the 308 to "/", and consolidated
// every /quiz?mode=… page's signals into the homepage anyway — while `index:
// true` was dead (Google cannot index a URL that 308s). The /q/* static pages
// are the indexable surface for question content; this player URL is for
// human/agent navigation only.
//
// Honest signals now: noindex (do not try to index this URL) + follow (let
// link equity flow out to the real content) + canonical:"/" (match the 308
// destination so signals consolidate where they actually land, instead of
// pointing Google at a URL that redirects away).
export const metadata: Metadata = {
  title: "クイズ — 過去問演習",
  description:
    "IPA情報処理技術者試験とFP2級・FP3級の公式公開過去問をランダム・年度別・分野別・復習・未回答・苦手の6モードで演習。AIコパイロットが各選択肢を解説します。",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

interface SearchParams {
  mode?: string;
  scope?: string;
  reviewKind?: string;
  exam?: string;
  examGroup?: string;
  year?: string;
  season?: string;
  session?: string;
  topic?: string;
  category?: string;
  categoryGroup?: string;
  calc?: string;
  order?: string;
  question?: string;
  /**
   * Optional pool cap. The home "3問だけ試す" CTA and the onboarding tour send
   * `limit=3` for the '3問体験' flow; without this server-side slice the
   * QuizPlayer's progress counter said '1問目 / 80問中' instead of '1問目 / 3問中'.
   */
  limit?: string;
  returnTo?: string;
  source?: string;
  mock?: string;
  ids?: string | string[];
  /** Serialized /search filters, retained for diagnostics and shareability. */
  search?: string;
}

const VALID_MODES: QuizMode[] = ["random", "year", "topic", "review", "unanswered", "weakness"];
const MODE_LABELS: Record<QuizMode, string> = {
  random: "ランダム",
  year: "年度別",
  topic: "分野別",
  review: "復習",
  unanswered: "未回答",
  weakness: "苦手",
};

export default async function QuizPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const isWeaknessPool = sp.source === "weakness";
  const mode = (isWeaknessPool ? "year" : VALID_MODES.includes(sp.mode as QuizMode) ? sp.mode : "random") as QuizMode;


  const examGroup = sp.examGroup
    ? (sp.examGroup
        .split(",")
        .map((s) => s.trim())
        .filter((s): s is ExamCode => ALL_QUIZ_EXAM_CODES.includes(s as ExamCode)))
    : undefined;
  const categoryGroup = sp.categoryGroup
    ? sp.categoryGroup
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : undefined;

  const exam: ExamCode = ALL_QUIZ_EXAM_CODES.includes(sp.exam as ExamCode) ? sp.exam as ExamCode : "ap";
  // A weakness session uses explicit IDs from the existing published question
  // pool. The restrictions below still apply to ordinary annual sessions.
  if (!isWeaknessPool && exam === "denken3" && (
    mode !== "year" ||
    !["2024", "2025"].includes(sp.year ?? "") ||
    !["first", "second"].includes(sp.season ?? "") ||
    !["riron", "denryoku", "kikai", "houki"].includes(sp.session ?? "")
  )) redirect("/denken3");
  if (!isWeaknessPool && exam === "denken2" && (
    mode !== "year" ||
    sp.year !== "2026" ||
    sp.season !== "primary" ||
    !["denryoku", "houki"].includes(sp.session ?? "")
  )) redirect("/denken2");
  if (!isWeaknessPool && exam === "denken1" && (
    mode !== "year" ||
    sp.year !== "2026" ||
    sp.season !== "primary" ||
    !["riron", "denryoku", "kikai", "houki"].includes(sp.session ?? "")
  )) redirect("/denken1");
  const isSearchPool = sp.source === "search";
  const isExplicitPool = isSearchPool || isWeaknessPool;
  const isIshiEdition = exam === "ishi" && mode === "year" && sp.scope === "edition" && !!sp.year && sp.season === "annual";
  const session = isExplicitPool || (mode === "review" && sp.scope === "exam")
    ? undefined
    : parsePracticeSession(sp.session) ?? (isIshiEdition || examGroup?.length || sp.category || sp.categoryGroup || sp.topic ? undefined : defaultPracticeSession(exam, sp.year ? Number(sp.year) : undefined));
  const examQuestions = isExplicitPool ? [] : await getQuestionsForExam(exam);
  const sessionOptions = exam === "ishi" ? EXAM_CONFIGS.ishi.sessions.map(({ session }) => session) : PRACTICE_SESSIONS;
  const sessions = sessionOptions.filter((s) => examQuestions.some((q) => q.session === s && (!sp.year || q.year === Number(sp.year)) && (!sp.season || q.season === sp.season) && !answerInputIssue(q)));
  const filter: QuizFilter = {
    mode,
    exam: examGroup?.length ? undefined : exam,
    examGroup,
    year: sp.year ? Number(sp.year) : undefined,
    season: sp.season as Season | undefined,
    session,
    topicTag: sp.topic,
    category: sp.category,
    categoryGroup,
    calculationOnly: sp.calc === "1",
    inOrder: sp.order === "1",
  };

  // Search-origin sessions carry an exact, bounded set. Invalid or stale IDs
  // are discarded and an invalid payload fails closed to the empty state.
  const fullPoolIds = isExplicitPool
    ? await getExplicitPoolIds(sp.ids ?? "", isWeaknessPool ? exam : undefined)
    : await getPoolIds(filter);
  // Honor the optional limit query (the home 3問体験 CTA sends limit=3).
  // Cap at 200 so a malformed value cannot make the page hang.
  const limit = sp.limit ? Math.max(1, Math.min(200, Number(sp.limit) || 0)) : 0;
  const poolIds = limit > 0 ? fullPoolIds.slice(0, limit) : fullPoolIds;
  const backHref = isWeaknessPool ? `/me?${new URLSearchParams({ exam })}` : quizBackHref({ exam, mode, returnTo: sp.returnTo });

  let categoryById: Record<string, string> | undefined;
  if (mode === "weakness") {
    const examQuestions = await getQuestionsForExam(exam);
    categoryById = {};
    for (const q of examQuestions) categoryById[q.id] = q.category;
  }

  return (
    <>
      <h1 className="sr-only">
        {isWeaknessPool ? "弱点レポートの復習" : isSearchPool
          ? "検索結果から選んだ過去問演習"
          : `${EXAM_CONFIGS[exam].nameFull} ${MODE_LABELS[mode]}過去問演習`}
      </h1>
      {!isExplicitPool && !examGroup?.length && sessions.length > 1 && (
        <details className="mx-auto w-full max-w-2xl px-4 pt-3 text-sm">
          <summary className="min-h-11 cursor-pointer py-3">試験科目を選ぶ</summary>
          <PracticeSessionTabs sessions={[...sessions]} selected={session} />
        </details>
      )}
      <QuizClient
        billingGateEnabled={practiceGateEnabled()}
        poolIds={poolIds}
        initialQuestionId={sp.question}
        mode={mode}
        backHref={backHref}
        backLabel={isWeaknessPool ? "わたしの記録に戻る" : isSearchPool ? "検索結果に戻る" : undefined}
        exam={isSearchPool ? "search" : exam}
        categoryById={categoryById}
        wrongOnly={mode === "review" && sp.reviewKind === "wrong"}
        mockResultId={mode === "review" ? sp.mock : undefined}
      />
    </>
  );
}
