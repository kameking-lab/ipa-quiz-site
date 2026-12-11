import { answerInputIssue } from "@/lib/questions/answer-input";
import { getChoiceKeys, isAcceptedAnswer } from "@/lib/questions/answers";
import { checkExplanationConsistency } from "@/lib/questions/explanation-consistency";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import type { ChoiceKey, Question } from "@/lib/questions/types";
import { checkQuestionQuality, isPlaceholder, publicImageExists } from "./lib/question-quality";

const verdictWords = "正しい|誤り|正解|不正解|適切|不適切";
const leadingVerdict = new RegExp(`^(${verdictWords})(?:です|である)?[ \\t]*(?:[。.!?:\\n]|$)`, "u");
const choiceSubject = /^(?:(?:この|当該|本)?(?:選択肢|肢|記述)\s*は[、,]?\s*|(?:選択肢|肢)?\s*[「『(【]?([アイウエ])[」』)】]?\s*(?:は[、,]?|[.、,:])\s*)/u;
const genericCondition = new RegExp(
  "^(?:(?:この)?(?:設問|問題文|問題)(?:の|で(?:示された|指定された|求められる)))?" +
  "(?:条件|要件)(?:に(?:当てはま(?:る|らない|ります|りません)|合(?:う|わない|います|いません)" +
  "|(?:合致|一致)(?:する|しない|します|しません|していない))|を満た(?:す|さない|します|しません|していない))" +
  `(?:(?:ため|ので|ことから)[、,]?(?:${verdictWords}))?(?:です|である)?$`,
  "u",
);
const imageExists = publicImageExists("public");

function stripChoiceSubject(text: string, key: ChoiceKey): string {
  const subject = text.match(choiceSubject);
  return subject && (!subject[1] || subject[1] === key) ? text.slice(subject[0].length) : text;
}

function isGenericRationale(text: string, key: ChoiceKey): boolean {
  const sentences = text.split(/[。.!?]+/u).map(sentence => sentence.replace(/\s+/gu, "")).filter(Boolean);
  return sentences.length > 0 && sentences.every(sentence => {
    const rationale = stripChoiceSubject(sentence, key);
    return rationale.replace(leadingVerdict, "") === "" || genericCondition.test(rationale) || isPlaceholder(sentence);
  });
}

function coverageIssues(question: Question): string[] {
  const keys = getChoiceKeys(question.choices);
  const choiceExplanations = Object.fromEntries(keys.map(key => [
    key, stripChoiceSubject((question.choiceExplanations?.[key] ?? "").normalize("NFKC").trim(), key)
      .replace(leadingVerdict, "").trim(),
  ]));
  // 判定の後に根拠がなければ、根拠の空欄・定型句として検出する。
  const issues = checkQuestionQuality({ ...question, explanation: "", choiceExplanations }, imageExists)
    .filter(({ rule }) => rule.startsWith("choice-"))
    .map(({ message }) => message);
  for (const key of keys) {
    const rationale = choiceExplanations[key];
    if (isGenericRationale(rationale, key)) {
      issues.push(`選択肢 ${key} の解説に設問固有の根拠がありません`);
    }
  }
  return issues;
}

// node --import tsx scripts/audit-ap-am-choice-explanations.ts
async function main(): Promise<void> {
  const questions = (await getQuestionsForExam("ap"))
    .filter(q => q.session === "am" && q.type === "multiple-choice");
  const published = questions.filter(q => isPracticeReadyQuestion(q) && !answerInputIssue(q));
  const byYear = new Map<number, { total: number; gaps: number }>();
  let gaps = 0;
  let conflicts = 0;
  for (const question of published.sort((a, b) => b.year - a.year)) {
    const count = byYear.get(question.year) ?? { total: 0, gaps: 0 };
    count.total++;
    byYear.set(question.year, count);
    const issues = coverageIssues(question);
    if (issues.length) {
      count.gaps++;
      gaps++;
      console.log(`${question.id} ${issues.join(" / ")}`);
    }

    for (const key of getChoiceKeys(question.choices)) {
      const reason = question.choiceExplanations?.[key];
      if (!reason) continue;
      const lead = stripChoiceSubject(reason.normalize("NFKC").trim(), key).match(leadingVerdict)?.[1];
      const accepted = isAcceptedAnswer(question.answer, key);
      const inconsistentLead = accepted ? lead === "誤り" || lead === "不正解" : lead === "正しい" || lead === "正解";
      const findings = checkExplanationConsistency({ ...question, explanation: reason });
      if (inconsistentLead || findings.length) {
        conflicts++;
        const detail = inconsistentLead ? "冒頭の正誤判定が正答キーと不一致" : findings.map(f => f.reason).join(" / ");
        console.log(`${question.id}/${key} ${detail}`);
      }
    }
  }
  for (const [year, count] of byYear) {
    console.log(`${year}年度 ${count.total}問、要補完${count.gaps}問`);
  }
  console.log(`AP午前 公開対象${published.length}問、公開対象外${questions.length - published.length}問`);
  console.log(`要補完${gaps}問、肢別解説の正答との矛盾候補${conflicts}件`);
  if (!published.length || gaps || conflicts) process.exitCode = 1;
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
