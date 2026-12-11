import { HOME_EXAM_CALENDAR, japanDate } from "@/lib/home/featured-exams";
import type { ExamCode } from "@/lib/questions/types";
import { dateCountdown, registrationTiming, sessionCountdownDates } from "./countdown";
import { calendarRoundLabels, qualificationProgression, relatedQualificationFields } from "./next-qualifications.data";
import type { OfficialExamSchedule } from "./official-exam-schedules";
import { dayNumber } from "./pace";
import { examRoundLabel, isRedundantScheduleEstimate, qualificationIdsForExam, type ExamScheduleSession } from "./schedule";

export function nextQualificationKeys(exam: string) {
  const priority: readonly ExamCode[] = Object.hasOwn(qualificationProgression, exam)
    ? qualificationProgression[exam as keyof typeof qualificationProgression] : [];
  const field = relatedQualificationFields.find(group => group.some(key => key === exam)) ?? [];
  return { priority: priority.filter(key => qualificationIdsForExam(key).length > 0),
    nearby: field.filter(key => key !== exam && !priority.includes(key) && qualificationIdsForExam(key).length > 0) };
}

interface ExamRound {
  start: string;
  end: string;
  label: string;
  hasFinalPhase: boolean;
}

function sameRound(a: ExamRound, b: ExamRound) {
  if (a.label && b.label) {
    const labelsMatch = a.label === b.label || a.label.startsWith(b.label + "/") || b.label.startsWith(a.label + "/");
    return labelsMatch && a.start.slice(0, 4) === b.start.slice(0, 4);
  }
  return a.start <= b.end && b.start <= a.end;
}

function officialSessionRound(session: ExamScheduleSession): ExamRound[] {
  if (session.scheduleStatus !== "official" || session.unannounced || !session.sourceUrl ||
    session.datePrecision === "month" || session.datePrecision === "unknown") return [];
  const dates = [session.examDate, session.examDateEnd, ...session.examPhaseWindows.flatMap(window => [window.start, window.end])]
    .filter((date): date is string => date !== null).sort();
  const start = dates[0];
  const end = dates.at(-1);
  return start && end ? [{ start, end, label: examRoundLabel(session.label), hasFinalPhase: true }] : [];
}

export function hasCompletedExam(exam: string, today: string, configured: OfficialExamSchedule | undefined,
  sessions: readonly ExamScheduleSession[]): boolean {
  const calendar = HOME_EXAM_CALENDAR.find(row => row.key === exam);
  if (configured?.regional || calendar?.scheduleMode === "ondemand") return false;

  const phases = [...(configured?.exams ?? [])].sort((a, b) =>
    (a.end ?? a.start).localeCompare(b.end ?? b.start));
  const finalPhase = phases.at(-1);
  const finalPhaseLabel = phases.length > 1 ? finalPhase?.label : undefined;
  const rounds: ExamRound[] = [];
  let pendingStart: string | undefined;
  for (const date of [...(calendar?.dates ?? [])].sort((a, b) => a.date.localeCompare(b.date))) {
    pendingStart ??= date.date;
    const label = examRoundLabel(calendarRoundLabels[exam]?.[date.date] ?? date.note ?? "");
    const hasFinalPhase = !finalPhaseLabel || date.note === finalPhaseLabel;
    if (hasFinalPhase) {
      rounds.push({ start: pendingStart, end: date.endDate ?? date.date, label, hasFinalPhase });
      pendingStart = undefined;
    }
  }
  if (pendingStart) rounds.push({ start: pendingStart, end: pendingStart, label: "", hasFinalPhase: false });

  if (configured && finalPhase) {
    const round: ExamRound = {
      start: phases.map(phase => phase.start).sort()[0],
      end: finalPhase.end ?? finalPhase.start,
      label: examRoundLabel(configured.name),
      hasFinalPhase: true,
    };
    const matches = rounds.filter(candidate => sameRound(candidate, round));
    // Local calendars can list earlier phases of the same configured sitting.
    rounds.splice(0, rounds.length, ...rounds.filter(candidate => !matches.includes(candidate)));
    rounds.push({ ...round, start: [round.start, ...matches.map(candidate => candidate.start)].sort()[0] });
  }

  const official = sessions.flatMap(officialSessionRound);
  const latest = [
    ...rounds.filter(round => !official.some(session => sameRound(round, session))),
    ...official,
  ].filter(round => round.start <= today).sort((a, b) => b.start.localeCompare(a.start) ||
    b.end.localeCompare(a.end))[0];
  return Boolean(latest?.hasFinalPhase && latest.end < today);
}

