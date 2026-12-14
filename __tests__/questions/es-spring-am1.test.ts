import { beforeAll, describe, expect, it, vi } from "vitest";
import { filterQuestions, shuffleChoices } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import type { Question } from "@/lib/questions/types";

// IPAの各年度春期・高度試験共通午前Iの正答表（問1〜30）。
const officialAnswers = [
  [2015, "エイイウウエアウウアイアエウエウウエウアイイエウエウイエアウ"],
  [2016, "ウウウイアアエアウエイアエエウイイアアウウイエエエアウウエウ"],
  [2017, "アエイアエエイエアアイウアアイアアウアアアエアエアエエエウエ"],
  [2018, "アウウエウアエイウイイアウウイエエウウイイアイエアウエウエア"],
  [2019, "アアアエアイウウアイウウイエアイアエウイウイアアエイアエイエ"],
] as const;

describe("ES 春期午前I", () => {
  let questions: Question[];

  beforeAll(async () => {
    questions = await getQuestionsForExam("es");
  });

  it.each(officialAnswers)("%i年度の全30問を公式正答と全肢解説付きで出題する", (year, answers) => {
    const paper = filterQuestions(questions, { mode: "year", exam: "es", year, season: "spring", session: "am1" })
      .sort((a, b) => a.qNumber - b.qNumber);

    expect(paper.map(q => q.qNumber)).toEqual(Array.from({ length: 30 }, (_, index) => index + 1));
    expect(paper.map(q => q.answer).join("")).toBe(answers);
    for (const question of paper) {
      expect(Object.keys(question.choiceExplanations ?? {}), question.id).toEqual(["ア", "イ", "ウ", "エ"]);
    }
  });

  it("2019年度問17のグラフと解説を選択肢と一緒に並べ替える", () => {
    const question = questions.find(q => q.id === "es-2019h-am1-q17")!;
    expect(question.imageUrls).toBeUndefined();
    expect(Object.keys(question.choiceImageUrls ?? {})).toEqual(["ア", "イ", "ウ", "エ"]);
    expect(new Set(Object.values(question.choiceImageUrls ?? {})).size).toBe(4);

    const random = vi.spyOn(Math, "random").mockReturnValue(0);
    try {
      const shuffled = shuffleChoices(question);
      expect(shuffled.answer).toBe("エ");
      expect(shuffled.choices?.エ).toBe(question.choices?.ア);
      expect(shuffled.choiceImageUrls?.エ).toBe(question.choiceImageUrls?.ア);
      expect(shuffled.choiceExplanations?.エ).toBe(question.choiceExplanations?.ア);
    } finally {
      random.mockRestore();
    }
  });
});
