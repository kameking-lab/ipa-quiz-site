import { dateCountdown, hasSingleExamDay, isOfficialSession } from "@/lib/study-plan/countdown";
import { officialExamSchedules, singleOfficialExamDay } from "@/lib/study-plan/official-exam-schedules";
import type { ExamScheduleSession } from "@/lib/study-plan/schedule";

// The fallback feed identifies representative regional dates in the session label.
export function hasRegionalSchedule(exam: string | null | undefined, sessions: readonly Pick<ExamScheduleSession, "label">[]) {
  return !!exam && (officialExamSchedules[exam]?.regional === true ||
    /^(kikenbutsu-|shobo-setsubishi-)/.test(exam) ||
    sessions.some(session => /^(東京|関東)$|試験地指定日/.test(session.label)));
}

export function paywallCountdown(exam: string | null | undefined, today: string, planDate?: string | null, sessions: ExamScheduleSession[] = []) {
  if (!exam) return null;
  let date = planDate;
  if (!date) {
    if (hasRegionalSchedule(exam, sessions)) return null;
    const schedule = officialExamSchedules[exam];
    if (schedule?.exams.some(window => (window.end ?? window.start) >= today)) {
      date = singleOfficialExamDay(schedule);
    } else {
      const upcoming = sessions.filter(session => isOfficialSession(session) && (session.examDateEnd ?? session.examDate ?? "") >= today);
      const dates = new Set(upcoming.map(session => session.examDate));
      if (dates.size === 1 && upcoming.every(hasSingleExamDay)) date = upcoming[0].examDate;
    }
  }
  const countdown = dateCountdown(date, today);
  return countdown && countdown.days <= 60 ? countdown : null;
}
