// pnpm exec tsx --tsconfig scripts/tsconfig.question-corpus.json scripts/audit-koudo-am2-choice-explanations.ts [--json]
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { ChoiceKey, Question } from "@/lib/questions/types";

const EXAMS = ["db", "es", "sa", "st", "pm", "sm", "au"] as const;
type Gap = "missing" | "empty" | "template";

const VERDICT = /^(?:[アイウエ][はが]?|この選択肢は)?(?:正解|不正解|正答|誤答|正しい|誤り|誤っている|適切|不適切|[○×◯])(?:です|である)?/u;
const ANSWER_ONLY = /^(?:正解|正答)は[「『(]?[アイウエ][」』)]?(?:です|である)?$/u;
const PLACEHOLDER = /^(?:解説(?:は)?(?:準備中|作成中)|解説なし|未作成)(?:です)?$/u;
const CONDITION_ONLY = /^(?:設問|問題)の条件に(?:当てはま(?:る|ります|らない|りません)|合(?:う|います|わない|いません)|該当(?:する|します|しない|しません))$/u;

function normalize(text: string): string {
  return text.normalize("NFKC").replace(/[\s。、,.!！？:：]/gu, "");
}

function choiceGaps(question: Question): Gap[] {
  const choices = Object.entries(question.choices ?? {});
  if (!choices.length || !question.choiceExplanations) return ["missing"];

  const reasons = choices.map(([key]) => question.choiceExplanations?.[key as ChoiceKey]);
  const sameReason = reasons.length > 1 && reasons.every((reason) =>
    reason && normalize(reason) === normalize(reasons[0] ?? ""),
  );
  const gaps = new Set<Gap>();
  choices.forEach(([, choice], index) => {
    const reason = reasons[index];
    if (reason === undefined) {
      gaps.add(Object.keys(question.choiceExplanations ?? {}).length ? "missing" : "empty");
      return;
    }
    const content = normalize(reason);
    if (!content) {
      gaps.add("empty");
    } else {
      const reasonBody = content.replace(VERDICT, "");
      if (sameReason || !reasonBody || reasonBody === normalize(choice) ||
          ANSWER_ONLY.test(content) || ANSWER_ONLY.test(reasonBody) ||
          PLACEHOLDER.test(reasonBody) || CONDITION_ONLY.test(reasonBody)) {
        gaps.add("template");
      }
    }
  });
  return [...gaps];
}

const publicQuestions = EXAMS.flatMap((exam) => (QUESTIONS_BY_EXAM[exam] ?? [])
  .filter((question) => question.session === "am2" && question.type === "multiple-choice" &&
    isPracticeReadyQuestion(question)));
const missing = publicQuestions.map((question) => ({ question, gaps: choiceGaps(question) }))
  .filter(({ gaps }) => gaps.length > 0)
  .sort((a, b) => b.question.year - a.question.year || a.question.id.localeCompare(b.question.id, "ja", { numeric: true }));

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(missing));
} else {
  console.table(EXAMS.map((exam) => {
    const gaps = missing.filter(({ question }) => question.exam === exam);
    return {
      試験: exam,
      公開中: publicQuestions.filter((question) => question.exam === exam).length,
      要補完: gaps.length,
      欠落: gaps.filter(({ gaps }) => gaps.includes("missing")).length,
      空欄: gaps.filter(({ gaps }) => gaps.includes("empty")).length,
      定型文: gaps.filter(({ gaps }) => gaps.includes("template")).length,
    };
  }));
  console.log(`合計 ${missing.length}/${publicQuestions.length} 問（欠落・空欄・定型文は重複あり）`);
  if (missing.length) console.table([...new Set(missing.map(({ question }) => question.year))]
    .map((year) => ({ 年度: year, 要補完: missing.filter(({ question }) => question.year === year).length })));
}
