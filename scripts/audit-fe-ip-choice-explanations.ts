/** Usage: pnpm tsx --tsconfig scripts/tsconfig.question-corpus.json scripts/audit-fe-ip-choice-explanations.ts [--details] */
import { answerInputIssue } from "@/lib/questions/answer-input";
import { getChoiceKeys } from "@/lib/questions/answers";
import { checkExplanationConsistency } from "@/lib/questions/explanation-consistency";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { isChoiceExplanationBoilerplate } from "./lib/question-quality";

async function main() {
  const details = process.argv.includes("--details");
  const counters = { 対象: 0, 欠落: 0, 空欄: 0, 定型文: 0, 要対応: 0, 矛盾候補: 0 };
  const total = { ...counters };
  const rows: Record<string, typeof counters> = {};
  for (const exam of ["fe", "ip"] as const) {
    const questions = (await getQuestionsForExam(exam)).filter(q =>
      q.type === "multiple-choice" && isPracticeReadyQuestion(q) && !answerInputIssue(q),
    );
    questions.sort((a, b) => b.year - a.year || a.id.localeCompare(b.id, "ja", { numeric: true }));
    for (const question of questions) {
      const row = rows[`${exam} ${question.year}`] ??= { ...counters };
      row.対象++;
      const missing = [];
      const empty = [];
      const boilerplate = [];
      const findings = [];
      for (const key of getChoiceKeys(question.choices)) {
        const reason = question.choiceExplanations?.[key];
        const text = reason?.trim();
        if (reason === undefined) missing.push(key);
        else if (!text) empty.push(key);
        else if (isChoiceExplanationBoilerplate(text)) boilerplate.push(key);
        if (text) {
          for (const finding of checkExplanationConsistency({ ...question, explanation: text })) {
            findings.push(`${key} ${finding.kind} ${finding.reason}`);
          }
        }
      }
      if (missing.length) row.欠落++;
      if (empty.length) row.空欄++;
      if (boilerplate.length) row.定型文++;
      if (findings.length) row.矛盾候補++;
      if (missing.length || empty.length || boilerplate.length) row.要対応++;
      if (details && (missing.length || empty.length || boilerplate.length || findings.length)) {
        console.log(question.id, { missing, empty, boilerplate, findings });
      }
    }
  }

  for (const row of Object.values(rows)) {
    for (const key of Object.keys(counters) as (keyof typeof counters)[]) total[key] += row[key];
  }
  console.table({ ...rows, 合計: total });
}

void main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
