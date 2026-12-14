"use client";

import { questionFormatCopy } from "@/lib/questions/format-copy";
import SiteLink, { SiteAnchor } from "@/components/navigation/SiteLink";
import * as React from "react";
import { practiceCategoryLabel } from "@/lib/questions/practice-session";
import { displayQuestionGroupLabel } from "./question-list-label";
import type { ExamCode } from "@/lib/questions/types";
import { parseQuestionNumberSegment } from "@/lib/seo/question-url";
import { Check, ChevronRight, X } from "lucide-react";
import { LS_KEYS } from "@/lib/storage/keys";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface QuestionListItem {
  id: string;
  qNumber: number;
  questionLabel?: string;
  category: string;
  isCalculation: boolean;
  isPlaceholder: boolean;
  questionPreview: string;
  href: string;
  explanationHref?: string;
}

export interface SessionGroup {
  session: string;
  label?: string;
  id?: string;
  items: QuestionListItem[];
}

interface SolvedMap {
  [id: string]: { correct: boolean };
}

function questionRows(items: QuestionListItem[], label: string, exam?: ExamCode) {
  const labelCounts = new Map<string, number>();
  const subjectCounts = new Map<string, number>();
  const rows = items.map((q) => {
    const questionLabel = q.questionLabel ?? `問${q.qNumber}`;
    const part = exam && q.explanationHref
      ? parseQuestionNumberSegment(exam, q.explanationHref.split(/[?#]/, 1)[0].split("/").at(-1) ?? "")?.part
      : undefined;
    const number = part ? `問${q.qNumber}(${part})` : `問${q.qNumber}`;
    const displayLabel = q.questionLabel ?? number;
    const category = practiceCategoryLabel(q.category, exam);
    const subject = category && category !== label ? `${label} ${category}` : label;
    const subjectQuestion = `${subject} ${displayLabel}`;
    labelCounts.set(displayLabel, (labelCounts.get(displayLabel) ?? 0) + 1);
    subjectCounts.set(subjectQuestion, (subjectCounts.get(subjectQuestion) ?? 0) + 1);
    return { q, questionLabel, displayLabel, category, subjectQuestion, number };
  });

  // 同一区分で公式番号が重なるときだけ科目を補い、同じ科目内でも重なる場合は通し番号を添える。
  return rows.map(({ subjectQuestion, number, ...row }) => {
    const repeated = labelCounts.get(row.displayLabel)! > 1;
    let accessibleLabel = repeated ? subjectQuestion : `${label} ${row.displayLabel}`;
    if (subjectCounts.get(subjectQuestion)! > 1) accessibleLabel += `（${number}）`;
    const description = repeated || row.displayLabel !== row.questionLabel ? accessibleLabel : label;
    return { ...row, accessibleLabel, description };
  });
}

function readSolvedMap(): SolvedMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LS_KEYS.history);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as {
      entries?: { id?: unknown; correct?: unknown }[];
    };
    if (!parsed?.entries || !Array.isArray(parsed.entries)) return {};
    const map: SolvedMap = {};
    for (const e of parsed.entries) {
      if (typeof e?.id !== "string" || typeof e?.correct !== "boolean") continue;
      map[e.id] = { correct: e.correct };
    }
    return map;
  } catch {
    return {};
  }
}

