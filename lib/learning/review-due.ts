import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPlanScorableQuestion } from "@/lib/questions/filter";
import type { Question } from "@/lib/questions/types";

export const REVIEW_BATCH_SIZE = 5000;

/** Match the answer controls available in the saved-question player. */
export function isReviewQuestion(question: Question): boolean {
  return isPlanScorableQuestion(question) && !answerInputIssue(question);
}
