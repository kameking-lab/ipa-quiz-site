import "server-only";

import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/practice-readiness";
import type { ExamCode, Question } from "@/lib/questions/types";
import { frequencyQuestion, getPublishedFrequency, publishedFrequencyExams, type FrequencyDataV2 } from "./data";

export function questionFrequencyRows(exam: ExamCode, data: FrequencyDataV2, questions: readonly Question[]) {
  const byId = new Map(questions.map(question => [question.id, question]));
  return data.order.flatMap(id => {
    const question = byId.get(id);
    if (!question || question.exam !== exam || question.type === "descriptive" || question.type === "essay" ||
        question.publicAllowed === false || !isPracticeReadyQuestion(question) || answerInputIssue(question)) return [];
    const q = frequencyQuestion(data, id);
    return q ? [{ id, score: q.p, question, topicId: q.tg }] : [];
  });
}

export function ordinaryFrequencyModes() {
  const modes: Record<string, string> = {};
  for (const entry of publishedFrequencyExams("questions")) {
    const mode = getOrdinaryFrequencyMode(entry.exam as ExamCode);
    if (mode) modes[entry.exam] = mode.entry.revision;
  }
  return modes;
}

export function getOrdinaryFrequencyMode(exam: ExamCode) {
  if (!ALL_QUIZ_EXAM_CODES.includes(exam)) return null;
  const source = getPublishedFrequency(exam);
  return source?.entry.source === "questions" && source.entry.frequentMode && source.data.d5 >= 3 &&
    Object.keys(source.data.q).length > 0 ? source : null;
}
