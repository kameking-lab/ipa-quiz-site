import Link from "@/components/navigation/IntentLink";
import type { ReactNode } from "react";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { planStartHref } from "@/lib/billing/quiz-return";

const price = PLAN_OFFER.priceYen.toLocaleString("ja-JP");

export function MonthlyPrice({ compact = false }: { compact?: boolean }) {
  return <p id="monthly-price-amount" className="font-semibold">
    月額{compact && " "}<strong className={`mx-1 font-semibold tracking-tight ${compact ? "text-[1.75rem]" : "text-4xl"}`}>{price}</strong>円
    <span className="ml-1 text-sm font-normal text-muted-foreground">（税込）</span>
  </p>;
}

export const monthlyActionClass = "flex min-h-12 w-full items-center justify-center rounded-xl px-4 py-3 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function DailyLimitActions({ children, free }: { children: ReactNode; free?: number }) {
  return <div className="grid auto-rows-fr gap-2">
    {children}
    <Link href="/" className={monthlyActionClass + " bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)] hover:bg-muted"}>{free === undefined ? "今日はここまで" : `明日また無料で${free}問`}</Link>
  </div>;
}

export function MonthlyPlanLink({ returnTo, onClick, label, describedBy = "monthly-price-amount monthly-terms", keepClickInApp, fromLimit }: {
  returnTo: string; onClick?: () => void; label?: string; describedBy?: string; keepClickInApp?: boolean; fromLimit?: boolean;
}) {
  return <a data-monthly-plan data-keep-click-in-app={keepClickInApp ? "" : undefined} href={planStartHref(returnTo, fromLimit)} onClick={onClick} aria-label={label ?? "月額プランに申し込む"} aria-describedby={describedBy}
    className={monthlyActionClass + " bg-primary text-primary-foreground hover:bg-primary/90"}>
    {label ?? "申し込む"}
  </a>;
}

export function MonthlyConditions({ showTrial = true, contract = false }: { showTrial?: boolean; contract?: boolean }) {
  return <div className="space-y-1 text-[13px] leading-5 text-muted-foreground [&>nav]:text-[13px]">
    <p id="monthly-terms">
      {showTrial && PLAN_OFFER.trialDays > 0 && <span className="block [.native-app_&]:hidden">毎月更新は初回{PLAN_OFFER.trialDays}日間無料（アカウント・カード各1回）。<span className="inline-block">無料期間中の解約は請求なし。</span></span>}
      {!contract && <><span className="[.native-app_&]:hidden">継続する場合は毎月自動更新。解約は契約管理から。</span>
        <span className="hidden [.native-app_&]:inline">毎月自動更新。解約はApp Storeのサブスクリプションから。</span></>}
    </p>
    <MonthlyLegalLinks />
  </div>;
}

export function DailyLimitConditions({ native, examFullMonth }: { native: boolean; examFullMonth: boolean }) {
  return <div className="space-y-1 text-sm leading-5 text-muted-foreground">
    <div id="monthly-terms" className="space-y-1">
      {native ? <p className="text-[13px]">毎月自動更新。解約はApp Storeのサブスクリプションから。</p> : examFullMonth ? <>
        <p>試験日で自動終了：申込時に<span className="whitespace-nowrap">{price}円</span>、以後1か月ごとに<span className="whitespace-nowrap">{price}円</span>。試験後の更新日に自動終了し、それ以降の請求はありません。無料期間はありません。</p>
        <p>毎月更新：初回{PLAN_OFFER.trialDays}日間無料（アカウント・カード各<span className="whitespace-nowrap">1回</span>）。無料期間中の解約は請求なし。<span className="inline-block max-w-full">解約は契約管理から。</span></p>
      </> : <>
        <p>初回{PLAN_OFFER.trialDays}日間無料（アカウント・カード各1回）。無料期間中の解約は請求なし。</p>
        <p>毎月自動更新。解約は契約管理から。</p>
      </>}
    </div>
    <MonthlyLegalLinks keepPracticeOpen />
  </div>;
}

export function MonthlyLegalLinks({ keepPracticeOpen = false }: { keepPracticeOpen?: boolean }) {
  const linkProps = keepPracticeOpen ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <nav aria-label="契約に関する情報" className="flex flex-wrap gap-x-4 text-sm text-muted-foreground [&_a]:inline-flex [&_a]:min-h-8 [&_a]:items-center [&_a]:underline [&_a]:underline-offset-4">
      <Link href="/billing/terms" {...linkProps}>条件・特商法表示</Link>
      <Link href="/terms" {...linkProps}>利用規約</Link>
      <Link href="/privacy" {...linkProps}>プライバシーポリシー</Link>
    </nav>;
}
