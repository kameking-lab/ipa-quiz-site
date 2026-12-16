import { questionFormatCopy } from "@/lib/questions/format-copy";
import { questionNumberForLearner } from "@/lib/questions/display";
import "server-only";

import { questionSourceEdition } from "@/lib/questions/source-label";

import type {
  ExamCode,
  Question,
  QuestionPart,
  Season,
  Session,
  Difficulty,
} from "@/lib/questions/types";
import {
  getAllQuestionsLazy,
  getQuestionsForExam,
} from "@/lib/questions/get-questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

export type SearchSort = "relevance" | "year_desc" | "category" | "random";

export interface SearchQuery {
  q?: string;
  exam?: ExamCode;
  year?: number;
  season?: Season;
  session?: Session;
  category?: string;
  topicTag?: string;
  difficulty?: Difficulty;
  hasImage?: boolean;
  calculationOnly?: boolean;
  sort?: SearchSort;
  limit?: number;
  offset?: number;
}

export interface SearchHit {
  id: string;
  exam: ExamCode;
  year: number;
  season: Season;
  session: Session;
  qNumber: number;
  officialQuestionLabel?: string;
  displayQuestionLabel?: string;
  sourceEdition?: string;
  href?: string;
  part?: QuestionPart;
  category: string;
  topicTags: string[];
  difficulty?: Difficulty;
  snippet: string;
  score: number;
}

export interface FacetCounts {
  exam: Record<string, number>;
  year: Record<string, number>;
  season: Record<string, number>;
  category: Record<string, number>;
  difficulty: Record<string, number>;
}

export interface SearchResponse {
  total: number;
  hits: SearchHit[];
  facets: FacetCounts;
  limit: number;
  offset: number;
}

const SNIPPET_LEN = 160;
const DEFAULT_LIMIT = 30;
const MAX_LIMIT = 60;

type SearchQuestion = Pick<Question, "id" | "exam" | "year" | "season" | "session" |
  "qNumber" | "part" | "officialQuestionLabel" | "nativeB" | "type" | "choices" |
  "requiredSelections" | "category" | "topicTags" | "question" | "explanation" |
  "hasImage" | "isCalculation" | "sourcePdfUrl" | "fiscalYear"> & {
  difficulty?: Difficulty;
  sourceEdition?: string;
  href?: string;
};

function tokenize(input: string): string[] {
  return input
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .filter((t) => t.length > 0)
    .map((t) => t.toLowerCase());
}

function makeSnippet(text: string, tokens: string[]): string {
  const flat = text.replace(/\s+/g, " ").trim();
  if (tokens.length === 0) return flat.slice(0, SNIPPET_LEN);
  const lower = flat.toLowerCase();
  let firstHit = -1;
  for (const t of tokens) {
    const i = lower.indexOf(t);
    if (i >= 0 && (firstHit === -1 || i < firstHit)) firstHit = i;
  }
  if (firstHit < 0) return flat.slice(0, SNIPPET_LEN);
  const start = Math.max(0, firstHit - 30);
  const end = Math.min(flat.length, start + SNIPPET_LEN);
  return (start > 0 ? "…" : "") + flat.slice(start, end) + (end < flat.length ? "…" : "");
}

function countOccurrences(text: string, token: string): number {
  if (token.length === 0) return 0;
  let count = 0;
  let index = text.indexOf(token);
  while (index !== -1) {
    count++;
    index = text.indexOf(token, index + token.length);
  }
  return count;
}

function scoreQuestion(q: SearchQuestion, tokens: string[]): number {
  if (tokens.length === 0) return 1;
  const haystackBody = (q.question + " " + (q.explanation ?? "")).toLowerCase();
  const haystackTags = (q.category + " " + q.topicTags.join(" ") + " " + (q.sourceEdition ?? "")).toLowerCase();
  let score = 0;
  for (const t of tokens) {
    const bodyHits = countOccurrences(haystackBody, t);
    const tagHits = countOccurrences(haystackTags, t);
    if (bodyHits || tagHits) {
      score += bodyHits + tagHits * 3;
      continue;
    }
    // Accept the visible format labels as keyword aliases while retaining the original facet keys.
    const alias = t.replace(/^◯/u, "○");
    if (!/^(?:○×(?:問題)?|択一問題|[45]択)$/u.test(alias)) return 0;
    const formats = [questionFormatCopy(haystackTags), questionNumberForLearner(q)];
    if (!formats.some(label => label.includes(alias))) return 0;
    score += 3;
  }
  return score;
}

function passesFacets(q: SearchQuestion, query: SearchQuery, searchSeason: Season): boolean {
  if (query.exam && q.exam !== query.exam) return false;
  if (query.year && q.year !== query.year) return false;
  if (query.season && query.season !== q.season && query.season !== searchSeason) return false;
  if (query.session && q.session !== query.session) return false;
  if (query.category && q.category !== query.category) return false;
  if (query.topicTag && !q.topicTags.includes(query.topicTag)) return false;
  if (query.difficulty && q.difficulty !== query.difficulty) return false;
  if (query.hasImage !== undefined && q.hasImage !== query.hasImage) return false;
  if (query.calculationOnly && q.isCalculation !== true) return false;
  return true;
}

