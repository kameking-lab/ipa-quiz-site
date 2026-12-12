import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

// 人事院「基礎能力」正答番号表（各年度のPDF 40ページ）
const published2026 = "45433245152422121435";

describe("総合職の基礎能力試験", () => {
  it.each([
    ["kokka-sogo-in", 2024, 1, "534523542152232334112534413541"],
    ["kokka-sogo-in", 2026, 11, published2026],
    ["kokka-sogo-dai", 2026, 11, published2026],
  ] as const)("%s %i年度の公開範囲と公式正答が一致する", async (exam, year, first, answers) => {
    const questions = (await getQuestionsForExam(exam))
      .filter(q => q.year === year && q.session === "kiso")
      .sort((a, b) => a.qNumber - b.qNumber);
    expect(questions).toHaveLength(answers.length);
    questions.forEach((q, i) => {
      expect(q.exam).toBe(exam);
      expect(q.id.startsWith(exam + "-")).toBe(true);
      expect(q.qNumber).toBe(first + i);
      expect(Number(q.officialAnswerNumber)).toBe(Number(answers[i]));
      expect(q.answer).toBe("アイウエオ"[Number(answers[i]) - 1]);
      expect(isPracticeReadyQuestion(q), q.id).toBe(true);
      for (const url of q.imageUrls ?? []) expect(existsSync("public" + url), url).toBe(true);
    });
  });
});
