import { describe, expect, it } from "vitest";
import { isCompleteSelectionCorrect } from "@/lib/questions/answers";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { isPracticeReadyQuestion } from "@/lib/questions/practice-readiness";
import type { ChoiceKey } from "@/lib/questions/types";

describe("2023年度公害防止管理者試験の採点訂正", () => {
  it.each([
    { exam: "kogai-01", qNumber: 12, count: 15, accepted: ["ア", "ウ"] },
    { exam: "kogai-08", qNumber: 21, count: 25, accepted: ["イ", "エ"] },
  ] as const)("$exam 問$qNumber は公表された各正答を単独で受け付ける", async ({ exam, qNumber, count, accepted }) => {
    const paper = (await getQuestionsForExam(exam)).filter(q =>
      q.year === 2023 && q.season === "annual" && q.session === "gakka" && isPracticeReadyQuestion(q),
    );
    expect(paper.map(q => q.qNumber).sort((a, b) => a - b)).toEqual(Array.from({ length: count }, (_, index) => index + 1));

    const question = paper.find(q => q.qNumber === qNumber)!;
    expect(question.answer).toEqual(accepted);
    expect(question.requiredSelections).toBe(1);
    for (const choice of Object.keys(question.choices ?? {}) as ChoiceKey[]) {
      expect(question.choiceExplanations?.[choice]).toBeTruthy();
      expect(isCompleteSelectionCorrect(question.answer, [choice], question.requiredSelections))
        .toBe(accepted.some(answer => answer === choice));
    }
    expect(isCompleteSelectionCorrect(question.answer, accepted, question.requiredSelections)).toBe(false);
  });
});
