/**
 * pnpm exec tsx --tsconfig scripts/tsconfig.question-corpus.json scripts/audit-sg-sc-nw-choice-explanations.ts
 */
import { pathToFileURL } from "node:url";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import type { ChoiceKey, Question } from "@/lib/questions/types";

const exams = ["sg", "sc", "nw"] as const;
const sessions = new Set(["am", "am1", "am2", "kamoku-a"]);
const choiceSubject = /^(?:この選択肢|本選択肢)[はが]/u;
const genericVerdict = /^(?:正解|正答|不正解|誤答|正しい|誤り|適切|不適切|あてはまる|あてはまらない)(?:です|である)?$/u;
const genericReason = /^(?:(?:設問|問題)(?:文)?の)?(?:条件|要件|定義|趣旨)(?:を満た(?:す|さない|します|しません)|(?:に|と)(?:合う|合わない|合います|合いません|一致する|一致しない|一致します|一致しません))/u;
const reasonEnding = /^(?:ため|ので|から)?(?:です|である)?$/u;
const causeConnector = /^(?:ため|ので|から)/u;
const genericAnswer = /^(?:正解|正答)は[アイウエオカキクケコ](?:です|である)?$/u;

function normalize(text: string): string {
  return text.normalize("NFKC").replace(/[\s。、.,!「」『』]/gu, "");
}

function isGenericSentence(sentence: string): boolean {
  const predicate = sentence.replace(choiceSubject, "");
  if (genericVerdict.test(predicate) || genericAnswer.test(sentence)) return true;

  const suffix = predicate.replace(genericReason, "");
  if (suffix === predicate) return false;
  return reasonEnding.test(suffix)
    || (causeConnector.test(suffix) && genericVerdict.test(suffix.replace(causeConnector, "").replace(choiceSubject, "")));
}

export function isBoilerplate(reason: string, choice: string): boolean {
  const normalized = normalize(reason);
  if (!normalized || normalized === normalize(choice)) return true;

  const sentences = reason.split(/[。．！!\n]+/u).map(normalize).filter(Boolean);
  return sentences.length > 0 && sentences.every(isGenericSentence);
}

function auditQuestion(question: Question) {
  const missing: string[] = [];
  const boilerplate: string[] = [];
  for (const [key, choice] of Object.entries(question.choices ?? {})) {
    const reason = question.choiceExplanations?.[key as ChoiceKey]?.trim();
    if (!reason) missing.push(key);
    else if (isBoilerplate(reason, choice)) boilerplate.push(key);
  }
  return { missing, boilerplate };
}

async function main(): Promise<void> {
  const counts = { 対象: 0, 未設定: 0, 空欄あり: 0, 定型文あり: 0, 要補完: 0 };
  const details: string[] = [];
  for (const exam of exams) {
    const questions = (await getQuestionsForExam(exam)).filter(question =>
      question.type === "multiple-choice" && sessions.has(question.session)
        && isPracticeReadyQuestion(question) && !answerInputIssue(question),
    );
    const examCounts = { 対象: questions.length, 未設定: 0, 空欄あり: 0, 定型文あり: 0, 要補完: 0 };
    for (const question of questions) {
      const { missing, boilerplate } = auditQuestion(question);
      if (missing.length + boilerplate.length === 0) continue;

      if (!question.choiceExplanations) examCounts.未設定++;
      else if (missing.length) examCounts.空欄あり++;
      if (boilerplate.length) examCounts.定型文あり++;
      examCounts.要補完++;
      const notes = [
        missing.length && `未設定・空欄 ${missing.join("・")}`,
        boilerplate.length && `定型文 ${boilerplate.join("・")}`,
      ].filter(Boolean);
      details.push(`${question.year} ${question.id}（${notes.join("、")}）`);
    }
    for (const key of Object.keys(counts) as (keyof typeof counts)[]) {
      counts[key] += examCounts[key];
    }
    console.log(exam, examCounts);
  }
  console.log("合計", counts);
  for (const detail of details.sort((left, right) => right.localeCompare(left, "ja", { numeric: true }))) {
    console.log(detail);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void main();
}
