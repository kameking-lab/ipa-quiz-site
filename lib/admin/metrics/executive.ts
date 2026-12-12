import { prisma } from "@/lib/db/prisma";
import { jstDay } from "@/lib/billing/domain";
import { queryPostHog } from "@/lib/admin/funnel/posthog";
import { DAY_MS, readGuestPracticeLimits, readStripeMetrics, type StripeMetric } from "./executive-kv";

export const RETENTION_OFFSETS = [1, 7, 30] as const;
type Offset = typeof RETENTION_OFFSETS[number];
interface RetentionRow {
  day: string;
  offset: Offset;
  cohort: number;
  returned: number | null;
}
interface AppleRow {
  day: string;
  trials: number;
  pricedNotifications: number;
  otherNotifications: number;
  priceJPY: number;
}

export function previousDay(day: string, offset: number) {
  return jstDay(new Date(Date.parse(`${day}T00:00:00+09:00`) - offset * DAY_MS));
}

async function readAccountPracticeLimits(days: string[]) {
  const source = process.env.BILLING_SOURCE_INSTANCE;
  if (!source) return null;
  const rows = await prisma.$queryRaw<{ day: string; accounts: number }[]>`
    SELECT requested.day, COUNT(*)::integer AS accounts
    FROM billing_subscription_account AS account
    CROSS JOIN jsonb_array_elements_text(${JSON.stringify(days)}::jsonb) AS requested(day)
    WHERE account.mode = 'stripe-live' AND account.source_instance = ${source}
      AND jsonb_array_length(account.payload->'grants'->requested.day) >= 10
    GROUP BY requested.day`;
  return new Map(rows.map(row => [row.day, row.accounts]));
}

async function readRetention(days: string[], through: string): Promise<RetentionRow[]> {
  return prisma.$queryRaw<RetentionRow[]>`
    WITH requested AS (
      SELECT value::date AS day FROM jsonb_array_elements_text(${JSON.stringify(days)}::jsonb)
    ), first_answers AS (
      SELECT "userId", (MIN("answeredAt") + interval '9 hours')::date AS day
      FROM "StudyRecord"
      WHERE "answeredAt" < ((SELECT MAX(day) FROM requested) + interval '15 hours')
      GROUP BY "userId"
    )
    SELECT to_char(requested.day, 'YYYY-MM-DD') AS day, offsets.days AS "offset",
      COUNT(first_answers."userId")::integer AS cohort,
      CASE WHEN requested.day + offsets.days <= ${through}::date THEN (
        COUNT(*) FILTER (WHERE EXISTS (
          SELECT 1 FROM "StudyRecord" AS answer
          WHERE answer."userId" = first_answers."userId"
            AND answer."answeredAt" >= (requested.day + offsets.days)::timestamp - interval '9 hours'
            AND answer."answeredAt" < (requested.day + offsets.days)::timestamp + interval '15 hours'
        ))
      )::integer END AS returned
    FROM requested
    CROSS JOIN (VALUES (1), (7), (30)) AS offsets(days)
    LEFT JOIN first_answers USING (day)
    GROUP BY requested.day, offsets.days
    ORDER BY requested.day, offsets.days`;
}

async function readWebRetention(days: string[], through: string): Promise<RetentionRow[] | null> {
  if (!days.length || ![...days, through].every(day => /^\d{4}-\d{2}-\d{2}$/.test(day))) return null;
  const ordered = [...days].sort();
  const from = ordered[0];
  const lastReturn = previousDay(ordered[ordered.length - 1], -RETENTION_OFFSETS[RETENTION_OFFSETS.length - 1]);
  const end = previousDay(through < lastReturn ? through : lastReturn, -1);
  const day = "toDate(toTimeZone(timestamp, 'Asia/Tokyo'))";
  const groups = days.map(day => `'${day}'`).join(", ");
  const results = (await queryPostHog(`
    SELECT toString(first_visit), count(),
      ${RETENTION_OFFSETS.map(offset => `countIf(has(visit_days, addDays(first_visit, ${offset})))`).join(",\n      ")}
    FROM (
      SELECT min(${day}) AS first_visit,
        groupUniqArrayIf(${day}, ${day} >= toDate('${from}')) AS visit_days
      FROM events
      WHERE event = 'page_view' AND distinct_id != ''
        AND properties.$host IN ('kakomon-ai.jp', 'www.kakomon-ai.jp')
        AND timestamp < toDateTime('${end} 00:00:00', 'Asia/Tokyo')
      GROUP BY distinct_id
      HAVING toString(first_visit) IN (${groups})
    )
    GROUP BY first_visit
  `, 15_000))?.results;
  if (!Array.isArray(results)) return null;
  const byDay = new Map<string, number[]>();
  for (const row of results) {
    if (!Array.isArray(row) || row.length !== 2 + RETENTION_OFFSETS.length) return null;
    const observedDay = row[0];
    if (typeof observedDay !== "string" || !days.includes(observedDay) || byDay.has(observedDay)) return null;
    const counts = row.slice(1).map(value => typeof value === "number" || typeof value === "string" && /^\d+$/.test(value) ? Number(value) : NaN);
    if (!counts.every(value => Number.isSafeInteger(value) && value >= 0 && value <= counts[0])) return null;
    byDay.set(observedDay, counts);
  }
  return days.flatMap(day => {
    const counts = byDay.get(day);
    return RETENTION_OFFSETS.map((offset, i) => ({
      day, offset, cohort: counts?.[0] ?? 0,
      returned: previousDay(day, -offset) > through ? null : counts?.[i + 1] ?? 0,
    }));
  });
}

