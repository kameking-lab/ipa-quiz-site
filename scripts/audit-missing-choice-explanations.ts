/**
 * pnpm exec tsx --tsconfig scripts/tsconfig.question-corpus.json scripts/audit-missing-choice-explanations.ts
 * --exam=<code> で、その試験の解説が欠けている問題を JSON で出力する。
 */
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import type { ChoiceKey, ExamCode, Question } from "@/lib/questions/types";
import { EXAM_LABELS } from "@/lib/utils";

const excludedExams = new Set<ExamCode>([
  "ap", "fe", "ip", "sg", "sc", "nw", "db", "es", "sa", "st", "pm", "sm", "au",
  "denken1", "denken2", "denken3", "denko1", "denko2", "keiryoshi",
]);

async function main() {
  const selectedExam = process.argv.find((arg) => arg.startsWith("--exam="))?.slice(7);
  const missingByExam = new Map<ExamCode, Map<string, Question>>();

  function recordMissing(question: Question) {
    const { exam, type, choices, choiceExplanations } = question;
    if (excludedExams.has(exam) || (selectedExam && exam !== selectedExam)) return;
    if (type !== "multiple-choice" || !choices || !isPracticeReadyQuestion(question) || answerInputIssue(question)) return;
    const keys = Object.keys(choices) as ChoiceKey[];
    if (!keys.some((key) => !choiceExplanations?.[key]?.trim())) return;

    const missing = missingByExam.get(exam) ?? new Map<string, Question>();
    missing.set(question.id, question);
    missingByExam.set(exam, missing);
  }

  const { ALL_QUESTIONS } = await import("@/data/questions");
  for (const question of ALL_QUESTIONS) recordMissing(question);
  for (const exam of getRegisteredExamCodes()) {
    if (excludedExams.has(exam) || (selectedExam && exam !== selectedExam)) continue;
    for (const question of await getQuestionsForExam(exam)) recordMissing(question);
  }

  if (selectedExam) {
    const missing = [...(missingByExam.get(selectedExam as ExamCode)?.values() ?? [])];
    console.log(JSON.stringify(missing, null, 2));
    return;
  }

  const sorted = [...missingByExam].sort(([examA, a], [examB, b]) => a.size - b.size || examA.localeCompare(examB));
  for (const [exam, questions] of sorted) {
    console.log(`${exam}\t${EXAM_LABELS[exam] ?? exam}\t${questions.size}`);
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
