import type { Question } from "@/lib/questions/types";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import previous from "../batch1/biru-kan.json";
import morning from "@/data/qualification-staging/biru-kan/2026/am-questions.json";
import afternoon from "@/data/qualification-staging/biru-kan/2026/pm-questions.json";
import explanations from "./explanations.json";

const publishedExplanations: Readonly<Record<string, string>> = explanations;

// 2024～2026年の原本は別ディレクトリで保持し、公開用データに解説を反映する。
function withExplanation(q: Question): Question {
  const explanation = publishedExplanations[q.id];
  return explanation ? { ...q, explanation } : q;
}

export const BIRU_KAN_2026_QUESTIONS: Question[] = ([...morning, ...afternoon] as Question[])
  .map(q => ({
    ...withExplanation(q),
    publicAllowed: true,
    imageUrls: q.imageUrls?.map(url => url.replace("data/qualification-staging/biru-kan/2026/images/", "/questions/biru-kan/2026/")),
  }))
  .filter(isPracticeReadyQuestion);

export const BIRU_KAN_QUESTIONS: Question[] = [
  ...(previous as Question[]).map(withExplanation),
  ...BIRU_KAN_2026_QUESTIONS,
].filter(isPracticeReadyQuestion);
