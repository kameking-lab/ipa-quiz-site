import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { filterQuestions, shuffleChoices } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";

const officialPapers = [
  [2015, "gxj0", "h27", "エアエウウアエウウウエウアイエエエアエイエウウアウウエイエエ"],
  [2016, "g6fw", "h28", "アウエエエイエウイアアイエイイウアイエイウイウイアウイイイア"],
  [2017, "fqpm", "h29", "アエウイアイウイイエアエイエアアアアイウウエイアエウアアエア"],
  [2018, "f01f", "h30", "アイイイエエアイウエイエウウイアアウイイアアウエアアウイウイ"],
  [2019, "dict", "r01", "アイウエイウイウエアウエエウウアエウウエウアエイエアウアアエ"],
] as const;
const choiceKeys = ["ア", "イ", "ウ", "エ"] as const;

describe("ST autumn morning I", () => {
  it.each(officialPapers)("loads all 30 official questions for %i", async (year, attachment, era, answers) => {
    const questions = filterQuestions(await getQuestionsForExam("st"), {
      mode: "year",
      exam: "st",
      year,
      season: "autumn",
      session: "am1",
      inOrder: true,
    });
    expect(questions.map((q) => q.id)).toEqual(
      Array.from({ length: 30 }, (_, index) => `st-${year}a-am1-q${index + 1}`),
    );
    expect(questions.map((q) => q.answer).join("")).toBe(answers);
    const source = `https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000${attachment}-att/${year}${era}a_koudo_am1`;
    for (const question of questions) {
      expect(question.sourcePdfUrl.split("#")[0], question.id).toBe(`${source}_qs.pdf`);
      expect(question.sourceAnswerUrl, question.id).toBe(`${source}_ans.pdf`);
      expect(Object.keys(question.choices ?? {}), question.id).toEqual(choiceKeys);
      expect(Object.keys(question.choiceExplanations ?? {}), question.id).toEqual(choiceKeys);
      expect(Object.values(question.choiceExplanations ?? {}).every((reason) => reason.trim().length > 0), question.id).toBe(true);
    }
  });

  it.each(["st-2017a-am1-q7", "st-2018a-am1-q1", "st-2018a-am1-q7"])(
    "shuffles the figures, answer and explanations together for %s",
    async (id) => {
      const question = (await getQuestionsForExam("st")).find((q) => q.id === id)!;
      for (const key of choiceKeys) {
        expect(existsSync(join("public", question.choiceImageUrls![key]!)), `${id}/${key}`).toBe(true);
      }
      const random = vi.spyOn(Math, "random").mockReturnValue(0);
      try {
        const shuffled = shuffleChoices(question);
        expect(shuffled.answer).not.toBe(question.answer);
        for (const [index, key] of choiceKeys.entries()) {
          const original = choiceKeys[(index + 1) % choiceKeys.length];
          expect(shuffled.choiceImageUrls?.[key]).toBe(question.choiceImageUrls?.[original]);
          expect(shuffled.choices?.[key]).toBe(question.choices?.[original]);
          expect(shuffled.choiceExplanations?.[key]).toBe(question.choiceExplanations?.[original]);
          expect(shuffled.answer === key).toBe(question.answer === original);
        }
      } finally {
        random.mockRestore();
      }
    },
  );
});
