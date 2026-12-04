"use client";

import { listPacePlans } from "@/lib/study-plan/pace-storage";
import { dayNumber } from "@/lib/study-plan/pace";
import { listPlans } from "@/lib/study-plan/storage";
import type { ExamSchedule } from "@/lib/study-plan/schedule";
import { datedPlan, publishedExamSessions, type ExamDatePlan } from "./exam-end";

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
    && plan.examDateSource !== "estimated" && plan.examDateSource !== "tentative"
    && plan.examDate && plan.examDate < "9999-12-31" && dayNumber(plan.examDate) !== null);
  return datedPlan(plans, today, recent);
}

export async function fetchPublishedExamDates(exam: string, today: string, signal: AbortSignal) {
  try {
    const response = await fetch(`/api/exam-schedule/${encodeURIComponent(exam)}`, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(5_000)]),
    });
    if (response.ok) {
      const schedule = await response.json() as ExamSchedule;
      return publishedExamSessions(schedule.sessions, today, exam);
    }
  } catch { /* The date can still be entered manually if the public schedule is unavailable. */ }
  return [];
}
