import { dayNumber, type PacePlan } from "@/lib/study-plan/pace";
import type { ExamScheduleSession } from "@/lib/study-plan/schedule";
import { jstDateString } from "@/lib/streak/core";

export function nextJstDate(date: string): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
}

export function examDateBeforeEnd(endAt: number): string {
  return jstDateString(new Date(endAt * 1000 - 86_400_000));
}

export const examDateLabel = (date: string) => `${Number(date.slice(5, 7))}月${Number(date.slice(8, 10))}日`;

export function billingDateTime(value: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo", year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", hourCycle: "h23",
  }).format(new Date(value));
}

/** Stripe's monthly anchor uses UTC and clamps short months to their last day. */
export function monthlyBoundaryAtOrAfter(anchor: number, at: number) {
  const from = new Date(anchor * 1000);
  const target = new Date(Math.max(anchor + 1, at) * 1000);
  const boundary = (offset: number) => {
    const date = new Date(from);
    const month = target.getUTCMonth() + offset;
    const lastDay = new Date(Date.UTC(target.getUTCFullYear(), month + 1, 0)).getUTCDate();
    date.setUTCFullYear(target.getUTCFullYear(), month, Math.min(from.getUTCDate(), lastDay));
    return date.getTime() / 1000;
  };
  const thisMonth = boundary(0);
  return thisMonth >= target.getTime() / 1000 ? thisMonth : boundary(1);
}

export const fullMonthExamEndTerms = "受験日の翌日以降、最初の更新日に自動終了し、その回は請求しません。最後に払った1か月の終わりまで利用できます。最終月も満額で、日割り・日割返金はありません。";

/** Number of full paid periods before the cancellation boundary. */
export function fullMonthExamChargeCount(anchor: number, examEnd: number) {
  const start = new Date(anchor * 1000);
  const end = new Date(monthlyBoundaryAtOrAfter(anchor, examEnd) * 1000);
  return (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth();
}

export function examCheckoutWindowEnd(anchor: number, examEnd: number) {
  return Math.min(examEnd, anchor + 23 * 3600);
}

export function trialFirstChargeAt(anchor: number, trialDays: number) {
  return anchor + trialDays * 86_400;
}

export function fullMonthExamQuote(anchor: number, examEnd: number) {
  const expires = examCheckoutWindowEnd(anchor, examEnd);
  return {
    count: fullMonthExamChargeCount(anchor, examEnd),
    countAtExpiry: fullMonthExamChargeCount(expires, examEnd),
    firstRenewal: monthlyBoundaryAtOrAfter(anchor, anchor + 1),
    end: monthlyBoundaryAtOrAfter(anchor, examEnd),
    endAtExpiry: monthlyBoundaryAtOrAfter(expires, examEnd),
  };
}

export function examEndCanBeBooked(endAt: number, now: Date) {
  return Number.isSafeInteger(endAt) && endAt * 1000 > now.getTime() + 31 * 60_000;
}

export function firstCheckoutExamDate(now: Date) {
  const today = jstDateString(now);
  const midnight = Date.parse(`${nextJstDate(today)}T00:00:00+09:00`) / 1000;
  return examEndCanBeBooked(midnight, now) ? today : nextJstDate(today);
}

export function examEndTimestamp(date: string, now: Date): number | null {
  if (dayNumber(date) === null || date < firstCheckoutExamDate(now)) return null;
  return Date.parse(`${nextJstDate(date)}T00:00:00+09:00`) / 1000;
}

export function memberExamEndTimestamp(date: string, now: Date): number | null {
  if (dayNumber(date) === null || date < jstDateString(now) || date >= "9999-12-31") return null;
  return Date.parse(`${nextJstDate(date)}T00:00:00+09:00`) / 1000;
}

export type ExamDatePlan = Pick<PacePlan, "exam" | "examDate" | "result" | "examDateSource"> & Partial<Pick<PacePlan, "updatedAt">>;
export function datedPlan(plans: readonly ExamDatePlan[], today: string, exam?: string | null) {
  const upcoming = plans.filter(plan => !plan.result && plan.examDate && plan.examDate >= today);
  return upcoming.find(plan => plan.exam === exam) ?? upcoming[0];
}

export function publishedExamSessions(sessions: readonly ExamScheduleSession[], today: string, exam?: string) {
  const finalStage = exam === "denko1" || exam === "denko2";
  const skillsLabel = /技能試験|(?:^|[・\s])技能(?:[（(・\s]|$)/u;
  return sessions.flatMap(session => {
    if (session.scheduleStatus !== "official" || !session.sourceUrl) return [];
    if (finalStage && !skillsLabel.test(session.label)) {
      const sourceUrl = session.sourceUrl;
      return (session.examPhaseWindows ?? []).flatMap((phase, i) => /技能/u.test(phase.label) && phase.start === phase.end && phase.start >= today
        ? [{ key: `${session.qualificationId}:${session.id}:phase-${i}`, date: phase.start, label: `${session.label} · ${phase.label}`, sourceUrl }]
        : []);
    }
    if (!session.examDate || session.examDate < today || session.examDateEnd && session.examDateEnd !== session.examDate) return [];
    const label = session.label.replace(/\s*[（(・]?\s*試験地指定日(?:[：:\s]|$).*$/u, "").trim();
    return [{ key: `${session.qualificationId}:${session.id}`, date: session.examDate, label: label || session.label, sourceUrl: session.sourceUrl }];
  }).sort((a, b) => a.date.localeCompare(b.date));
}

export function defaultPublishedExamDate(choices: ReturnType<typeof publishedExamSessions>) {
  const first = choices[0];
  return first && !choices.some(choice => choice.label === first.label && choice.date !== first.date) ? first : undefined;
}
