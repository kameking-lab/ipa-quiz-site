import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { ChoiceKey } from "@/lib/questions/types";
import { QUESTIONS as otsu1 } from "@/data/questions/kikenbutsu-otsu1";
import { QUESTIONS as otsu2 } from "@/data/questions/kikenbutsu-otsu2";
import { QUESTIONS as otsu4 } from "@/data/questions/kikenbutsu-otsu4";
import { QUESTIONS as otsu6 } from "@/data/questions/kikenbutsu-otsu6";

it("provides the 25 shared questions and 10 class-specific questions for classes 1, 2 and 6", () => {
  const original = otsu4.filter(q => q.qNumber <= 25);
  expect(original).toHaveLength(25);
  for (const [exam, pool] of [["kikenbutsu-otsu1", otsu1], ["kikenbutsu-otsu2", otsu2], ["kikenbutsu-otsu6", otsu6]] as const) {
    expect(pool.map(q => q.qNumber).sort((a,b) => a-b)).toEqual(Array.from({ length: 35 }, (_,i) => i+1));
    expect(new Set(pool.map(q => q.id)).size).toBe(35);
    for (const source of original) {
      const q = pool.find(q => q.qNumber === source.qNumber)!;
      expect(q.needsReview).toBe(true);
      expect(isPracticeReadyQuestion(q)).toBe(false);
      const answer = choiceDisplayLabel(q, q.answer as ChoiceKey);
      expect(answer).toBe(source.officialAnswerNumber);
      const explanation = displayQuestionExplanation(q, q.explanation);
      expect(explanation, q.id).toContain(`選択肢${answer}`);
      for (const text of [explanation, ...Object.values(q.choiceExplanations ?? {})]) {
        expect(displayQuestionExplanation(q, text), q.id).not.toMatch(/(?<![ァ-ヶー])[アイウエオ](?![ァ-ヶー])/u);
      }
      expect(q.exam).toBe(exam);
      expect(q.question).toBe(source.question);
      expect(q.choices).toEqual(source.choices);
      expect(q.answer).toEqual(source.answer);
      expect(q.explanation).toBe(source.explanation);
      expect(q.choiceExplanations).toEqual(source.choiceExplanations);
      for (const url of q.imageUrls ?? []) expect(existsSync(join(process.cwd(), "public", url))).toBe(true);
    }
  }
});
