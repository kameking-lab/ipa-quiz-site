import type { ExamCode, Question } from "@/lib/questions/types";
import { batchDigest } from "../candidates";
import { assignSittings, loadPublicCorpus, type FrequencyQuestion } from "../corpus";
import { regularQuestion, type PilotQuestion } from "../v2/corpus";

export interface GeneralCorpus {
  exam: string;
  y: number;
  dAll: number;
  d5: number;
  questions: PilotQuestion[];
  rows: FrequencyQuestion[];
  inventory: {
    id: string;
    sitting: FrequencyQuestion["sitting"];
    subject: string;
    season: string;
    year: number;
    fiscalYear?: number;
    date?: string;
    source: string;
    sourceSession?: string | null;
    type: Question["type"];
    reason?: string;
    hash: string;
  }[];
}

export function prepareCorpus(exam: ExamCode, raw: readonly Question[]): GeneralCorpus {
  if (!raw.length) throw new Error(`公開・演習可能な問題がありません: ${exam}`);
  if (new Set(raw.map(q => q.id)).size !== raw.length || raw.some(q => q.exam !== exam)) {
    throw new Error(`資格または問題IDが不正: ${exam}`);
  }
  const assigned = assignSittings(exam, [...raw].sort((a, b) => a.id.localeCompare(b.id, "en")));
  // Keep the most recent collected fiscal year even when its questions are
  // publication-only. A stale paper must not become a recent sitting.
  const y = Math.max(...assigned.map(row => row.sitting.year));
  const rows: FrequencyQuestion[] = [];
  const inventory: GeneralCorpus["inventory"] = [];
  for (const row of assigned) {
    const { question: q } = row;
    let sitting = row.sitting;
    // The annual public CBT set is the counting unit. Retain the old IP
    // spring/autumn editions through 2020 as their recorded sittings.
    if (sitting.kind === "cbt-release" || (sitting.kind === "publication" &&
        (exam === "ip" && sitting.year >= 2021 ||
          (exam === "fe" || exam === "sg") && sitting.year >= 2023))) {
      sitting = { year: sitting.year, id: `${sitting.year}/sitting/cbt-public-set`,
        kind: "sitting", label: `${sitting.year}年度 公開問題` };
    }
    const reason = q.type === "descriptive" || q.type === "essay" ? "記述式・論述式"
      : q.session === "practical" ? "実技"
      : sitting.kind === "publication" ? "公表問題（実施回不明）"
      : undefined;
    inventory.push({ id: q.id, sitting, subject: q.session, season: q.season, year: q.year,
      fiscalYear: q.fiscalYear, date: q.examDate, source: q.sourcePdfUrl, sourceSession: q.sourceExamSession,
      type: q.type, reason, hash: batchDigest(JSON.stringify(q)) });
    if (!reason) rows.push({ question: q, sitting });
  }
  const questions = rows.map(({ question, sitting }) => {
    const pilot = regularQuestion(question, sitting);
    // The original choices may be richer than the UI transcription. Preserve
    // stable keys and prefer original text where it is available.
    const choices = { ...pilot.choices, ...question.originalContent?.choices };
    const normalized = { ...pilot, domain: question.session, choices };
    return { ...normalized, hash: batchDigest(JSON.stringify([normalized, question])) };
  });
  const years = new Set(rows.map(row => row.sitting.year));
  return { exam, y, dAll: years.size, d5: [...years].filter(year => year >= y - 4).length,
    questions, rows, inventory };
}

export async function loadGeneralCorpus(exam: string, corpus: Awaited<ReturnType<typeof loadPublicCorpus>>) {
  const code = corpus.exams.find(value => value === exam);
  if (!code) throw new Error(`公開資格が見つかりません: ${exam}`);
  return prepareCorpus(code, corpus.questionsFor(code));
}
