import { describe, expect, it } from "vitest";
import { MAFF_CHIKUSAN_QUESTIONS } from "@/__tests__/fixtures/maff-chikusan";
import annual2025 from "@/__tests__/fixtures/maff-chikusan/2025-annual.json";
import annual2026 from "@/__tests__/fixtures/maff-chikusan/2026-annual.json";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { checkExplanationConsistency } from "@/lib/questions/explanation-consistency";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import { QUALIFICATION_CATALOG } from "@/lib/qualifications/catalog";
import { EXAM_LABELS } from "@/lib/utils";
import type { ExamCode } from "@/lib/questions/types";

const exam = "maff-chikusan" as ExamCode;
const sourceRoot = "https://www.maff.go.jp/j/joinus/recruit/2tikusan/attach/pdf/";
const choiceKeys = ["ア", "イ", "ウ", "エ", "オ"] as const;
const editions = [
  {
    year: 2025,
    questions: annual2025,
    problemPdf: "zooexam-23.pdf",
    answerPdf: "zooexam-25.pdf",
    pending: [5, 49],
    officialAnswers: [
      5, 5, 2, 5, 5, 2, 1, 2, 2, 2, 4, 3, 1, 1, 3, 5, 5, 5, 4, 4, 5, 2, 3, 2, 3,
      2, 2, 1, 3, 2, 1, 4, 5, 4, 4, 2, 3, 3, 2, 3, 3, 3, 4, 4, 3, 1, 3, 2, 5, 4,
    ],
  },
  {
    year: 2026,
    questions: annual2026,
    problemPdf: "zooexam-26.pdf",
    answerPdf: "zooexam-28.pdf",
    pending: [22, 36],
    officialAnswers: [
      2, 3, 2, 5, 3, 1, 4, 4, 2, 3, 3, 4, 2, 3, 1, 1, 3, 5, 4, 2, 4, 1, 5, 5, 2,
      3, 4, 2, 1, 5, 3, 4, 4, 1, 4, 2, 2, 1, 2, 5, 3, 2, 2, 3, 4, 5, 4, 1, 4, 2,
    ],
  },
];

describe.each(editions)("農林水産省 畜産系技術職員採用試験 $year 年度", ({ year, questions, problemPdf, answerPdf, pending, officialAnswers }) => {
  it("keeps all official question numbers, answers, citations and choice explanations", () => {
    expect(questions.map((question) => question.qNumber)).toEqual(officialAnswers.map((_, i) => i + 1));
    expect(new Set(questions.map((question) => question.id)).size).toBe(officialAnswers.length);
    for (const question of questions) {
      const answerNumber = officialAnswers[question.qNumber - 1];
      expect(question.officialAnswerNumber).toBe(answerNumber);
      expect(question.answer).toBe(choiceKeys[answerNumber - 1]);
      expect(question.sourcePdfUrl.split("#")[0]).toBe(`${sourceRoot}${problemPdf}`);
      expect(question.sourceAnswerUrl).toBe(`${sourceRoot}${answerPdf}`);
      expect(question.sourceAttribution).toMatch(/農林水産省.*改題/);
      expect(Object.keys(question.choices)).toEqual(choiceKeys);
      for (const key of choiceKeys) expect(question.choiceExplanations[key].trim()).not.toBe("");
    }
  });

  it("keeps reviewed candidates separate from pending records and public exams", () => {
    expect(questions).toHaveLength(50);
    expect(questions.every(q => q.exam === exam && q.year === year)).toBe(true);
    expect(questions.filter((question) => question.needsReview).map((question) => question.qNumber)).toEqual(pending);
    expect(questions.filter((question) => question.publicAllowed === false).map((question) => question.qNumber)).toEqual(pending);
    const published = MAFF_CHIKUSAN_QUESTIONS.filter((question) => question.year === year);
    expect(published.map((question) => question.qNumber)).toEqual(
      questions.filter((question) => !pending.includes(question.qNumber)).map((question) => question.qNumber),
    );
    expect(published.every(isPracticeReadyQuestion)).toBe(true);
    expect(published.flatMap(checkExplanationConsistency)).toEqual([]);
  });

  it("keeps the 48 reviewed questions for this year out of the quiz loader", async () => {
    const candidates = MAFF_CHIKUSAN_QUESTIONS.filter(q => q.year === year);
    expect(candidates).toHaveLength(48);
    expect(candidates.map(q => q.qNumber)).toEqual(
      officialAnswers.map((_, i) => i + 1).filter(number => !pending.includes(number)),
    );
    expect(await getQuestionsForExam(exam)).toEqual([]);
  });
});

it("excludes the candidate from public discovery and both registries", () => {
  expect(MAFF_CHIKUSAN_QUESTIONS).toHaveLength(96);
  expect(getRegisteredExamCodes()).not.toContain(exam);
  expect(QUALIFICATION_CATALOG.some(item => item.examCode === exam || item.slug === exam)).toBe(false);
  for (const registry of [EXAM_CONFIGS, EXAM_LABELS, QUESTIONS_BY_EXAM]) {
    expect(Object.hasOwn(registry, exam)).toBe(false);
  }
});
