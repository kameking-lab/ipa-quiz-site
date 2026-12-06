import type { Question } from "./types";
import { answerInputIssue } from "./answer-input";
import { isPlanScorableQuestion, isPracticeReadyQuestion } from "./filter";
import type { QuizPoolIndex } from "./quiz-pool-index";

export function quizPoolRevision(): string {
  const revision = process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.GITHUB_SHA;
  return revision && /^[\w-]+$/.test(revision) ? revision : "local";
}

export function projectQuizPool(questions: readonly Question[]): QuizPoolIndex {
  const rows: QuizPoolIndex["rows"] = [];
  const sittings = new Map<string, QuizPoolIndex["sittings"][number]>();
  const otherCategories: QuizPoolIndex["otherCategories"] = [];
  for (const q of questions) {
    if (q.publicAllowed === false) continue;
    const answerable = !answerInputIssue(q);
    if (answerable) sittings.set(`${q.year}/${q.season}/${q.session}`, [q.year, q.season, q.session]);
    if (answerable && isPracticeReadyQuestion(q)) {
      rows.push([q.id, q.year, q.season, q.session, q.qNumber, q.category, q.topicTags,
        q.isCalculation === true ? 1 : 0, isPlanScorableQuestion(q) ? 1 : 0]);
    } else {
      otherCategories.push([q.id, q.category]);
    }
  }
  return { rows, sittings: [...sittings.values()], otherCategories };
}
