import { CHOICE_KEYS } from "./answers";
import { choiceDisplayLabel, officialChoiceStyle } from "./display";
import { questionFormatCopy } from "./format-copy";
import type { ChoiceKey, ExamCode, Question } from "./types";

const kana = "[アイウエオカキクケコサシスセソタ]";
const explicitChoice = new RegExp(`(選択肢[ 　]*)(?:「(${kana})」|[（(](${kana})[）)]|(${kana})(?![ァ-ヿー]))`, "gu");
const numericChoice = /(選択肢[ 　]*)(?:「([1-9１-９])」|[（(]([1-9１-９])[）)]|([1-9１-９])(?![0-9０-９.]|番目))/gu;
const exactAnswerLead = /^(?:結論[：:]\s*)?(?:正解|正答)(?:は|[：:]\s*)(?:「([^」]+)」|([（(][0-9０-９a-zA-ZＡ-Ｚａ-ｚァ-ヿ]+[）)])|([0-9０-９①-⑳a-zA-ZＡ-Ｚａ-ｚァ-ヿ]+))(?:です)?(?:。|\.(?!\d))\s*/u;
const pairedAnswer = new RegExp(`((?:正解|正答)は)(${kana}[（(](?:原図の)?[1-9１-９][）)](?:[と・、]${kana}[（(][1-9１-９][）)])*)(?=です|[。]|$)`, "gu");
const pairedLabel = new RegExp(`(${kana})[（(](原図の)?([1-9１-９])[）)]`, "gu");

function comparableLabel(label: string) {
  return label.normalize("NFKC").replace(/^\((.*)\)$/u, "$1").replace(/^(\d+)\)$/u, "$1");
}

/** Relabel explicit choice references. Bare kana can identify statements or blanks in the question. */
type ExplanationQuestion = Pick<Question, "exam" | "sourcePdfUrl" | "choices" | "answer" | "type"> & Partial<Pick<Question, "qNumber" | "requiredSelections" | "officialChoiceLabels">>;

export function displayQuestionExplanation(question: ExamCode | ExplanationQuestion, text: string | undefined, omitAnswerLead = false): string {
  const exam = typeof question === "string" ? question : question.exam;
  const copy = exam === "kaikeishi"
    ? (text ?? "").replaceAll("個々の根拠はstatementAssessmentsを参照。", "各記述の解説を参照。")
    : text ?? "";
  const original = questionFormatCopy(copy, { question: typeof question === "string" ? undefined : question });
  // These manuscripts already use the printed labels in their authored prose.
  // Reinterpreting ア as an internal key would turn a printed ア into ○ in mixed-label papers.
  if (typeof question === "string" || question.officialChoiceLabels || question.type !== "multiple-choice" || !question.choices || !original) return original;
  const display = (key: ChoiceKey) => choiceDisplayLabel(question, key);
  let prose = original.replace(explicitChoice, (match, prefix: string, quoted?: ChoiceKey, wrapped?: ChoiceKey, bare?: ChoiceKey) => {
    const key = (quoted ?? wrapped ?? bare)!;
    const label = display(key);
    if (!Object.hasOwn(question.choices!, key) || label === key) return match;
    return prefix + (quoted ? `「${label}」` : label);
  });
  const style = officialChoiceStyle(question);
  if (style === "kana" || style === "circled-number" || style === "parenthesized-number") {
    prose = prose.replace(numericChoice, (match, prefix: string, quoted?: string, wrapped?: string, bare?: string) => {
      const key = CHOICE_KEYS[Number((quoted ?? wrapped ?? bare)!.normalize("NFKC")) - 1];
      if (!key || !Object.hasOwn(question.choices!, key)) return match;
      const label = display(key);
      return prefix + (quoted ? `「${label}」` : label);
    });
  }
  const accepted = Array.isArray(question.answer) ? question.answer : [question.answer];
  prose = prose.replace(pairedAnswer, (_match, prefix: string, pairs: string) => prefix + pairs.replace(
    pairedLabel,
    (match, key: ChoiceKey, figure: string | undefined, number: string) => {
      const label = display(key);
      if (!accepted.includes(key) || comparableLabel(label) !== comparableLabel(number)) return match;
      return (figure ?? "") + label;
    },
  ));
  if (typeof question.answer !== "string" || !Object.hasOwn(question.choices, question.answer)) return prose;
  const answer = question.answer as ChoiceKey;
  const label = display(answer);
  const isAnswer = (value: string) => value === answer || comparableLabel(value) === comparableLabel(label);
  // A leading answer with its own sentence can be redundant beside the result.
  // Keep substantive phrases, quoted references and any differing claim intact.
  const firstLead = exactAnswerLead.exec(prose);
  let remaining = prose;
  let repeated = 0;
  while (true) {
    const match = exactAnswerLead.exec(remaining);
    if (!match || !isAnswer(match[1] ?? match[2] ?? match[3])) break;
    remaining = remaining.slice(match[0].length);
    repeated++;
  }
  if (firstLead && repeated) {
    if (omitAnswerLead && remaining) return remaining;
    const printed = firstLead[1] ?? firstLead[2] ?? firstLead[3];
    if (repeated === 1 && printed === label) return prose;
    const leading = firstLead[0].replace(printed, label);
    return leading + remaining;
  }
  return prose.replace(/^(?:結論[：:]\s*)?(?:正解|正答)(?:は|[：:]\s*)(「?)([アイウエオカキクケコサシスセソタ])(」?)(?=です|で[、あり]|[。．、，\s（(])/u,
    (match, open: string, key: string, close: string) => key === answer && label !== answer
      ? match.replace(open + key + close, open + label + close)
      : match);
}
