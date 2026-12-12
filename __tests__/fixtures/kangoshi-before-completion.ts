import { expect } from "vitest";
import { KANGOSHI_QUESTIONS } from "@/data/questions/kangoshi";
import { CHOICE_KEYS } from "@/lib/questions/answers";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { ChoiceKey, Question } from "@/lib/questions/types";
import previousExplanations from "./kangoshi-before-explanation-revisions.json";
import { checkedPreviousExplanation } from "./updated-explanations";

const completionKeys = new Map<string, string>([
  ["kangoshi-2024-annual-am-q98", "3"],
  ["kangoshi-2024-annual-am-q112", "35"],
  ["kangoshi-2024-annual-pm-q38", "1"],
  ["kangoshi-2024-annual-pm-q60", "2"],
  ["kangoshi-2024-annual-pm-q62", "3"],
  ["kangoshi-2024-annual-pm-q70", "3"],
  ["kangoshi-2024-annual-pm-q89", "24"],
  ["kangoshi-2024-annual-pm-q113", "1"],
  ["kangoshi-2025-annual-am-q79", "5"],
  ["kangoshi-2025-annual-am-q103", "2"],
  ["kangoshi-2025-annual-pm-q7", "2"],
  ["kangoshi-2025-annual-pm-q77", "4"],
  ["kangoshi-2025-annual-pm-q82", "35"],
  ["kangoshi-2025-annual-pm-q87", "34"],
  ["kangoshi-2025-annual-pm-q88", "14"],
]);

const archivedExplanations: Readonly<Record<string, Pick<Question, "explanation" | "choiceExplanations">>> =
  previousExplanations;

const restoredSourceText: Readonly<Record<number, readonly (readonly [string, string])[]>> = {
  14: [["atrial fibrillation\n", ""]],
  17: [["gout\n", ""]],
  30: [["\nencephalitis\n", "\n"]],
  34: [["\ncerebral infarction\n", "\n"]],
  48: [["unstable angina\n", ""]],
  50: [["polymyositis\n", ""]],
  52: [["Ménièreʼs disease\n", ""]],
  53: [["bladder cancer\n", ""]],
  56: [["pruritus senilis\n", ""]],
  58: [["\nhypertension\n", "\n"]],
  59: [["\ndementia\n", "\n"]],
  66: [["stagnation mastitis\n", ""]],
  69: [["\nschizophrenia\n", "\n"]],
  97: [["\nBasedow disease\n", ""], ["¹²³I", "123I"]],
  98: [["\nBasedow disease\n", ""]],
  99: [["\nBasedow disease\n", ""]],
  100: [
    ["\nchronic subdural hematoma\n", ""],
    ["\nosteoarthritis of the left knee\n", ""],
    ["\nhypertension\n", ""],
    ["\ndyslipidemia\n", ""],
  ],
  105: [["\nfemoral fracture\n", ""]],
};

const restoredChoiceText: Readonly<Record<number, Partial<Record<ChoiceKey, string>>>> = {
  29: { ア: "tongue cancer", イ: "laryngeal cancer", ウ: "esophageal cancer", エ: "epipharyngeal cancer" },
  49: { ア: "liver cyst", イ: "fatty liver", ウ: "hepatocellular carcinoma", エ: "acute hepatitis A" },
  56: { ア: "varicella" },
  61: { ア: "measles", イ: "erythema infectiosum", ウ: "varicella", エ: "mumps" },
  73: { ウ: "acute stress disorder", エ: "post-traumatic stress disorder" },
  100: { ア: "osteoarthritis of the left knee" },
};

export function withArchivedNurseContent(question: Question): Question {
  const archived = archivedExplanations[question.id];
  const previous = archived ? { ...question, ...archived } : checkedPreviousExplanation(question, true);
  if (question.year !== 2025 || question.session !== "pm") return previous;

  const replacements = restoredSourceText[question.qNumber];
  const choiceTerms = restoredChoiceText[question.qNumber];
  if (!replacements && !choiceTerms) return previous;

  const questionText = (replacements ?? []).reduce((text, [current, original]) => {
    expect(text, question.id).toContain(current);
    return text.replace(current, original);
  }, previous.question);
  if (!choiceTerms) return { ...previous, question: questionText };

  const choices = { ...previous.choices };
  for (const key of CHOICE_KEYS) {
    const term = choiceTerms[key];
    if (!term) continue;
    const prefix = `${term}\n`;
    const choice = choices[key] ?? "";
    expect(choice.slice(0, prefix.length), `${question.id}:${key}`).toBe(prefix);
    choices[key] = choice.slice(prefix.length);
  }
  return { ...previous, question: questionText, choices };
}

// The registration receipts predate the explanation and source-text revisions.
export const KANGOSHI_BEFORE_COMPLETION = KANGOSHI_QUESTIONS
  .filter(question => (question.year === 2024 || question.year === 2025) && !completionKeys.has(question.id))
  .map(question => withArchivedNurseContent(checkedPreviousExplanation(question)));

export function expectKangoshiCompletion(): void {
  const current = KANGOSHI_QUESTIONS.filter(question => question.year === 2024 || question.year === 2025);
  expect(current).toHaveLength(479);
  for (const [year, session, count] of [[2024, "am", 120], [2024, "pm", 120], [2025, "am", 119], [2025, "pm", 120]] as const) {
    expect(current.filter(question => question.year === year && question.session === session)).toHaveLength(count);
  }
  for (const [id, key] of completionKeys) {
    const originals = current.filter(question => question.id === id);
    expect(originals, id).toHaveLength(1);
    const original = originals[0]!;
    expect(original.officialAnswerNumber, id).toBe(key);
    expect(original.sourceAnswerUrl, id).toContain(original.year === 2024 ? "tp250428-05seitou.pdf" : "tp260424-05seitou.pdf");
    expect(isPracticeReadyQuestion(original), id).toBe(true);
  }
  expect(current.some(question => question.id === "kangoshi-2025-annual-am-q32")).toBe(false);
}

export function beforeNurseSourceLineBreak(question: Question | undefined): Question | undefined {
  if (question?.id !== "kangoshi-2024-annual-pm-q45") return question;
  const originalStem = "成人の心肺蘇生法における圧迫部位を図に示す。\n正しいのはどれか。";
  expect(question.question).toBe(originalStem.replace("\n", "\n\n"));
  return { ...question, question: originalStem };
}
