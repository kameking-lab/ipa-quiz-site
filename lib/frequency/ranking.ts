import "server-only";

import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import type { ExamCode } from "@/lib/questions/types";
import { editionQuestionPath } from "@/lib/seo/collection-questions";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { getPublishedFrequency, publishedFrequencyExams } from "./data";
import { rankFrequencyTopics, type FrequencyRankingRow } from "./ranking-model";
import { questionFrequencyRows } from "./pool";

const rankings = new Map<string, FrequencyRankingRow[]>();
export function getFrequencyRanking(exam: string) {
  if (strictContentGateEnabled()) return [];
  const source = getPublishedFrequency(exam);
  if (source?.entry.source !== "questions" || !source.entry.ranking ||
      !ALL_QUIZ_EXAM_CODES.includes(exam as ExamCode)) return [];
  const cached = rankings.get(exam);
  if (cached) return cached;
  const code = exam as ExamCode;
  const rows = questionFrequencyRows(code, source.data, getQuestionsByExamStrict(code))
    .map(row => ({ ...row, href: editionQuestionPath(row.question) }));
  const ranking = rankFrequencyTopics(source.data, rows);
  rankings.set(exam, ranking);
  return ranking;
}

export function hasFrequencyRankingPage(exam: string) {
  return getFrequencyRanking(exam).length > 0;
}

export function frequencyRankingExams() {
  if (strictContentGateEnabled()) return [];
  return publishedFrequencyExams("questions").filter(entry => entry.ranking && hasFrequencyRankingPage(entry.exam)).map(entry => entry.exam);
}
