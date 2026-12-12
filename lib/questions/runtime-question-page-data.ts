import "server-only";

import { getQuestionCanonicalRepresentative } from "@/lib/seo/question-canonical";
import { questionPagePath } from "@/lib/seo/question-url";
import { getQuestionCorpus } from "./corpus-files";
import { canonicalExamCode } from "./exam-aliases";
import { questionImageUrls, readQuestionPageIndex, type QuestionPageIndex } from "./question-page-index";
import { getCrossExamRelatedQuestions, selectCrossExamRelatedQuestions } from "./related";
import type { ExamCode, Question, QuestionImageSizes } from "./types";

let pageIndex: QuestionPageIndex | null | undefined;
let fallbackQuestions: Question[] | undefined;

function getPageIndex() {
  if (pageIndex === undefined) {
    try {
      pageIndex = readQuestionPageIndex();
    } catch (error) {
      // Older or incomplete deployments may only contain the per-exam corpus.
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      pageIndex = null;
    }
  }
  return pageIndex;
}

function getFallbackQuestions() {
  return fallbackQuestions ??= getQuestionCorpus().staticCodes().flatMap(questionPageExamPool);
}

export function questionPageExamPool(exam: ExamCode): Question[] {
  return getQuestionCorpus().staticExamFile(canonicalExamCode(exam));
}

export function questionPageImageSizes(question: Question): QuestionImageSizes {
  const urls = questionImageUrls(question);
  if (!urls.length) return {};
  const sizes = getPageIndex()?.imageSizes;
  const selected: QuestionImageSizes = {};
  for (const url of urls) {
    if (sizes && Object.hasOwn(sizes, url)) selected[url] = sizes[url];
  }
  return selected;
}

export function questionPageCanonicalPath(question: Question): string {
  const index = getPageIndex();
  if (!index) {
    return questionPagePath(getQuestionCanonicalRepresentative(getFallbackQuestions(), question));
  }
  return index.canonicalPaths.get(question.id) ?? questionPagePath(question);
}

export function questionPageCrossExam(question: Question, limit: number) {
  const index = getPageIndex();
  if (!index) return getCrossExamRelatedQuestions(question, getFallbackQuestions(), limit);
  const { questions, mode } = selectCrossExamRelatedQuestions(question, index.candidates, limit);
  return { questions: questions.map(({ exam, offset }) => questionPageExamPool(exam)[offset]), mode };
}