async function readApple(from: string, to: string): Promise<AppleRow[]> {
  const rows = await prisma.$queryRaw<{
    day: string; trials: number; pricedNotifications: number; otherNotifications: number; milliJPY: bigint;
  }[]>`
    WITH notifications AS (
      SELECT (purchase_date AT TIME ZONE 'Asia/Tokyo')::date AS day, currency, price, is_trial,
        (notification_type = 'SUBSCRIBED' AND is_trial) AS trial_start
      FROM appstore_notification
      WHERE environment = 'Production' AND bundle_id = 'jp.kakomon-ai.app'
        AND purchase_date >= (${from}::date::timestamp AT TIME ZONE 'Asia/Tokyo')
        AND purchase_date < ((${to}::date + 1)::timestamp AT TIME ZONE 'Asia/Tokyo')
        AND (
          (notification_type = 'SUBSCRIBED' AND subtype IN ('INITIAL_BUY', 'RESUBSCRIBE') AND transaction_reason = 'PURCHASE')
          OR (notification_type = 'DID_RENEW' AND transaction_reason = 'RENEWAL' AND NOT is_trial)
        )
    )
    SELECT to_char(day, 'YYYY-MM-DD') AS day,
      COUNT(*) FILTER (WHERE trial_start)::integer AS trials,
      COUNT(*) FILTER (WHERE NOT is_trial AND currency = 'JPY' AND price > 0)::integer AS "pricedNotifications",
      COUNT(*) FILTER (WHERE NOT is_trial AND (currency IS DISTINCT FROM 'JPY' OR price IS NULL OR price <= 0))::integer AS "otherNotifications",
      COALESCE(SUM(price) FILTER (WHERE NOT is_trial AND currency = 'JPY' AND price > 0), 0)::bigint AS "milliJPY"
    FROM notifications GROUP BY day ORDER BY day`;
  return rows.map(({ milliJPY, ...row }) => ({ ...row, priceJPY: Number(milliJPY) / 1000 }));
}

function aggregateStripe(metrics: StripeMetric[]) {
  const groups = new Map<string, { qualification: string; payments: number; grossJPY: number; trials: number }>();
  for (const { qualification, kind, amount } of metrics) {
    const row = groups.get(qualification) ?? { qualification, payments: 0, grossJPY: 0, trials: 0 };
    if (kind === "trial") row.trials++;
    else {
      row.payments++;
      row.grossJPY += amount;
    }
    groups.set(qualification, row);
  }
  return [...groups.values()].sort((a, b) => a.qualification.localeCompare(b.qualification));
}

async function optionalDatabase<T>(query: () => Promise<T>): Promise<T | null> {
  if (!process.env.DATABASE_URL) return null;
  try {
    return await query();
  } catch {
    return null;
  }
}

