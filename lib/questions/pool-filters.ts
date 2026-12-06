import type { Question, QuizFilter } from "./types";

type FilterFields = Pick<Question, "year" | "season" | "session" | "topicTags" | "category" | "isCalculation">;

/** Exam selection and answerability are handled by the caller. */
export function quizPoolMatches(filter: QuizFilter) {
  const categories = filter.categoryGroup?.length ? new Set(filter.categoryGroup) : null;
  return (q: FilterFields) =>
    (!filter.year || q.year === filter.year) &&
    (!filter.season || q.season === filter.season) &&
    (!filter.session || q.session === filter.session) &&
    (!filter.topicTag || q.topicTags.includes(filter.topicTag)) &&
    (categories ? categories.has(q.category) : !filter.category || q.category === filter.category) &&
    (!filter.calculationOnly || q.isCalculation === true);
}

export function compareInOrderQuestions(
  a: Pick<Question, "session" | "qNumber">,
  b: Pick<Question, "session" | "qNumber">,
  filter: Pick<QuizFilter, "exam" | "year" | "session">,
): number {
  const bookletOrder = filter.exam === "ishi" && filter.year !== undefined && !filter.session
    ? a.session.localeCompare(b.session)
    : 0;
  return bookletOrder || a.qNumber - b.qNumber;
}
