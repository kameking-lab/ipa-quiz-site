"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "@/components/navigation/IntentLink";
import { PRICE_PAGE_LINK } from "@/lib/billing/price-page-link";
import { QuizResumeLinks } from "./QuizResumeLinks";
import { ManageSubscriptionButton } from "./ManageSubscriptionButton";
import { posthogCapture } from "@/lib/posthog";
import { markPaidReviewReturn, readQuizReturn, safeQuizReturn, takeLimitReturn } from "@/lib/billing/quiz-return";
import { sendFunnelEvent } from "@/lib/billing/funnel-client";
import { purchaseJourney } from "@/lib/billing/journey-client";
import { useAccountStatus } from "@/components/account/AccountNavigation";
import { sendConversion } from "@/lib/billing/conversion-client";
import { subscriptionEndingLabel } from "./SubscriptionEnding";
import type { SubscriptionManagement } from "@/lib/billing/subscription/domain";
import { billingDateTime } from "@/lib/billing/exam-end";
import { notifyWebAdPurchase } from "@/lib/ads/web-ads";
interface Status { feedbackSubmitted?: boolean; billingModel?: "subscription"; canManage?: boolean; management?: SubscriptionManagement | null; subscription?: { status: string; periodEnd: string; cancelAtPeriodEnd: boolean; examCancelAt?: string }; entitled: boolean; expiresAt: string | null; purchase: { id: string; status: string; expiresAt: string | null; examEndPending?: boolean; returnTo?: string | null; paidAtSignup?: number } | null }
export function PurchaseStatus({ order, canceled = false, closeCheckout = false, testMode = true }: { order: string; canceled?: boolean; closeCheckout?: boolean; testMode?: boolean }) {
  const [status, setStatus] = useState<Status | null>(null);
  const [error, setError] = useState("");
  const [needsLogin, setNeedsLogin] = useState(false);
  const accountStatus = useAccountStatus(needsLogin);
  const [busy, setBusy] = useState(false);
  const checkState = useRef({ request: 0, active: false });
  const check = useCallback(async (confirm = true) => {
    const state = checkState.current;
    if (!order || state.active) return null;
    state.active = true;
    const id = ++state.request;
    setBusy(true);
    try {
      if (closeCheckout) {
        await fetch("/api/billing/checkout", { method: "DELETE", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: order }) }).catch(() => {});
      }
      const res = await fetch(`/api/billing/status?order=${encodeURIComponent(order)}`, {
        cache: "no-store", method: confirm && !canceled ? "POST" : "GET",
      });
      if (id !== state.request) return null;
      setNeedsLogin(res.status === 401);
      if (!res.ok) throw new Error("購入状況を確認できません。再購入せず、もう一度確認してください。");
      const next: Status = await res.json();
      if (id !== state.request) return null;
      setStatus(next); setError("");
      return next;
    } catch (e) {
      if (id === state.request) { setStatus(null); setError(e instanceof Error ? e.message : "購入状況を確認できません。"); }
      return null;
    } finally {
      if (id === state.request) { state.active = false; setBusy(false); }
    }
  }, [order, canceled, closeCheckout]);
  useEffect(() => {
    const state = checkState.current;
    let disposed = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let attempts = 0;
    setStatus(null); setError(""); setNeedsLogin(false);
    const run = async () => {
      const next = await check(attempts === 0 || attempts === 4);
      // Bounded confirmation; never resubmits a purchase.
      const purchase = next?.purchase;
      if (!disposed && !canceled && (purchase?.status === "pending" || purchase?.status === "paid" && purchase.examEndPending)
        && attempts++ < 4) timer = setTimeout(run, 2500);
    };
    timer = setTimeout(run, 0);
    return () => { disposed = true; clearTimeout(timer); state.request++; state.active = false; };
  }, [check, canceled]);
  const complete = status?.purchase?.id === order && status.purchase.status === "paid" && status.entitled;
  const purchaseReturn = status?.purchase?.id === order ? status.purchase.returnTo : null;
  useEffect(() => {
    if (!complete) return;
    notifyWebAdPurchase();
    purchaseJourney(order);
  }, [complete, order]);
  useEffect(() => {
    if (!complete || !status?.feedbackSubmitted) return;
    // Confirmation views by customers with feedback history, not purchase conversions.
    // Feedback can postdate this order; a new session can count another view.
    const key = `kakomon-feedback-purchase:${order}`;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch { /* Analytics remains best effort. */ }
    posthogCapture("practice_feedback_customer_confirmation_viewed", { billingModel: status?.billingModel ?? "pass" });
  }, [complete, order, status?.billingModel, status?.feedbackSubmitted]);
  const reported = useRef<string | null>(null);
  const returnedOrder = useRef<string | null>(null);
  useEffect(() => {
    if (!canceled || !order || returnedOrder.current === order || status?.purchase?.id !== order ||
        status.entitled || !["pending", "expired", "failed"].includes(status.purchase.status)) return;
    returnedOrder.current = order;
    sendConversion("checkout_canceled");
    sendFunnelEvent("checkout_canceled");
    posthogCapture("checkout_canceled", { plan: closeCheckout ? "monthly" : "pass", test_mode: testMode }, order);
  }, [canceled, closeCheckout, order, testMode, status]);
  useEffect(() => {
    if (!complete || reported.current === order) return;
    reported.current = order;
    posthogCapture("checkout_completed", { plan: status?.billingModel === "subscription" ? "monthly" : "pass", test_mode: testMode }, order);
  }, [complete, order, status?.billingModel, testMode]);
  useEffect(() => {
    // Only a confirmed, closed Checkout can return to the original practice
    // gate. Pending, paid and unrelated orders keep their status flow.
    if (!canceled || !closeCheckout || !order || !status || status.entitled ||
        status.purchase?.id !== order || status.purchase.status !== "expired") return;
    try {
      const back = takeLimitReturn(window.sessionStorage, order, status.purchase.returnTo);
      if (back) location.replace(back);
    } catch { /* The confirmation page still has its normal resume links. */ }
  }, [canceled, closeCheckout, order, status]);
  // Paid: go straight back to the page the plan button was tapped on (no extra tap).
  useEffect(() => {
    if (!complete) return;
    let tabReturn: string | null = null;
    try {
      tabReturn = readQuizReturn(window.sessionStorage, Date.now(), order);
    } catch { /* Use the return path saved with the order. */ }
    const back = tabReturn ?? safeQuizReturn(purchaseReturn);
    if (!back) return;
    try { markPaidReviewReturn(window.sessionStorage, order, back); } catch { /* Storage may be unavailable. */ }
    sendFunnelEvent("purchase_returned");
    location.replace(back);
  }, [complete, order, purchaseReturn]);
  const pending = status?.purchase?.status === "pending";
  const examCancelAt = status?.subscription?.examCancelAt;
  const labels: Record<string, string> = { failed: "支払いは成立していません。", suspended: "返金手続を確認中のため利用を一時停止しています。", refunded: "返金により、この購入の利用は停止しています。", expired: "利用期間が満了しました。無料の演習・履歴は引き続き使えます。" };
  if (closeCheckout) labels.expired = "決済手続きを中止しました。";
  const title = complete ? "購入が完了しました" : canceled ? "決済画面から戻りました" : pending ? "支払いを確認しています" : "購入状況の確認";
  return <div className="space-y-5">
    <h1 className="text-2xl font-bold">{title}</h1>
    <p role="status" aria-live="polite">{!order ? "注文番号を確認できません。料金ページから契約管理をご確認ください。" : error || (complete ? "プランをご利用いただけます。学習を続けましょう。" : pending ? "確認が反映されるまで少しお待ちください。再購入は不要です。" : status?.purchase ? labels[status.purchase.status] ?? "この注文の利用状況を確認できません。再購入せずお問い合わせください。" : status ? "この注文の購入情報を確認できません。" : "購入状況を確認しています…")}</p>
    {complete && <QuizResumeLinks order={order} returnTo={purchaseReturn} primary />}
    {!complete && order && (!needsLogin || accountStatus !== "unauthenticated") && <button type="button" disabled={busy} className="min-h-12 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50" onClick={() => void check()}>{busy ? "確認中…" : "購入状況を再確認"}</button>}
    {!complete && <QuizResumeLinks order={order} returnTo={purchaseReturn} showLogin={needsLogin} />}
    {canceled && <p className="text-sm">画面から戻るだけで新しい請求や解約は行いません。別のタブで支払済みの場合は、上の購入状況をご確認ください。</p>}
    {order && <details className="rounded-xl border border-border p-4">
      <summary className="flex min-h-11 cursor-pointer items-center font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">注文・契約の詳細</summary>
      <div className="mt-3 space-y-3 text-sm">
        <p className="break-all">注文番号: {order}</p>
        {status?.purchase?.paidAtSignup && <p>申込時のお支払い {status.purchase.paidAtSignup.toLocaleString("ja-JP")}円（税込）</p>}
        {status?.purchase?.expiresAt && <p>この注文の有効期限: {new Date(status.purchase.expiresAt).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })}（日本時間）</p>}
        {status?.billingModel === "subscription" ? <>
          {status.purchase?.examEndPending ? <p>自動終了の設定を確認しています。</p>
            : status.management ? <p>{subscriptionEndingLabel(status.management)}</p>
            : examCancelAt ? <p>自動終了日時 {billingDateTime(examCancelAt)}（日本時間）</p>
            : status.subscription?.cancelAtPeriodEnd ? <p>期間末の解約予約済みです。次回の自動更新は停止します。</p>
            : status.subscription && !["canceled", "incomplete_expired"].includes(status.subscription.status) && <p>毎月自動更新です。次回更新の停止は契約管理から行えます。</p>}
          {status.management?.nextRenewal && <p>次回更新日 {billingDateTime(status.management.nextRenewal.at)} · 月額{status.management.nextRenewal.monthlyAmount.toLocaleString("ja-JP")}円（税込）</p>}
          {status.management ? <Link href="/billing" className="inline-flex min-h-11 items-center underline">契約管理</Link>
            : status.canManage && <ManageSubscriptionButton />}
        </> : status && <p>自動更新はありません。</p>}
      </div>
    </details>}
    <Link className="inline-flex min-h-11 items-center underline" href={PRICE_PAGE_LINK.href}>{PRICE_PAGE_LINK.label}・お問い合わせ</Link>
  </div>;
}
