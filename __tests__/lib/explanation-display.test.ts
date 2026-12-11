import { AP_QUESTIONS_2025_SPRING } from "@/data/questions/ap/by-year/2025-spring";
import { IP_QUESTIONS_2022_CBT_AM } from "@/data/questions/ip/by-year/2022-cbt-am";
import { describe, expect, it } from "vitest";
import { displayQuestionExplanation, questionExplanationParts, splitExplanationReason } from "@/lib/questions/explanation-display";
import { parseQuestionBlocks } from "@/lib/questions/question-blocks";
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

  it("compares printed labels when removing a redundant lead from imported commentary", () => {
    const imported = { ...question, answer: "ア", officialChoiceLabels: { ア: "○", イ: "ア" } };
    const body = "選択肢アは条件に一致しません。";
    expect(displayQuestionExplanation(imported, "正解は○です。" + body, true)).toBe(body);
    expect(displayQuestionExplanation(imported, "正解はアです。" + body, true)).toBe("正解はアです。" + body);
    expect(questionExplanationParts({ ...imported, explanation: body } as Question)).toEqual({ body });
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

  it("preserves both columns when a table starts with a full sentence", () => {
    const table = "概要です。 | 詳細\n--- | ---\n要約 | 確認事項";
    const { reason, body } = splitExplanationReason(table);
    expect(reason).toBeUndefined();
    expect(body).toBe(table);
    expect(parseQuestionBlocks(body)).toEqual([
      { kind: "table", header: ["概要です。", "詳細"], rows: [["要約", "確認事項"]] },
    ]);
    expect(splitExplanationReason(`根拠を示します。\n\n${table}`)).toEqual({ reason: "根拠を示します。", body: table });
  });
});

it.each([
  [31, "192.168.1.1は192.168.1.0/26の範囲（末尾0〜63）に入り、表で一致する経路の中で/26が最長なので、10.1.0.4を選びます。"],
  [52, "CPIが1未満でコスト効率が悪く、SPIは1を超えて出来高が計画を上回ります。"],
] as const)("uses the keyed explanation and preserves general commentary in AP spring 2025 Q%s", (number, reason) => {
  const original = AP_QUESTIONS_2025_SPRING.find(q => q.qNumber === number)!;
  expect(questionExplanationParts(original)).toEqual({ reason, body: original.explanation });
});

it("uses IPv6 as the reason and keeps the IPv4 opening in the body for IP 2022 Q73", () => {
  const original = IP_QUESTIONS_2022_CBT_AM.find(q => q.qNumber === 73)!;
  expect(questionExplanationParts(original)).toEqual({
    reason: "IPv6のIPアドレスは128ビットです。",
    body: original.explanation,
  });
  expect(questionExplanationParts({ ...original, choiceExplanations: undefined })).toEqual({ body: original.explanation });
});

it("moves an opening explicitly about the keyed choice when choice-specific text is absent", () => {
  const original = IP_QUESTIONS_2022_CBT_AM.find(q => q.qNumber === 73)!;
  const explanation = "選択肢ウはIPv6です。IPv4は32ビットです。";
  expect(questionExplanationParts({ ...original, explanation, choiceExplanations: undefined })).toEqual({
    reason: "選択肢ウはIPv6です。", body: "IPv4は32ビットです。",
  });
});

it("uses the correct choice's reason without altering a structured explanation", () => {
  const original = AP_QUESTIONS_2025_SPRING.find(q => q.qNumber === 31)!;
  const explanation = "概要です。 | 詳細\n--- | ---\n宛先 | ネクストホップ";
  const result = questionExplanationParts({ ...original, explanation });
  expect(result.reason).toContain("192.168.1.0/26");
  expect(result.reason).toContain("10.1.0.4");
  expect(result.body).toBe(explanation);
});
