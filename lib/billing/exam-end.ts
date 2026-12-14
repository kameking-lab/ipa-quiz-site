import { dayNumber, type PacePlan } from "@/lib/study-plan/pace";
import type { ExamScheduleSession } from "@/lib/study-plan/schedule";
import { jstDateString } from "@/lib/streak/core";
import { PLAN_OFFER } from "./plan-offer";
import { stripeMinimumYenCharge } from "./subscription/domain";
import { hasRegionalSchedule } from "./paywall-countdown";

export function nextJstDate(date: string): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
}

export function examDateBeforeEnd(endAt: number): string {
  return jstDateString(new Date(endAt * 1000 - 86_400_000));
}

export const examDateLabel = (date: string) => `${Number(date.slice(5, 7))}月${Number(date.slice(8, 10))}日`;

export function billingDateTime(value: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo", year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", hourCycle: "h23",
  }).format(new Date(value));
}

/** Stripe's monthly anchor uses UTC and clamps short months to their last day. */
export function monthlyBoundaryAtOrAfter(anchor: number, at: number) {
  const from = new Date(anchor * 1000);
  const target = new Date(Math.max(anchor + 1, at) * 1000);
  const boundary = (offset: number) => {
    const date = new Date(from);
    const month = target.getUTCMonth() + offset;
    const lastDay = new Date(Date.UTC(target.getUTCFullYear(), month + 1, 0)).getUTCDate();
    date.setUTCFullYear(target.getUTCFullYear(), month, Math.min(from.getUTCDate(), lastDay));
    return date.getTime() / 1000;
  };
  const thisMonth = boundary(0);
  return thisMonth >= target.getTime() / 1000 ? thisMonth : boundary(1);
}

export function fullMonthExamPaymentTerms(amount: number) {
  const price = amount.toLocaleString("ja-JP");
  return `申込時に${price}円（税込）を請求し、以後1か月ごとに${price}円（税込）を請求します。受験日の翌日以降、最初の更新日に自動終了し、その回は請求しません。無料期間はありません。`;
}

