import Link from "@/components/navigation/IntentLink";
import { SiteAnchor } from "@/components/navigation/SiteLink";
import type { ReactNode } from "react";
import type { LimitSource, PlanDisplayOrder } from "@/lib/billing/paywall";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { examDateLabel, examEndTimestamp, fullMonthExamFixedDates } from "@/lib/billing/exam-end";
import { planStartHref } from "@/lib/billing/quiz-return";

const price = PLAN_OFFER.priceYen.toLocaleString("ja-JP");
const monthlyAmount = <span className="whitespace-nowrap">{price}円</span>;

export function MonthlyPrice({ compact = false }: { compact?: boolean }) {
  return <p id="monthly-price-amount" className="font-semibold">
    月額{compact && " "}<strong className={`mx-1 font-semibold tracking-tight ${compact ? "text-[1.75rem]" : "text-4xl"}`}>{price}</strong>円
    <span className="ml-1 text-sm font-normal text-muted-foreground">（税込）</span>
  </p>;
}

export const monthlyActionClass = "flex min-h-12 w-full items-center justify-center rounded-xl px-4 py-3 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function DailyLimitActions({ children, free }: { children: ReactNode; free?: number }) {
  return <div className="grid gap-1">
    {children}
    <Link href="/" data-paywall-action="tomorrow" className="mx-auto inline-flex min-h-11 items-center px-3 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground">{free === undefined ? "今日はここまで" : `明日また無料で${free}問`}</Link>
  </div>;
}

export function MonthlyPlanLink({ returnTo, onClick, label, describedBy = "monthly-price-amount monthly-terms", keepClickInApp, limitSource }: {
  returnTo: string; onClick?: () => void; label?: string; describedBy?: string; keepClickInApp?: boolean; limitSource?: LimitSource;
}) {
  return <SiteAnchor data-monthly-plan data-paywall-action={limitSource ? "upgrade" : undefined} data-keep-click-in-app={keepClickInApp ? "" : undefined} href={planStartHref(returnTo, limitSource)} onClick={onClick} aria-label={label ?? "月額プランに申し込む"} aria-describedby={describedBy}
    className={monthlyActionClass + " bg-primary text-primary-foreground hover:bg-primary/90"}>
    {label ?? "申し込む"}
  </SiteAnchor>;
}

export function MonthlyConditions({ showTrial, comparison }: { showTrial: boolean; comparison?: ReactNode }) {
  return <div id="monthly-terms">
    <div className="[.native-app_&]:hidden">
      {comparison ?? <div className="text-sm text-muted-foreground">
        <MonthlyTrialSummary trial={showTrial ? "available" : "unknown"} />
        {showTrial ? <MonthlyTrialDetails /> : <p>解約は契約管理から。</p>}
      </div>}
    </div>
    <p className="hidden text-sm text-muted-foreground [.native-app_&]:block">毎月自動更新。解約はApp Storeのサブスクリプションから。</p>
  </div>;
}

type TrialStatus = "available" | "unavailable" | "unknown";

export function MonthlyTrialSummary({ trial = "available" }: { trial?: TrialStatus }) {
  if (trial === "unavailable") return <p>申込時に{monthlyAmount}（税込）。以後毎月自動更新。いつでも解約可。</p>;
  if (trial === "unknown") return <p>月額{monthlyAmount}（税込）で毎月自動更新。いつでも解約可。</p>;
  return <p>
    毎月更新は、対象の方なら<strong>初回{PLAN_OFFER.trialDays}日間無料</strong>で、すべての演習を利用できます。無料期間後は<strong>月額{monthlyAmount}（税込）</strong>で毎月自動更新。いつでも解約できます。
  </p>;
}

export function MonthlyTrialDetails() {
  return <p className="text-[13px]">無料体験はアカウント・カード各1回。対象外の場合は申込時に請求されます。解約は契約管理から。無料期間内に解約すれば請求はありません。</p>;
}

export function ExamPlanSummary() {
  return <>試験日まで何問でも解けます。試験後は自動更新せず、次の更新日に終了します。</>;
}

export function PlanComparison({ trial, order, examDate, quotedAt, heading: Heading = "h2" }: {
  trial: TrialStatus; order: PlanDisplayOrder; examDate?: string | null; quotedAt?: Date; heading?: "h2" | "h3";
}) {
  const cutoff = order !== "monthly_only" && examDate && quotedAt ? examEndTimestamp(examDate, quotedAt, true) : null;
  const fixed = quotedAt && cutoff !== null ? fullMonthExamFixedDates(quotedAt.getTime() / 1000, cutoff, PLAN_OFFER.priceYen) : null;
  const cardClass = "p3-listed space-y-1 px-4 py-3 text-sm leading-5";
  const monthly = <section key="monthly" className={cardClass}>
    <Heading className="font-semibold">月額（毎月更新）</Heading>
    <MonthlyTrialSummary trial={trial} />
    {trial === "available" ? <MonthlyTrialDetails /> : <p className="text-[13px]">解約は契約管理から。</p>}
  </section>;
  const exam = <section key="exam" className={cardClass}>
    <Heading className="font-semibold">試験日まで</Heading>
    <p><ExamPlanSummary /></p>
    <p>無料体験はなく、申込時に{monthlyAmount}（税込）をお支払いいただきます。</p>
    <p className="text-[13px]">{fixed && examDate
      ? <>受験日を{examDateLabel(examDate)}に設定した場合の見積もりです。{fixed.renewal && <>{fixed.renewal}に{monthlyAmount}（税込）を請求。</>}支払総額は{fixed.total}。{fixed.end}に追加の請求なしで終了します。</>
      : <>試験日までに更新日を迎える場合も同額をお支払いいただきます。</>}</p>
  </section>;
  return <div className="grid gap-2">
    {order === "monthly_only" ? monthly : order === "exam_first" ? [exam, monthly] : [monthly, exam]}
  </div>;
}

export function MonthlyLegalLinks({ keepPracticeOpen = false }: { keepPracticeOpen?: boolean }) {
  const linkProps = keepPracticeOpen ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <nav aria-label="契約に関する情報" className="flex flex-wrap gap-x-4 text-sm text-muted-foreground [&_a]:inline-flex [&_a]:min-h-8 [&_a]:items-center [&_a]:underline [&_a]:underline-offset-4">
      <Link href="/billing/terms" data-paywall-action="billing_terms" {...linkProps}>条件・特商法表示</Link>
      <Link href="/terms" data-paywall-action="terms" {...linkProps}>利用規約</Link>
      <Link href="/privacy" data-paywall-action="privacy" {...linkProps}>プライバシーポリシー</Link>
    </nav>;
}
