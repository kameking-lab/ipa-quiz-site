import { createHash } from "node:crypto";
import { expect } from "vitest";
import type { Question } from "@/lib/questions/types";
import fixture from "./updated-explanations.json";

type Explanation = Pick<Question, "explanation" | "choiceExplanations">;
const revisions: Record<string, { previous: Explanation; currentSha256: string }> = fixture;

export function checkedPreviousExplanation(question: Question, allowPrevious = false): Question {
  const revision = revisions[question.id];
  if (!revision) return question;
  const current = JSON.stringify([question.explanation, question.choiceExplanations]);
  const previous = JSON.stringify([revision.previous.explanation, revision.previous.choiceExplanations]);
  if (!allowPrevious || current !== previous) {
    expect(createHash("sha256").update(current).digest("hex"), question.id).toBe(revision.currentSha256);
  }
  return { ...question, ...revision.previous };
}
