import "server-only";
import { prisma } from "@/lib/db/prisma";
import type { Account } from "@/lib/billing/subscription/domain";
import { monthlyConfig } from "@/lib/billing/subscription/config";
import { checkoutBillingStats, trialStats } from "@/lib/billing/subscription/trial-stats";

async function load() {
  if (!process.env.DATABASE_URL) return null;
  try {
    const c = monthlyConfig();
    const rows = await prisma.$queryRawUnsafe<{ payload: Account }[]>(
      "SELECT payload FROM billing_subscription_account WHERE source_instance=$1 AND mode=$2", c.sourceInstance, c.mode);
    const accounts = rows.map(r => r.payload);
    return { trials: trialStats(accounts), checkout: checkoutBillingStats(accounts) };
  } catch {
    return null;
  }
}

export async function TrialSummary() {
  const summary = await load();
  if (!summary) return <section role="status" className="mb-6 rounded-xl border border-amber-300 p-5"><h2 className="font-semibold">Web申込の集計は未取得です</h2><p className="mt-2 text-sm">課金データベースの接続設定を確認してください。</p></section>;
  const { trials: s, checkout } = summary;
  const cards = [
    ["決済画面を開いた", s.offered],
    ["無料期間を開始", s.started],
    ["無料期間中", s.trialing],
    ["無料期間中に解約", s.canceledInTrial],
    ["1か月目を支払い", s.converted],
    ["使用済みカードで即課金", s.revoked],
  ] as const;
  const plans = [["試験日で自動終了", checkout.exam], ["毎月更新", checkout.monthly]] as const;
  return <><section className="mb-8 space-y-3" aria-label="Web申込の集計">
    <h2 className="text-lg font-semibold">Web申込と申込時の請求（累計）</h2>
    <div className="overflow-x-auto"><table className="w-full text-left text-sm">
      <thead><tr>{["申込の種類", "決済画面を作成", "申込時に請求あり", "申込時は請求なし", "未確認"].map(label => <th key={label} scope="col" className="p-2">{label}</th>)}</tr></thead>
      <tbody>{plans.map(([label, counts]) => <tr key={label} className="border-t"><th scope="row" className="p-2 font-medium">{label}</th>
        {[counts.checkout, counts.charged, counts.noCharge, counts.unknown].map((count, index) => <td key={index} className="p-2 tabular-nums">{count.toLocaleString("ja-JP")}</td>)}
      </tr>)}</tbody>
    </table></div>
    <p className="text-sm text-muted-foreground">未確認には決済を完了していない申込と、申込時の請求記録がない過去の契約を含みます。</p>
  </section><section className="mb-8 space-y-3" aria-label="初回無料期間の集計">
    <div><h2 className="text-lg font-semibold">初回7日間無料（Web・開始以降の累計）</h2><p className="mt-1 text-sm text-muted-foreground">課金データベースの契約記録から数えた件数です。個人を特定する情報は表示しません。</p></div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{cards.map(([label, value]) => <div key={label} className="rounded-xl border p-4"><p className="text-sm">{label}</p><p className="mt-1 text-2xl font-bold tabular-nums">{value.toLocaleString("ja-JP")}</p></div>)}</div>
  </section></>;
}
