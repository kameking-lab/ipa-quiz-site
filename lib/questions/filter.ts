import { answerInputIssue } from "./answer-input";
import type { Question, QuizFilter } from "./types";
import { canonicalExamCode } from "./exam-aliases";
import type { HistoryStore } from "@/lib/storage/history";
import { weakQuestionStatus } from "@/lib/study-plan/pace";
import { usesNumberedChoices } from "./display";
import { compareInOrderQuestions, quizPoolMatches } from "./pool-filters";
import { isPracticeReadyQuestion } from "./practice-readiness";

export { compareInOrderQuestions } from "./pool-filters";
export { isPlaceholderExplanation, isPracticeReadyQuestion } from "./practice-readiness";

export function isPlanScorableQuestion(q: Question): boolean {
  if (!isPracticeReadyQuestion(q)) return false;
  if (q.type === "native-b") return !!q.nativeB;
  if (q.type === "ordering" || q.type === "numeric") return true;
  return q.type === "multiple-choice" && !!q.choices && Object.keys(q.choices).length > 0 &&
    (Array.isArray(q.answer) ? q.answer.length > 0 : !!q.answer);
}

export function reviewIdFilter(history: HistoryStore, wrongOnly = false) {
  const wrong = new Set(history.getWrongIds());
  const marked = new Set(wrongOnly ? [] : history.getStarredIds());
  return (id: string) => weakQuestionStatus(wrong.has(id), marked.has(id)).weak;
}

export function filterQuestions(
  all: Question[],
  filter: QuizFilter,
  history?: HistoryStore,
): Question[] {
  let pool = [...all];

  if (filter.examGroup && filter.examGroup.length > 0) {
    const set = new Set(filter.examGroup.map(canonicalExamCode));
    pool = pool.filter((q) => set.has(q.exam));
  } else if (filter.exam) {
    const exam = canonicalExamCode(filter.exam);
    pool = pool.filter((q) => q.exam === exam);
  }
  pool = pool.filter(quizPoolMatches(filter));
  if (filter.mode === "review" && history) {
    const included = reviewIdFilter(history);
    pool = pool.filter(q => isPlanScorableQuestion(q) && included(q.id));
  }
  if (filter.mode === "unanswered" && history) {
    const answered = new Set(history.getAnsweredIds());
    pool = pool.filter((q) => !answered.has(q.id));
  }
  if (filter.excludeRecent && history) {
    const recent = new Set(history.getRecentIds(2));
    pool = pool.filter((q) => !recent.has(q.id));
  }

  pool = pool.filter((q) => isPracticeReadyQuestion(q) && !answerInputIssue(q));

  if (filter.mode === "random") {
    shuffle(pool);
  } else if (filter.inOrder) {
    pool.sort((a, b) => compareInOrderQuestions(a, b, filter) || (a.part ?? "").localeCompare(b.part ?? ""));
  }

  return pool;
}

export function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function shuffleChoices(q: Question): Question {
  if (q.preserveChoiceOrder) return q;
  if (q.exam === "bousui-frp2" || q.exam === "pan-seizo1" || q.exam === "pan-seizo2") return q;
  // Printed numbers and official answer fields refer to the original order.
  if (usesNumberedChoices(q) || q.officialAnswerNumber !== undefined) return q;
  if (["chintai", "kyusui", "biru-kan", "gijutsushi1-kikai", "hoshasen-1", "hoshasen-2", "khk-kikai-kou", "khk-kikai-otsu", "energy-kanri", "reform-mgr", "shohi-sodan"].includes(q.exam)) return q;
  if (["denki1","kisho","kenchiku-setsubishi","chizai2","kanteishi","kaikeishi","judo-seifukushi","riku-toku-kokunai","kai-toku2","kai-toku3","koku-toku","land-special1","riku-tech1","maritime4","aviation-comm","amateur1","maritime-special1","riku-tech2","amateur2","maritime-radar","maritime3","maritime2","maritime1","general3","general2","general1","land-special2","land-special3","biyoshi","tsushin2","shuwa","shinrishi"].includes(q.exam) || q.exam.startsWith("kikenbutsu-otsu")) return q;
  if (q.exam === "kikenbutsu-otsu4") return q;
  if (q.exam === "unko-kanrisha-kamotsu") return q;
  if (q.exam === "shobo-setsubishi-otsu6") return q;
  if (q.exam === "shobo-setsubishi-kou4") return q;
  if (q.exam === "kikenbutsu-hei") return q;
  if (q.exam === "kikenbutsu-kou") return q;
  if (q.exam === "shobo-setsubishi-kou1") return q;
  if (q.exam === "unko-kanrisha-ryokaku") return q;
  if (!q.choices) return q;
  // Labels in authored prose refer to the original choices. Reordering only the
  // answer map would silently contradict the explanation (for example AP 2017秋 問2).
  const prose = [q.question, q.explanation, ...Object.values(q.choices), ...Object.values(q.choiceExplanations ?? {})].join("\n");
  if (/(?:^|[^ァ-ヶー])[アイウエオカキクケコ](?![ァ-ヶー])/u.test(prose) || Array.isArray(q.answer) || Object.keys(q.choices).length !== 4) return q;
  const keys: Array<"ア" | "イ" | "ウ" | "エ"> = ["ア", "イ", "ウ", "エ"];
  const originalKeys = [...keys];
  shuffle(originalKeys);
  const values = originalKeys.map((k) => q.choices![k]!);
  const newChoices: Record<"ア" | "イ" | "ウ" | "エ", string> = {
    ア: values[0],
    イ: values[1],
    ウ: values[2],
    エ: values[3],
  };
  const originalAnswerKey = Array.isArray(q.answer) ? q.answer[0] : q.answer;
  const newAnswerKey = keys[originalKeys.indexOf(originalAnswerKey as "ア" | "イ" | "ウ" | "エ")];
  const choiceExplanations = q.choiceExplanations
    ? Object.fromEntries(keys.map((key, index) => [key, q.choiceExplanations![originalKeys[index]]]))
    : undefined;
  const choiceImageUrls = q.choiceImageUrls
    ? Object.fromEntries(keys.map((key, index) => [key, q.choiceImageUrls![originalKeys[index]]]))
    : undefined;
  const frequency = q.frequency && !q.frequency.combination ? {
    ...q.frequency,
    // The evidence sentence starts with the current question's original choice.
    // The cited question's choice label remains in its original order.
    evidence: q.frequency.evidence?.replace(/^肢([アイウエ])(?=は|と)/u, (_, label: typeof keys[number]) =>
      `肢${keys[originalKeys.indexOf(label)]}`),
    choices: Object.fromEntries(keys.flatMap((key, index) => {
      const evidence = q.frequency?.choices[originalKeys[index]];
      return evidence ? [[key, evidence] as const] : [];
    })),
  } : q.frequency;
  return { ...q, choices: newChoices, answer: newAnswerKey, choiceExplanations, choiceImageUrls,
    ...(frequency ? { frequency } : {}) };
}