/** Reads completed JST days from independent sources. */
export async function readExecutiveMetrics(days: string[], cohorts: string[], lastCompletedDay: string) {
  const [guest, accounts, retention, webRetention, stripe, apple] = await Promise.all([
    readGuestPracticeLimits(days), optionalDatabase(() => readAccountPracticeLimits(days)),
    optionalDatabase(() => readRetention(cohorts, lastCompletedDay)),
    readWebRetention(cohorts, lastCompletedDay),
    readStripeMetrics(days), optionalDatabase(() => readApple(days[0], days[days.length - 1])),
  ]);
  const appleByDay = new Map(apple?.map(row => [row.day, row]));
  return {
    sources: { guest: guest !== null, accounts: accounts !== null, retention: retention !== null, webRetention: webRetention !== null, stripe: stripe !== null, appStore: apple !== null },
    practice: days.map(day => ({ day, guest: guest?.get(day)?.cookie ?? null, device: guest?.get(day)?.device ?? null, accounts: accounts ? accounts.get(day) ?? 0 : null })),
    retention: retention ?? [],
    webRetention: webRetention ?? [],
    stripe: days.map(day => ({ day, qualifications: aggregateStripe(stripe?.get(day) ?? []) })),
    appStore: days.map(day => ({ day, observations: appleByDay.get(day) ?? null })),
  };
}

export function readScheduledExecutiveMetrics(now = Date.now()) {
  const day = jstDay(new Date(now - DAY_MS));
  const cohorts = RETENTION_OFFSETS.map(offset => previousDay(day, offset));
  return readExecutiveMetrics([day], cohorts, day).then(report => formatExecutiveMetrics(report, cohorts.toReversed()));
}

const unavailable = "取得不可";
const noObservation = "未記録";

function table(headers: string[], rows: (string | number)[][]) {
  return [headers, headers.map(() => "---"), ...rows].map(row => `| ${row.join(" | ")} |`).join("\n");
}

function retentionTable(rows: RetentionRow[], cohorts: string[], firstDay: string, unit: string) {
  const byCohort = new Map(rows.map(row => [`${row.day}:${row.offset}`, row]));
  return table([firstDay, unit, "1日後", "7日後", "30日後"], cohorts.map(day => {
    const cohort = byCohort.get(`${day}:1`)?.cohort;
    return [day, cohort ?? unavailable, ...RETENTION_OFFSETS.map(offset => {
      const row = byCohort.get(`${day}:${offset}`);
      if (!row) return unavailable;
      if (!row.cohort) return "対象なし";
      if (row.returned === null) return "観測待ち";
      return `${(100 * row.returned / row.cohort).toFixed(1)}%（${row.returned}/${row.cohort}）`;
    })];
  }));
}

export function formatExecutiveMetrics(report: Awaited<ReturnType<typeof readExecutiveMetrics>>, cohorts: string[]) {
  const days = report.practice.map(row => row.day);
  const range = days.length === 1 ? days[0] : `${days[0]}〜${days[days.length - 1]}`;
  const lines = [`# 日次経営指標（JST、${range}）`, "## 無料10問の到達"];
  const missingGuest = report.sources.guest ? noObservation : unavailable;
  lines.push(table(["日付", "ゲスト Cookie 単独", "ネットワーク・端末種別の共有枠", "ログインアカウント"],
    report.practice.map(({ day, guest, device, accounts }) =>
      [day, guest ?? missingGuest, device ?? missingGuest, accounts ?? unavailable])));
  lines.push("## Web 初回閲覧からの再訪率（PostHog）");
  lines.push(retentionTable(report.webRetention, cohorts, "初回閲覧日", "対象ブラウザー数"));
  lines.push("## 初回同期回答からの継続率");
  lines.push(retentionTable(report.retention, cohorts, "初回回答日", "対象アカウント数"));
  lines.push("## Stripe 月額の資格別売上");
  lines.push(table(["日付", "申込元の資格", "支払済み請求数", "総額（円）", "試用開始数"],
    report.stripe.flatMap<(string | number)[]>(({ day, qualifications }) => {
      if (!qualifications.length) return [[day, report.sources.stripe ? noObservation : unavailable, "—", "—", "—"]];
      return qualifications.map(row => [day, row.qualification === "unknown" ? "資格不明" : row.qualification, row.payments, row.grossJPY, row.trials]);
    })));
  lines.push("## App Store 通知の観測値（資格不明）");
  lines.push(table(["日付", "円建て有償通知数", "記録価格合計（円）", "その他の有償候補通知数", "試用開始通知数"],
    report.appStore.map(({ day, observations }) => {
      const missing = report.sources.appStore ? noObservation : unavailable;
      return [day, observations?.pricedNotifications ?? missing, observations?.priceJPY ?? missing,
        observations?.otherNotifications ?? missing, observations?.trials ?? missing];
    })));
  return lines.join("\n\n");
}
