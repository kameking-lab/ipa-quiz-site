"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "@/components/navigation/IntentLink";
import { usePathname, useSearchParams } from "next/navigation";
import type { ExamCode, Session } from "@/lib/questions/types";
import { practiceSessionLabel } from "@/lib/questions/practice-session";

export function PracticeSessionTabs({ sessions, selected, exam, className }: { sessions: Session[]; selected?: Session; exam?: ExamCode; className?: string }) {
  const pathname = usePathname();
  const search = useSearchParams();
  const queryExam = search.get("exam");
  const contextualExam = exam ?? (queryExam === "kisho" || queryExam === "kenchiku-setsubishi" || queryExam === "chizai2" || queryExam === "kanteishi" || queryExam === "kaikeishi" ? queryExam : undefined);
  if (sessions.length < 2) return null;
  return <nav aria-label="試験科目を選択" className={cn("mx-auto flex w-full max-w-2xl flex-wrap gap-2 px-4 pt-3 sm:px-6", className)}>
    {sessions.map((session) => {
      const query = new URLSearchParams(search.toString());
      query.set("session", session);
      if (session !== selected) query.delete("question");
      const active = selected === session;
      return (
        <Button key={session} asChild variant={active ? "default" : "outline"}
          className="h-auto min-h-11 min-w-11 rounded-xl px-3 py-2 text-center whitespace-normal">
          <Link href={`${pathname}?${query}`} aria-current={active ? "page" : undefined}>
            {practiceSessionLabel(session, contextualExam)}
          </Link>
        </Button>
      );
    })}
  </nav>;
}
