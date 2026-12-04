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
import type { PurchaseReviewReason } from "./domain";

const purchaseReviewMessages: Record<PurchaseReviewReason, string> = {
  exam_end: "試験日終了の予約・更新請求の照合を確認してください",
  exam_writeoff: "再申込に影響する最終請求を確認してください",
  customer_balance: "再申込に影響する顧客残高を確認してください",
  dispute_prevented: "Stripeで不審請求の申立てが防止されました。入金と利用権を維持しています",
  trial_card_fingerprint: "試用のカード指紋を取得できません。利用を有効にし、照合を再試行します",
  trial_card_claim: "試用のカード使用履歴を確定できません。利用を有効にし、照合を再試行します",
  trial_card_duplicate: "試用の再照合で同じカードの使用履歴が見つかりました。元の請求予定を維持しています",
  trial_card_unresolved: "試用のカード照合が期限までに完了しませんでした",
};

export function monthlyRuntime(requireSales = false, deadline?: AbortSignal) {
  const config = monthlyConfig();
  if (!process.env.DATABASE_URL || requireSales && !config.enabled) throw new BillingError("billing_unavailable", 503);
  const session = (client: Pick<typeof prisma, "$queryRawUnsafe">): SqlSession => ({ query: (sql, values) => client.$queryRawUnsafe(sql, ...values) });
  const store = new PostgresMonthlyStore({ ...session(prisma),
    transaction: fn => prisma.$transaction(tx => fn(session(tx)), { maxWait: 5000, timeout: 60000 }),
  }, config.sourceInstance);
  const key = (config.mode === "stripe-live" ? process.env.BILLING_STRIPE_LIVE_SECRET_KEY : process.env.BILLING_STRIPE_TEST_SECRET_KEY) ?? "";
  const service = new MonthlyService(store, config, undefined, auditDuplicatePurchases, (orderId, invoiceId, outstanding, reopenCount) => {
    const remaining = outstanding ? [outstanding.card && `カード返金 残り${outstanding.card}円`,
      outstanding.balance && `顧客残高への戻し 残り${outstanding.balance}円`].filter(Boolean).join("、")
      : "カードへの返金と顧客残高の補償状況を確認してください";
    const balanceTag = outstanding?.balance ? `。残高調整のメタデータに exam_overcharge_invoice=${invoiceId}、source_instance=${config.sourceInstance} を設定してください` : "";
    return notifyOpsOnce({
      key: `billing:exam-charge:${config.mode}:${invoiceId}:${outstanding?.card}:${outstanding?.balance}${reopenCount ? `:reopened:${reopenCount}` : ""}`,
      text: `[過去問AI] 自動終了後の請求（${config.mode}）。${remaining}${balanceTag}。注文 ${orderId} / <https://dashboard.stripe.com/${config.mode === "stripe-test" ? "test/" : ""}invoices/${encodeURIComponent(invoiceId)}|請求書 ${invoiceId}>`,
    });
  }, (orderId, reason, disputeId) => notifyOpsOnce({
    key: `billing:purchase-review:${config.mode}:${orderId}:${reason}${disputeId ? `:${disputeId}` : ""}`,
    text: `[過去問AI] ${purchaseReviewMessages[reason]}（${config.mode}）。注文 ${orderId}${disputeId ? ` / 申立て ${disputeId}` : ""}`,
  }));
  return { config, store, service, provider: new StripeMonthlyProvider(config, key, fetch, deadline) };
}
