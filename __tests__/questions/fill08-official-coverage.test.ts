import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import dojoRows from "@/data/questions/batch3/dojo-osen.json";
import rigakuRows from "@/data/questions/rigaku-ryohoshi/2026-annual-am-completion.json";
import { getPracticalEdition } from "@/lib/fp3/practical";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { evaluateOfficialScore, officialScoringIssue } from "@/lib/questions/official-scoring";
import type { Question } from "@/lib/questions/types";

describe("fill08 official paper coverage", () => {
  it.each([
    { exam: "es", year: 2023, keys: { 6: "イ", 11: "エ", 16: "エ", 17: "イ", 19: "ウ" } },
    { exam: "au", year: 2025, keys: { 21: "ア" } },
  ] as const)("restores $exam morning II through the exam loader", async ({ exam, year, keys }) => {
    const questions = (await getQuestionsForExam(exam)).filter(
      q => q.year === year && q.season === "autumn" && q.session === "am2",
    );
    expect(questions.map(q => q.qNumber).sort((a, b) => a - b))
      .toEqual(Array.from({ length: 25 }, (_, i) => i + 1));
    for (const [number, answer] of Object.entries(keys)) {
      const question = questions.find(q => q.qNumber === Number(number))!;
      expect(question.answer).toBe(answer);
      expect(isPracticeReadyQuestion(question)).toBe(true);
      expect(question.sourceAnswerUrl).toMatch(/_am2_ans\.pdf$/);
      if (question.hasImage) {
        expect(question.imageUrls).toHaveLength(1);
        expect(existsSync(`public${question.imageUrls![0]}`)).toBe(true);
      } else {
        expect(question.question).toMatch(/\n\| --- \|/);
      }
    }
  });

  it("includes all officially available Kokka Sogo graduate-level questions", async () => {
    const questions = (await getQuestionsForExam("kokka-sogo-in")).filter(
      q => q.year === 2026 && q.session === "kiso",
    );
    expect(questions.map(q => q.qNumber).sort((a, b) => a - b))
      .toEqual(Array.from({ length: 20 }, (_, i) => i + 11));
    const added = questions.filter(q => q.qNumber >= 25).sort((a, b) => a.qNumber - b.qNumber);
    expect(added.map(q => q.officialAnswerNumber)).toEqual([1, 2, 1, 4, 3, 5]);
    expect(added.every(isPracticeReadyQuestion)).toBe(true);
  });

  it("preserves the existing FP3 practical questions and all 20 official answers", () => {
    const questions = getPracticalEdition("202405")!.questions;
    expect(questions.map(q => q.number)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
    expect(questions.map(q => q.answer)).toEqual([1, 3, 3, 2, 2, 1, 1, 1, 2, 3, 3, 3, 2, 3, 2, 2, 2, 3, 2, 2]);
    for (const question of questions) {
      for (const panel of question.panels) expect(existsSync(`public${panel.url}`)).toBe(true);
    }
  });

  it.each([
    { exam: "dojo-osen", rows: dojoRows, id: "dojo-osen-2025-am-q30", awarded: true },
    { exam: "rigaku-ryohoshi", rows: rigakuRows, id: "rigaku-ryohoshi-2026-annual-am-q20", awarded: false },
  ] as const)("keeps $id as an official record with its scoring exception", async ({ exam, rows, id, awarded }) => {
    const q = (rows as Question[]).find(q => q.id === id)!;
    expect(q.answer).toEqual([]);
    expect(officialScoringIssue(q)).toBeUndefined();
    expect(evaluateOfficialScore(q, undefined)).toMatchObject({ awarded, correctChoice: false });
    expect(isPracticeReadyQuestion(q)).toBe(false);
    const published = await getQuestionsForExam(exam);
    expect(published.some(q => q.id === id)).toBe(false);
  });
});
