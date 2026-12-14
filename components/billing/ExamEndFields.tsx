"use client";

import type { ReactNode } from "react";
import { examDateLabel, type publishedExamSessions } from "@/lib/billing/exam-end";
import { billingCard, billingField, billingPress, billingRadio } from "./billingStyles";
import { cn, examLabel } from "@/lib/utils";

export type PublishedExamDates = ReturnType<typeof publishedExamSessions>;
export type RenewalChoice = "exam" | "monthly";

const card = cn(
  billingCard, billingPress, "relative has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ring",
  "has-checked:bg-[#E8F3EC] has-checked:inset-ring-2 has-checked:inset-ring-[#1F6B4F]",
  "dark:has-checked:bg-[#20372B] dark:has-checked:inset-ring-2 dark:has-checked:inset-ring-[#9BD1AD]",
);
const choice = "flex min-h-12 cursor-pointer items-center gap-2.5 px-4 pt-2 text-lg font-bold after:absolute after:inset-0 after:rounded-[20px] has-checked:text-[#18563F] dark:has-checked:text-[#BDE7CE]";
const radio = billingRadio + " relative z-10";
const summary = "px-4 pt-1 pb-3 text-base leading-6 text-balance sm:pb-4";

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
      {renewal === "exam" && <div className="relative grid grid-cols-1 items-center gap-y-1 px-4 py-1 text-[13px] max-[360px]:px-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        {exam && <p className="col-span-full mb-1 font-semibold">{examLabel(exam)}</p>}
        {(sessions.length > 0 || planDate) && <select aria-label="試験の回" className={cn(billingField, "max-[360px]:px-1 max-[360px]:tracking-tight")} value={dateOption} required onChange={event => onDateOption(event.target.value)}>
          {!dateOption && <option value="" disabled>受験日を選択</option>}
          {planDate && <option value="plan">学習計画 · {examDateLabel(planDate)}</option>}
          {sessions.map(session => <option key={session.key} value={session.key}>{examDateLabel(session.date)} · {session.label}</option>)}
          <option value="manual">試験日を手入力</option>
        </select>}
        {dateOption === "manual" && <label className="col-span-full block space-y-1">
          <span>受験日</span>
          <input type="date" name="manualExamDate" className={billingField} required min={today} max="9999-12-30" value={manualDate}
            onChange={event => onManualDate(event.target.value)} />
        </label>}
        {selected && <a href={selected.sourceUrl} className="study-link justify-self-end text-[#18563F] sm:ml-3 dark:text-[#BDE7CE]" target="_blank" rel="noreferrer">公式日程</a>}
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
