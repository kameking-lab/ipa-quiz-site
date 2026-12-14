import { billingIdentity } from "@/lib/billing/runtime";
import { monthlyConfig } from "@/lib/billing/subscription/config";
import { MONTHLY_PUBLIC_OFFER } from "@/lib/billing/subscription/public-offer";
import { monthlyRuntime } from "@/lib/billing/subscription/runtime";
import { BookOpen, CircleCheck } from "lucide-react";
import { billingAction, billingCard, billingSurface, billingTitle } from "@/components/billing/billingStyles";
import { MonthlyConditions, MonthlyHero, MonthlyPlanLink, MonthlyPrice } from "@/components/billing/MonthlyOffer";
import { ManageSubscriptionButton } from "./ManageSubscriptionButton";
import { BillingPageBeacon } from "./BillingPageBeacon";
import { MonthlyMascot } from "./MonthlyMascot";
import { revenueCatAccess } from "@/mobile/server/revenuecat";
import { jstDateString } from "@/lib/streak/core";
import { terminal, type SubscriptionManagement } from "@/lib/billing/subscription/domain";
import { SubscriptionEnding } from "./SubscriptionEnding";
import { aiAccessClaimsEnabled } from "@/lib/ai/quota-copy";
import { AI_QUOTA_COPY } from "@/lib/constants/ai-quota";
import { BillingError, MEMBERSHIP_CHECK_PENDING, MEMBERSHIP_CHECK_PENDING_MESSAGE } from "@/lib/billing/domain";
import type { LimitSource } from "@/lib/billing/paywall";
import { safeQuizReturn } from "@/lib/billing/quiz-return";
import Link from "@/components/navigation/IntentLink";

/** One button and one line of terms; the full conditions live on /billing/terms. */
export default async function MonthlyPage({ returnTo, limitSource }: { returnTo?: string; limitSource?: LimitSource } = {}) {
  let config: ReturnType<typeof monthlyConfig> | null = null;
  try { config = monthlyConfig(); } catch { /* Keep the unconfigured sales page closed. */ }
  let canManage = false, hasContract = false, showTrial = true, management: SubscriptionManagement | null = null;
  let checkingMembership = false;
  try {
    if (config) {
      const userId = await billingIdentity();
      const { service, provider } = monthlyRuntime();
      let state = await service.status(userId);
      if (config.enabled) {
        try {
          await service.recoverElapsedExamEnds(userId, provider);
          state = await service.status(userId);
        } catch { /* Keep the last verified contract state if Stripe is unavailable. */ }
      }
      if (!state.entitled && state.subscription && !terminal(state.subscription.status)) {
        try {
          await service.recoverPendingCheckout(userId, provider, { attachedOnly: true });
          state = await service.status(userId);
        } catch { /* Keep the last verified contract state if Stripe is unavailable. */ }
      }
      canManage = state.canManage; hasContract = !!state.subscription && !terminal(state.subscription.status);
      showTrial = state.trialDays > 0;
      management = state.management;
      hasContract ||= state.entitled || !!await revenueCatAccess(userId, { allowStoredStudyAccess: true });
    }
  } catch (error) { checkingMembership = error instanceof BillingError && error.code === MEMBERSHIP_CHECK_PENDING; }
  return <MonthlyPlanView {...{ canManage, hasContract, showTrial, management, returnTo, limitSource, checkingMembership }} salesOpen={config?.enabled === true} today={jstDateString(new Date())} />;
}

export function MonthlyPlanView({ canManage, hasContract, showTrial, management, returnTo, limitSource, salesOpen, today, checkingMembership = false }: {
  canManage: boolean; hasContract: boolean; showTrial: boolean; management: SubscriptionManagement | null;
  returnTo?: string; limitSource?: LimitSource; salesOpen: boolean; today: string; checkingMembership?: boolean;
}) {
  const studyHref = safeQuizReturn(returnTo);
  return <>
    <BillingPageBeacon />
    <section aria-labelledby="monthly-price" className={`p3-page p3-billing study-column space-y-4 pt-4 pb-8 sm:pt-8 ${billingSurface}`}>
      <div className={billingCard}>
        <MonthlyHero mascot={<MonthlyMascot />}>
          <h1 id="monthly-price" className={billingTitle}>月額プラン</h1>
          <MonthlyPrice />
          {!hasContract && !checkingMembership && showTrial && MONTHLY_PUBLIC_OFFER.trialDays > 0 &&
            <p className="text-[13px] font-semibold sm:text-base [.native-app_&]:hidden">自動更新は初回{MONTHLY_PUBLIC_OFFER.trialDays}日間無料</p>}
        </MonthlyHero>
        <p className="space-y-3 p-5 text-base leading-[1.7] sm:px-7">
          <span className="flex items-center gap-3 text-muted-foreground">
            <BookOpen aria-hidden="true" className="size-5 shrink-0" />
            無料は過去問1日{MONTHLY_PUBLIC_OFFER.freeDaily}問。
          </span>
          <span className="flex gap-3 text-pretty">
            <CircleCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#1F6B4F] dark:text-[#9BD1AD]" />
            月額なら過去問を回数無制限で解けて、全分野の弱点から今週の復習を始められ、広告も出なくなります。
          </span>
          {aiAccessClaimsEnabled() && <span className="block pl-8 text-muted-foreground">{AI_QUOTA_COPY}</span>}
        </p>
      </div>
      {management ? <SubscriptionEnding key={management.orderId} initial={management} today={today} />
        : hasContract ? <p role="status" className={billingCard + " p-4 text-center"}>契約済みです（支払確認中を含む）。</p>
        : checkingMembership ? <p role="status" className={billingCard + " p-4 text-center"}>{MEMBERSHIP_CHECK_PENDING_MESSAGE}</p>
        : salesOpen ? <MonthlyPlanLink featured label="Webで申し込む" limitSource={limitSource} returnTo={returnTo ?? ""} />
        : <p role="status" className={billingCard + " p-4 text-center"}>現在、新規申込を受け付けていません。</p>}
      {canManage && <ManageSubscriptionButton label={management ? "契約・お支払い" : undefined}
        className={billingAction + " underline underline-offset-4"} />}
      <MonthlyConditions contract={hasContract} />
      {studyHref && <Link href={studyHref} className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
        元の学習ページに戻る
      </Link>}
    </section>
  </>;
}
