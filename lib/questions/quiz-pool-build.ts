import type { Question } from "./types";
import { answerInputIssue } from "./answer-input";
import { isApTopicQuestion } from "./category-pool";
import { isPlanScorableQuestion, isPracticeReadyQuestion } from "./filter";
import type { QuizPoolIndex, QuizPoolVariant } from "./quiz-pool-index";

export function quizPoolRevision(): string {
  const revision = process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.GITHUB_SHA;
  return revision && /^[\w-]+$/.test(revision) ? revision : "local";
}

export function projectQuizPool(questions: readonly Question[]): QuizPoolIndex {
  const rows: QuizPoolIndex["rows"] = [];
  const sittings = new Map<string, QuizPoolIndex["sittings"][number]>();
  const otherCategories: QuizPoolIndex["otherCategories"] = [];
  const apTopicRowIndexes: number[] = [];
  for (const q of questions) {
    if (q.publicAllowed === false) continue;
    const answerable = !answerInputIssue(q);
    if (answerable) sittings.set(`${q.year}/${q.season}/${q.session}`, [q.year, q.season, q.session]);
    if (answerable && isPracticeReadyQuestion(q)) {
      if (isApTopicQuestion(q)) apTopicRowIndexes.push(rows.length);
      rows.push([q.id, q.year, q.season, q.session, q.qNumber, q.category, q.topicTags,
        q.isCalculation === true ? 1 : 0, isPlanScorableQuestion(q) ? 1 : 0]);
    } else {
      otherCategories.push([q.id, q.category]);
    }
  }
  return {
    rows, sittings: [...sittings.values()], otherCategories,
    ...(apTopicRowIndexes.length ? { apTopicRowIndexes } : {}),
  };
}

export function narrowQuizPool(index: QuizPoolIndex, variant: QuizPoolVariant): QuizPoolIndex {
  if (!variant) return index;
  const year = variant.startsWith(".year-") ? Number(variant.slice(".year-".length)) : undefined;
  const counts = new Map<Question["session"], number>();
  const apTopicRows = index.apTopicRowIndexes && new Set(index.apTopicRowIndexes);
  const rows: QuizPoolIndex["rows"] = [];
  const apTopicRowIndexes: number[] = [];
  for (const [position, row] of index.rows.entries()) {
    if (variant === ".calculation" && row[7] !== 1) continue;
    if (year !== undefined && row[1] !== year) continue;
    if (variant === ".trial") {
      const count = counts.get(row[3]) ?? 0;
      if (count >= 3) continue;
      counts.set(row[3], count + 1);
    }
    if (apTopicRows?.has(position)) apTopicRowIndexes.push(rows.length);
    rows.push(row);
  }
  return {
    rows,
    sittings: year === undefined ? index.sittings : index.sittings.filter(sitting => sitting[0] === year),
    otherCategories: [],
    ...(apTopicRowIndexes.length ? { apTopicRowIndexes } : {}),
  };
}
