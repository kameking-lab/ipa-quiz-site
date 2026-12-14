import { matchingDenken3OriginalPath } from "@/lib/denken3/native";
import { ALL_QUESTIONS } from "@/data/questions";
import type { Question } from "@/lib/questions/types";
import { entryEditionLabel } from "./entry-edition";
import { groupByYearSeason } from "./exam-meta";
import { getQuestionCanonicalRepresentative } from "./question-canonical";
import { questionPagePath } from "./question-url";
import { paperQuestionPath } from "./question-paper";

/** Links labelled with a sitting and question number must open that exact slot. */
export function editionQuestionPath(question: Question): string {
  return matchingDenken3OriginalPath(question, { requireSameId: true }) ?? paperQuestionPath(question);
}

export function collectionRepresentative(question: Question) {
  return getQuestionCanonicalRepresentative(ALL_QUESTIONS, question);
}

/** Collection pages already have the static registry loaded. */
export function collectionQuestionPath(question: Question, { requireSameId = true } = {}): string {
  return matchingDenken3OriginalPath(question, { requireSameId }) ??
    questionPagePath(collectionRepresentative(question));
}

export function questionEditions(questions: Question[]) {
  const byEdition = Map.groupBy(questions, q => `${q.year}-${q.season}`);
  return groupByYearSeason(questions).map(({ key }) => {
    const items = byEdition.get(key)!;
    return { key, label: entryEditionLabel(items), items };
  });
}
