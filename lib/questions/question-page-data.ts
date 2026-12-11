import "server-only";

import { readPublicImageSizes } from "./read-public-image-sizes";
import { questionImageUrls } from "./question-page-index";
import { ALL_QUESTIONS, QUESTIONS_BY_EXAM } from "@/data/questions";
import { collectionQuestionPath } from "@/lib/seo/collection-questions";
import { getCrossExamRelatedQuestions } from "./related";
import type { ExamCode, Question } from "./types";

// Development and tests use the source registry. The production alias reads the built corpus.
export function questionPageExamPool(exam: ExamCode): Question[] {
  return Object.hasOwn(QUESTIONS_BY_EXAM, exam) ? QUESTIONS_BY_EXAM[exam] ?? [] : [];
}

export async function questionPageImageSizes(question: Question) {
  const missing = questionImageUrls(question).filter(url => !question.figureDimensions?.[url]);
  return { ...question.figureDimensions, ...await readPublicImageSizes(missing) };
}

export function questionPageCanonicalPath(question: Question): string {
  return collectionQuestionPath(question, { requireSameId: false });
}

export function questionPageCrossExam(question: Question, limit: number) {
  return getCrossExamRelatedQuestions(question, ALL_QUESTIONS, limit);
}
