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
  for (const q of questions) {
    if (q.publicAllowed === false) continue;
    const answerable = !answerInputIssue(q);
    if (answerable) sittings.set(`${q.year}/${q.season}/${q.session}`, [q.year, q.season, q.session]);
    if (answerable && isPracticeReadyQuestion(q)) {
      const row: [...QuizPoolIndex["rows"][number]] = [q.id, q.year, q.season, q.session, q.qNumber, q.category, q.topicTags,
        q.isCalculation === true ? 1 : 0, isPlanScorableQuestion(q) ? 1 : 0];
      if (isApTopicQuestion(q)) row[9] = 1;
      rows.push(row);
    } else {
      otherCategories.push([q.id, q.category]);
    }
  }
  return { rows, sittings: [...sittings.values()], otherCategories };
}

export function narrowQuizPool(index: QuizPoolIndex, variant: QuizPoolVariant): QuizPoolIndex {
  if (!variant) return index;
  if (variant === ".calculation") {
    return { rows: index.rows.filter(row => row[7] === 1), sittings: index.sittings, otherCategories: [] };
  }
  if (variant === ".trial") {
    const counts = new Map<Question["session"], number>();
    const rows = index.rows.filter(row => {
      const count = counts.get(row[3]) ?? 0;
      if (count >= 3) return false;
      counts.set(row[3], count + 1);
      return true;
    });
    return { rows, sittings: index.sittings, otherCategories: [] };
  }
  const year = Number(variant.slice(".year-".length));
  return {
    rows: index.rows.filter(row => row[1] === year),
    sittings: index.sittings.filter(sitting => sitting[0] === year),
    otherCategories: [],
  };
}
