"use client";

import type { ReactNode } from "react";
import { examDateLabel, type publishedExamSessions } from "@/lib/billing/exam-end";
import type { PlanDisplayOrder } from "@/lib/billing/paywall";
import { examLabel } from "@/lib/utils";

export type PublishedExamDates = ReturnType<typeof publishedExamSessions>;
export type RenewalChoice = "exam" | "monthly";

const field = "min-h-11 w-full min-w-0 rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const card = "rounded-xl border border-border bg-card has-checked:border-primary has-checked:bg-primary-soft/30";
const radio = "mt-1 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function ExamEndFields({ today, exam, planDate, sessions, renewal, onRenewal, dateOption, onDateOption,
  manualDate, onManualDate, examTerms, monthlyTerms, disabled, order, examLoading = false }: {
  today: string; exam?: string | null; planDate?: string | null; sessions: PublishedExamDates;
  renewal: RenewalChoice | null; onRenewal: (value: RenewalChoice) => void;
  dateOption: string; onDateOption: (value: string) => void; manualDate: string; onManualDate: (value: string) => void;
  examTerms: ReactNode; monthlyTerms: ReactNode; disabled: boolean; order: PlanDisplayOrder; examLoading?: boolean;
}) {
  const selected = sessions.find(session => session.key === dateOption);
  const examOption = <div key="exam" className={card}>
      <label className="flex min-h-11 cursor-pointer gap-2.5 px-3.5 py-3 font-semibold">
        <input type="radio" name="renewal" value="exam" checked={renewal === "exam"} onChange={() => onRenewal("exam")}
          disabled={examLoading} aria-describedby="exam-billing-summary" className={radio} />
        試験日まで
      </label>
      {renewal === "exam" && <div className="space-y-2 px-3.5 pb-2 pl-10 text-sm">
        {exam && <p className="font-medium">{examLabel(exam)}</p>}
        {(sessions.length > 0 || planDate) && <select aria-label="試験の回" className={field} value={dateOption} required onChange={event => onDateOption(event.target.value)}>
          {planDate && <option value="plan">学習計画 · {examDateLabel(planDate)}</option>}
          {sessions.map(session => <option key={session.key} value={session.key}>{session.label} · {examDateLabel(session.date)}</option>)}
          <option value="manual">試験日を手入力</option>
        </select>}
        {dateOption === "manual" && <label className="block space-y-1">
          <span>受験日</span>
          <input type="date" name="manualExamDate" className={field} required min={today} max="9999-12-30" value={manualDate}
            onChange={event => onManualDate(event.target.value)} />
        </label>}
        {selected && <a href={selected.sourceUrl} className="inline-flex min-h-8 items-center text-muted-foreground underline" target="_blank" rel="noreferrer">公式日程</a>}
      </div>}
      <p id="exam-billing-summary" className="min-h-[3.75rem] px-3.5 pb-3 text-sm leading-6 text-muted-foreground">
        {examTerms}
        {examLoading && <span role="status" className="block">試験日程を読み込んでいます…</span>}
      </p>
    </div>;
  const monthlyOption = <div key="monthly" className={card}>
      <label className="flex min-h-11 cursor-pointer gap-2.5 px-3.5 py-3 font-semibold">
        <input type="radio" name="renewal" value="continue" checked={renewal === "monthly"} onChange={() => onRenewal("monthly")}
          aria-describedby="monthly-billing-summary" className={radio} />
        毎月更新
      </label>
      <p id="monthly-billing-summary" className="px-3.5 pb-3 text-sm leading-6 text-muted-foreground">{monthlyTerms}</p>
    </div>;
  return <fieldset className="space-y-2.5" disabled={disabled}>
    <legend className="sr-only">使う期間</legend>
    {order === "monthly_only" ? monthlyOption : order === "exam_first" ? [examOption, monthlyOption] : [monthlyOption, examOption]}
  </fieldset>;
}
