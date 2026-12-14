import { posthogCapture } from "@/lib/posthog";
import { LS_KEYS } from "@/lib/storage/keys";

type ContinuationAction = "next_question" | "continue_topic" | "paper_index" | "topic_index";
export type ContinuationVariant = "explanation_footer" | "fixed_navigation" | "keyboard" | "swipe" | "quiz_navigation";

interface ContinuationClick {
  action: ContinuationAction;
  variant: ContinuationVariant;
  exam: string;
  questionId: string;
  answered: boolean;
  destination: string;
  nextQuestionId?: string;
}

const ARRIVAL_WINDOW_MS = 120_000;

export function trackExplanationContinuation(click: ContinuationClick, sameTab = true) {
  posthogCapture("explanation_continuation_clicked", { ...click });
  if (!sameTab) return;
  try {
    if (click.answered && click.nextQuestionId && (click.action === "next_question" || click.action === "continue_topic")) {
      sessionStorage.setItem(LS_KEYS.explanationContinuation, JSON.stringify({ ...click, at: Date.now() }));
    } else {
      sessionStorage.removeItem(LS_KEYS.explanationContinuation);
    }
  } catch { /* Browser storage is optional. */ }
}

/** Call when the target is ready to answer, or when its daily limit is confirmed. */
export function finishExplanationContinuation(questionId: string, reached = true) {
  let click: (ContinuationClick & { at: number }) | undefined;
  try {
    const saved = sessionStorage.getItem(LS_KEYS.explanationContinuation);
    if (!saved) return;
    const pending = JSON.parse(saved) as ContinuationClick & { at: number };
    if (Date.now() - pending.at > ARRIVAL_WINDOW_MS) {
      sessionStorage.removeItem(LS_KEYS.explanationContinuation);
      return;
    }
    if (pending.nextQuestionId !== questionId ||
        new URL(pending.destination, location.origin).pathname !== location.pathname) return;
    sessionStorage.removeItem(LS_KEYS.explanationContinuation);
    click = pending;
  } catch { /* Browser storage is optional. */ }
  if (reached && click) {
    const { action, variant, exam, answered, destination, nextQuestionId } = click;
    posthogCapture("explanation_continuation_reached", {
      action, variant, exam, answered, destination, nextQuestionId, questionId: click.questionId,
    });
  }
}