export function QuestionListWithFilter({ groups, exam, reviewHref, showSectionNavigation = false }: { groups: SessionGroup[]; exam?: ExamCode; reviewHref?: string; showSectionNavigation?: boolean }) {
  const [solved, setSolved] = React.useState<SolvedMap>({});
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
     
    setSolved(readSolvedMap());
    setHydrated(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === LS_KEYS.history) setSolved(readSolvedMap());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const total = groups.reduce((acc, g) => acc + g.items.length, 0);
  let answered = 0;
  let wrong = 0;
  for (const g of groups) {
    for (const it of g.items) {
      const s = solved[it.id];
      if (s) {
        answered += 1;
        if (!s.correct) wrong += 1;
      }
    }
  }

  const visibleSectionGroups = showSectionNavigation ? groups.filter((group) => group.id && group.items.length > 0) : [];

  return (
    <div className="wrap-anywhere">
      {hydrated && answered > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span>{answered} / {total} 解答済み</span>
          {wrong > 0 && exam && <SiteAnchor href={reviewHref ?? '/quiz?' + new URLSearchParams({ exam, mode: "review", reviewKind: "wrong" })} className="inline-flex min-h-11 items-center underline">間違えた問題を復習</SiteAnchor>}
        </div>
      )}

      {visibleSectionGroups.length > 0 && (
        <nav aria-label="出題区分へ移動" className="mb-6 rounded-2xl border border-border bg-card p-4">
          <p className="mb-3 text-sm font-semibold">見たい区分へ移動</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {visibleSectionGroups.map((group) => (
              <a key={group.id} href={`#${group.id}`} className="rounded-xl border border-border px-3 py-2.5 text-sm font-medium text-foreground hover:border-primary/40 hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                {questionFormatCopy(group.label ?? displayQuestionGroupLabel(group.session, exam))}
              </a>
            ))}
          </div>
        </nav>
      )}

      {groups.map(({ session, label: rawLabel, id, items }) => {
        const label = questionFormatCopy(rawLabel ?? displayQuestionGroupLabel(session, exam));
        if (items.length === 0) return null;
        return (
          <section key={id ?? session} id={id} aria-label={label} className="p3-listed @container mb-4 scroll-mt-16">
            <h2 className="flex items-center gap-2 border-b border-hairline bg-primary-soft px-3 py-2.5 text-sm font-bold text-primary-soft-foreground">
              <span className="h-1 w-1 rounded-full bg-primary" />
              {label}
            </h2>
            <ul className="divide-y divide-hairline">
              {questionRows(items, label, exam).map(({ q, questionLabel, displayLabel, category, accessibleLabel, description }) => {
                const status = solved[q.id];
                return (
                  <li key={q.id} className="flex">
                    <SiteAnchor
                      href={q.href}
                      aria-label={`${questionLabel}を解く`}
                      aria-description={description}
                      className={cn(
                        "study-focus grid min-h-12 min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 border-s-2 px-[8px] py-1.5 @sm:grid-cols-[auto_minmax(0,1fr)_auto]",
                        status
                          ? status.correct
                            ? "border-emerald-300/70 bg-emerald-50/50 hover:border-emerald-400 dark:border-emerald-900/60 dark:bg-emerald-950/20"
                            : "border-rose-300/70 bg-rose-50/50 hover:border-rose-400 dark:border-rose-900/60 dark:bg-rose-950/20"
                          : "border-transparent hover:border-primary hover:bg-primary-soft",
                      )}
                    >
                      <span
                        className={cn(
                          "flex min-h-8 min-w-[min(100%,2.75rem)] max-w-full items-center justify-center justify-self-start rounded-lg px-1 text-center text-sm font-semibold tabular-nums @sm:max-w-28",
                          status
                            ? status.correct
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                              : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200"
                            : "bg-primary-soft text-primary-soft-foreground",
                        )}
                      >
                        {displayLabel}
                      </span>
                      <span className="flex min-w-0 flex-col-reverse gap-0.5">
                        <span className="flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="text-xs font-medium text-primary">{category}</span>
                          {q.isCalculation && <Badge variant="warn">計算</Badge>}
                          {q.isPlaceholder && (
                            <Badge variant="warn">解説準備中</Badge>
                          )}
                          {status && (
                            <Badge variant={status.correct ? "success" : "danger"}>
                              {status.correct ? (
                                <>
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                  正解
                                </>
                              ) : (
                                <>
                                  <X className="h-3 w-3" aria-hidden="true" />
                                  不正解
                                </>
                              )}
                            </Badge>
                          )}
                        </span>
                        <span
                          className={cn(
                            "line-clamp-2 text-[13px] leading-snug",
                            status ? "text-foreground/80" : "text-foreground",
                          )}
                        >
                          {q.questionPreview}
                        </span>
                      </span>
                      <span className="col-start-2 row-span-2 row-start-1 flex items-center gap-1 whitespace-nowrap text-xs font-medium text-primary @sm:col-auto @sm:row-auto">
                        解く<ChevronRight className="hidden size-4 @sm:block" aria-hidden="true" />
                      </span>
                    </SiteAnchor>
                    {q.explanationHref && !q.isPlaceholder && (
                      <SiteLink
                        href={q.explanationHref}
                        prefetch={false}
                        aria-label={`${accessibleLabel}の解説を見る`}
                        className="study-focus flex min-h-11 min-w-[44px] shrink-0 items-center justify-center border-s border-hairline px-[8px] text-xs font-medium whitespace-nowrap text-primary hover:bg-primary-soft hover:underline"
                      >
                        解説
                      </SiteLink>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

    </div>
  );
}
