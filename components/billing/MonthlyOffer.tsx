import Link from "@/components/navigation/IntentLink";
import { SiteAnchor } from "@/components/navigation/SiteLink";
import { ArrowRight } from "lucide-react";
import { billingPress, billingPrimary } from "./billingStyles";
import type { MouseEventHandler, ReactNode } from "react";
import type { LimitSource, PaywallPlan } from "@/lib/billing/paywall";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { examEndTimestamp, fullMonthExamFixedDates } from "@/lib/billing/exam-end";
import { planStartHref } from "@/lib/billing/quiz-return";

const price = PLAN_OFFER.priceYen.toLocaleString("ja-JP");
const monthlyAmount = <span className="whitespace-nowrap">{price}円</span>;

export function MonthlyHero({ children, mascot }: { children: ReactNode; mascot: ReactNode }) {
  return <div className="relative isolate flex min-h-44 flex-wrap items-center overflow-hidden rounded-t-[20px] bg-linear-to-br from-[#1D2B4A] to-[#2B3F6B] py-5 pr-3 pl-5 text-white sm:px-7">
    <div className="relative z-10 max-w-full flex-[1_0_10rem] space-y-2">{children}</div>
    <div className="relative ml-auto aspect-square w-[30%] shrink-0 self-end sm:w-[8.5rem]">
      <svg aria-hidden="true" viewBox="0 0 160 160" className="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible">
        <circle cx="80" cy="86" r="84" fill="white" opacity=".06" />
        <circle cx="80" cy="86" r="99" fill="none" stroke="white" opacity=".12" />
        <path fill="#F2A33A" d="M18 3Q19 14 29 15Q19 16 18 27Q17 16 7 15Q17 14 18 3M137 -21Q138 -14 144 -13Q138 -12 137 -5Q136 -12 130 -13Q136 -14 137 -21" />
        <path fill="white" d="M147 30Q148 38 155 39Q148 40 147 48Q146 40 139 39Q146 38 147 30" />
        <circle cx="54" cy="-16" r="2.5" fill="white" />
      </svg>
      {mascot}
    </div>
  </div>;
}

export function MonthlyPrice({ compact = false }: { compact?: boolean }) {
  return <p id="monthly-price-amount" className="font-semibold tabular-nums">
    <span className="inline-block">月額</span>{compact && " "}<span className="inline-block whitespace-nowrap"><strong className={compact
      ? "mx-1 text-[32px] leading-tight font-bold tracking-tight text-[#1F6B4F] dark:text-[#9BD1AD]"
      : "mx-1 text-[clamp(2rem,12vw,3rem)] leading-tight font-bold tracking-tight"}>{price}</strong>円</span>
    <span className="inline-block text-[13px] font-normal opacity-85">（税込）</span>
  </p>;
}

export const monthlyActionClass = "flex min-h-12 w-full items-center justify-center rounded-xl px-4 py-3 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function DailyLimitActions({ children, free }: { children: ReactNode; free?: number }) {
  return <div className="grid auto-rows-fr gap-1 text-center">
    {children}
    <Link href="/" data-paywall-action="tomorrow" className={monthlyActionClass + " rounded-[14px]! hover:bg-black/5 dark:hover:bg-white/5 " + billingPress}>{free === undefined ? "今日はここまで" : `明日また無料で${free}問`}</Link>
  </div>;
}

