import type { Question, QuizMode } from "./types";
import { createHistoryStore } from "@/lib/storage/history";
import { reviewIdFilter } from "./filter";
import { isReviewQuestion } from "@/lib/learning/review-due";
import { aggregateByCategory } from "@/lib/learning/analytics";
import { buildReviewRequest } from "@/lib/learning/review-queue";
const MAX_POOL = 80;
const WEAKNESS_THRESHOLD = 0.6;
const WEAKNESS_MIN_ATTEMPTS = 3;

function shuffleInPlace<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function selectWeakCategories(
  categoryById: Record<string, string>,
): Set<string> | null {
  const history = createHistoryStore();
  const lookup = new Map<string, { category: string }>();
  for (const [id, category] of Object.entries(categoryById)) {
    lookup.set(id, { category });
  }
  const stats = aggregateByCategory(history.getAllEntries(), lookup);
  const weak = stats
    .filter((s) => s.attempts >= WEAKNESS_MIN_ATTEMPTS && s.accuracy < WEAKNESS_THRESHOLD)
    .map((s) => s.category);
  if (weak.length === 0) return null;
  return new Set(weak);
}

/** Offline counterpart of /api/review/due. The ordinary weak-list filter
 * would drop scheduled correct answers and re-add marks before their due date. */
export function deriveSavedReviewPool(questions: Question[], unscheduled = false): Question[] {
  const { historyIds, reviewStore, today, unscheduledIds } = buildReviewRequest();
  const ids = new Set(unscheduled ? unscheduledIds : historyIds.filter(id => reviewStore[id].nextReviewAt <= today));
  // The downloaded set is already local. Keep every eligible ID once.
  return questions.filter(q => ids.has(q.id) && isReviewQuestion(q) && ids.delete(q.id));
}

export function deriveSessionPool(
  poolIds: string[],
  mode: QuizMode,
  categoryById?: Record<string, string>,
  wrongOnly = false,
): string[] {
  let ids = [...poolIds];
  if (mode === "review" || mode === "unanswered") {
    const history = createHistoryStore();
    if (mode === "review") {
      ids = ids.filter(reviewIdFilter(history, wrongOnly));
    } else {
      const answered = new Set(history.getAnsweredIds());
      ids = ids.filter((id) => !answered.has(id));
    }
  }
  if (mode === "weakness" && categoryById) {
    const weakSet = selectWeakCategories(categoryById);
    if (weakSet) {
      ids = ids.filter((id) => {
        const cat = categoryById[id];
        return cat ? weakSet.has(cat) : false;
      });
    }
    // fallback: no weak categories detected → no filter, use random shuffle
  }
  if (mode === "random" || mode === "unanswered" || mode === "weakness") {
    shuffleInPlace(ids);
  }
  // Annual sittings and frequency rankings retain every question in source order.
  return mode === "year" || mode === "frequent" ? ids : ids.slice(0, MAX_POOL);
}
