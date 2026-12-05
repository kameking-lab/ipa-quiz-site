import { describe, expect, it } from "vitest";
import { questionNumberForLearner } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { questionFormatCopy } from "@/lib/questions/format-copy";
import { practiceCategoryLabel, practiceSessionLabel } from "@/lib/questions/practice-session";
import { extractFaq } from "@/lib/blog/faq";

describe("試験方式の表示", () => {
  it.each([
    ["真偽法", "○×問題"],
    ["多肢択一法", "択一問題"],
    ["多肢選択法", "択一問題"],
    ["四肢択一法", "4択"],
    ["五肢択一法", "5択"],
    ["Ａ群（真偽法）・Ｂ群(多肢選択法)", "○×問題・択一問題"],
    ["学科（A群 真偽法・B群 多肢択一法）", "学科（○×問題・択一問題）"],
    ["A群の真偽法とB群の多肢択一法の全肢解説", "○×問題と択一問題の全選択肢解説"],
    ["多肢選択式（四肢択一）と記述式", "4択と記述式"],
    ["科目A群・科目B群とビタミンB群、労働安全衛生法", "科目A群・科目B群とビタミンB群、労働安全衛生法"],
  ])("%s → %s", (oldCopy, expected) => {
    expect(questionFormatCopy(oldCopy)).toBe(expected);
    expect(questionFormatCopy(expected)).toBe(expected);
  });

  it("その問の選択肢数を使い、別の試験の群や解答は保つ", () => {
    const question = {
      exam: "tobi1" as const, qNumber: 26, officialQuestionLabel: "B群 1",
      sourcePdfUrl: "", choices: { ア: "1", イ: "2", ウ: "3", エ: "4" },
      answer: "イ", type: "multiple-choice" as const,
    };
    expect(questionNumberForLearner(question)).toBe("4択 問1");
    expect(questionNumberForLearner({ ...question, officialQuestionLabel: "A群 問1" })).toBe("○×問題 問1");
    expect(questionNumberForLearner({ ...question, officialQuestionLabel: "2 (B群)（2級）" })).toBe("問2 (B群)（2級）");
    expect(displayQuestionExplanation(question, "多肢択一法では理由を考える。")).toBe("4択では理由を考える。");
    expect(question.officialQuestionLabel).toBe("B群 1");
    expect(question.answer).toBe("イ");
  });

  it("学科の説明と分野ラベル、FAQ の構造化データにも適用する", () => {
    expect(practiceSessionLabel("gakka", "concrete-assou2")).toBe("学科（○×問題・択一問題）");
    expect(practiceCategoryLabel("真偽法", "tobi1")).toBe("○×問題");
    expect(extractFaq("## よくある質問\n**Q. 真偽法とは？**\n[多肢択一法](/quiz?category=多肢択一法)とは形式が異なります。")).toEqual([
      { question: "○×問題とは？", answer: "択一問題とは形式が異なります。" },
    ]);
  });
});