export function MonthlyPlanLink({ returnTo, onClick, label, describedBy = "monthly-price-amount monthly-terms", keepClickInApp, limitSource, startTrial, featured, intent, examDate, plan, children, outline }: {
  returnTo: string; onClick?: MouseEventHandler<HTMLAnchorElement>; label?: string; describedBy?: string; keepClickInApp?: boolean; limitSource?: LimitSource; startTrial?: boolean; featured?: boolean;
  /** An exam-end plan from the limit screen. A trial link uses startTrial instead. */
  intent?: "exam"; examDate?: string | null; plan?: PaywallPlan; children?: ReactNode;
  /** The second of two plans: an outlined button, so the first (filled) one reads as the default. */
  outline?: boolean;
}) {
  const selection = startTrial ? { intent: "trial" as const } : intent ? { intent, examDate } : undefined;
  return <SiteAnchor data-monthly-plan={startTrial || intent ? undefined : ""} data-paywall-action={limitSource ? "upgrade" : undefined} data-paywall-plan={plan}
    data-keep-click-in-app={keepClickInApp ? "" : undefined} href={planStartHref(returnTo, limitSource, selection)} onClick={onClick} aria-label={label ?? "月額プランに申し込む"} aria-describedby={describedBy}
    className={featured ? billingPrimary : monthlyActionClass + (outline
      ? " border-2 border-primary bg-card text-primary hover:bg-primary-soft"
      : " bg-primary text-primary-foreground hover:bg-primary-hover") + (children ? " flex-col gap-0.5 leading-tight" : "")}>
    {label ?? "申し込む"}
    {children}
    {featured && <ArrowRight aria-hidden="true" className="size-5" />}
  </SiteAnchor>;
}

export function MonthlyConditions({ contract = false }: { contract?: boolean }) {
  return <div className="space-y-1 text-center text-[13px] leading-5 text-muted-foreground">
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

export function DailyLimitConditions({ native, examFullMonth, signupsOpen, examDate, quotedAt, showTrial }: {
  native: boolean; examFullMonth: boolean; signupsOpen: boolean | null; examDate: string | null | undefined; quotedAt: Date; showTrial: boolean;
}) {
  const showExam = !native && examFullMonth && signupsOpen;
  const loadingQuote = showExam === null || (showExam && examDate === undefined);
  const cutoff = showExam && examDate ? examEndTimestamp(examDate, quotedAt, true) : null;
  const fixed = cutoff === null ? null : fullMonthExamFixedDates(quotedAt.getTime() / 1000, cutoff, PLAN_OFFER.priceYen);
  // Reserve the longest quote before either response arrives. The monthly
  // terms and the links below stay visible in the same place throughout.
  const quoteSpace = "min-h-[3lh] content-center max-[360px]:min-h-[4lh] sm:min-h-[2lh]";
  return <div className="space-y-2 text-[13px] leading-[1.7] text-muted-foreground">
    <div id="monthly-terms" className="space-y-2 [&_strong]:text-[#1E2A24] dark:[&_strong]:text-[#E9EEEA]">
      {native ? <p>毎月自動更新。解約はApp Storeのサブスクリプションから。</p> : <>
        {showTrial ? <MonthlyTrialDetails /> : <p>解約は契約管理から。</p>}
        {examFullMonth && (loadingQuote || !showExam
          ? <div aria-hidden="true" className={quoteSpace + (loadingQuote ? " rounded-lg bg-muted" : "")} />
          : <p className={quoteSpace}><strong className="font-semibold">試験日で自動終了</strong>　{fixed
          ? <>今日{monthlyAmount}{fixed.renewal && <>、{fixed.renewal}に{monthlyAmount}</>}<span className="whitespace-nowrap">（合計{fixed.total}）</span>。<span className="whitespace-nowrap">{fixed.end}</span>に自動終了。無料期間なし。</>
          : <>今日{monthlyAmount}、以後1か月ごとに{monthlyAmount}。受験日のあと、次の更新日に<span className="whitespace-nowrap">請求なしで終了。</span>無料期間なし。</>}</p>)}
      </>}
    </div>
    <MonthlyLegalLinks keepPracticeOpen />
  </div>;
}

export function MonthlyLegalLinks({ keepPracticeOpen = false }: { keepPracticeOpen?: boolean }) {
  const linkProps = keepPracticeOpen ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <nav aria-label="契約に関する情報" className="flex flex-wrap justify-center gap-x-3 text-[13px] text-muted-foreground sm:gap-x-6 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:underline [&_a]:underline-offset-4">
      <Link href="/billing/terms" data-paywall-action="billing_terms" {...linkProps}>条件・特商法表示</Link>
      <Link href="/terms" data-paywall-action="terms" {...linkProps}>利用規約</Link>
      <Link href="/privacy" data-paywall-action="privacy" {...linkProps}>プライバシーポリシー</Link>
    </nav>;
}
