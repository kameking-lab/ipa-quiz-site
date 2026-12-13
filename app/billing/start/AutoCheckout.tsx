"use client";
import { useEffect, useEffectEvent, useRef, useState, type FormEvent } from "react";
import Link from "@/components/navigation/IntentLink";
import { planStartHref, saveQuizReturn, type CheckoutIntent } from "@/lib/billing/quiz-return";
import { consumeTrialCheckout } from "@/lib/billing/trial-checkout-client";
import { trackDailyFunnel } from "@/lib/analytics/daily-funnel-client";
import { posthogCapture } from "@/lib/posthog";
import { flushJourney, observeJourney } from "@/lib/billing/journey-client";
import { PURCHASE_MESSAGES, purchaseNeedsSignIn } from "@/lib/billing/purchase-messages";
import { Button } from "@/components/ui/button";
import { MonthlyLegalLinks, MonthlyPrice } from "@/components/billing/MonthlyOffer";
import { ExamEndFields, type RenewalChoice, type PublishedExamDates } from "@/components/billing/ExamEndFields";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { dayNumber } from "@/lib/study-plan/pace";
import { defaultPublishedExamDate, examDateLabel, examEndTimestamp, fullMonthExamFixedDates, fullMonthExamQuoteLabels, fullMonthExamQuoteStart, nextJstDate, trialFirstChargeAt } from "@/lib/billing/exam-end";
import { fetchPublishedExamDates, readCheckoutExamPlan } from "@/lib/billing/exam-end-client";
import { createHistoryStore } from "@/lib/storage/history";
import { readLastQuestion } from "@/lib/storage/last-question";
import { recordExam } from "@/lib/me/records";
import { trackPaywall } from "@/lib/analytics/paywall-client";
import { LIMIT_DEFAULT_PLAN, PRACTICE_PAYWALL_VERSION, type LimitSource } from "@/lib/billing/paywall";

const MESSAGES: Record<string, string> = {
  ...PURCHASE_MESSAGES,
  sign_in_required: "ログインが切れました。もう一度お試しください。",
  subscription_exists: "契約済みか、支払確認中の申込があります。",
  app_store_subscription_exists: "App Storeで契約済みです。追加購入は不要です。",
  terms_changed: "条件が更新されました。ページを開き直してください。",
  invalid_exam_date: "受験日を選び直してください。",
  exam_writeoff_pending: "前回の最終請求を確認しています。",
  customer_balance_due: "前回のお支払いを確認しています。",
};

const price = PLAN_OFFER.priceYen.toLocaleString("ja-JP");
const monthlyAmount = <span className="whitespace-nowrap">{price}円</span>;
const usedCardTerms = `無料体験に使用済みのカードでは申込時に${price}円（税込）を請求します。`;

function examPaymentTerms(date: string | null, quote: Date | null, fullMonth: boolean, trialDays: number) {
  const requestedEnd = date && quote ? examEndTimestamp(date, quote, fullMonth) : null;
  const anchor = quote ? Math.floor(quote.getTime() / 1000) : null;
  if (!fullMonth) {
    const payment = trialDays > 0
      ? `初回${trialDays}日間無料。${requestedEnd && anchor !== null && requestedEnd <= trialFirstChargeAt(anchor, trialDays)
        ? "無料期間内に終了する場合は請求なし。" : `無料期間が終わる日に${price}円。`}${usedCardTerms}`
      : `今日${price}円。`;
    return `${payment}${date ? `${examDateLabel(nextJstDate(date))} 0時に自動終了（日本時間）。` : "受験日の翌日に自動終了。"}終了前の最終更新分は日割りです。`;
  }
  if (anchor === null || !requestedEnd) {
    return <>今日{monthlyAmount}、以後1か月ごとに{monthlyAmount}。受験日のあと、次の更新日に請求なしで終了。</>;
  }
  const fixed = fullMonthExamFixedDates(anchor, requestedEnd, PLAN_OFFER.priceYen);
  if (fixed) return <>今日{monthlyAmount}{fixed.renewal && <>、{fixed.renewal}に{monthlyAmount}</>}
    <span className="whitespace-nowrap">（合計{fixed.total}）</span>。<span className="whitespace-nowrap">試験後の{fixed.end}</span>に自動終了。</>;
  const { maxCount, charges, ending } = fullMonthExamQuoteLabels(anchor, requestedEnd, PLAN_OFFER.priceYen);
  return <>今日{monthlyAmount}{maxCount > 1 && <>、以後1か月ごとに{monthlyAmount}</>}（<span className="whitespace-nowrap">計{charges}</span>）。<span className="whitespace-nowrap">{ending}</span>に自動終了。</>;
}

