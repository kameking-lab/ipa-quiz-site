/** TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json node --import tsx scripts/audit-electric-choice-explanations.ts [--ids] */
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { Question } from "@/lib/questions/types";
import { checkQuestionQuality } from "./lib/question-quality";

const exams = ["denken1", "denken2", "denken3", "denko1", "denko2"] as const;
const showIds = process.argv.includes("--ids");
const labelOnly = /^(?:(?:この選択肢は|この肢は|選択肢[ア-ソ\d]+は)?(?:正解|正答|不正解|誤答|誤り|正しい|適切|不適切)(?:です|である)?|(?:問題文|公式解答|全体解説|上の解説|解説)(?:を|の)?(?:参照|確認)(?:してください|ください)?)$/u;
const scoringOnly = [
  /^公式採点では[、,]?原本の[ァ-ヺ]はこの設問の正答に含まれない$/u,
  /^原本の選択肢[ァ-ヺ]は公式正答の「[ァ-ヺ]」と照合する$/u,
  /^原本の解答群の「[ァ-ヺ]」を空欄\(\d+\)に当てたときは[、,]?次の条件を満たしません$/u,
  /^「.+」は空欄\(\d+\)に入る「.+」の条件に合いません$/u,
];

function sentences(text: string) {
  return text.normalize("NFKC").replace(/\s/gu, "").split(/[。!?]|(?<!\d)\.|\.(?!\d)/u).filter(Boolean);
}

export function choiceExplanationIssue(q: Question): "missing" | "template" | undefined {
  // 全体解説そのものの品質は、肢別解説の集計から外す。
  const issues = checkQuestionQuality({ ...q, explanation: "" }, () => true);
  if (issues.some(issue => issue.rule === "choice-missing")) return "missing";
  if (issues.some(issue => issue.rule === "choice-template" || issue.rule === "choice-identical")) return "template";

  const overview = new Set(sentences(q.explanation));
  const reasons = Object.values(q.choiceExplanations ?? {}).map(sentences);
  const isScoringOnly = (sentence: string) => scoringOnly.some(pattern => pattern.test(sentence));
  if (reasons.some(reason => {
    // 正答肢と全体解説が同じ場合でも、具体的な根拠があれば有効。
    // 採点だけを述べる文に全体解説を足した肢では、転載部分を根拠に数えない。
    const refersToScoring = reason.some(isScoringOnly);
    return reason.every(sentence => labelOnly.test(sentence) || isScoringOnly(sentence) ||
      (refersToScoring && overview.has(sentence)));
  })) {
    return "template";
  }
}

async function auditExam(exam: (typeof exams)[number]) {
  const { getQuestionsForExam } = await import("@/lib/questions/get-questions");
  const questions = (await getQuestionsForExam(exam)).filter(
    q => q.type === "multiple-choice" && isPracticeReadyQuestion(q) && !answerInputIssue(q),
  );
  const years = new Map<number, { total: number; missing: string[]; template: string[] }>();
  for (const q of questions) {
    const year = years.get(q.year) ?? { total: 0, missing: [], template: [] };
    years.set(q.year, year);
    year.total++;
    const issue = choiceExplanationIssue(q);
    if (issue) year[issue].push(q.id);
  }
  const rows = [...years].sort(([a], [b]) => b - a);
  const sum = rows.reduce((total, [, row]) => ({
    total: total.total + row.total,
    missing: total.missing + row.missing.length,
    template: total.template + row.template.length,
  }), { total: 0, missing: 0, template: 0 });
  console.log(`${exam} 公開 ${sum.total} / 欠落 ${sum.missing} / 定型 ${sum.template}`);
  for (const [year, row] of rows) {
    console.log(`  ${year} 公開 ${row.total} / 欠落 ${row.missing.length} / 定型 ${row.template.length}`);
    if (showIds) for (const id of [...row.missing, ...row.template]) console.log(`    ${id}`);
  }
}

async function main() {
  for (const exam of exams) await auditExam(exam);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
