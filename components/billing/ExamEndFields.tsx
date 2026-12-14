"use client";

import type { ReactNode } from "react";
import { examDateLabel, type publishedExamSessions } from "@/lib/billing/exam-end";
import { cn, examLabel } from "@/lib/utils";

export type PublishedExamDates = ReturnType<typeof publishedExamSessions>;
export type RenewalChoice = "exam" | "monthly";

const field = "study-focus min-h-12 w-full min-w-0 rounded-lg border border-muted-foreground bg-card px-3 text-base";
const card = "relative rounded-2xl border border-border bg-card has-checked:border-primary has-checked:bg-primary-soft/60 has-checked:ring-1 has-checked:ring-primary";
const choice = "flex min-h-12 cursor-pointer items-center gap-3 px-4 pt-2 text-lg font-bold after:absolute after:inset-0 after:rounded-2xl has-checked:text-primary";
const radio = "study-focus relative z-10 size-5 shrink-0 accent-primary dark:scheme-dark";
const summary = "px-4 pt-1 pb-4 text-[15px] leading-6 text-balance text-foreground";

export function ExamEndFields({ today, exam, planDate, sessions, renewal, onRenewal, dateOption, onDateOption,
  manualDate, onManualDate, examTerms, monthlyTerms, disabled, allowExam = true, loading = false }: {
  today: string; exam?: string | null; planDate?: string | null; sessions: PublishedExamDates;
  renewal: RenewalChoice | null; onRenewal: (value: RenewalChoice) => void;
  dateOption: string; onDateOption: (value: string) => void; manualDate: string; onManualDate: (value: string) => void;
  examTerms: ReactNode; monthlyTerms: ReactNode; disabled: boolean; allowExam?: boolean; loading?: boolean;
}) {
  const selected = sessions.find(session => session.key === dateOption);
  return <fieldset disabled={disabled || loading} inert={loading} aria-hidden={loading}
    className={cn("min-w-0 space-y-3", loading && "[&>div>*]:invisible [&>div]:after:absolute [&>div]:after:inset-4 [&>div]:after:rounded-lg [&>div]:after:bg-muted")}>
    <legend className="sr-only">使う期間</legend>
    {allowExam && <div className={card}>
      <label className={choice}>
        <input type="radio" name="renewal" value="exam" checked={renewal === "exam"} onChange={() => onRenewal("exam")}
          aria-describedby="exam-billing-summary" className={radio} />
        期間で自動終了
      </label>
      {/* Keep date controls above the label's full-card tap target. */}
      {renewal === "exam" && <div className="relative space-y-2 px-4 py-1 text-sm">
        {exam && <p className="font-medium">{examLabel(exam)}</p>}
        {(sessions.length > 0 || planDate) && <select aria-label="試験の回" className={field} value={dateOption} required onChange={event => onDateOption(event.target.value)}>
          {!dateOption && <option value="" disabled>受験日を選択</option>}
          {planDate && <option value="plan">学習計画 · {examDateLabel(planDate)}</option>}
          {sessions.map(session => <option key={session.key} value={session.key}>{session.label} · {examDateLabel(session.date)}</option>)}
          <option value="manual">試験日を手入力</option>
        </select>}
        {dateOption === "manual" && <label className="block space-y-1">
          <span>受験日</span>
          <input type="date" name="manualExamDate" className={field} required min={today} max="9999-12-30" value={manualDate}
            onChange={event => onManualDate(event.target.value)} />
        </label>}
        {selected && <a href={selected.sourceUrl} className="study-link" target="_blank" rel="noreferrer">公式日程</a>}
      </div>}
      <p id="exam-billing-summary" className={summary}>{examTerms}</p>
    </div>}
    <div className={card}>
      <label className={choice}>
        <input type="radio" name="renewal" value="monthly" checked={renewal === "monthly"} onChange={() => onRenewal("monthly")}
          aria-describedby="monthly-billing-summary" className={radio} />
        自動更新（いつでも解約できる）
      </label>
      <p id="monthly-billing-summary" className={summary}>{monthlyTerms}</p>
    </div>
  </fieldset>;
}