async function loadPool(exam: ExamCode | undefined, hasKeywords: boolean): Promise<SearchQuestion[]> {
  const questions = exam ? await getQuestionsForExam(exam) : await getAllQuestionsLazy();
  const pool: SearchQuestion[] = questions.filter(isPracticeReadyQuestion);
  // Keep cross-exam browsing on the standard pool. Keyword searches can also find study questions for a loaded exam.
  if (exam === "kisho" || (!exam && hasKeywords && questions.some(q => q.exam === "kisho"))) {
    const { kishoPracticalSearchQuestions } = await import("@/lib/seo/kisho-practical");
    const studyQuestions = kishoPracticalSearchQuestions();
    if (studyQuestions.length) {
      const studyIds = new Set(studyQuestions.map(q => q.id));
      return [...pool.filter(q => !studyIds.has(q.id)), ...studyQuestions];
    }
  }
  return pool;
}

export async function searchQuestions(query: SearchQuery): Promise<SearchResponse> {
  const tokens = query.q ? tokenize(query.q) : [];
  const limit = Math.min(Math.max(1, query.limit ?? DEFAULT_LIMIT), MAX_LIMIT);
  const offset = Math.max(0, query.offset ?? 0);

  const pool = await loadPool(query.exam, tokens.length > 0);

  const facets: FacetCounts = {
    exam: {},
    year: {},
    season: {},
    category: {},
    difficulty: {},
  };

  type Scored = { q: SearchQuestion; score: number };
  const matched: Scored[] = [];

  for (const q of pool) {
    // Older April papers keep their original season in question URLs and saved searches.
    const searchSeason = q.exam === "eisei1" && q.season === "published" &&
      questionSourceEdition(q) === `${q.year}年4月公表問題` ? "april" : q.season;
    if (!passesFacets(q, query, searchSeason)) continue;
    const score = scoreQuestion(q, tokens);
    if (score === 0) continue;
    matched.push({ q, score });
    facets.exam[q.exam] = (facets.exam[q.exam] ?? 0) + 1;
    facets.year[String(q.year)] = (facets.year[String(q.year)] ?? 0) + 1;
    facets.season[q.season] = (facets.season[q.season] ?? 0) + 1;
    if (searchSeason !== q.season) {
      facets.season[searchSeason] = (facets.season[searchSeason] ?? 0) + 1;
    }
    facets.category[q.category] = (facets.category[q.category] ?? 0) + 1;
    if (q.difficulty !== undefined) {
      facets.difficulty[String(q.difficulty)] = (facets.difficulty[String(q.difficulty)] ?? 0) + 1;
    }
  }

  const sort = query.sort ?? "relevance";
  if (sort === "year_desc") {
    matched.sort((a, b) => {
      if (b.q.year !== a.q.year) return b.q.year - a.q.year;
      return a.q.qNumber - b.q.qNumber;
    });
  } else if (sort === "category") {
    matched.sort((a, b) => {
      const cmp = a.q.category.localeCompare(b.q.category, "ja");
      if (cmp !== 0) return cmp;
      if (b.q.year !== a.q.year) return b.q.year - a.q.year;
      return a.q.qNumber - b.q.qNumber;
    });
  } else if (sort === "random") {
    for (let i = matched.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [matched[i], matched[j]] = [matched[j], matched[i]];
    }
  } else {
    matched.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.q.year !== a.q.year) return b.q.year - a.q.year;
      return a.q.qNumber - b.q.qNumber;
    });
  }

  const total = matched.length;
  const sliced = matched.slice(offset, offset + limit);
  const hits: SearchHit[] = sliced.map(({ q, score }) => ({
    id: q.id,
    exam: q.exam,
    year: q.year,
    season: q.season,
    session: q.session,
    qNumber: q.qNumber,
    ...(q.officialQuestionLabel ? {
      officialQuestionLabel: q.officialQuestionLabel,
      displayQuestionLabel: questionFormatCopy(q.officialQuestionLabel, { question: q, skillTestQuestionNumber: true }),
    } : {}),
    ...(q.sourceEdition || q.officialQuestionLabel || q.exam === "eisei1"
      ? { sourceEdition: q.sourceEdition ?? questionSourceEdition(q) } : {}),
    ...(q.href ? { href: q.href } : {}),
    ...(q.part ? { part: q.part } : {}),
    category: q.category,
    topicTags: q.topicTags,
    difficulty: q.difficulty,
    snippet: makeSnippet(questionFormatCopy(q.question), tokens),
    score,
  }));

  return { total, hits, facets, limit, offset };
}
