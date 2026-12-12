import { describe, expect, it } from "vitest";

import { parseQuestionBlocks } from "@/components/quiz/QuestionBody";
import october2024 from "@/data/questions/eisei1/2024-october.json";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";

const choiceKeys = ["ア", "イ", "ウ", "エ", "オ"] as const;
const questionNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 21, 22, 23, 24, 25, 26, 27];
// 公式公表PDF LC20242114 の解答印を記録した照合台帳の正答順。
const officialAnswers = [5, 1, 5, 1, 5, 4, 5, 4, 2, 4, 4, 5, 2, 4, 5, 1, 4];

describe("第一種衛生管理者2024年10月公表版の関係法令", () => {
  it("同じ17問を文字の選択肢と公式正答で配信する", async () => {
    const paper = await getQuestionsForExam("eisei1");
    const law = paper.filter(q => q.publicationVersion === "2024-10" && q.category === "関係法令");
    expect(law.map(q => q.qNumber)).toEqual(questionNumbers);
    expect(law).toEqual(october2024.filter(q => q.category === "関係法令"));

    for (const [i, question] of law.entries()) {
      expect(question.officialAnswerNumber).toBe(String(officialAnswers[i]));
      expect(question.answer).toBe(choiceKeys[officialAnswers[i] - 1]);
      expect(Object.keys(question.choices ?? {})).toEqual(choiceKeys);
      expect(Object.values(question.choices ?? {})).not.toContainEqual(expect.stringMatching(/原本の選択肢/));
      expect(Object.keys(question.choiceExplanations ?? {})).toEqual(choiceKeys);
      expect(question.hasImage).toBe(false);
      expect(isPracticeReadyQuestion(question)).toBe(true);
    }
  });

  it("問10のA・B・Cを選ぶための年齢別の表を保持する", () => {
    const question = october2024.find(q => q.qNumber === 10);
    expect(parseQuestionBlocks(question?.question ?? "")).toContainEqual({
      kind: "table",
      header: ["年齢", "断続作業の場合（kg）", "継続作業の場合（kg）"],
      rows: [["満16歳未満", "12", "8"], ["満16歳以上満18歳未満", "A", "B"], ["満18歳以上", "30", "C"]],
    });
    expect(question?.choices.エ).toBe("25 ／ 15 ／ 20");
  });
});
