import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { ZENKOU_JOHO_QUESTIONS } from "@/data/questions/zenkou-joho";
import { ZENKOU_PC_QUESTIONS } from "@/data/questions/zenkou-pc";
import { questionReferenceLabel } from "@/lib/questions/reference-label";

const pc = ZENKOU_PC_QUESTIONS.filter(q => q.year === 2026 && q.season === "first");
const joho = ZENKOU_JOHO_QUESTIONS.filter(q => q.year === 2026 && q.season === "early");

it("第49回の筆記を小問単位で出題し、照合保留の小問を除外する", () => {
  const questions = ZENKOU_PC_QUESTIONS.filter(q => q.year === 2025 && q.season === "first");
  for (const [session, count] of Object.entries({ "gakka-I": 73, "gakka-II": 71, "gakka-III": 85 })) {
    const sessionQuestions = questions.filter(q => q.session === session);
    expect(sessionQuestions).toHaveLength(count);
    expect(new Set(sessionQuestions.map(q => q.officialQuestionLabel)).size).toBe(count);
  }
  const sqlOrdering = questions.find(q => q.id === "zenkou-pc-2025-first-gakka-I-q4-5");
  expect(sqlOrdering?.answer).toBe("サ");
  expect(sqlOrdering?.officialAnswerNumber).toBe("サ");
  expect(questions.find(q => q.id === "zenkou-pc-2025-first-gakka-I-q6-4")?.answer).toBe("ア");
  const cpuQuestions = questions.filter(q => q.session === "gakka-III" && q.qNumber === 7);
  expect(cpuQuestions).toHaveLength(5);
  for (const question of cpuQuestions) expect(question.question).toContain("中央処理装置は");
  const calculationQuestions = questions.filter(q => q.session === "gakka-II" && q.qNumber === 17 && q.isCalculation);
  expect(calculationQuestions.map(q => q.part)).toEqual(["4", "5"]);
  expect(questions.some(q => q.id === "zenkou-pc-2025-first-gakka-II-q15-3")).toBe(false);
  expect(questions.some(q => q.id === "zenkou-pc-2025-first-gakka-I-q5-2")).toBe(false);
  expect(questions.some(q => q.id === "zenkou-pc-2025-first-gakka-III-q4-3")).toBe(false);
});

it("第76回情報技術検定の全科目を選択言語の両方を含めて収録する", () => {
  for (const [session, count] of Object.entries({
    "joho-hardware": 35, "joho-programming": 5, "joho-level2": 26, "joho-level3": 32,
  })) {
    const questions = joho.filter(q => q.session === session);
    expect(new Set(questions.map(q => q.officialQuestionLabel)).size).toBe(count);
  }
});

it("第51回パソコン利用技術検定の筆記と実技を全級で出題できる", () => {
  for (const [session, count] of Object.entries({
    "gakka-I": 76, "gakka-II": 78, "gakka-III": 100,
    "pc-practical-1": 5, "pc-practical-2": 1, "pc-practical-3": 1,
  })) {
    const questions = pc.filter(q => q.session === session);
    expect(questions).toHaveLength(count);
    expect(new Set(questions.map(q => q.id)).size).toBe(count);
  }
});

it("第51回実技の図表と解答例を参照でき、1級の配布データを区別できる", () => {
  for (const q of pc.filter(q => q.session.startsWith("pc-practical-"))) {
    expect(q.imageUrls?.length).toBeGreaterThan(0);
    for (const url of [...(q.imageUrls ?? []), ...(q.answerImageUrls ?? [])]) {
      expect(existsSync(`public${url}`), url).toBe(true);
    }
    expect(q.modelAnswerAuthority).toBe("official");
    if (q.session === "pc-practical-1") {
      const zip = q.officialReferenceUrls?.find(url => url.endsWith("/51pc_data.zip"));
      expect(questionReferenceLabel(q, zip ?? "")).toBe("1級実技の公式データ（ZIP）");
    }
  }
});
