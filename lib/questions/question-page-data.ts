import "server-only";

import { ALL_QUESTIONS, QUESTIONS_BY_EXAM } from "@/data/questions";
import { getQuestionCanonicalRepresentative } from "@/lib/seo/question-canonical";
import { questionPagePath } from "@/lib/seo/question-url";
import { getCrossExamRelatedQuestions } from "./related";
import { questionImageUrls } from "./question-page-index";
import { readPublicImageSizes } from "./read-public-image-sizes";
import type { ExamCode, Question } from "./types";

// Development and tests use the source registry. The production alias reads the built corpus.
export function questionPageExamPool(exam: ExamCode): Question[] {
  return Object.hasOwn(QUESTIONS_BY_EXAM, exam) ? QUESTIONS_BY_EXAM[exam] ?? [] : [];
}

export function questionPageImageSizes(question: Question) {
  return readPublicImageSizes(questionImageUrls(question));
}

export function questionPageCanonicalPath(question: Question): string {
  return questionPagePath(getQuestionCanonicalRepresentative(ALL_QUESTIONS, question));
}

export function questionPageCrossExam(question: Question, limit: number) {
  return getCrossExamRelatedQuestions(question, ALL_QUESTIONS, limit);
}
