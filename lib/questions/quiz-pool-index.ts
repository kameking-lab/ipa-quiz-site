import { ALL_EXAM_CODES, ALL_QUIZ_EXAM_CODES, EXAM_CONFIGS } from "@/lib/exam-config";
import { requestedFrequentExam } from "@/lib/frequency/config";
import { allowsAnnualQuiz, requiresAnnualQuiz } from "./annual-quiz";
import { canonicalExamCode } from "./exam-aliases";
import { parseExplicitPoolIds } from "./explicit-pool";
import { compareInOrderQuestions, quizPoolMatches } from "./pool-filters";
import { defaultPracticeSession, parsePracticeSession, PRACTICE_SESSIONS, quizBackHref } from "./practice-session";
import type { ExamCode, QuizFilter, QuizMode, Season, Session } from "./types";

export const QUIZ_POOL_PATH = "/assets/quiz/pools";
export const SEARCH_POOL = "search-ids";
export const PACKED_POOL_SUFFIX = ".gz";
export type QuizPoolVariant = "" | ".frequent" | ".trial" | ".calculation" | `.year-${number}`;
export const QUIZ_POOL_YEARS: Readonly<Record<string, number[]>> = Object.fromEntries(ALL_EXAM_CODES.map(exam => {
  const { yearRange, legacyYearRange, cbtYearRange } = EXAM_CONFIGS[exam];
  const years = [yearRange, legacyYearRange, cbtYearRange].flatMap(range => range
    ? Array.from({ length: range.end - range.start + 1 }, (_, index) => range.start + index) : []);
  return [exam, [...new Set(years)]];
}));

// Also serialized into the document bootstrap. Keep dependencies explicit.
export function quizPoolVariant(query: URLSearchParams, exam: string, yearsByExam: Readonly<Record<string, number[]>>): QuizPoolVariant {
  const years = yearsByExam[exam];
  const mode = query.get("mode");
  const source = query.get("source");
  if (mode === "frequent") return ".frequent";
  if (!years || query.get("examGroup") || mode === "weakness" || source === "search" || source === "weakness") return "";
  if (query.get("calc") === "1") return ".calculation";
  const year = query.get("year");
  if (year && years.includes(Number(year))) return `.year-${Number(year)}`;
  const limit = Number(query.get("limit"));
  if (mode === "random" && limit >= 1 && limit <= 3 &&
      !year && !query.get("season") && !query.get("category") && !query.get("categoryGroup") &&
      !query.get("topic") && query.get("order") !== "1") return ".trial";
  return "";
}

// Keep the wire format compact. This is an allowlist of public selection fields.
export type QuizPoolRow = readonly [
  id: string, year: number, season: Season, session: Session, qNumber: number,
  category: string, topicTags: string[], calculation: 0 | 1, reviewable: 0 | 1,
];
export type QuizPoolIndex = {
  rows: QuizPoolRow[];
  sittings: [year: number, season: Season, session: Session][];
  otherCategories: [id: string, category: string][];
  /** Zero-based positions in rows eligible for cross-exam AP topic practice. */
  apTopicRowIndexes?: number[];
};

const MODE_LABELS: Record<QuizMode, string> = {
  random: "ランダム",
  year: "年度別",
  topic: "分野別",
  review: "復習",
  unanswered: "未回答",
  weakness: "苦手",
  frequent: "頻出順",
};

const isQuizExam = (code: string): code is ExamCode => ALL_QUIZ_EXAM_CODES.includes(code as ExamCode);

