import { describe, expect, it } from "vitest";
import { IJI_SHUZEN_QUESTIONS } from "@/data/questions/iji-shuzen";
import additionalPapers from "@/data/questions/iji-shuzen/additional-papers.json";
import audit from "@/reports/iji-shuzen-source-audit.json";
import { ALL_QUESTIONS, QUESTIONS_BY_EXAM } from "@/data/questions";
import { ALL_EXAM_CODES, ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import { parseQuestionBlocks } from "@/lib/questions/question-blocks";
import { getAvailableExams } from "@/lib/seo/exam-meta";
import { isExamPublished } from "@/lib/qualifications/catalog";

const keys = ["ア", "イ", "ウ", "エ"];

it("第22回の全47問を公式の正答順と採点条件に沿って読み込む", async () => {
  const official = [4, 3, 1, 4, 4, 3, 3, 4, 3, 3, 4, 4, 4, 2, 2, 3, 3, 3, 4, 1, 2, 2, 1, 3, 1, 1, 2, 4, 4, 3, 3, 4, 3, 1, 3, 1, 3, 4, 2, 1, 4, 4, 2, 4, 4];
  const paper = additionalPapers.filter(q => q.year === 2022);
  expect(paper.map(q => q.qNumber)).toEqual(Array.from({ length: 47 }, (_, i) => i + 1));
  for (const q of paper.slice(0, official.length)) {
    expect(q.answer).toBe(keys[official[q.qNumber - 1] - 1]);
    expect(Object.keys(q.choiceExplanations ?? {})).toEqual(keys);
  }
  const signs = parseQuestionBlocks(paper[44].question).filter(block => block.kind === "table");
  expect(signs.map(table => table.header[0])).toEqual(["建設業の許可票", "建築基準法による確認済", "労災保険関係成立票"]);
  expect(signs.map(table => table.rows.length)).toEqual([10, 8, 6]);
  const written = paper.slice(45);
  expect(written.map(q => q.type)).toEqual(["descriptive", "descriptive"]);
  expect(written.map(q => q.modelAnswer)).toEqual([
    "【解答欄1】１年間である。\n【解答欄2】全国である。\n【解答欄3】５年間である。",
    "管理業務主任者又はマンション管理士で、マンション管理業協会指定の講習を受講し、修了した者でなくてはならない。",
  ]);
  for (const q of written) {
    expect(q.question).toContain("句読点と算用数字も一つずつ1字");
    expect(q.question).toContain("太枠内に収まった部分だけが採点対象");
  }

  const expected = paper.map(q => q.id);
  expect(ALL_QUESTIONS.filter(q => q.exam === "iji-shuzen" && q.year === 2022).map(q => q.id)).toEqual(expected);
  expect((await getQuestionsForExam("iji-shuzen")).filter(q => q.year === 2022).map(q => q.id)).toEqual(expected);
});

describe("マンション維持修繕技術者の第24回から第26回", () => {
  it("全141原問と135問の公式正答、記述6問の公式正解例を保持する", () => {
    expect(IJI_SHUZEN_QUESTIONS).toHaveLength(141);
    for (const paper of audit.papers) {
      const rows = IJI_SHUZEN_QUESTIONS.filter(q => q.year === paper.year);
      expect(rows.map(q => q.qNumber)).toEqual(Array.from({ length: 47 }, (_, i) => i + 1));
      for (const q of rows) {
        if (paper.year !== 2026 || q.qNumber > 10) {
          expect(q.needsReview).toBe(false);
        }
        expect(q.lawReferenceDate).toBe(`${paper.year}-04-01`);
        expect(q.sourcePdfUrl).toContain(`${paper.year}mondai.pdf#page=`);
        expect(q.sourceAnswerUrl).toContain(`${paper.year}seikai.pdf`);
        if (q.qNumber <= 45) {
          const official = paper.multipleChoiceAnswers[String(q.qNumber) as keyof typeof paper.multipleChoiceAnswers];
          expect(q.officialAnswerNumber).toBe(String(official));
          expect(q.answer).toBe(keys[official - 1]);
          expect(Object.keys(q.choices ?? {})).toEqual(keys);
          expect(Object.keys(q.choiceExplanations ?? {})).toEqual(keys);
          for (const text of Object.values(q.choiceExplanations ?? {})) expect(text.length).toBeGreaterThan(15);
        } else {
          expect(q.type).toBe("descriptive");
          expect(q.modelAnswer).toBe(paper.modelAnswers[String(q.qNumber) as "46" | "47"]);
          expect(q.scoringCriteria).toContain("自己採点");
        }
      }
    }
  });
  it("数式とPDFで読み順が逆転した選択肢を欠落させない", () => {
    const q12 = IJI_SHUZEN_QUESTIONS.find(q => q.year === 2025 && q.qNumber === 12)!;
    expect(q12.choices?.イ).toContain("√t");
    expect(q12.choices?.エ).toContain("∛t");
    const q24 = IJI_SHUZEN_QUESTIONS.find(q => q.year === 2025 && q.qNumber === 24)!;
    expect(q24.choices?.エ).toContain("数値が大きいほど遮音性が低い");
    expect(q24.choices?.ウ).not.toContain("T - 1");
  });
  it("公開済みの問題一覧と直接取得の両方から2026年度の47問を読み込む", async () => {
    expect(isExamPublished("iji-shuzen")).toBe(true);
    expect(QUESTIONS_BY_EXAM["iji-shuzen"]).toBeDefined();
    expect(ALL_QUESTIONS.some(q => q.exam === "iji-shuzen")).toBe(true);
    expect(ALL_QUIZ_EXAM_CODES).toContain("iji-shuzen");
    expect(ALL_EXAM_CODES).not.toContain("iji-shuzen");
    expect(getAvailableExams()).toContain("iji-shuzen");
    expect(getRegisteredExamCodes()).toContain("iji-shuzen");
    const currentIds = (questions: typeof IJI_SHUZEN_QUESTIONS) =>
      questions.filter(q => q.year === 2026 && q.season === "annual" && q.session === "gakka").map(q => q.id);
    const expected = Array.from({ length: 47 }, (_, index) => `iji-shuzen-2026-annual-gakka-q${index + 1}`);
    expect(currentIds(ALL_QUESTIONS.filter(q => q.exam === "iji-shuzen"))).toEqual(expected);
    expect(currentIds(await getQuestionsForExam("iji-shuzen"))).toEqual(expected);
  });
});
