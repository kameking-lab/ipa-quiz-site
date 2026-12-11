import { CHOICE_KEYS, getChoiceKeys, requiredSelectionCount } from "./answers";
import { isSelfReviewedDescriptiveQuestion } from "./descriptive";
import type { Question } from "./types";

/**
 * Why a learner could not answer this question in the practice players, or
 * null when the answer UI works. The players render choice buttons for every
 * type except ordering/numeric/native-b and self-reviewed descriptive papers;
 * anything else would reach a screen without a single control to press.
 */
export function answerInputIssue(q: Question): string | null {
  if (q.type === "ordering" || q.type === "numeric" || q.type === "native-b") return null;
  if (q.type === "descriptive") return isSelfReviewedDescriptiveQuestion(q) ? null : "descriptive-not-self-reviewable";
  if (q.type === "essay") return isSelfReviewedDescriptiveQuestion(q) ? null : "essay-not-practicable";
  const rawKeys = Object.keys(q.choices ?? {});
  if (rawKeys.some((key) => !(CHOICE_KEYS as string[]).includes(key))) return "unknown-choice-key";
  const keys = getChoiceKeys(q.choices);
  if (keys.length < 2) return "fewer-than-two-choices";
  if (keys.some((key) => !String(q.choices?.[key] ?? "").trim() && !q.choiceImageUrls?.[key]?.trim())) return "empty-choice";
  const answers = Array.isArray(q.answer) ? q.answer : [q.answer];
  if (answers.length === 0 || answers.some((answer) => !(keys as string[]).includes(answer))) return "answer-not-in-choices";
  const required = requiredSelectionCount(q);
  if (required > keys.length) return "required-selections-exceed-choices";
  if (q.acceptedAnswerCombinations) {
    if (q.acceptedAnswerCombinations.some((set) => set.some((key) => !keys.includes(key)))) return "combination-not-in-choices";
  } else if (required > answers.length) return "required-selections-exceed-answers";
  return null;
}