export function tsuginoQualificationHref(qualificationId: string | null, campaign: "next" | "exam_schedule") {
  const path = qualificationId ? "/shikaku/" + encodeURIComponent(qualificationId) : "/calendar";
  return "https://tsugino-shikaku.jp" + path + "?" + new URLSearchParams({ utm_source: "kakomon", utm_campaign: campaign });
}

export function nextDatedSession(sessions: readonly ExamScheduleSession[], today = japanDate(new Date())) {
  return sessions.filter(session => session.scheduleStatus === "official" && !session.unannounced &&
    session.sourceUrl && session.examDate && session.examDate >= today)
    .sort((a, b) => a.examDate!.localeCompare(b.examDate!))[0];
}

type ReferralSearch = { getAll(key: string): string[] };

export function examDateFromSearch(search: ReferralSearch, today: string, allowToday = false) {
  const [examDate, ...extraDates] = search.getAll("examDate");
  if (!examDate || extraDates.length || dayNumber(examDate) === null) return null;
  return examDate > today || (allowToday && examDate === today) ? examDate : null;
}

export function planReferral(search: ReferralSearch, keys: readonly string[], today: string) {
  const [exam, ...extraExams] = search.getAll("plan");
  const examDate = examDateFromSearch(search, today, true);
  return exam && examDate && !extraExams.length && keys.includes(exam) ? { exam, examDate } : null;
}

export function examTopSchedule(exam: string, search: ReferralSearch, sessions: readonly ExamScheduleSession[], today: string) {
  const incomingDate = examDateFromSearch(search, today);
  const schedules = sessions.flatMap(session => {
    if (!session.qualificationId || session.scheduleStatus === "ondemand" || isRedundantScheduleEstimate(session, sessions)) return [];
    const dates = sessionCountdownDates(session, sessions);
    const windows = session.scheduleStatus === "official" && !session.unannounced && session.sourceUrl &&
      session.examDate && session.examDate >= today && session.datePrecision !== "unknown" && !dates.examDate
      ? session.examPhaseWindows?.length ? session.examPhaseWindows : [{
        label: "", start: session.datePrecision === "month" ? session.examDate.slice(0, 7) : session.examDate,
        end: session.examDateEnd === session.examDate ? null : session.examDateEnd,
      }]
      : [];
    const examCountdown = dateCountdown(dates.examDate, today, dates.examBasisYear);
    const registration = registrationTiming(dates.applicationStart, dates.applicationDeadline, today, dates.applicationBasisYear);
    const orderDate = dates.examDate ?? windows[0]?.start ?? dates.applicationDeadline ?? dates.applicationStart;
    if (!orderDate || (!examCountdown && !windows.length &&
      (orderDate < today || registration.state === "closed"))) return [];
    return [{ orderDate, examCountdown, windows, registration, dates,
      qualificationId: session.qualificationId, sessionId: session.id }];
  }).sort((a, b) => a.orderDate.localeCompare(b.orderDate) ||
    Number(!!a.examCountdown?.basisYear) - Number(!!b.examCountdown?.basisYear));

  if (!incomingDate) return schedules[0] ?? null;
  return schedules.find(schedule => schedule.examCountdown?.date === incomingDate) ?? {
    examCountdown: dateCountdown(incomingDate, today),
    qualificationId: qualificationIdsForExam(exam)[0] ?? null,
  };
}

export function planCreatedHref(id: string) {
  return "/#plan-created=" + encodeURIComponent(id);
}
