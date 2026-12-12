import { readFileSync } from "node:fs";
import { join } from "node:path";
import { deserialize } from "node:v8";
import { gunzipSync } from "node:zlib";
import type { CrossExamCandidate } from "./related";
import type { Question, QuestionImageSizes } from "./types";

export const QUESTION_PAGE_INDEX_FILE = "generated/question-page-index.v8.gz";

export interface QuestionPageIndex {
  imageSizes?: QuestionImageSizes;
  canonicalPaths: Map<string, string>;
  candidates: Array<CrossExamCandidate & { offset: number }>;
}

export function questionImageUrls(question: Question): string[] {
  const urls = [
    ...(question.imageUrls ?? []),
    ...(question.answerImageUrls ?? []),
    ...Object.values(question.choiceImageUrls ?? {}),
    ...(question.nativeB?.bankImageUrls ?? []),
    ...(question.nativeB?.candidates ?? []).map(candidate => candidate.imageUrl),
  ];
  return [...new Set(urls.filter((url): url is string => Boolean(url?.trim())))];
}

export function readQuestionPageIndex(root = process.cwd()): QuestionPageIndex {
  const bytes = readFileSync(join(root, QUESTION_PAGE_INDEX_FILE));
  return deserialize(gunzipSync(bytes)) as QuestionPageIndex;
}
