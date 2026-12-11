"use client";

import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PlanCreateSheet } from "@/components/home/pace/PlanCreateSheet";
import { japanDate } from "@/lib/home/featured-exams";
import Link from "@/components/navigation/IntentLink";
import { trackEvent } from "@/lib/analytics/events";
import { loadPlanSchedule } from "@/lib/study-plan/client";
import { examTopSchedule, hasCompletedExam, nextQualificationKeys, planCreatedHref, tsuginoQualificationHref } from "@/lib/study-plan/next-qualification";
import { listPacePlans } from "@/lib/study-plan/pace-storage";
import type { ExamDateSource } from "@/lib/study-plan/pace";
import { qualificationIdsForExam, type ExamSchedule, type ExamScheduleSession } from "@/lib/study-plan/schedule";
import { examLabel } from "@/lib/utils";
import { officialExamSchedules, type OfficialExamSchedule } from "@/lib/study-plan/official-exam-schedules";
import { dateCountdown, registrationTiming } from "@/lib/study-plan/countdown";
import { ScheduleDates } from "./ScheduleDates";

function subscribeToPlans(refresh: () => void) {
  const events = ["study-plan:changed", "study-plan:synced", "storage", "pageshow"];
  for (const event of events) window.addEventListener(event, refresh);
  return () => {
    for (const event of events) window.removeEventListener(event, refresh);
  };
}

const serverPlanStatus = () => null;
const emptySearch = new URLSearchParams();
const currentJapanDate = () => japanDate(new Date());
// Keep countdowns and registration status current on cached pages.
const serverJapanDate = () => null;

