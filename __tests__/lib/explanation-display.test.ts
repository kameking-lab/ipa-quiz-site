import { AP_QUESTIONS_2025_SPRING } from "@/data/questions/ap/by-year/2025-spring";
import { describe, expect, it } from "vitest";
import { displayQuestionExplanation, questionExplanationParts, splitExplanationReason } from "@/lib/questions/explanation-display";
import type { Question } from "@/lib/questions/types";

const question = {
  exam: "ap", type: "multiple-choice", sourcePdfUrl: "",
  answer: "イ", choices: { ア: "最初の選択肢", イ: "次の選択肢" },
} satisfies Pick<Question, "exam" | "type" | "answer" | "choices" | "sourcePdfUrl">;

describe("answer lead in explanations", () => {
  it.each(["正解はイです。", "結論: 正答は「イ」です。", "正解: イ。"])("removes only the redundant lead %s", lead => {
    const body = "条件に一致します。次の条件も成り立ちます。";
    expect(displayQuestionExplanation(question, lead + body, true)).toBe(body);
    expect(displayQuestionExplanation(question, lead, true)).toBe("");
    expect(displayQuestionExplanation(question, lead + body)).toContain(body);
  });

  it.each([
    "正解はアです。条件に一致します。",
    "正解はイですから、次の条件を確認します。",
    "正解は「イの処理」です。条件に一致します。",
    "別の問題では正解はイです。",
    "正解はイであり、条件に一致します。",
  ])("preserves substantive or differing text %s", explanation => {
    expect(displayQuestionExplanation(question, explanation, true)).toBe(explanation);
  });

  it("keeps a multi-selection answer lead intact", () => {
    expect(displayQuestionExplanation({ ...question, answer: ["ア", "イ"] }, "正解はイです。", true)).toBe("正解はイです。");
  });

  it("preserves indentation and formatting after the redundant lead", () => {
    const body = "    a = 1\n    b = 2";
    expect(displayQuestionExplanation(question, `正解はイです。\n\n${body}`, true)).toBe(body);
  });
});

describe("explanation reason", () => {
  it("keeps the rest of the explanation", () => {
    expect(splitExplanationReason("条件を満たします。根拠を表に示します。")).toEqual({
      reason: "条件を満たします。", body: "根拠を表に示します。",
    });
  });

  it.each([
    "**条件を満たします。**",
    "条件を満たします。\n次の行も同じ段落です。",
    "帳票には「条件を満たします。対応を完了します。」と記載されています。",
    "| 条件 | 結果 |",
  ])(
    "keeps structured or multiline prose intact %s",
    body => expect(splitExplanationReason(body)).toEqual({ body }),
  );
});


it.each([
  [31, "宛先192.168.1.1は、表の0.0.0.0/0、192.168.0.0/16、192.168.1.0/24、192.168.1.0/26の全てに一致します。", "最長一致"],
  [52, "CPI=0.9は、実コストに対する出来高の割合が1未満で、コスト効率が計画を下回ることを示します。", "SPI=1.1"],
] as const)("keeps dots inside IP addresses and decimals in AP spring 2025 Q%s", (number, reason, next) => {
  const question = AP_QUESTIONS_2025_SPRING.find(q => q.qNumber === number)!;
  const parts = questionExplanationParts(question);
  expect(parts.reason).toBe(reason);
  expect(parts.body).toContain(next);
});

it("uses the correct choice's reason without altering a structured explanation", () => {
  const original = AP_QUESTIONS_2025_SPRING.find(q => q.qNumber === 31)!;
  const explanation = "| 項目 | 値 |\n| --- | --- |";
  const result = questionExplanationParts({ ...original, explanation });
  expect(result.reason).toContain("192.168.1.0/26");
  expect(result.reason).toContain("10.1.0.4");
  expect(result.body).toBe(explanation);
});
