import "server-only";

import { questionPagePath } from "@/lib/seo/question-url";
import { getQuestionCorpus } from "./corpus-files";
import { canonicalExamCode } from "./exam-aliases";
import { readQuestionPageIndex, type QuestionPageIndex } from "./question-page-index";
import { selectCrossExamRelatedQuestions } from "./related";
import type { ExamCode, Question } from "./types";

let pageIndex: QuestionPageIndex | undefined;

export function questionPageExamPool(exam: ExamCode): Question[] {
  return getQuestionCorpus().staticExamFile(canonicalExamCode(exam));
}

export function questionPageCanonicalPath(question: Question): string {
  pageIndex ??= readQuestionPageIndex();
  return pageIndex.canonicalPaths.get(question.id) ?? questionPagePath(question);
}

export function questionPageCrossExam(question: Question, limit: number) {
  pageIndex ??= readQuestionPageIndex();
  const { questions, mode } = selectCrossExamRelatedQuestions(question, pageIndex.candidates, limit);
  return { questions: questions.map(({ exam, offset }) => questionPageExamPool(exam)[offset]), mode };
}