/** Number of full paid periods before the cancellation boundary. */
export function fullMonthExamChargeCount(anchor: number, examEnd: number) {
  const start = new Date(anchor * 1000);
  const end = new Date(monthlyBoundaryAtOrAfter(anchor, examEnd) * 1000);
  return (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth();
}

export function examCheckoutWindowEnd(anchor: number, examEnd: number) {
  return Math.min(examEnd, anchor + 23 * 3600);
}

export function trialFirstChargeAt(anchor: number, trialDays: number) {
  return anchor + trialDays * 86_400;
}

/** Quotes share an hourly window so a checkout created from the page has the same bounds. */
export function fullMonthExamQuoteStart(at: number) {
  return Math.floor(at / 3600) * 3600;
}

function fullMonthExamQuoteWindow(at: number, examEnd: number) {
  const start = fullMonthExamQuoteStart(at);
  const expires = start + 2 * 3600;
  const last = expires - 1;
  const day = 86_400;
  const anchors = [start, last];
  // In each UTC day the renewal date is fixed and its time increases with
  // the anchor. The month can change at the exam cutoff's UTC time of day.
  for (let midnight = Math.floor(start / day) * day; midnight <= last; midnight += day) {
    for (const boundary of [midnight, midnight + examEnd % day]) {
      if (boundary > start && boundary <= last) anchors.push(boundary - 1, boundary);
    }
  }
  return { expires, anchors };
}

const localDate = (seconds: number) => jstDateString(new Date(seconds * 1000));

function nextChargeLabel(anchors: number[], trialDays: number, examEnd: number, prorated: boolean, amount: number) {
  const dates: number[] = [];
  let conditional = false;
  for (const anchor of anchors) {
    const next = trialDays ? trialFirstChargeAt(anchor, trialDays) : monthlyBoundaryAtOrAfter(anchor, anchor + 1);
    if (next >= examEnd) continue;
    if (prorated) {
      // Keep the original day of month after a short month. A trial resets the anchor.
      const following = monthlyBoundaryAtOrAfter(trialDays ? next : anchor, next + 1);
      const estimate = amount * (examEnd - next) / (following - next);
      // Only promise a waiver if even rounding up leaves the invoice below the minimum.
      if (Math.ceil(estimate) < stripeMinimumYenCharge) continue;
      if (estimate < stripeMinimumYenCharge) conditional = true;
    }
    dates.push(next);
  }
  if (!dates.length) return "次回請求なし";
  const first = examDateLabel(localDate(Math.min(...dates)));
  const last = examDateLabel(localDate(Math.max(...dates)));
  const date = first === last ? first : `${first}または${last}`;
  if (prorated && (conditional || dates.length < anchors.length))
    return `次回請求日 ${date}（日割り額が${stripeMinimumYenCharge}円以上の場合のみ）`;
  return `次回請求日 ${date}${dates.length < anchors.length ? "または請求なし（決済時刻による）" : ""}`;
}

/** Static Checkout copy must cover all possible completion times before expiry. */
export function nextChargeNotice(at: number, trialDays: number, examEnd?: number, fullMonth = false, amount: number = PLAN_OFFER.priceYen) {
  if (fullMonth && examEnd !== undefined) {
    return nextChargeLabel(fullMonthExamQuoteWindow(at, examEnd).anchors, 0, examEnd, false, amount) + "。";
  }
  const midnight = Date.parse(`${nextJstDate(localDate(at))}T00:00:00+09:00`) / 1000;
  // Monthly Checkout can be reused across midnight. Show conditional dates
  // for completion today and tomorrow without imposing an expiry on Stripe.
  const last = (examEnd === undefined ? at + 86_400 : examCheckoutWindowEnd(at, examEnd)) - 1;
  const label = (start: number, end: number) => {
    // Within each UTC day the amount decreases with time. At 09:00 JST the
    // Stripe anchor can jump, so check both sides as well as the endpoints.
    const utc = (Math.floor(start / 86400) + 1) * 86400;
    const anchors = utc <= end ? [start, utc - 1, utc, end] : [start, end];
    return nextChargeLabel(anchors, trialDays, examEnd ?? Infinity, examEnd !== undefined, amount);
  };
  const today = label(at, Math.min(last, midnight - 1));
  const tomorrow = last >= midnight ? label(midnight, last) : today;
  if (today === tomorrow) return today + "。";
  return `${today}（${examDateLabel(localDate(at))}申込の場合）。${tomorrow}（${examDateLabel(localDate(midnight))}申込の場合）。`;
}

export function fullMonthExamQuote(at: number, examEnd: number) {
  const { expires, anchors } = fullMonthExamQuoteWindow(at, examEnd);
  const counts = anchors.map(anchor => fullMonthExamChargeCount(anchor, examEnd));
  const ends = anchors.map(anchor => monthlyBoundaryAtOrAfter(anchor, examEnd));
  return {
    expires,
    minCount: Math.min(...counts),
    maxCount: Math.max(...counts),
    minEnd: Math.min(...ends),
    maxEnd: Math.max(...ends),
  };
}

const examQuoteAmount = (count: number, amount: number) => `${(count * amount).toLocaleString("ja-JP")}円`;

/** Calendar dates for a fixed quote. Local dates may change within the Checkout window. */
export function fullMonthExamFixedDates(at: number, examEnd: number, amount: number) {
  const { anchors } = fullMonthExamQuoteWindow(at, examEnd);
  const dates = (anchor: number) => {
    const count = fullMonthExamChargeCount(anchor, examEnd);
    const end = monthlyBoundaryAtOrAfter(anchor, examEnd);
    const firstRenewal = count > 1 ? localDate(monthlyBoundaryAtOrAfter(anchor, anchor + 1)) : null;
    // The last paid period starts one UTC month before the cancellation boundary.
    const lastMonth = new Date(end * 1000);
    lastMonth.setUTCDate(1);
    lastMonth.setUTCMonth(lastMonth.getUTCMonth() - 1);
    const lastRenewal = count > 2 ? localDate(monthlyBoundaryAtOrAfter(anchor, lastMonth.getTime() / 1000)) : null;
    return { count, start: localDate(anchor), firstRenewal, lastRenewal, end: localDate(end) };
  };
  const first = dates(anchors[0]);
  const fixed = anchors.slice(1).every(anchor => {
    const other = dates(anchor);
    // For longer schedules, a UTC date change can move an intermediate
    // charge even if both displayed renewal dates are clamped in short months.
    const sameUtcDay = Math.floor(anchor / 86_400) === Math.floor(anchors[0] / 86_400);
    return other.count === first.count && other.start === first.start && other.end === first.end
      && other.firstRenewal === first.firstRenewal && other.lastRenewal === first.lastRenewal
      && (first.count < 4 || sameUtcDay);
  });
  if (!fixed) return null;
  const renewal = !first.firstRenewal ? null : first.lastRenewal
    ? `${examDateLabel(first.firstRenewal)}から${examDateLabel(first.lastRenewal)}まで1か月ごと`
    : examDateLabel(first.firstRenewal);
  return { total: examQuoteAmount(first.count, amount), end: examDateLabel(first.end), renewal };
}

export function fullMonthExamQuoteLabels(at: number, examEnd: number, amount: number) {
  const { expires, minCount, maxCount, minEnd, maxEnd } = fullMonthExamQuote(at, examEnd);
  const earliest = jstDateString(new Date(minEnd * 1000));
  const latest = jstDateString(new Date(maxEnd * 1000));
  const money = (count: number) => examQuoteAmount(count, amount);
  const count = minCount === maxCount ? String(minCount) : `${minCount}〜${maxCount}`;
  const total = minCount === maxCount ? money(minCount) : `${money(minCount).slice(0, -1)}〜${money(maxCount)}`;
  return {
    expires,
    maxCount,
    charges: `${count}回・${total}`,
    ending: earliest === latest ? examDateLabel(earliest) : `${examDateLabel(earliest)}〜${examDateLabel(latest)}`,
  };
}

export function examEndCanBeBooked(endAt: number, now: Date, fullMonth = false) {
  return Number.isSafeInteger(endAt) && endAt * 1000 > now.getTime() + (fullMonth ? 0 : 31 * 60_000);
}

export function firstCheckoutExamDate(now: Date, fullMonth = false) {
  const today = jstDateString(now);
  if (fullMonth) return today;
  const midnight = Date.parse(`${nextJstDate(today)}T00:00:00+09:00`) / 1000;
  return examEndCanBeBooked(midnight, now) ? today : nextJstDate(today);
}

export function examEndTimestamp(date: string, now: Date, fullMonth = false): number | null {
  if (date < firstCheckoutExamDate(now, fullMonth)) return null;
  return memberExamEndTimestamp(date, now);
}

export function memberExamEndTimestamp(date: string, now: Date): number | null {
  if (dayNumber(date) === null || date < jstDateString(now) || date >= "9999-12-31") return null;
  return Date.parse(`${nextJstDate(date)}T00:00:00+09:00`) / 1000;
}

export type ExamDatePlan = Pick<PacePlan, "exam" | "examDate" | "result" | "examDateSource"> & Partial<Pick<PacePlan, "updatedAt">>;
export function datedPlan(plans: readonly ExamDatePlan[], today: string, exam?: string | null) {
  const upcoming = plans.filter(plan => !plan.result && plan.examDate && plan.examDate >= today);
  return upcoming.find(plan => plan.exam === exam) ?? upcoming[0];
}

export function publishedExamSessions(sessions: readonly ExamScheduleSession[], today: string, exam?: string) {
  // Check the original labels before trimming venue suffixes and filtering out past sittings.
  const region = hasRegionalSchedule(exam, sessions) ? { regional: true } : {};
  const finalStage = exam === "denko1" || exam === "denko2";
  const skillsLabel = /技能試験|(?:^|[・\s])技能(?:[（(・\s]|$)/u;
  return sessions.flatMap(session => {
    if (session.scheduleStatus !== "official" || !session.sourceUrl) return [];
    if (finalStage && !skillsLabel.test(session.label)) {
      const sourceUrl = session.sourceUrl;
      return (session.examPhaseWindows ?? []).flatMap((phase, i) => /技能/u.test(phase.label) && phase.start === phase.end && phase.start >= today
        ? [{ ...region, key: `${session.qualificationId}:${session.id}:phase-${i}`, date: phase.start, label: `${session.label} · ${phase.label}`, sourceUrl }]
        : []);
    }
    if (!session.examDate || session.examDate < today || session.examDateEnd && session.examDateEnd !== session.examDate) return [];
    const label = session.label.replace(/\s*[（(・]?\s*試験地指定日(?:[：:\s]|$).*$/u, "").trim();
    return [{ ...region, key: `${session.qualificationId}:${session.id}`, date: session.examDate, label: label || session.label, sourceUrl: session.sourceUrl }];
  }).sort((a, b) => a.date.localeCompare(b.date));
}

export function defaultPublishedExamDate(choices: ReturnType<typeof publishedExamSessions>) {
  const first = choices[0];
  return first && !choices.some(choice => choice.label === first.label && choice.date !== first.date) ? first : undefined;
}
