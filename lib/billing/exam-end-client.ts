"use client";

import { listPacePlans } from "@/lib/study-plan/pace-storage";
import { dayNumber } from "@/lib/study-plan/pace";
import { listPlans } from "@/lib/study-plan/storage";
import type { ExamSchedule, ExamScheduleSession } from "@/lib/study-plan/schedule";
import { datedPlan, type ExamDatePlan } from "./exam-end";
import { safeQuizReturn } from "./quiz-return";

export function confirmedPlanDate(plan: ExamDatePlan | null | undefined, today: string) {
  const date = plan?.examDate;
  if (!plan || plan.result || plan.examDateSource === "estimated" || plan.examDateSource === "tentative"
    || !date || date < today || date >= "9999-12-31" || dayNumber(date) === null) return null;
  return date;
}

export function readExamDatePlans(pacePlans = listPacePlans()): ExamDatePlan[] {
  const plans: ExamDatePlan[] = [...pacePlans];
  try {
    for (const legacy of listPlans()) {
      if (typeof legacy?.input?.exam === "string" && typeof legacy.input.examDate === "string" && dayNumber(legacy.input.examDate) !== null)
        plans.push({ exam: legacy.input.exam, examDate: legacy.input.examDate });
    }
  } catch { /* An older local plan may be missing or invalid. */ }
  return plans;
}

export function readCheckoutExamPlan(today: string, examHint?: string | null, recent = examHint) {
  const plans = readExamDatePlans().filter(plan => (!examHint || plan.exam === examHint)
    && confirmedPlanDate(plan, today));
  return datedPlan(plans, today, recent);
}

/** Keep an explicit study-plan context even if that plan is no longer saved. */
export function checkoutReturnPlan(returnTo?: string | null) {
  const back = safeQuizReturn(returnTo);
  const target = back ? new URL(back, "https://quiz.invalid") : null;
  const planId = target?.pathname === "/quiz/today" && target.searchParams.get("list") !== "weak"
    ? target.searchParams.get("plan") : null;
  return planId ? listPacePlans().find(plan => plan.id === planId) ?? null : undefined;
}

export async function fetchExamSessions(exam: string, signal: AbortSignal): Promise<ExamScheduleSession[]> {
  try {
    const response = await fetch(`/api/exam-schedule/${encodeURIComponent(exam)}`, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(5_000)]),
    });
    if (response.ok) {
      const schedule = await response.json() as ExamSchedule;
      return Array.isArray(schedule.sessions)
        ? schedule.sessions.filter(session => session && typeof session.label === "string")
        : [];
    }
  } catch { /* The date can still be entered manually if the public schedule is unavailable. */ }
  return [];
}
