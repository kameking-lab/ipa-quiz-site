import { dayNumber, EVERY_DAY, latestAnswers, type AnswerAttempt, type PacePlan } from "@/lib/study-plan/pace";

export interface StudyWidgetSnapshot {
  examDate: string;
  startDate: string;
  day: string;
  weekdays: readonly number[];
  remainingAtStart: number;
  remaining: number;
  done: number;
}

export function studyWidgetSnapshot(plans: readonly PacePlan[], attempts: readonly AnswerAttempt[], day: string, now: number): StudyWidgetSnapshot | null {
  const plan = plans.find(row => !row.result && row.examDate && row.examDate >= day && row.range.questionIds.length);
  if (!plan?.examDate || dayNumber(plan.examDate) === null || dayNumber(day) === null) return null;
  const ids = new Set(plan.range.questionIds);
  const start = Date.parse(day + "T00:00:00+09:00");
  const scoped = attempts.filter(attempt => ids.has(attempt.id) && attempt.at <= now);
  const beforeToday = latestAnswers(scoped, start - 1);
  const latest = latestAnswers(scoped, now);
  const done = new Set(scoped.filter(answer => answer.at >= start && answer.correct).map(answer => answer.id)).size;
  return { examDate: plan.examDate, startDate: plan.startDate, day, weekdays: plan.studyWeekdays ?? EVERY_DAY,
    remainingAtStart: [...ids].filter(id => !beforeToday.get(id)?.correct).length,
    remaining: [...ids].filter(id => !latest.get(id)?.correct).length, done };
}

export function studyWidgetPath(url: string) {
  if (url === "kakomonai://study-widget/choose") return "/study-plan";
  if (url === "kakomonai://study-widget/plan") return "/";
  return null;
}
