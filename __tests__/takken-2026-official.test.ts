import { describe, expect, it } from "vitest";
import { TAKKEN_2026_QUESTIONS } from "@/data/questions/takken/2026";
import { isAcceptedAnswer, requiredSelectionCount } from "@/lib/questions/answers";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";

const officialAnswers = [
  "3", "2", "3", "3", "4", "1", "4", "4", "1", "3",
  "1", "4", "4", "1", "2", "4", "4", "3", "1", "2",
  "4", "2", "2", "3", "2", "1", "2又は3", "3", "2", "2",
  "1", "4", "4", "2", "3", "2", "1", "2", "1", "2",
  "2", "3", "2", "4", "2", "2", "1", "1", "3", "3",
];

describe("RETIO 2026 takken paper", () => {
  it("registers a complete 50-question paper with official answers and per-choice explanations", () => {
    const published = getQuestionsByExamStrict("takken");
    expect(published).toHaveLength(649);
    expect(published.filter(question => question.year === 2026)).toEqual(TAKKEN_2026_QUESTIONS);
    expect(TAKKEN_2026_QUESTIONS).toHaveLength(50);
    for (const [index, question] of TAKKEN_2026_QUESTIONS.entries()) {
      const number = index + 1;
      const accepted = officialAnswers[index].split("又は").map(value => "アイウエ"[Number(value) - 1]);
      expect(question.id).toBe(`takken-2026-october-gakka-q${number}`);
      expect(question.qNumber).toBe(number);
      expect(question.officialAnswerNumber).toBe(officialAnswers[index]);
      expect([question.answer].flat()).toEqual(accepted);
      expect(Object.keys(question.choices ?? {})).toEqual(["ア", "イ", "ウ", "エ"]);
      expect(Object.keys(question.choiceExplanations ?? {})).toEqual(["ア", "イ", "ウ", "エ"]);
      expect(question.lawReferenceDate).toBe("2026-04-01");
      expect(question.sourcePdfUrl).toMatch(/\/2026question\.pdf#page=\d+$/);
      expect(question.sourceAnswerUrl).toMatch(/\/2026answer\.pdf$/);
      expect(question.officialScoring).toBeUndefined();
    }
    const counts: Record<string, number> = {};
    for (const { category } of TAKKEN_2026_QUESTIONS) counts[category] = (counts[category] ?? 0) + 1;
    expect(counts).toEqual({
      権利関係: 14,
      法令上の制限: 8,
      "税・価格評定": 3,
      宅建業法: 20,
      免除科目: 5,
    });
  });

  it("accepts either 2 or 3 individually for question 27", () => {
    const question = TAKKEN_2026_QUESTIONS[26];
    expect(question.requiredSelections).toBe(1);
    expect(requiredSelectionCount(question)).toBe(1);
    expect(["ア", "イ", "ウ", "エ"].map(key => isAcceptedAnswer(question.answer, key))).toEqual([
      false, true, true, false,
    ]);
    expect(question.explanation).toContain("78条2項");
  });
});
