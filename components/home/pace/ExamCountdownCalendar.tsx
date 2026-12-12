import type { HomeCalendar } from "@/lib/study-plan/home";
import type { ExamDateSource } from "@/lib/study-plan/pace";
import styles from "./HomePace.module.css";

const labels = {
  start: "申込開始まで",
  deadline: "申込締切まで",
  exam: "試験まで",
};

const weekday = new Intl.DateTimeFormat("ja-JP", { weekday: "short", timeZone: "UTC" });

export function CountdownDate({ date, qualifier }: { date: string; qualifier?: string }) {
  const [, month, day] = date.split("-");
  return <>
    <time dateTime={date}>{Number(month)}/{Number(day)}（{weekday.format(new Date(`${date}T00:00:00Z`))}）</time>
    {qualifier && <small className={styles.calendarEstimate}>{qualifier}</small>}
  </>;
}

export function countdownQualifier(source?: ExamDateSource, basisYear?: number) {
  if (source === "tentative") return "（予定）";
  if (source === "estimated" || basisYear !== undefined) return "（見込み）";
}

export const weekdayLabels = ["日", "月", "火", "水", "木", "金", "土"];

function CalendarCard({ target }: { target: HomeCalendar["primary"] }) {
  const source = target.kind === "exam" ? target.examDateSource : undefined;
  const examToday = target.kind === "exam" && target.days === 0 && source !== "estimated";
  return <div className={styles.calendarPaper} data-countdown={target.kind}>
    <span className={styles.calendarBinding} aria-hidden="true" />
    <h2 className={styles.calendarHeading}>
      {examToday ? <span className={styles.calendarToday}>{source === "tentative" ? "今日が試験予定日" : "今日が受験日"}</span> : <>
        <span className={styles.calendarLabel}>{labels[target.kind]}{countdownQualifier(source, target.basisYear)}</span>
        <span className={styles.calendarCount}>あと <strong>{target.days}</strong> 日</span>
      </>}
    </h2>
    <p className={styles.calendarPrimaryDate}><CountdownDate date={target.date} /></p>
  </div>;
}

const weekdayLong = new Intl.DateTimeFormat("ja-JP", { weekday: "long", timeZone: "UTC" });

const initializeTodayCalendar = `(() => {
  const calendar = document.currentScript.parentElement;
  const today = new Date(Date.now() + 9 * 3600000);
  const weekday = today.getUTCDay();
  const time = calendar.querySelector('time');
  calendar.dataset.weekday = weekday === 0 ? 'sunday' : weekday === 6 ? 'saturday' : '';
  time.dateTime = today.toISOString().slice(0, 10);
  time.children[0].textContent = (today.getUTCMonth() + 1) + '月';
  time.children[1].textContent = today.getUTCDate();
  time.children[2].textContent = new Intl.DateTimeFormat('ja-JP', { weekday: 'long', timeZone: 'UTC' }).format(today);
})();`;

/** A tear-off page for today, shown whenever there is no countdown to show. */
export function TodayCalendar({ date, compact = false, className = "", initializeOnDevice = false }: {
  date: string; compact?: boolean; className?: string; initializeOnDevice?: boolean;
}) {
  const [, month, day] = date.split("-").map(Number);
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return <div className={`${styles.calendarPaper} ${compact ? styles.todayCompact : ""} ${className}`} data-countdown="today"
    data-weekday={weekday === 0 ? "sunday" : weekday === 6 ? "saturday" : ""} data-home-today-calendar suppressHydrationWarning={initializeOnDevice}>
    <span className={styles.calendarBinding} aria-hidden="true" />
    <p className={styles.todayDate}>
      <time dateTime={date} suppressHydrationWarning={initializeOnDevice}>
        <span className={styles.calendarLabel} suppressHydrationWarning={initializeOnDevice}>{`${month}月`}</span>
        <span className={styles.todayDay} suppressHydrationWarning={initializeOnDevice}>{day}</span>
        <span className={styles.todayWeekday} suppressHydrationWarning={initializeOnDevice}>{weekdayLong.format(new Date(`${date}T00:00:00Z`))}</span>
      </time>
    </p>
    {initializeOnDevice && <script dangerouslySetInnerHTML={{ __html: initializeTodayCalendar }} />}
  </div>;
}

export function ExamCountdownCalendar({ primary, secondary }: HomeCalendar) {
  const secondCard = secondary?.kind === "exam" ? secondary : null;
  return <div className={styles.calendar} data-home-calendar>
    <div className={styles.calendarCards}>
      <CalendarCard target={primary} />
      {secondCard && <CalendarCard target={secondCard} />}
    </div>
    {secondary?.kind === "registered" && <p className={styles.calendarSecondaryDate}>申込済み</p>}
    {secondary?.kind === "deadline" && <p className={styles.calendarSecondaryDate}>
      <span>申込締切</span> <CountdownDate date={secondary.date} qualifier={countdownQualifier(undefined, secondary.basisYear)} />
    </p>}
  </div>;
}
