"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { createHistoryStore } from "@/lib/storage/history";

const AnsweredIds = createContext<ReadonlySet<string>>(new Set());

/** Read the local history once for the list, including years inside closed details. */
export function YearProgressProvider({ children }: { children: ReactNode }) {
  const [answered, setAnswered] = useState<ReadonlySet<string>>(() => new Set());
  useEffect(() => {
    const history = createHistoryStore();
    const refresh = () => setAnswered(new Set(history.getAnsweredIds()));
    refresh();
    const events = ["storage", "pageshow", "study-plan:changed", "study-plan:synced"];
    for (const event of events) window.addEventListener(event, refresh);
    return () => {
      for (const event of events) window.removeEventListener(event, refresh);
    };
  }, []);
  return <AnsweredIds.Provider value={answered}>{children}</AnsweredIds.Provider>;
}

export function YearProgress({ groups, label, count }: {
  groups: Record<string, string[]>;
  label: string;
  count: number;
}) {
  const answered = useContext(AnsweredIds);
  if (!answered.size) return null;
  let value = 0;
  for (const [prefix, suffixes] of Object.entries(groups)) {
    for (const suffix of suffixes) if (answered.has(prefix + suffix)) value++;
  }
  if (!value) return null;
  return (
    <progress aria-label={label} max={count} value={value}
      className="absolute inset-x-4 bottom-2 h-1 w-[calc(100%-2rem)] overflow-hidden rounded-full bg-progress-track accent-primary [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-progress-track [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-primary" />
  );
}
