import type { RawQuestion } from "@/lib/kisho-private/types";
import academicExplanations from "./academic-explanations.json";

type ExplanationUpdate = Partial<Pick<RawQuestion, "explanation" | "choiceExplanations">>;

const updates: Readonly<Partial<Record<string, ExplanationUpdate>>> = academicExplanations;

export function applyKishoAcademicExplanation(question: RawQuestion): RawQuestion {
  const update = updates[question.id];
  if (!update) return question;

  return {
    ...question,
    explanation: update.explanation ?? question.explanation,
    choiceExplanations: update.choiceExplanations ?? question.choiceExplanations,
  };
}
