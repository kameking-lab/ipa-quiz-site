import { statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FP2_PRACTICAL_EDITIONS, getPracticalEdition, practicalSourceUrls } from "@/lib/fp2/practical";
import { splitPracticalChoices } from "@/lib/fp2/practical-choices";

const edition = "202401";
const paper = getPracticalEdition(edition)!;
const officialAnswers = [
  "(ア)× (イ)○ (ウ)○ (エ)×", "4", "(ア)2 (イ)5 (ウ)7 (エ)10", "(ア)× (イ)○ (ウ)○ (エ)×", "0.989(%)",
  "(ア)○ (イ)× (ウ)○", "210(㎡)", "3", "1", "(ア)× (イ)× (ウ)○ (エ)○",
  "(ア)22(万円) (イ)72(万円) (ウ)30(万円)", "1", "(ア)× (イ)○ (ウ)○ (エ)×", "3", "1",
  "75(万円)", "(ア)× (イ)× (ウ)× (エ)×", "(ア)1 (イ)4 (ウ)6", "4", "1",
  "2", "595(万円)", "729(万円)", "4", "14,365,000(円)",
  "1,710,000(円)", "288,000(円)", "(ア)○ (イ)○ (ウ)× (エ)×", "1", "3",
  "2", "3", "(ア)3 (イ)4 (ウ)8", "(ア)1 (イ)4 (ウ)8", "12,550(万円)",
  "2", "3", "1", "2", "4",
];

describe("FP2 2024 January practical paper", () => {
  it("registers all 40 prompts with the official answers and page-level sources", () => {
    expect(FP2_PRACTICAL_EDITIONS).toContain(edition);
    expect(paper.label).toBe("2024年1月試験");
    expect(paper.lawReferenceDate).toBe("2023-10-01");
    expect(paper.questions.map((question) => question.number)).toEqual(Array.from({ length: 40 }, (_, index) => index + 1));
    expect(paper.questions.map((question) => question.modelAnswer)).toEqual(officialAnswers);
    const source = practicalSourceUrls(edition);
    expect(source.question).toContain("/j2_202401_q.pdf");
    expect(source.answer).toContain("/j2_202401_a.pdf");
    for (const question of paper.questions) {
      expect(question.sourcePdfUrl).toBe(`${source.question}#page=${question.sourcePage}`);
      expect(question.body).not.toContain("＜設例＞");
      expect(question.solution?.needsReview).toBe(false);
      expect(question.solution?.explanation.length).toBeGreaterThan(20);
    }
  });

  it("preserves text, diagram-only choices and written-answer formats", () => {
    for (const question of paper.questions) {
      const split = splitPracticalChoices(question.body, question.modelAnswer);
      if (!/^[1-4]$/.test(question.modelAnswer)) {
        expect(split).toBeNull();
        continue;
      }
      expect(Object.keys(question.solution?.choiceExplanations ?? {})).toEqual(["1", "2", "3", "4"]);
      if (question.number === 31) {
        expect(split).toBeNull();
        expect(question.panels.map((panel) => panel.pdfPage)).toEqual([29]);
      } else {
        expect(split?.choices.map((choice) => choice.number), `問${question.number}`).toEqual([1, 2, 3, 4]);
      }
    }
  });

  it("attaches each shared case and keeps multi-page figures with their original question", () => {
    const casePages = [[22], [24], [26, 27], [34, 35]];
    const caseBoundaries = [24, 27, 34, 40];
    for (const question of paper.questions) {
      const caseIndex = question.number < 22 ? -1 : caseBoundaries.findIndex((last) => question.number <= last);
      expect(question.sharedContext?.sourcePages).toEqual(casePages[caseIndex]);
      for (const panel of [...question.panels, ...question.sharedContext?.panels ?? []]) {
        expect(panel.url).toMatch(/^\/fp2\/practical\/202401\/.+\.webp$/);
        expect(statSync(join(process.cwd(), "public", panel.url)).size).toBe(panel.bytes);
      }
    }
    expect(paper.questions[35]?.panels.map((panel) => panel.pdfPage)).toEqual([36, 36, 37]);
  });
});
