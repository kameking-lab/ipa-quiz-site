"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "@/components/navigation/IntentLink";
import { trackEvent } from "@/lib/analytics/events";
import { ArrowRight } from "lucide-react";
import type { HomeDirectoryItem } from "@/lib/home/home-directory";
import type { PacePlan } from "@/lib/study-plan/pace";
import { nextDatedSession, nextQualificationKeys, tsuginoQualificationHref } from "@/lib/study-plan/next-qualification";
import { qualificationIdsForExam, type ExamSchedule, type ExamScheduleSession } from "@/lib/study-plan/schedule";
import { examLabel } from "@/lib/utils";

async function fetchSchedule(exam: string, signal: AbortSignal): Promise<ExamSchedule | null> {
  try {
    const response = await fetch("/api/exam-schedule/" + encodeURIComponent(exam), { signal });
    return response.ok ? await response.json() : null;
  } catch { return null; }
}

export function PostExamQualifications({ plan, items, today, onRetry }: {
  plan: PacePlan; items: readonly HomeDirectoryItem[]; today: string; onRetry(session?: ExamScheduleSession): void;
}) {
  const exam = plan.exam;
  const retry = plan.result === "failed" || plan.result === "absent";
  const [schedules, setSchedules] = useState<Record<string, ExamSchedule>>({});
  const [loaded, setLoaded] = useState(false);
  const { priority, nearby } = useMemo(() => nextQualificationKeys(exam), [exam]);
  const hasQuestions = (key: string) => items.some(item => item.key === key && item.questionCount > 0);
  const preferred = priority.find(hasQuestions);
  useEffect(() => {
    const controller = new AbortController();
    const keys = [
      ...(retry && qualificationIdsForExam(exam).length ? [exam] : []),
      ...(preferred ? [preferred] : [...priority, ...nearby]),
    ];
    void (async () => {
      for (const key of keys) {
        if (controller.signal.aborted) return;
        const schedule = await fetchSchedule(key, controller.signal);
        if (!controller.signal.aborted && schedule) setSchedules(current => ({ ...current, [key]: schedule }));
        if (key !== keys.at(-1)) await new Promise(resolve => window.setTimeout(resolve, 1000));
      }
      if (!controller.signal.aborted) setLoaded(true);
    })();
    return () => controller.abort();
  }, [exam, retry, preferred, priority, nearby]);

  const upcoming = (key: string) => {
    const schedule = schedules[key];
    return schedule?.source === "tsugino" ? nextDatedSession(schedule.sessions, today) : undefined;
  };
  const dated = nearby.flatMap(key => {
    const session = upcoming(key);
    return session ? [{ key, session }] : [];
  }).sort((a, b) => a.session.examDate!.localeCompare(b.session.examDate!));
  const nextExam = preferred ?? dated.find(({ key }) => hasQuestions(key))?.key ?? priority[0] ?? dated[0]?.key;
  const item = items.find(row => row.key === nextExam);
  const session = nextExam ? upcoming(nextExam) : undefined;
  const retrySession = upcoming(exam);
  return <div className="mt-3 border-t border-hairline pt-3">
    {retry && <button type="button" className="study-primary mb-3" aria-haspopup="dialog"
      onClick={() => onRetry(retrySession)}>
      {retrySession ? "次回日程で計画を作り直す" : "同じ資格で計画を作り直す"}
      <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
    </button>}
    {plan.result === "passed" && <h2 className="mb-2 text-xl font-bold">合格おめでとう！</h2>}
    {nextExam ? <section aria-label="次に取る資格">
      <h2 className="font-bold">{plan.result === "absent" || plan.examDateSource === "estimated" || plan.examDateSource === "tentative"
        ? "次に取る資格" : "試験おつかれさまでした。次はこの資格"}</h2>
      <p className="mt-1 font-medium">{item?.name ?? examLabel(nextExam)}{session?.examDate && <time
        className="ml-2 text-xs p3-scene-muted"
        dateTime={session.datePrecision === "month" ? session.examDate.slice(0, 7) : session.examDate}>
        {session.datePrecision === "month" ? session.examDate.slice(0, 7) : session.examDate}
      </time>}</p>
      <div className="flex flex-wrap gap-x-4">
        {item && item.questionCount > 0 && <Link href={item.href} className={plan.result === "passed" ? "study-primary mt-1" : "study-link"}
          onClick={() => trackEvent({ name: "post_exam_qualification_click", exam, nextExam, placement: "home_plan" })}>
          過去問AIで解く
          {plan.result === "passed" && <ArrowRight aria-hidden="true" className="size-5 shrink-0" />}
        </Link>}
        <a href={tsuginoQualificationHref(session?.qualificationId ?? qualificationIdsForExam(nextExam)[0], "next")} className="study-link">試験日・申込を見る</a>
      </div>
    </section> : (loaded || nearby.length === 0) &&
      <a href={tsuginoQualificationHref(null, "next")} className="study-link">次の資格をさがす</a>}
  </div>;
}
