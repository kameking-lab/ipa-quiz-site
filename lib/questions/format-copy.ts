import { getChoiceKeys, requiredSelectionCount } from "./answers";
import type { Question } from "./types";

type FormatCopyOptions = {
  question?: Partial<Pick<Question, "type" | "choices" | "requiredSelections">>;
  /** Printed question numbers in the skills tests that use A/B for these formats. */
  skillTestQuestionNumber?: boolean;
};

const trueFalse = "真偽法(?:式)?|正誤式";
const singleChoice = "(?:多肢択一|[四五]肢択一)(?:法|式)?|多肢選択法";
const namedFormat = new RegExp(
  `[AＡBＢ]群(?:[（(]\\s*(${trueFalse}|${singleChoice})\\s*[）)]|[ 　]*(?:の[ 　]*)?(${trueFalse}|${singleChoice}))|(${trueFalse}|${singleChoice})`,
  "gu",
);

/** Rewrite learner-facing copy where it is rendered. Keep stored labels and filter values verbatim. */
export function questionFormatCopy(text: string, options: FormatCopyOptions = {}): string {
  const { question, skillTestQuestionNumber } = options;
  const choiceCount = question?.type === "multiple-choice" && requiredSelectionCount(question) === 1
    ? getChoiceKeys(question.choices).length : undefined;
  const single = choiceCount === 4 || choiceCount === 5 ? `${choiceCount}択` : "択一問題";
  let copy = text.replace(namedFormat, (_match, wrapped: string, grouped: string, bare: string) => {
    const format = wrapped ?? grouped ?? bare;
    if (/^(?:真偽|正誤)/u.test(format)) return "○×問題";
    if (format.startsWith("四")) return "4択";
    if (format.startsWith("五")) return "5択";
    return single;
  });
  if (skillTestQuestionNumber) {
    copy = copy.replace(/^([AＡBＢ])群[ 　]*(?:問[ 　]*)?(?=[0-9０-９])/u,
      (_match, group: string) => `${group === "A" || group === "Ａ" ? "○×問題" : single} 問`);
  }
  return copy
    .replace(/多肢選択式[（(]([45]択)[）)]/gu, "$1")
    .replace(/多肢選択式/gu, "選択問題")
    .replace(/全肢/gu, "全選択肢")
    .replace(/正解肢/gu, "正しい選択肢")
    .replace(/誤答肢/gu, "誤った選択肢");
}
