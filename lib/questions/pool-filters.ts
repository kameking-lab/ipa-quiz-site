import { AP_GROUP_EXAMS, AP_TOPIC_GROUPS, isApTopicQuestion } from "./category-pool";
import { canonicalExamCode } from "./exam-aliases";
import type { ExamCode, Question, QuizFilter } from "./types";

type FilterFields = Pick<Question, "exam" | "year" | "season" | "session" | "topicTags" | "category" | "isCalculation"> & {
  type?: Question["type"];
  apTopicEligible?: 1;
};

function apTopicCategories(filter: QuizFilter, categories: Set<string> | null) {
  if (filter.mode !== "topic" || !categories) return null;
  // /modes/topic uses this exam group in both existing and newly generated links.
  const exams = new Set(filter.examGroup?.map(canonicalExamCode));
  if (exams.size !== AP_GROUP_EXAMS.length || !AP_GROUP_EXAMS.every((exam) => exams.has(exam))) return null;

  const byExam = new Map<ExamCode, Set<string>>();
  for (const exam of AP_GROUP_EXAMS) {
    const matches = AP_TOPIC_GROUPS.flatMap((group) => group.byExam[exam] ?? []).filter((category) => categories.has(category));
    byExam.set(exam, new Set(matches));
  }
  return byExam;
}

/** Exam selection and answerability are handled by the caller. */
export function quizPoolMatches(filter: QuizFilter) {
  const categories = filter.categoryGroup?.length ? new Set(filter.categoryGroup) : null;
  const apCategories = apTopicCategories(filter, categories);
  return (q: FilterFields) =>
    (!filter.year || q.year === filter.year) &&
    (!filter.season || q.season === filter.season) &&
    (!filter.session || q.session === filter.session) &&
    (!filter.topicTag || q.topicTags.includes(filter.topicTag)) &&
    (apCategories
      ? apCategories.get(q.exam)?.has(q.category) === true &&
        (q.apTopicEligible === 1 || (q.type !== undefined && isApTopicQuestion({ exam: q.exam, session: q.session, type: q.type })))
      : categories ? categories.has(q.category) : !filter.category || q.category === filter.category) &&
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
