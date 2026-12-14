import { readFileSync } from "node:fs";
import { join } from "node:path";
import { deserialize } from "node:v8";
import { gunzipSync } from "node:zlib";
import type { Question, QuestionImageSizes } from "./types";
import type { CrossExamCandidate } from "./related";

export const QUESTION_PAGE_INDEX_FILE = "generated/question-page-index.v8.gz";

export interface QuestionPageIndex {
  imageSizes?: QuestionImageSizes;
  canonicalPaths: Map<string, string>;
  canonicalIds: Map<string, string>;
  candidates: Array<CrossExamCandidate & { offset: number }>;
}

export function questionImageUrls(q: Question): string[] {
  const candidates = q.nativeB?.candidates ?? [];
  const urls = [
    ...(q.imageUrls ?? []),
    ...(q.answerImageUrls ?? []),
    ...Object.values(q.choiceImageUrls ?? {}),
    ...(q.nativeB?.bankImageUrls ?? []),
    ...candidates.flatMap(candidate => candidate.imageUrl ? [candidate.imageUrl] : []),
  ];
  return [...new Set(urls.filter((url): url is string => Boolean(url?.trim())))];
}

export function readQuestionPageIndex(root = process.cwd()): QuestionPageIndex {
  const bytes = readFileSync(join(root, QUESTION_PAGE_INDEX_FILE));
  return deserialize(gunzipSync(bytes)) as QuestionPageIndex;
}
