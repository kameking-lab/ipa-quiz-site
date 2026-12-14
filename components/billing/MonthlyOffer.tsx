import Link from "@/components/navigation/IntentLink";
import { SiteAnchor } from "@/components/navigation/SiteLink";
import type { MouseEventHandler, ReactNode } from "react";
import type { LimitSource } from "@/lib/billing/paywall";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { examEndTimestamp, fullMonthExamFixedDates } from "@/lib/billing/exam-end";
import { planStartHref } from "@/lib/billing/quiz-return";

const price = PLAN_OFFER.priceYen.toLocaleString("ja-JP");
const monthlyAmount = <span className="whitespace-nowrap">{price}円</span>;

export function MonthlyPrice({ compact = false }: { compact?: boolean }) {
  return <p id="monthly-price-amount" className="font-semibold">
    月額{compact && " "}<strong className={`mx-1 tracking-tight ${compact ? "text-[2rem] leading-tight font-bold text-primary tabular-nums" : "text-4xl font-semibold"}`}>{price}</strong>円
    <span className="ml-1 text-sm font-normal text-muted-foreground">（税込）</span>
  </p>;
}

export const monthlyActionClass = "flex min-h-12 w-full items-center justify-center rounded-xl px-4 py-3 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function DailyLimitActions({ children, free }: { children: ReactNode; free?: number }) {
  return <div className="grid auto-rows-fr gap-2 [&_a]:min-h-14 [&_a]:font-bold">
    {children}
    <Link href="/" data-paywall-action="tomorrow" className="study-focus inline-flex min-h-12 items-center justify-center justify-self-center rounded-xl border border-muted-foreground bg-card px-5 py-3 text-sm text-foreground hover:bg-muted">{free === undefined ? "今日はここまで" : `明日また無料で${free}問`}</Link>
  </div>;
}

export function MonthlyPlanLink({ returnTo, onClick, label, describedBy = "monthly-price-amount monthly-terms", keepClickInApp, limitSource, startTrial }: {
  returnTo: string; onClick?: MouseEventHandler<HTMLAnchorElement>; label?: string; describedBy?: string; keepClickInApp?: boolean; limitSource?: LimitSource; startTrial?: boolean;
}) {
  return <SiteAnchor data-monthly-plan={startTrial ? undefined : ""} data-paywall-action={limitSource ? "upgrade" : undefined} data-keep-click-in-app={keepClickInApp ? "" : undefined} href={planStartHref(returnTo, limitSource, { intent: startTrial ? "trial" : undefined })} onClick={onClick} aria-label={label ?? "月額プランに申し込む"} aria-describedby={describedBy}
    className={monthlyActionClass + " bg-primary text-primary-foreground hover:bg-primary-hover [.p3-billing_&]:min-h-14"}>
    {label ?? "申し込む"}
  </SiteAnchor>;
}

export function MonthlyConditions({ contract = false }: { contract?: boolean }) {
  return <div className="space-y-1 text-[13px] leading-5 text-muted-foreground [&>nav]:text-[13px]">
    {!contract && <p id="monthly-terms">
      <span className="[.native-app_&]:hidden">自動終了か毎月自動更新。解約は契約管理から。</span>
      <span className="hidden [.native-app_&]:inline">毎月自動更新。解約はApp Storeのサブスクリプションから。</span>
    </p>}
    <MonthlyLegalLinks />
  </div>;
}

export function MonthlyTrialSummary({ trial = "available" }: { trial?: "available" | "unavailable" | "unknown" }) {
  if (trial === "unavailable") return <p>申込時に{monthlyAmount}（税込）。以後毎月自動更新。いつでも解約可。</p>;
  if (trial === "unknown") return <p>月額{monthlyAmount}（税込）で毎月自動更新。いつでも解約可。</p>;
  return <p>
    毎月更新は<strong>初回{PLAN_OFFER.trialDays}日間無料</strong>。その後は<strong>月額{monthlyAmount}（税込）</strong>で自動更新。いつでも解約可。
  </p>;
}

export function MonthlyTrialDetails() {
  return <p className="text-[13px]">無料体験はアカウント・カード各1回。対象外の場合は申込時に請求されます。解約は契約管理から。無料期間内に解約すれば請求はありません。</p>;
}

export function DailyLimitConditions({ native, examFullMonth, examDate, quotedAt, showTrial }: {
  native: boolean; examFullMonth: boolean; examDate?: string | null; quotedAt: Date; showTrial: boolean;
}) {
  const cutoff = !native && examFullMonth && examDate ? examEndTimestamp(examDate, quotedAt, true) : null;
  const fixed = cutoff === null ? null : fullMonthExamFixedDates(quotedAt.getTime() / 1000, cutoff, PLAN_OFFER.priceYen);
  return <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
    <div id="monthly-terms" className="space-y-2 [&_strong]:text-foreground">
      {native ? <p>毎月自動更新。解約はApp Storeのサブスクリプションから。</p> : <>
        {showTrial ? <MonthlyTrialDetails /> : <p>解約は契約管理から。</p>}
        {examFullMonth && <p><strong className="font-semibold">試験日で自動終了</strong>　{fixed
          ? <>今日{monthlyAmount}{fixed.renewal && <>、{fixed.renewal}に{monthlyAmount}</>}<span className="whitespace-nowrap">（合計{fixed.total}）</span>。<span className="whitespace-nowrap">{fixed.end}</span>に自動終了。無料期間なし。</>
          : <>今日{monthlyAmount}、以後1か月ごとに{monthlyAmount}。受験日のあと、次の更新日に<span className="whitespace-nowrap">請求なしで終了。</span>無料期間なし。</>}</p>}
      </>}
    </div>
    <MonthlyLegalLinks keepPracticeOpen />
  </div>;
}

export function MonthlyLegalLinks({ keepPracticeOpen = false }: { keepPracticeOpen?: boolean }) {
  const linkProps = keepPracticeOpen ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <nav aria-label="契約に関する情報" className="flex flex-wrap gap-x-4 text-sm text-muted-foreground [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:underline [&_a]:underline-offset-4">
      <Link href="/billing/terms" data-paywall-action="billing_terms" {...linkProps}>条件・特商法表示</Link>
      <Link href="/terms" data-paywall-action="terms" {...linkProps}>利用規約</Link>
      <Link href="/privacy" data-paywall-action="privacy" {...linkProps}>プライバシーポリシー</Link>
    </nav>;
}
