import "server-only";

import { ALL_QUIZ_EXAM_CODES, EXAM_CONFIGS } from "@/lib/exam-config";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/practice-readiness";
import type { ExamCode, Question } from "@/lib/questions/types";
import { editionOrder } from "@/lib/seo/entry-edition";
import { frequencyQuestion, getPublishedFrequency, publishedFrequencyExams, type FrequencyDataV2 } from "./data";

export interface FrequencyPoolRow {
  id: string;
  score: number;
  year: number;
  sittingOrder: number;
  subject: number;
  number: number;
}

export function compareFrequencyRows(a: FrequencyPoolRow, b: FrequencyPoolRow) {
  return b.score - a.score || b.year - a.year || b.sittingOrder - a.sittingOrder ||
    a.subject - b.subject || a.number - b.number || a.id.localeCompare(b.id, "en");
}

export function frequencySittingOrder(data: FrequencyDataV2, fallback: ReadonlyMap<number, number>) {
  const yearsWithoutOrder = new Set(data.s.filter(([, , , order]) => order === undefined).map(([year]) => year));
  // Early v2 library exports used the ISO date as the label.
  const dates = data.s.map(([, label, date]) => date ?? (/^\d{4}-\d{2}-\d{2}$/u.test(label) ? label : undefined));
  const yearsWithoutDate = new Set(data.s.filter((_, si) => !dates[si]).map(([year]) => year));
  return data.s.map(([year, , , order], si) => {
    if (order !== undefined && !yearsWithoutOrder.has(year) && yearsWithoutDate.has(year)) return order;
    const dateValue = dates[si];
    return dateValue ? Number(dateValue.replaceAll("-", "")) : fallback.get(si) ?? 0;
  });
}

export function questionFrequencyRows(exam: ExamCode, data: FrequencyDataV2, questions: readonly Question[]) {
  const sessions = EXAM_CONFIGS[exam].sessions.map(session => session.session);
  const fallback = new Map<number, number>();
  const dates = new Map<number, number>();
  for (const question of questions) {
    const si = data.q[question.id]?.si;
    if (question.exam !== exam || si === undefined) continue;
    const order = editionOrder(question);
    const index = question.examDate && /^\d{4}-\d{2}-\d{2}$/u.test(question.examDate) ? dates : fallback;
    index.set(si, Math.max(index.get(si) ?? 0, order));
  }
  const sittingOrder = frequencySittingOrder(data, new Map([...fallback, ...dates]));
  const seen = new Set<string>();
  return questions.flatMap(question => {
    if (question.exam !== exam || question.type === "descriptive" || question.type === "essay" || question.publicAllowed === false ||
        !isPracticeReadyQuestion(question) || answerInputIssue(question)) return [];
    const q = frequencyQuestion(data, question.id);
    if (!q || seen.has(question.id)) return [];
    seen.add(question.id);
    const [year] = data.s[q.si];
    const subject = sessions.indexOf(question.session);
    return [{
      id: question.id, score: q.p, year, sittingOrder: sittingOrder[q.si],
      subject: subject < 0 ? sessions.length + q.h : subject,
      number: question.qNumber, question, topicId: q.tg,
    }];
  }).sort(compareFrequencyRows);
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
