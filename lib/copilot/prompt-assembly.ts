import type { Question } from "@/lib/questions/types";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { canonicalExamCode } from "@/lib/questions/exam-aliases";
import { practiceCategoryLabel } from "@/lib/questions/practice-session";
import type { CopilotSource } from "./source";
import {
  COPILOT_SYSTEM_PROMPT,
  buildQuestionContext,
  buildLearnerProfileContext,
  buildResponseLengthDirective,
  QUICK_ACTIONS,
} from "@/lib/ai/prompts";
import type { LearnerProfile, QuickActionId, ResponseLength } from "@/lib/ai/prompts";

export interface PromptAssemblyInput {
  question: Question;
  messages: { role: "user" | "assistant"; content: string }[];
  selectedChoice?: string;
  isCorrect?: boolean;
  quickAction?: QuickActionId;
  learnerProfile?: LearnerProfile;
  source?: Pick<CopilotSource, "getCategories">;
  responseLength?: ResponseLength;
  ragDirective: string | null;
  ragContextBlock: string;
}

export interface PromptAssemblyOutput {
  system: string;
  userMessages: { role: "user" | "assistant"; content: string }[];
}

function registeredCategories(
  question: Question,
  requested: string[],
  source: PromptAssemblyInput["source"],
): string[] {
  if (!requested.length) return [];
  const exam = canonicalExamCode(question.exam);
  const config = EXAM_CONFIGS[exam];
  const sessions = [...config.sessions, ...(config.cbtSessions ?? [])];
  const categories = [
    ...sessions.flatMap(session => session.categories),
    question.category,
    ...(source?.getCategories?.(exam) ?? []),
  ];
  const key = (name: string) => name.normalize("NFKC").trim();
  const labels = new Map<string, string>();
  for (const category of categories) {
    const label = practiceCategoryLabel(category, exam);
    labels.set(key(category), label);
    labels.set(key(label), label);
  }
  const matched = new Set<string>();
  for (const name of requested) {
    const label = labels.get(key(name));
    if (label) matched.add(label);
  }
  return [...matched];
}

/**
 * Assemble the system prompt (system instructions + question context + profile + RAG context)
 * and finalize the user-message list (optionally prepending a quick-action prompt to the last
 * user turn).
 */
export function assembleCopilotPrompt(input: PromptAssemblyInput): PromptAssemblyOutput {
  const {
    question,
    messages,
    selectedChoice,
    isCorrect,
    quickAction,
    learnerProfile,
    responseLength,
    ragDirective,
    ragContextBlock,
  } = input;

  const quickPrompt =
    quickAction && QUICK_ACTIONS[quickAction]
      ? QUICK_ACTIONS[quickAction].prompt(question)
      : null;

  const questionContext = buildQuestionContext(question, selectedChoice, isCorrect);

  const profileContext = learnerProfile
    ? buildLearnerProfileContext({
        ...learnerProfile,
        weakCategories: registeredCategories(question, learnerProfile.weakCategories, input.source),
      })
    : null;

  const responseLengthDirective = responseLength
    ? buildResponseLengthDirective(responseLength satisfies ResponseLength)
    : null;

  const system = [
    COPILOT_SYSTEM_PROMPT,
    ...(responseLengthDirective ? [responseLengthDirective] : []),
    ...(ragDirective ? [ragDirective] : []),
    "---",
    questionContext,
    ...(profileContext ? ["---", profileContext] : []),
    ...(ragContextBlock ? ["---", ragContextBlock] : []),
  ].join("\n\n");

  const userMessages = [...messages];
  if (quickPrompt) {
    const last = userMessages[userMessages.length - 1];
    if (last.role === "user") {
      userMessages[userMessages.length - 1] = {
        role: "user",
        content: `${quickPrompt}\n\n${last.content}`.trim(),
      };
    }
  }

  return { system, userMessages };
}