function subscribeToJapanDate(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000);
  window.addEventListener("focus", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

export function ExamScheduleClient({ exam, initialDate }: { exam: string; initialDate: string }) {
  const hasPlan = useSyncExternalStore(subscribeToPlans,
    () => listPacePlans().some(plan => plan.exam === exam), serverPlanStatus);
  const [schedule, setSchedule] = useState<ExamSchedule>();
  const today = useSyncExternalStore(subscribeToJapanDate, currentJapanDate, serverJapanDate);
  const configured = officialExamSchedules[exam];
  const official = !today || configured?.exams.some(window => (window.end ?? window.start) >= today) ? configured : undefined;
  const { priority } = nextQualificationKeys(exam);
  const needsSchedule = (!official && hasPlan === false) || priority.length > 0;
  useEffect(() => {
    if (!needsSchedule || !qualificationIdsForExam(exam).length) return;
    const controller = new AbortController();
    void loadPlanSchedule(exam, controller.signal).then(data => {
      if (data && !controller.signal.aborted) setSchedule(data);
    });
    return () => controller.abort();
  }, [exam, needsSchedule]);

  const sessions = schedule?.source === "tsugino" ? schedule.sessions : [];
  const recommendations = priority.length > 0 && hasCompletedExam(exam, today ?? initialDate, configured, sessions) ? (
    <section className="my-4 border-t border-border pt-3 text-sm">
      <h2 className="font-semibold">試験おつかれさまでした。次はこの資格</h2>
      <ul className="flex flex-wrap gap-x-4">
        {priority.map(nextExam => (
          <li key={nextExam}>
            <Link href={`/${nextExam}`} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
              onClick={() => trackEvent({ name: "post_exam_qualification_click", exam, nextExam, placement: "exam_top" })}>
              {examLabel(nextExam)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ) : null;
  return <>
    {official ? <OfficialScheduleRow exam={exam} schedule={official} today={today} allowPlan={hasPlan === false} />
      : hasPlan === false && today && <Suspense><ApiScheduleRow exam={exam} sessions={sessions} today={today} /></Suspense>}
    {recommendations}
  </>;
}

function ApiScheduleRow({ exam, sessions, today }: { exam: string; sessions: ExamScheduleSession[]; today: string }) {
  const search = useSearchParams() ?? emptySearch;
  const upcoming = examTopSchedule(exam, search, sessions, today);
  if (!upcoming) return null;
  const { examCountdown, qualificationId } = upcoming;
  const scheduled = "dates" in upcoming ? upcoming : null;
  const dates = scheduled?.dates;
  const registration = scheduled?.registration;
  const countdown = registration?.countdown;
  const dueToday = countdown?.kind === "deadline" && countdown.days === 0;
  const registrationStatus = dueToday ? "本日締切" : registration?.state === "open" ? "受付中" : registration?.state === "closed" ? "受付終了" : null;
  const applicationEstimate = dates?.applicationBasisYear ? "（見込み）" : "";
  const applicationDate = dates?.applicationStart ?? dates?.applicationDeadline;
  const basisYears = new Set([examCountdown?.basisYear, dates?.applicationBasisYear].filter(Boolean));

  return <section className="my-4 space-y-1 border-t border-border pt-3 text-sm text-muted-foreground" aria-label="試験日程">
    <h2 className="font-semibold text-foreground">次の試験</h2>
    {examCountdown && <div className="flex flex-wrap gap-x-3 tabular-nums">
      <p>{scheduled ? "試験日" : "受験予定日"} <ScheduleDates start={examCountdown.date} />{examCountdown.basisYear && "（見込み）"}</p>
      {scheduled && !examCountdown.basisYear && <ExamDaysRemaining days={examCountdown.days} />}
    </div>}
    {scheduled?.windows.map(window => <p className="tabular-nums" key={window.label + window.start}>
      {window.label && <span className="mr-1">{window.label}</span>}
      <ScheduleDates start={window.start} end={window.end} />
    </p>)}
    {dates && applicationDate && <div className="flex flex-wrap gap-x-3 tabular-nums">
      <p>{dates.applicationStart && dates.applicationDeadline ? "申込期間" : dates.applicationStart ? "申込開始" : "申込締切"}
        {" "}<ScheduleDates start={applicationDate} end={dates.applicationStart ? dates.applicationDeadline : undefined} />
        {!registrationStatus && !countdown && applicationEstimate}</p>
      {registrationStatus && <p className={registration?.state === "open" ? "font-medium text-foreground" : undefined}>
        {registrationStatus}{applicationEstimate}
      </p>}
      {countdown && !dueToday && <p className="font-medium text-foreground">{countdown.kind === "start" ? `あと${countdown.days}日で申込開始`
        : `申込締切まであと${countdown.days}日`}{!registrationStatus && applicationEstimate}</p>}
    </div>}
    {[...basisYears].map(year => <p key={year} className="text-xs">{year}年度の同じ回をもとに推定</p>)}
    <div className="flex flex-wrap items-center gap-x-3">
      {examCountdown && <ExamPlanButton exam={exam} examDate={examCountdown.date} sessionId={scheduled?.sessionId}
        dateSource={scheduled ? examCountdown.basisYear === undefined ? "official" : "estimated" : undefined} />}
      <a className="study-focus inline-flex min-h-8 items-center rounded text-xs underline underline-offset-4"
        href={tsuginoQualificationHref(qualificationId, "exam_schedule")}>申込方法は次の資格で確認</a>
    </div>
  </section>;
}

function ExamDaysRemaining({ days }: { days: number }) {
  return <span className="font-medium text-foreground">{days === 0 ? "試験は今日です" : `試験まであと${days}日`}</span>;
}

function OfficialScheduleRow({ exam, schedule, today, allowPlan }: { exam: string; schedule: OfficialExamSchedule; today: string | null; allowPlan: boolean }) {
  const windows = [...(schedule.application ? [{ label: "申込期間", ...schedule.application }] : []),
    ...(schedule.reservation ? [{ label: "CBT会場予約", ...schedule.reservation }] : [])];
  const [first] = schedule.exams;
  const examDay = !schedule.regional && schedule.exams.length === 1 && (!first.end || first.end === first.start) ? first.start : null;
  const countdown = today && dateCountdown(examDay, today);
  return <section className="my-4 space-y-1 border-t border-border pt-3 text-sm text-muted-foreground" aria-label="試験日程">
    <div className="flex flex-wrap items-center justify-between gap-x-3">
      <h2 className="font-semibold text-foreground">次の試験 {schedule.name}</h2>
      <a className="inline-flex min-h-8 items-center text-xs underline underline-offset-4" href={schedule.sourceUrl}>公式の試験案内</a>
    </div>
    {schedule.exams.map(window => <p className="flex flex-wrap gap-x-3 tabular-nums" key={window.label}>
      <span>{window.label} <ScheduleDates {...window} /></span>
      {countdown && <ExamDaysRemaining days={countdown.days} />}
    </p>)}
    {windows.map(window => {
      const status = today && registrationTiming(window.start, window.end, today);
      const label = !status ? null : status.countdown?.kind === "deadline" && status.countdown.days === 0 ? "本日締切"
        : status.state === "open" ? "受付中" : status.state === "closed" ? "受付終了" : "受付前";
      return <p className="flex flex-wrap gap-x-2 tabular-nums" key={window.label}>
        <span>{window.label} <ScheduleDates {...window} /></span>{label && <strong className="font-medium text-foreground">{label}</strong>}
      </p>;
    })}
    {schedule.details?.map(window => <p className="tabular-nums" key={window.label}>{window.label} <ScheduleDates {...window} /></p>)}
    {allowPlan && countdown && <ExamPlanButton exam={exam} examDate={countdown.date} dateSource="official" />}
  </section>;
}

function ExamPlanButton({ exam, examDate, sessionId, dateSource }: { exam: string; examDate: string; sessionId?: string; dateSource?: ExamDateSource }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return <PlanCreateSheet open={open} onOpenChange={setOpen} items={[{ key: exam, name: examLabel(exam) }]}
    initialExam={exam} initialDate={examDate} initialDateSource={dateSource} initialSessionId={sessionId} onCreated={plan => router.push(planCreatedHref(plan.id))}
    trigger={<button type="button" className="study-focus min-h-11 rounded px-1 text-xs font-medium text-primary underline underline-offset-4">
      この日で学習計画を作る
    </button>} />;
}