export function parseQuizPoolQuery(query: URLSearchParams, frequencyModes: Readonly<Record<string, string>> = {}) {
  const get = (key: string) => query.get(key) ?? undefined;
  const examParam = get("exam");
  const exam = examParam && isQuizExam(examParam) ? examParam : "ap";
  const modeParam = get("mode");
  if (modeParam === "frequent") {
    const enabled = requestedFrequentExam(query) === exam && examParam === exam && Object.hasOwn(frequencyModes, exam);
    const filter: QuizFilter = { mode: "frequent", exam };
    return {
      exam, filter, ids: [], limit: 0, yearParam: undefined,
      isSearchPool: false, isWeaknessPool: false, isExplicitPool: false,
      redirectHref: enabled ? undefined : examParam === exam ? `/${exam}` : "/",
      backHref: `/${exam}`,
      backLabel: enabled ? "資格トップに戻る" : undefined,
      heading: `${EXAM_CONFIGS[exam].nameFull} 頻出順過去問演習`,
      wrongOnly: false, excludeQuestionId: undefined, mockResultId: undefined,
    };
  }
  const isWeaknessPool = get("source") === "weakness";
  const isSearchPool = get("source") === "search";
  const isExplicitPool = isWeaknessPool || isSearchPool;
  const mode: QuizMode = isWeaknessPool ? "year" : modeParam && Object.hasOwn(MODE_LABELS, modeParam)
    ? modeParam as QuizMode : "random";
  const examGroup = (get("examGroup") ?? "").split(",").map(s => s.trim()).filter(isQuizExam);
  const category = get("category");
  const categoryGroupParam = get("categoryGroup");
  const topicTag = get("topic");
  const yearParam = get("year");
  const year = yearParam ? Number(yearParam) : undefined;
  const season = get("season") as Season | undefined;
  const sessionParam = get("session");
  const isIshiEdition = exam === "ishi" && mode === "year" && get("scope") === "edition" && !!yearParam && season === "annual";
  const session = isExplicitPool || (mode === "review" && get("scope") === "exam")
    ? undefined
    : parsePracticeSession(sessionParam) ?? (isIshiEdition || examGroup.length || category || categoryGroupParam || topicTag
      ? undefined : defaultPracticeSession(exam, year));
  const filter: QuizFilter = {
    mode, exam: examGroup.length ? undefined : exam, examGroup, year, season, session, topicTag, category,
    categoryGroup: categoryGroupParam?.split(",").map(s => s.trim()).filter(Boolean),
    calculationOnly: get("calc") === "1", inOrder: get("order") === "1",
  };
  const ids = isExplicitPool && query.getAll("ids").length < 2 ? parseExplicitPoolIds(get("ids") ?? "") ?? [] : [];
  const redirectHref = !isWeaknessPool && requiresAnnualQuiz(exam) &&
    (mode !== "year" || !allowsAnnualQuiz(exam, yearParam ?? "", season ?? "", sessionParam ?? "")) ? `/${exam}` : undefined;
  const limitParam = get("limit");
  const limit = limitParam ? Math.max(1, Math.min(200, Number(limitParam) || 0)) : 0;

  return {
    exam, filter, ids, limit, redirectHref, yearParam,
    isSearchPool, isWeaknessPool, isExplicitPool,
    backHref: isWeaknessPool ? `/me?${new URLSearchParams({ exam })}` : quizBackHref({ exam, mode, returnTo: get("returnTo") }),
    backLabel: isWeaknessPool ? "わたしの記録に戻る" : isSearchPool ? "検索結果に戻る" : undefined,
    heading: isWeaknessPool ? "弱点レポートの復習" : isSearchPool ? "検索結果から選んだ過去問演習"
      : `${EXAM_CONFIGS[exam].nameFull} ${MODE_LABELS[mode]}過去問演習`,
    wrongOnly: mode === "review" && get("reviewKind") === "wrong",
    excludeQuestionId: !isExplicitPool && category && (mode === "topic" || mode === "year") ? get("exclude") : undefined,
    mockResultId: mode === "review" ? get("mock") : undefined,
  };
}

type QuizPoolQuery = ReturnType<typeof parseQuizPoolQuery>;

export function quizPoolSources(query: QuizPoolQuery): string[] {
  if (query.redirectHref || (query.isExplicitPool && !query.ids.length)) return [];
  if (query.isSearchPool) return [SEARCH_POOL];
  if (query.isWeaknessPool) return [query.exam];
  const exams = [...new Set(query.filter.examGroup?.map(canonicalExamCode))];
  if (!exams.length || query.filter.mode === "weakness") {
    if (!exams.includes(query.exam)) exams.push(query.exam);
  }
  return exams;
}

export function selectQuizPool(query: QuizPoolQuery, indexes: ReadonlyMap<string, QuizPoolIndex | string[]>) {
  if (query.filter.mode === "frequent") {
    const ids = indexes.get(query.exam);
    return { poolIds: !query.redirectHref && Array.isArray(ids) ? ids : [], sessions: [], categoryById: undefined };
  }
  const getIndex = (exam: string) => indexes.get(exam) as QuizPoolIndex | undefined;
  const { exam, filter } = query;
  const examIndex = getIndex(exam);
  let poolIds: string[];
  let sessions: Session[] = [];
  let categoryById: Record<string, string> | undefined;

  if (query.isExplicitPool) {
    const available = query.isSearchPool ? indexes.get(SEARCH_POOL) as string[] | undefined
      : examIndex?.rows.map(row => row[0]);
    const ids = new Set(available);
    poolIds = query.ids.filter(id => ids.has(id));
  } else {
    const group = [...new Set(filter.examGroup?.map(canonicalExamCode))];
    const matches = quizPoolMatches(filter);
    const pool = (group.length ? group : [exam]).flatMap((code) => {
      const index = getIndex(code);
      if (!index) return [];
      const apTopicRows = group.length && filter.mode === "topic" && index.apTopicRowIndexes
        ? new Set(index.apTopicRowIndexes) : undefined;
      return index.rows.filter(([id, year, season, session, , category, topicTags, calculation, reviewable], position) =>
        id !== query.excludeQuestionId &&
        (filter.mode !== "review" || reviewable === 1) &&
        matches({
          exam: code, year, season, session, category, topicTags, isCalculation: calculation === 1,
          apTopicEligible: apTopicRows?.has(position) ? 1 : undefined,
        }));
    });
    if (filter.inOrder) {
      pool.sort((a, b) => compareInOrderQuestions({ session: a[3], qNumber: a[4] }, { session: b[3], qNumber: b[4] }, filter));
    }
    poolIds = pool.map(row => row[0]);

    if (!group.length && examIndex) {
      const matchingSittings = new Set(examIndex.sittings.filter(([year, season]) =>
        (!query.yearParam || year === filter.year) && (!filter.season || season === filter.season)).map(([, , session]) => session));
      const options = exam === "ishi" ? EXAM_CONFIGS.ishi.sessions.map(({ session }) => session) : PRACTICE_SESSIONS;
      sessions = options.filter(session => matchingSittings.has(session));
    }
    if (filter.mode === "weakness" && examIndex) {
      categoryById = Object.fromEntries([
        ...examIndex.otherCategories,
        ...examIndex.rows.map(row => [row[0], row[5]] as const),
      ]);
    }
  }
  return { poolIds: query.limit ? poolIds.slice(0, query.limit) : poolIds, sessions, categoryById };
}