export function AutoCheckout({ terms, returnTo, fallback, today, firstExamDate = today, exam, officialDates, quotedAt,
  examFullMonth = true, examSignupsOpen = true, trialDays = PLAN_OFFER.trialDays, testMode = false, limitSource,
  intent, trialCheckoutHref, initialExamDate }: {
  terms: string; returnTo: string | null; fallback: string; today: string; firstExamDate?: string; exam?: string;
  officialDates?: PublishedExamDates; quotedAt?: string; examFullMonth?: boolean; examSignupsOpen?: boolean; trialDays?: number; testMode?: boolean; limitSource?: LimitSource;
  intent?: CheckoutIntent; trialCheckoutHref?: string; initialExamDate?: string;
}) {
  const fromCurrentOffer = limitSource === PRACTICE_PAYWALL_VERSION;
  const started = useRef(false);
  const viewed = useRef(false);
  const leaving = useRef(false);
  const [pending, setPending] = useState(false);
  const [trialPhase, setTrialPhase] = useState<"checking" | "opening" | "manual">(trialCheckoutHref ? "checking" : "manual");
  const [dates, setDates] = useState<{ exam?: string | null; planDate?: string | null; sessions: PublishedExamDates } | null>(null);
  const [chosenRenewal, setChosenRenewal] = useState<RenewalChoice | null>(null);
  const [chosenDateOption, setChosenDateOption] = useState<string | null>(initialExamDate ? "manual" : null);
  const [manualDate, setManualDate] = useState(initialExamDate ?? "");
  const [earliestDate, setEarliestDate] = useState(firstExamDate);
  const [quote, setQuote] = useState(quotedAt ? new Date(quotedAt) : null);
  const [paused, setPaused] = useState(!examSignupsOpen);
  const [error, setError] = useState<{ message: string; signIn?: boolean } | null>(null);

  useEffect(() => {
    leaving.current = false;
    return () => { leaving.current = true; };
  }, []);

  useEffect(() => {
    if (paused || trialPhase !== "manual") return;
    const lastAnswer = exam ? undefined : createHistoryStore().getAllEntries().sort((a, b) => b.at - a.at)
      .map(entry => recordExam(entry.id)).find(Boolean);
    const recent = exam ?? lastAnswer ?? readLastQuestion()?.exam;
    const plan = readCheckoutExamPlan(firstExamDate, exam, recent);
    const currentExam = plan?.exam ?? recent;
    if (officialDates || !currentExam) {
      setDates({ exam: currentExam, planDate: plan?.examDate, sessions: officialDates ?? [] });
      return;
    }
    const controller = new AbortController();
    void fetchPublishedExamDates(currentExam, firstExamDate, controller.signal).then(sessions => {
      if (!controller.signal.aborted) setDates({ exam: currentExam, planDate: plan?.examDate, sessions });
    });
    return () => controller.abort();
  }, [exam, firstExamDate, officialDates, paused, trialPhase]);

  const sessions = dates?.sessions.filter(choice => choice.date >= earliestDate) ?? [];
  const planDate = dates?.planDate && dates.planDate >= earliestDate ? dates.planDate : null;
  const defaultSession = defaultPublishedExamDate(sessions);
  const defaultRenewal = limitSource || paused ? "monthly" : planDate || defaultSession ? "exam" : null;
  const intentRenewal = intent === "trial" ? "monthly" : intent;
  const requestedRenewal = chosenRenewal ?? intentRenewal ?? defaultRenewal;
  const renewal = paused && requestedRenewal === "exam" ? null : requestedRenewal;
  const dateOption = chosenDateOption ?? (planDate ? "plan" : defaultSession?.key ?? "manual");
  const selectedDate = (dateOption === "plan" ? planDate : dateOption === "manual" ? manualDate
    : sessions.find(session => session.key === dateOption)?.date) || null;
  const valid = selectedDate !== null && selectedDate >= earliestDate && selectedDate < "9999-12-31" && dayNumber(selectedDate) !== null;
  const ready = !!dates || paused;
  const showForm = trialPhase === "manual" && (ready || !!limitSource || !!intent);
  const canSubmit = renewal === "monthly" || renewal === "exam" && ready && valid;
  const defaultPlan = intent === "exam" ? examSignupsOpen ? "exam" : null : LIMIT_DEFAULT_PLAN;

  useEffect(() => {
    if (!showForm || !limitSource || viewed.current) return;
    viewed.current = true;
    posthogCapture("checkout_plan_viewed", { default_plan: defaultPlan, platform: "web", test_mode: testMode,
      ...(fromCurrentOffer ? { paywall_version: PRACTICE_PAYWALL_VERSION } : {}) });
  }, [defaultPlan, fromCurrentOffer, limitSource, showForm, testMode]);

  async function openCheckout(examDate: string | null, source: "plan_button" | "trial_auto") {
    if (started.current || leaving.current) return;
    if (source === "plan_button" && fromCurrentOffer && !testMode) trackPaywall("checkout_click");
    started.current = true;
    setPending(true);
    setError(null);
    let navigating = false;
    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ terms, examDate, ...(examDate && dates?.exam ? { exam: dates.exam } : {}),
          ...(examDate && examFullMonth && quote ? { quoteStart: fullMonthExamQuoteStart(quote.getTime() / 1000) } : {}),
          ...(returnTo ? { returnTo } : {}) }),
      });
      const value: unknown = await response.json().catch(() => ({}));
      if (leaving.current) return;
      const body = value && typeof value === "object" ? value as { url?: unknown; orderId?: unknown; error?: unknown; recovered?: unknown; firstExamDate?: unknown; quotedAt?: unknown } : {};
      if (!response.ok || typeof body.url !== "string") {
        const code = typeof body.error === "string" ? body.error : "";
        if (code === "exam_signup_paused") {
          setPaused(true);
          if (examDate) setChosenRenewal("exam");
          setError({ message: "試験日で自動終了するプランは受付を休止しています。毎月更新はお申し込みいただけます。" });
          return;
        }
        if (code === "exam_quote_changed" && typeof body.quotedAt === "string") {
          setQuote(new Date(body.quotedAt));
          setError({ message: "終了予定日と支払総額が更新されました。内容を確認してから決済へ進んでください。" });
          return;
        }
        if (code === "invalid_exam_date" && typeof body.firstExamDate === "string" && dayNumber(body.firstExamDate) !== null
          && examDate && examDate < body.firstExamDate) {
          setEarliestDate(body.firstExamDate);
          setChosenRenewal("exam");
          setChosenDateOption(null);
          setManualDate("");
          if (typeof body.quotedAt === "string") setQuote(new Date(body.quotedAt));
          setError({ message: `${examDateLabel(examDate)}を受験日とする申込受付は終了しました。受験日を選び直してください。` });
          return;
        }
        setError({ message: MESSAGES[code] ?? "決済画面を開けませんでした。", signIn: code === "sign_in_required" || purchaseNeedsSignIn(code) });
        return;
      }
      if (body.recovered === true) {
        location.replace(body.url);
        navigating = true;
        return;
      }
      if (!testMode) {
        if (fromCurrentOffer) trackPaywall("checkout");
        await trackDailyFunnel("checkout_started");
      }
      if (leaving.current) return;
      posthogCapture("checkout_started", { plan: "monthly", test_mode: testMode, source,
        ...(limitSource ? { default_plan: defaultPlan, selected_renewal: examDate ? "exam" : "monthly" } : {}),
        ...(fromCurrentOffer ? { platform: "web", paywall_version: PRACTICE_PAYWALL_VERSION } : {}) });
      observeJourney({ stage: "checkout" });
      flushJourney();
      try {
        if (returnTo) {
          saveQuizReturn(window.sessionStorage, returnTo);
          if (typeof body.orderId === "string") saveQuizReturn(window.sessionStorage, returnTo, Date.now(), body.orderId);
        }
      } catch { /* Returning to the question is a convenience; payment does not depend on it. */ }
      location.replace(body.url);
      navigating = true;
    } catch {
      if (!leaving.current) setError({ message: "決済画面を開けませんでした。" });
    } finally {
      if (!navigating) {
        started.current = false;
        if (!leaving.current) {
          setPending(false);
          if (source === "trial_auto") setTrialPhase("manual");
        }
      }
    }
  }
  const openTrial = useEffectEvent(async (href: string, signal: AbortSignal) => {
    const requested = await consumeTrialCheckout(href, signal);
    if (signal.aborted) return;
    if (!requested || trialDays <= 0) {
      setTrialPhase("manual");
      return;
    }
    setTrialPhase("opening");
    void openCheckout(null, "trial_auto");
  });
  useEffect(() => {
    if (!trialCheckoutHref) return;
    const controller = new AbortController();
    void openTrial(trialCheckoutHref, controller.signal);
    return () => controller.abort();
  }, [trialCheckoutHref]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (showForm && canSubmit) void openCheckout(renewal === "exam" ? selectedDate : null, "plan_button");
  }
  const trialTerms = trialDays > 0
    ? <>対象の方は初回{trialDays}日間無料（アカウント・カード<span className="whitespace-nowrap">各1回</span>）。<span className="whitespace-nowrap">無料が終わる日に{monthlyAmount}</span>、以後毎月{monthlyAmount}を自動更新。期間内の解約は請求なし。{usedCardTerms}</>
    : <>申込時に{monthlyAmount}（税込）、以後毎月自動更新。いつでも解約可。</>;
  const offeredDate = renewal === "exam" ? valid ? selectedDate : null : planDate ?? defaultSession?.date ?? null;
  const retryHref = planStartHref(returnTo ?? "", limitSource, {
    intent: renewal ?? undefined, examDate: renewal === "exam" && valid ? selectedDate : null,
  });
  const openingTrial = trialPhase === "opening";
  return <form onSubmit={submit} className="p3-page p3-limit mx-auto w-full max-w-md space-y-4 sm:py-4">
    <div className="space-y-1"><h1 className="text-2xl font-bold">{openingTrial ? "無料体験のお申し込み" : "使う期間を選ぶ"}</h1><MonthlyPrice compact /></div>
    {openingTrial && <p role="status" className="text-sm">決済画面を開いています…</p>}
    {trialPhase === "checking" && <p role="status" className="text-sm">申込内容を確認しています…</p>}
    {showForm && intent === "trial" && trialDays <= 0 && renewal === "monthly" && <p role="status" className="text-sm">このアカウントは無料体験の対象外です。申込前に料金をご確認ください。</p>}
    {trialPhase === "manual" && !showForm && <div role="status" className="min-h-56 rounded-xl border border-border bg-card"><span className="sr-only">使う期間を読み込んでいます</span></div>}
    {showForm && <>
      <ExamEndFields today={earliestDate} exam={dates?.exam} planDate={planDate} sessions={sessions} allowExam={!paused}
        renewal={renewal} onRenewal={setChosenRenewal} dateOption={dateOption} onDateOption={setChosenDateOption}
        manualDate={manualDate} onManualDate={setManualDate} disabled={pending} examLoading={!ready}
        examTerms={examPaymentTerms(offeredDate, quote, examFullMonth, trialDays)} monthlyTerms={trialTerms} />
      {error && <p role="alert" className="text-sm font-semibold text-destructive">{error.message}</p>}
      {!error && paused && renewal === null && <p role="status" className="text-sm">試験日で自動終了するプランは受付を休止しています。</p>}
      {error?.signIn
        ? <Button asChild className="min-h-12 w-full"><Link href={`/auth/signin?switchAccount=1&callbackUrl=${encodeURIComponent(retryHref)}`}>ログインし直す</Link></Button>
        : <Button type="submit" disabled={pending || !canSubmit}
          aria-describedby={renewal === "exam" ? "exam-billing-summary" : renewal === "monthly" ? "monthly-billing-summary" : undefined}
          className="h-auto min-h-12 w-full whitespace-normal py-2 disabled:opacity-100 disabled:bg-[#DDE4DC] disabled:text-[#44564C] dark:disabled:bg-primary-soft dark:disabled:text-primary-soft-foreground">
          {pending ? "決済画面へ移動しています…" : !renewal ? "期間を選んでください" : !canSubmit ? "受験日を選んでください" : "決済へ進む"}
        </Button>}
      <MonthlyLegalLinks />
      {error && !error.signIn && <Link href={fallback} className="text-sm underline">料金・契約の画面へ</Link>}
    </>}
    {returnTo && <Link href={returnTo} onNavigate={() => { leaving.current = true; }}
      className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">元の学習ページに戻る</Link>}
  </form>;
}
