import { describe, expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { combineScores, comparableAnswer, jaccard, normalizeText, textGrams } from "../../scripts/frequency/scoring";

const question: Question = {
  id: "ap-2025h-am-q1",
  exam: "ap",
  session: "am",
  year: 2025,
  season: "spring",
  qNumber: 1,
  type: "multiple-choice",
  category: "基礎理論",
  topicTags: [],
  difficulty: 2,
  question: "正しいものはどれか。",
  choices: { ア: "並列処理", イ: "直列処理" },
  answer: "ア",
  explanation: "",
  sourcePdfUrl: "",
  hasImage: false,
  license: "IPA-public",
};

describe("frequency scoring", () => {
  it("normalizes width, case, spacing, punctuation, and Markdown image references", () => {
    expect(normalizeText(" ＡＢＣ、 ﾊﾝｶｸ！\n１２３ ![図](diagram.png) [詳細](reference)")).toBe("abcハンカク123詳細");
  });

  it("scores unique Unicode trigrams with Jaccard and preserves short nonempty answers", () => {
    expect([...textGrams("𠮷野家前")]).toEqual(["𠮷野家", "野家前"]);
    expect(jaccard(textGrams("ABCD"), textGrams("BCDE"))).toBeCloseTo(1 / 3);
    expect(jaccard(textGrams("ａｂ"), textGrams("AB"))).toBe(1);
    expect(jaccard(textGrams("aaaa"), textGrams("aaaaa"))).toBe(1);
    expect(jaccard(textGrams("！"), textGrams("。"))).toBe(0);
  });

  it("compares answer texts independently of option labels and option order", () => {
    const a = comparableAnswer(question);
    const b = comparableAnswer({ ...question, choices: { ア: "直列処理", イ: "並列処理" }, answer: "イ" });
    expect(a.text).toBe("並列処理");
    expect(jaccard(a.grams, b.grams)).toBe(1);
  });

  it("uses the stem alone for numeric, written and image-only answers", () => {
    const variants: Question[] = [
      { ...question, choices: { ア: "１．５ kW" } },
      { ...question, type: "descriptive", modelAnswer: "模範解答" },
      { ...question, choices: { ア: "原本の選択肢ア" }, choiceImageUrls: { ア: "/question-assets/sample.png" } },
    ];
    expect(variants.map(q => comparableAnswer(q).status)).toEqual(["numeric", "written", "image-only"]);
    expect(variants.every(q => comparableAnswer(q).grams.size === 0)).toBe(true);
    expect(combineScores(0.4, null)).toBe(0.4);
    expect(combineScores(0.4, 0)).toBe(0.36);
    expect(combineScores(0.4, 0.9)).toBe(0.45);
  });
});
