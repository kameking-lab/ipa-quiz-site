import { isReferenceOnlyQuestionId } from "./assessment";
import { hasUnrenderableContent } from "./content-quality";
import { nativeBQuestionIssue } from "./native-b";
import { numericQuestionIssue } from "./numeric";
import { orderingQuestionIssue } from "./ordering";
import type { Question } from "./types";

export function isPlaceholderExplanation(q: Question): boolean {
  const explanation = q.explanation.trim();
  return /^正解は[アイウエ]です[。.]?$/.test(explanation) || explanation === "";
}

/**
 * A question can be advertised in an IPA paper list only when the interactive
 * player can render and explain it. Keeping this predicate shared prevents a
 * paper page from promising more questions than the quiz can actually serve.
 */
export function isPracticeReadyQuestion(q: Question): boolean {
  return !q.officialScoring && q.publicAllowed !== false && !isReferenceOnlyQuestionId(q.id) && !nativeBQuestionIssue(q) && !numericQuestionIssue(q) && !orderingQuestionIssue(q) && !hasUnrenderableContent(q) && !q.needsReview && !isPlaceholderExplanation(q);
}
