import "server-only";

import type { ExamCode, Question, QuizFilter } from "./types";
import { canonicalExamCode } from "./exam-aliases";
import { getAllQuestionsLazy, getQuestionsForExam } from "@/lib/questions/get-questions";
import { compareInOrderQuestions, isPlanScorableQuestion, isPracticeReadyQuestion } from "./filter";
import { parseExplicitPoolIds, selectExplicitPoolIds } from "./explicit-pool";
import { answerInputIssue } from "./answer-input";



/**
 * Apply non-history filters server-side. Does not shuffle or slice — the client
 * handles those after layering on history/excludeRecent filters.
 */
async function loadServerPool(filter: QuizFilter): Promise<Question[]> {
  let pool: Question[];
  if (filter.examGroup && filter.examGroup.length > 0) {
    const chunks = await Promise.all(
      [...new Set(filter.examGroup.map(canonicalExamCode))].map((e) => getQuestionsForExam(e)),
    );
    pool = chunks.flat();
  } else if (filter.exam) {
    pool = await getQuestionsForExam(filter.exam);
  } else {
    pool = await getAllQuestionsLazy();
  }

  if (filter.year) pool = pool.filter((q) => q.year === filter.year);
  if (filter.season) pool = pool.filter((q) => q.season === filter.season);
  if (filter.session) pool = pool.filter((q) => q.session === filter.session);
  if (filter.topicTag) {
    pool = pool.filter((q) => q.topicTags.includes(filter.topicTag!));
  }
  if (filter.categoryGroup && filter.categoryGroup.length > 0) {
    const set = new Set(filter.categoryGroup);
    pool = pool.filter((q) => set.has(q.category));
  } else if (filter.category) {
    pool = pool.filter((q) => q.category === filter.category);
  }
  if (filter.calculationOnly) pool = pool.filter((q) => q.isCalculation === true);

  pool = pool.filter(filter.mode === "review" ? isPlanScorableQuestion : isPracticeReadyQuestion);
  // A question page may stay indexable, but practice only serves questions
  // that the player can actually answer (k30q).
  pool = pool.filter((q) => !answerInputIssue(q));

  if (filter.inOrder) {
    pool = [...pool].sort((a, b) => compareInOrderQuestions(a, b, filter));
  }

  return pool;
}

/** Pool of question IDs matching the filter (no history applied). */
export async function getPoolIds(filter: QuizFilter): Promise<string[]> {
  const pool = await loadServerPool(filter);
  return pool.map((q) => q.id);
}

/**
 * Resolve a caller-supplied pool against the canonical corpus. Invalid IDs,
 * review-only questions and duplicates never reach the client. A malformed
 * payload fails closed to an empty pool rather than falling back to all exams.
 */
export async function getExplicitPoolIds(raw: unknown, exam?: ExamCode): Promise<string[]> {
  const requested = parseExplicitPoolIds(raw);
  if (!requested?.length) return [];
  // Search passes at most 60 exact IDs. Load only their exams, sharing each
  // chunk within this request; unusual legacy IDs retain the corpus fallback.
  const loads = new Map<ExamCode, Promise<Question[]>>();
  const load = (code: ExamCode) => {
    let pending = loads.get(code);
    if (!pending) { pending = getQuestionsForExam(code); loads.set(code, pending); }
    return pending;
  };
  const all = exam ? await load(exam) : (await Promise.all(requested.map(id => lookupQuestion(id, load)))).filter((q): q is Question => !!q);
  return selectExplicitPoolIds(
    raw,
    all.filter((question) => isPracticeReadyQuestion(question) && !answerInputIssue(question)).map((question) => question.id),
  );
}

/** Look up a single question by ID (server-only). */
export async function findQuestionById(id: string): Promise<Question | undefined> {
  return lookupQuestion(id, getQuestionsForExam);
}

async function lookupQuestion(id: string, load: (exam: ExamCode) => Promise<Question[]>): Promise<Question | undefined> {
  // Original JASPA IDs put fiscal year/sitting before their qualification.
  const automotive = /^jidosha-(?:20\d{2}-(?:first|second))-(1-small-written|2-gasoline|2-diesel|2-chassis|2-motorcycle|3-chassis|3-gasoline|3-diesel|3-motorcycle|body|electrical)-q\d+$/.exec(id);
  // A qualification can itself contain hyphens (e.g. khk-kagaku). Trying
  // only the first segment needlessly loaded every qualification on a miss.
  const parts = id.split("-");
  const candidates = automotive ? [`jidosha-${automotive[1]}`]
    : parts.slice(1).map((_, index) => parts.slice(0, parts.length - index - 1).join("-"));
  for (const candidate of candidates) {
    const pool = await load(candidate as ExamCode);
    const hit = pool.find((q) => q.id === id);
    if (hit) return hit;
  }
  // Fall back to a cross-exam search (handles odd ID formats).
  const all = await getAllQuestionsLazy();
  return all.find((q) => q.id === id);
}
