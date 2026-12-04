import "server-only";
import { prisma } from "@/lib/db/prisma";
import { BillingError } from "../domain";
import type { SqlSession } from "../postgres-store";
import { monthlyConfig } from "./config";
import { MonthlyService } from "./service";
import { PostgresMonthlyStore } from "./store";
import { StripeMonthlyProvider } from "./stripe";
import { auditDuplicatePurchases } from "../duplicate-purchase-runtime";
import { notifyOpsOnce } from "@/lib/notify/ops-alert";

export function monthlyRuntime(requireSales = false, deadline?: AbortSignal) {
  const config = monthlyConfig();
  if (!process.env.DATABASE_URL || requireSales && !config.enabled) throw new BillingError("billing_unavailable", 503);
  const session = (client: Pick<typeof prisma, "$queryRawUnsafe">): SqlSession => ({ query: (sql, values) => client.$queryRawUnsafe(sql, ...values) });
  const store = new PostgresMonthlyStore({ ...session(prisma),
    transaction: fn => prisma.$transaction(tx => fn(session(tx)), { maxWait: 5000, timeout: 60000 }),
  }, config.sourceInstance);
  const key = (config.mode === "stripe-live" ? process.env.BILLING_STRIPE_LIVE_SECRET_KEY : process.env.BILLING_STRIPE_TEST_SECRET_KEY) ?? "";
  const service = new MonthlyService(store, config, undefined, auditDuplicatePurchases, (orderId, invoiceId, outstanding) => {
    const remaining = outstanding ? [outstanding.card && `カード返金 残り${outstanding.card}円`,
      outstanding.balance && `顧客残高への戻し 残り${outstanding.balance}円`].filter(Boolean).join("、")
      : "カードへの返金と顧客残高の補償状況を確認してください";
    const balanceTag = outstanding?.balance ? `。残高調整のメタデータに exam_overcharge_invoice=${invoiceId}、source_instance=${config.sourceInstance} を設定してください` : "";
    return notifyOpsOnce({
      key: `billing:exam-charge:${config.mode}:${invoiceId}:${outstanding?.card}:${outstanding?.balance}`,
      text: `[過去問AI] 自動終了後の請求（${config.mode}）。${remaining}${balanceTag}。注文 ${orderId} / <https://dashboard.stripe.com/${config.mode === "stripe-test" ? "test/" : ""}invoices/${encodeURIComponent(invoiceId)}|請求書 ${invoiceId}>`,
    });
  }, (orderId, reason) => notifyOpsOnce({
    key: `billing:purchase-review:${config.mode}:${orderId}:${reason}`,
    text: reason === "exam_end"
      ? `[過去問AI] 試験日終了の予約・更新請求の照合を確認してください（${config.mode}）。注文 ${orderId}`
      : `[過去問AI] 再申込に影響する請求を確認してください（${config.mode}）。注文 ${orderId} / ${reason}`,
  }));
  return { config, store, service, provider: new StripeMonthlyProvider(config, key, fetch, deadline) };
}
