"use client";

import { useState, useSyncExternalStore } from "react";
import { posthogCapture } from "@/lib/posthog";
import { Star } from "lucide-react";
import { createHistoryStore } from "@/lib/storage/history";
import { isReferenceOnlyQuestionId } from "@/lib/questions/assessment";

const history = createHistoryStore();
function subscribe(refresh: () => void) {
  window.addEventListener("study-plan:changed", refresh);
  window.addEventListener("storage", refresh);
  return () => {
    window.removeEventListener("study-plan:changed", refresh);
    window.removeEventListener("storage", refresh);
  };
}

const noSubscription = () => () => {};

export function QuestionWeakMark({ id, exam, compact }: { id: string; exam: string; compact?: boolean }) {
  return <WeakMark id={id} compact={compact} onChange={starred => posthogCapture("question_weak_mark_changed", {
    exam, questionId: id, placement: compact ? "question_body" : "question_after_choices_v1", action: starred ? "added" : "removed",
  })} />;
}

export function WeakMark({ id, marked, compact = false, onChange }: { id: string; marked?: boolean; compact?: boolean; onChange?: (starred: boolean) => void }) {
  const starred = useSyncExternalStore(marked === undefined ? subscribe : noSubscription,
    () => marked ?? history.isStarred(id), () => marked ?? false);
  // Pops only when the learner turns the mark on, not on every render of a marked question.
  const [popped, setPopped] = useState(false);
  if (isReferenceOnlyQuestionId(id)) return null;
  const label = starred ? "苦手の印を外す" : "苦手の印を付ける";
  const button = (
    <button type="button" aria-pressed={starred} aria-label={label} title={compact ? label : undefined}
      onClick={() => { const next = history.toggleStar(id); setPopped(next); onChange?.(next); }}
      className={compact
        ? "study-focus study-press float-right -mt-1.5 -mr-2 ml-2 grid size-11 place-items-center rounded-full text-primary hover:bg-primary-soft aria-pressed:bg-warning-soft aria-pressed:text-warning-soft-foreground"
        : "study-focus k-press inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-sm font-medium text-primary"}>
      <Star aria-hidden="true" onAnimationEnd={() => setPopped(false)}
        className={`${compact ? "size-5" : "size-4"}${starred ? " fill-current" : ""}${starred && popped ? " k-pop" : ""}`} />
      {!compact && label}
    </button>
  );
  if (compact) return button;
  return <div className="flex flex-wrap items-center gap-x-3">
    {button}
    {marked === undefined && <span className="text-xs text-muted-foreground">印はこの端末に保存されます。</span>}
  </div>;
}
