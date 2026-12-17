"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "@/components/navigation/IntentLink";
import { ChevronDown, Check, Clock3, ReceiptText } from "lucide-react";
import { billingCard, billingPrimary, billingSurface, billingTitle } from "@/components/billing/billingStyles";
import { PRICE_PAGE_LINK } from "@/lib/billing/price-page-link";
import { QuizResumeLinks } from "./QuizResumeLinks";
import { ManageSubscriptionButton } from "./ManageSubscriptionButton";
import { hasReferralStage, markReferralStage } from "@/lib/analytics/referral";
import { trackEvent } from "@/lib/analytics/events";
import { frequencyCheckoutSource } from "@/lib/analytics/frequency";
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
    const source = frequencyCheckoutSource(purchaseReturn);
    const attributionKey = `order:${order}`;
    if (source && !testMode && status?.billingModel === "subscription" &&
        !hasReferralStage(attributionKey, "vercel_checkout_completed")) {
      trackEvent({ name: "checkout_completed", plan: "monthly", source });
      markReferralStage(attributionKey, "vercel_checkout_completed");
    }
    posthogCapture("checkout_completed", {
      plan: status?.billingModel === "subscription" ? "monthly" : "pass", test_mode: testMode, ...(source ? { source } : {}),
    }, order);
  }, [complete, order, purchaseReturn, status?.billingModel, testMode]);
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
  const Icon = complete ? Check : pending ? Clock3 : ReceiptText;
  return <div className={`mx-auto max-w-lg space-y-4 ${billingSurface}`}>
    <div className={billingCard + " space-y-4 px-4 py-6 text-center sm:px-7"}>
      <div className="mx-auto grid size-16 place-items-center rounded-full bg-[#E8F3EC] text-[#1F6B4F] dark:bg-[#293F34] dark:text-[#BDE7CE]">
        <Icon aria-hidden="true" className="size-8" />
      </div>
      <h1 className={billingTitle + " text-balance"}>{title}</h1>
      <p role="status" aria-live="polite" className="min-h-13 text-base leading-relaxed text-balance text-muted-foreground">{!order ? "注文番号を確認できません。料金ページから契約管理をご確認ください。" : error || (complete ? <>プランをご利用いただけます。<br />学習を続けましょう。</> : pending ? <>確認が反映されるまで少しお待ちください。<br />再購入は不要です。</> : status?.purchase ? labels[status.purchase.status] ?? "この注文の利用状況を確認できません。再購入せずお問い合わせください。" : status ? "この注文の購入情報を確認できません。" : "購入状況を確認しています…")}</p>
      <div className="flex min-h-14 flex-wrap items-center gap-2 [&>aside]:flex-auto">
        {!complete && order && (!needsLogin || accountStatus !== "unauthenticated") &&
          <button type="button" disabled={busy} className={billingPrimary + " basis-40 grow"} onClick={() => void check()}>
            {busy ? "確認中…" : "購入状況を再確認"}
          </button>}
        {complete ? <QuizResumeLinks key="paid" order={order} returnTo={purchaseReturn} primary />
          : <QuizResumeLinks key="resume" order={order} returnTo={purchaseReturn} showLogin={needsLogin} />}
      </div>
    </div>
    {canceled && <p className="text-[13px] leading-relaxed text-muted-foreground">画面から戻るだけで新しい請求や解約は行いません。別のタブで支払済みの場合は、上の購入状況をご確認ください。</p>}
    {order && <details className={billingCard + " group px-5 py-2"}>
      <summary className="study-focus flex min-h-12 cursor-pointer list-none items-center justify-between text-lg font-bold [&::-webkit-details-marker]:hidden">
        注文・契約の詳細
        <ChevronDown aria-hidden="true" className="size-5 group-open:rotate-180" />
      </summary>
      <div className="space-y-3 border-t border-[rgba(60,40,20,.08)] py-3 text-base leading-relaxed dark:border-white/15">
        <p className="text-[13px] break-all text-muted-foreground">注文番号: {order}</p>
        {status?.purchase?.paidAtSignup && <p>申込時のお支払い {status.purchase.paidAtSignup.toLocaleString("ja-JP")}円（税込）</p>}
        {status?.purchase?.expiresAt && <p>この注文の有効期限: {new Date(status.purchase.expiresAt).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })}（日本時間）</p>}
        {status?.billingModel === "subscription" ? <>
          {status.purchase?.examEndPending ? <p>自動終了の設定を確認しています。</p>
            : status.management ? <p>{subscriptionEndingLabel(status.management)}</p>
            : examCancelAt ? <p>自動終了日時 {billingDateTime(examCancelAt)}（日本時間）</p>
            : status.subscription?.cancelAtPeriodEnd ? <p>期間末の解約予約済みです。次回の自動更新は停止します。</p>
            : status.subscription && !["canceled", "incomplete_expired"].includes(status.subscription.status) && <p>毎月自動更新です。次回更新の停止は契約管理から行えます。</p>}
          {status.management?.nextRenewal && <p>次回更新日 {billingDateTime(status.management.nextRenewal.at)} · <span className="whitespace-nowrap">月額{status.management.nextRenewal.monthlyAmount.toLocaleString("ja-JP")}円（税込）</span></p>}
          {status.management ? <Link href="/billing" className="inline-flex min-h-11 items-center underline">契約管理</Link>
            : status.canManage && <ManageSubscriptionButton />}
        </> : status && <p>自動更新はありません。</p>}
      </div>
    </details>}
    <Link className="mx-auto flex min-h-11 w-fit items-center text-sm text-muted-foreground underline underline-offset-4" href={PRICE_PAGE_LINK.href}>{PRICE_PAGE_LINK.label}・お問い合わせ</Link>
  </div>;
}
