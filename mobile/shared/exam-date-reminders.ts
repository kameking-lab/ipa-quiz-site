import { todayJst, type CalendarDraft } from "./qualification-schedules";

const DAY_MS = 86_400_000;
const FIRST_ID = 12100;
const MAX_REMINDERS = 12;
export const EXAM_DATE_REMINDER_KIND = "exam-date";
export type ExamDateEvent = Pick<CalendarDraft, "kind" | "id" | "qualificationId" | "title" | "startDay" | "validUntil">;

export function isExamDateReminderId(id: number) {
  return Number.isInteger(id) && id >= FIRST_ID && id < FIRST_ID + MAX_REMINDERS;
}

export function examDateNotifications(events: readonly ExamDateEvent[], now: Date) {
  const today = todayJst(now);
  const unique = new Map<string, { title: string; body: string; schedule: { at: Date; repeats: false }; extra: { kind: typeof EXAM_DATE_REMINDER_KIND } }>();
  for (const event of events) {
    if (event.validUntil < today) continue;
    for (const offset of event.kind === "exam" ? [1] : [3, 1]) {
      const at = new Date(Date.parse(event.startDay + "T09:00:00+09:00") - offset * DAY_MS);
      if (!Number.isFinite(at.getTime()) || at <= now) continue;
      const body = event.kind === "exam" ? "明日は試験日です。" : offset === 3 ? "申込締切まであと3日です。" : "明日は申込締切です。";
      unique.set([at.getTime(), event.kind, event.title].join("|"), {
        title: event.title, body, schedule: { at, repeats: false }, extra: { kind: EXAM_DATE_REMINDER_KIND },
      });
    }
  }
  return [...unique.values()].sort((a, b) => a.schedule.at.getTime() - b.schedule.at.getTime() || a.title.localeCompare(b.title, "ja"))
    .slice(0, MAX_REMINDERS).map((item, index) => ({ ...item, id: FIRST_ID + index }));
}
