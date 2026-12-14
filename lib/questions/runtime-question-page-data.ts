import "server-only";

import { matchingDenken3OriginalPath } from "@/lib/denken3/native";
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
      const index = readQuestionPageIndex();
      pageIndex = index.canonicalIds ? index : null;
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

export function questionPageImageSizes(question: Question) {
  if (question.figureDimensions) return question.figureDimensions;
  // Older corpora keep the dimensions in the page index.
  const sizes = getPageIndex()?.imageSizes;
  const selected: QuestionImageSizes = {};
  for (const url of questionImageUrls(question)) {
    if (sizes?.[url]) selected[url] = sizes[url];
  }
  return selected;
}

export function questionPageCanonicalPath(question: Question): string {
  const original = matchingDenken3OriginalPath(question);
  if (original) return original;
  const index = getPageIndex();
  if (!index) {
    return questionPagePath(getQuestionCanonicalRepresentative(getFallbackQuestions(), question));
  }
  return index.canonicalPaths.get(question.id) ?? questionPagePath(question);
}

export function questionPageCrossExam(question: Question, limit: number) {
  const index = getPageIndex();
  if (!index) return getCrossExamRelatedQuestions(question, getFallbackQuestions(), limit);
  const canonicalId = index.canonicalIds.get(question.id);
  const { questions, mode } = selectCrossExamRelatedQuestions(question, index.candidates, limit,
    candidate => candidate.id !== canonicalId);
  return { questions: questions.map(({ exam, offset }) => questionPageExamPool(exam)[offset]), mode };
}
