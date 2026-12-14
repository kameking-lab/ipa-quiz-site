import { CHOICE_KEYS } from "./answers";
import { choiceDisplayLabel, officialChoiceStyle } from "./display";
import { questionFormatCopy } from "./format-copy";
import { parseQuestionBlocks } from "./question-blocks";
import type { ChoiceKey, ExamCode, Question } from "./types";

const kana = `[${CHOICE_KEYS.join("")}]`;
const explicitChoice = new RegExp(`(選択肢[ 　]*)(?:「(${kana})」|[（(](${kana})[）)]|(${kana})(?![ァ-ヿー]))`, "gu");
const numericChoice = /(選択肢[ 　]*)(?:「([1-9１-９])」|[（(]([1-9１-９])[）)]|([1-9１-９])(?![0-9０-９.]|番目))/gu;
const exactAnswerLead = /^(?:結論[：:][ 　]*)?(?:正解|正答)(?:は|[：:])[ 　]*(?:「([^」\r\n]+)」|([（(][0-9０-９a-zA-ZＡ-Ｚａ-ｚァ-ヿ]+[）)])|([0-9０-９①-⑳a-zA-ZＡ-Ｚａ-ｚァ-ヿ○×]+))(?:です)?(?:。|[.．](?=\s|$))(?:[ \t]*\r?\n)*/u;
const pairedAnswer = new RegExp(`((?:正解|正答)は)(${kana}[（(](?:原図の)?[1-9１-９][）)](?:[と・、]${kana}[（(][1-9１-９][）)])*)(?=です|[。]|$)`, "gu");
const pairedLabel = new RegExp(`(${kana})[（(](原図の)?([1-9１-９])[）)]`, "gu");
const answerLead = new RegExp(`^(?:結論[：:]\\s*)?(?:正解|正答)(?:は|[：:]\\s*)(「?)(${kana})(」?)(?=です|で[、あり]|[。．、，\\s（(])`, "u");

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
  if (typeof question === "string" || question.type !== "multiple-choice" || !question.choices || !original) return original;
  // Imported manuscripts already refer to the printed labels, including mixed kana and symbols.
  if (question.officialChoiceLabels && !omitAnswerLead) return original;
  const prose = question.officialChoiceLabels ? original : relabelChoiceReferences(question, original);
  if (typeof question.answer !== "string" || !Object.hasOwn(question.choices, question.answer)) return prose;
  const answer = question.answer as ChoiceKey;
  const label = choiceDisplayLabel(question, answer);
  const isAnswer = (value: string) => (!question.officialChoiceLabels && value === answer) || comparableLabel(value) === comparableLabel(label);
  // A leading answer with its own sentence can be redundant beside the result.
  // Keep substantive phrases, quoted references and any differing claim intact.
  const firstLead = exactAnswerLead.exec(prose);
  let remaining = prose;
  let repeated = 0;
  while (true) {
    const match = exactAnswerLead.exec(remaining);
    if (!match || !isAnswer(match[1] ?? match[2] ?? match[3])) break;
    const rest = remaining.slice(match[0].length);
    remaining = match[0].endsWith("\n") ? rest : rest.replace(/^[ \t]*/u, "");
    repeated++;
  }
  if (firstLead && repeated) {
    if (omitAnswerLead) return remaining.trim() ? remaining : "";
    const printed = firstLead[1] ?? firstLead[2] ?? firstLead[3];
    if (repeated === 1 && printed === label) return prose;
    const leading = firstLead[0].replace(printed, label);
    return leading + remaining;
  }
  if (question.officialChoiceLabels) return prose;
  return prose.replace(answerLead,
    (match, open: string, key: string, close: string) => key === answer && label !== answer
      ? match.replace(open + key + close, open + label + close)
      : match);
}

function relabelChoiceReferences(question: ExplanationQuestion, text: string) {
  const display = (key: ChoiceKey) => choiceDisplayLabel(question, key);
  let prose = text.replace(explicitChoice, (match, prefix: string, quoted?: ChoiceKey, wrapped?: ChoiceKey, bare?: ChoiceKey) => {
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
  return prose.replace(pairedAnswer, (_match, prefix: string, pairs: string) => prefix + pairs.replace(
    pairedLabel,
    (match, key: ChoiceKey, figure: string | undefined, number: string) => {
      const label = display(key);
      if (!accepted.includes(key) || comparableLabel(label) !== comparableLabel(number)) return match;
      return (figure ?? "") + label;
    },
  ));
}

const plainOpeningSentence = /^[\p{L}\p{N}](?:[\p{L}\p{N} 、・,，()（）「」ー%％+＋／/＝=×÷¬∧∨⊕∪∩√≈≒→≤≥≦≧－−~〜～-]|(?<=[a-zA-Z0-9０-９])[.．](?=[a-zA-Z0-9０-９])){0,119}。(?=\s|[\p{L}\p{N}]|$)/u;

function openingReason(explanation: string): string | undefined {
  const sentence = plainOpeningSentence.exec(explanation)?.[0];
  if (!sentence || /^(?:正[解答]は|(?:正しい|適切|誤り|不適切)(?:です)?。)/u.test(sentence)) return;
  if (parseQuestionBlocks(explanation)[0]?.kind !== "p") return;
  // A full stop inside parentheses or a quotation is not a safe split point.
  if (/[「」()（）]/u.test(sentence.replace(/「[^「」]*」|\([^()]*\)|（[^（）]*）/gu, ""))) return;
  return sentence;
}

/** Move a plain-text opening sentence without breaking a Markdown paragraph. */
export function splitExplanationReason(explanation: string): { reason?: string; body: string } {
  const reason = openingReason(explanation);
  if (!reason) return { body: explanation };
  const rest = explanation.slice(reason.length);
  if (/^[ \t]*\S/u.test(rest) || /^(?:[ \t]*\r?\n){2}/u.test(rest) || !rest.trim()) {
    return { reason, body: rest.replace(/^(?:[ \t]*\r?\n)+|^[ \t]+/u, "") };
  }
  return { body: explanation };
}

export function questionExplanationParts(question: Question): { reason?: string; body: string } {
  const body = displayQuestionExplanation(question, question.explanation, true);
  const parts = splitExplanationReason(body);
  if (question.type !== "multiple-choice") return parts;
  if (typeof question.answer !== "string" || !question.choices || !Object.hasOwn(question.choices, question.answer)) {
    return { body };
  }

  const answer = question.answer as ChoiceKey;
  const choiceText = displayQuestionExplanation(question, question.choiceExplanations?.[answer], true)
    .replace(/^(?:正しい|適切|誤り|不適切)(?:です)?。\s*/u, "");
  const reason = openingReason(choiceText);
  if (reason) return parts.reason === reason ? parts : { body, reason };

  // A general introduction can describe a distractor. Only move it when it
  // explicitly identifies the keyed choice as its subject.
  const subject = parts.reason?.match(/^(?:選択肢[ 　]*)?(?:「([^」]+)」|([（(][^）)]+[）)])|([アイウエオカキクケコサシセソタ0-9０-９①-⑳]+))(?:は|が|の)/u);
  if (subject) {
    const label = comparableLabel(subject[1] ?? subject[2] ?? subject[3]);
    if ((!question.officialChoiceLabels && label === answer) || label === comparableLabel(choiceDisplayLabel(question, answer))) return parts;
  }
  return { body };
}
