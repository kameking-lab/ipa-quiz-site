import { dayNumber } from "@/lib/study-plan/pace";

const weekday = new Intl.DateTimeFormat("ja-JP", { weekday: "short", timeZone: "UTC" });

function dateLabel(date: string, prefix: string, showWeekday: boolean) {
  const [year, month, day] = date.split("-");
  const formatted = (prefix.length < 4 ? `${Number(year)}年` : "")
    + (month && prefix.length < 7 ? `${Number(month)}月` : "")
    + (day ? `${Number(day)}日` : "");
  const calendarDay = dayNumber(date);
  return showWeekday && calendarDay !== null ? `${formatted}（${weekday.format(calendarDay * 86_400_000)}）` : formatted;
}

export function ScheduleDates({ start, end, alternative = false }: { start: string; end?: string | null; alternative?: boolean }) {
  if (!end || end === start) return <time className="whitespace-nowrap" dateTime={start}>{dateLabel(start, "", true)}</time>;
  const prefix = start.slice(0, 7) === end.slice(0, 7) && end.length > 7 ? end.slice(0, 7)
    : start.slice(0, 4) === end.slice(0, 4) && end.length > 4 ? end.slice(0, 4) : "";
  return <>
    <time className="whitespace-nowrap" dateTime={start}>{dateLabel(start, "", alternative)}</time>
    {alternative ? "または" : "〜"}
    <time className="whitespace-nowrap" dateTime={end}>{dateLabel(end, prefix, alternative)}</time>
  </>;
}
