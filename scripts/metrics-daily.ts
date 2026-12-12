import { parseArgs } from "node:util";
import { prisma } from "@/lib/db/prisma";
import { jstDay } from "@/lib/billing/domain";
import { DAY_MS } from "@/lib/admin/metrics/executive-kv";
import { formatExecutiveMetrics, previousDay, readExecutiveMetrics } from "@/lib/admin/metrics/executive";

function readOptions() {
  try {
    return parseArgs({ options: {
      days: { type: "string", default: "31" },
      to: { type: "string" },
      help: { type: "boolean" },
    } }).values;
  } catch {
    return null;
  }
}

async function main() {
  const options = readOptions();
  if (!options) {
    console.error("引数を読み取れませんでした。pnpm metrics:daily --help を参照してください。");
    process.exitCode = 1;
    return;
  }
  if (options.help) {
    console.log("pnpm metrics:daily [--days 1〜90] [--to YYYY-MM-DD]\n既定は昨日までの31日間（日本時間）。");
    return;
  }
  const lastCompletedDay = jstDay(new Date(Date.now() - DAY_MS));
  const to = options.to ?? lastCompletedDay;
  const at = Date.parse(`${to}T00:00:00+09:00`);
  const length = Number(options.days);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(to) || !Number.isFinite(at) || jstDay(new Date(at)) !== to || to > lastCompletedDay ||
      !/^[1-9]\d?$/.test(options.days) || length > 90) {
    console.error("日本時間の昨日以前の日付と、1〜90日の期間を指定してください。");
    process.exitCode = 1;
    return;
  }
  const days = Array.from({ length }, (_, i) => previousDay(to, length - 1 - i));
  const report = await readExecutiveMetrics(days, days, lastCompletedDay);
  console.log(formatExecutiveMetrics(report, days));
  if (Object.values(report.sources).some(available => !available)) process.exitCode = 1;
}

main().catch(() => {
  console.error("日次集計に失敗しました。対象期間と接続設定を確認してください。");
  process.exitCode = 1;
}).finally(async () => {
  if (process.env.DATABASE_URL) await prisma.$disconnect();
});
