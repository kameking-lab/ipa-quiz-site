/**
 * TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json node --import tsx scripts/audit-choice-explanation-coverage.ts
 * Add --all to show every exam with public multiple-choice questions.
 */
import { ALL_QUESTIONS } from "@/data/questions";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getAllQuestionsLazy } from "@/lib/questions/get-questions";
import type { ChoiceKey, ExamCode } from "@/lib/questions/types";
import { examLabel } from "@/lib/utils";

const excluded = new Set<ExamCode>([
  "ap", "fe", "ip", "sg", "sc", "nw", "db", "es", "sa", "st", "pm", "sm", "au",
  "denken1", "denken2", "denken3", "denko1", "denko2", "keiryoshi",
]);

async function main() {
  const questions = new Set([...ALL_QUESTIONS, ...await getAllQuestionsLazy()]);
  const byExam = new Map<ExamCode, { total: Set<string>; missing: Set<string> }>();
  for (const question of questions) {
    if (question.type !== "multiple-choice" || !question.choices) continue;
    if (!isPracticeReadyQuestion(question) || answerInputIssue(question)) continue;

    const keys = Object.keys(question.choices) as ChoiceKey[];
    if (keys.length === 0) continue;

    let counts = byExam.get(question.exam);
    if (!counts) {
      counts = { total: new Set(), missing: new Set() };
      byExam.set(question.exam, counts);
    }
    // Count each ID once. If either public registry omits a reason, the ID remains incomplete.
    counts.total.add(question.id);
    if (keys.some(key => !question.choiceExplanations?.[key]?.trim())) {
      counts.missing.add(question.id);
    }
  }

  const sorted = [...byExam].sort(([a, countsA], [b, countsB]) =>
    countsB.missing.size - countsA.missing.size || a.localeCompare(b),
  );
  const target = sorted.filter(([exam]) => !excluded.has(exam));
  const sum = (exams: typeof sorted, key: "total" | "missing") =>
    exams.reduce((count, [, questions]) => count + questions[key].size, 0);
  console.log(`全試験: ${sorted.length}試験／公開選択式 ${sum(sorted, "total")}問／欠落 ${sum(sorted, "missing")}問`);
  console.log(`担当: ${target.length}試験／公開選択式 ${sum(target, "total")}問／欠落 ${sum(target, "missing")}問`);
  console.log("\n| 試験 | コード | 欠落 | 公開選択式 |\n| --- | --- | ---: | ---: |");
  const rows = process.argv.includes("--all") ? sorted : target.filter(([, counts]) => counts.missing.size > 0);
  for (const [exam, { total, missing }] of rows) {
    console.log(`| ${examLabel(exam)} | ${exam} | ${missing.size} | ${total.size} |`);
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
