/**
 * The shape of a quiz question (progress bar, question card, four choices)
 * shown while the next question loads, so the screen never goes blank and
 * nothing jumps when the real question arrives.
 */
export function QuestionSkeleton() {
  return (
    <div aria-hidden="true" data-testid="question-skeleton" className="mx-auto w-full max-w-2xl space-y-4 px-3 pt-3 sm:px-6">
      <div className="k-skel h-2 w-full rounded-full" />
      <div className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div className="k-skel h-4 w-28 rounded" />
        <div className="k-skel h-4 w-full rounded" />
        <div className="k-skel h-4 w-11/12 rounded" />
        <div className="k-skel h-4 w-2/3 rounded" />
      </div>
      <div className="space-y-2">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex min-h-[64px] items-center gap-3 rounded-xl border-2 border-border bg-card px-4 py-4">
            <div className="k-skel size-8 shrink-0 rounded-full" />
            <div className={row % 2 === 0 ? "k-skel h-4 w-3/4 rounded" : "k-skel h-4 w-1/2 rounded"} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Placeholder rows for a list that is still loading (same row height as the real list). */
export function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-hidden="true" data-testid="list-skeleton" className="space-y-3">
      <div className="k-skel h-5 w-48 rounded" />
      <div className="divide-y divide-border rounded-xl border border-border">
        {Array.from({ length: rows }, (_, row) => (
          <div key={row} className="space-y-1.5 px-4 py-3">
            <div className={row % 2 === 0 ? "k-skel h-4 w-2/3 rounded" : "k-skel h-4 w-1/2 rounded"} />
            <div className="k-skel h-3 w-24 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
