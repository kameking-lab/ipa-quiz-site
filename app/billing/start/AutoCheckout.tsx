"use client";
import { useCallback, useEffect, useEffectEvent, useRef, useState, type FormEvent } from "react";
import Link from "@/components/navigation/IntentLink";
import { planStartHref, saveQuizReturn, type CheckoutIntent } from "@/lib/billing/quiz-return";
import { consumeTrialCheckout, type TrialHandoff } from "@/lib/billing/trial-checkout-client";
import { hasRegionalSchedule } from "@/lib/billing/paywall-countdown";
import { trackPaywall } from "@/lib/analytics/paywall-client";
import { PRACTICE_PAYWALL_VERSION, type LimitSource, type PaywallPlan } from "@/lib/billing/paywall";
import { trackDailyFunnel } from "@/lib/analytics/daily-funnel-client";
import { posthogCapture } from "@/lib/posthog";
import { flushJourney, observeJourney } from "@/lib/billing/journey-client";
import { PURCHASE_MESSAGES, purchaseNeedsSignIn } from "@/lib/billing/purchase-messages";
import { Button } from "@/components/ui/button";
import { billingPrimary, billingSurface, billingTitle } from "@/components/billing/billingStyles";
import { MonthlyLegalLinks, MonthlyPrice } from "@/components/billing/MonthlyOffer";
import { ExamEndFields, type RenewalChoice, type PublishedExamDates } from "@/components/billing/ExamEndFields";
import { stripeMinimumYenCharge } from "@/lib/billing/subscription/domain";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { dayNumber } from "@/lib/study-plan/pace";
import { defaultPublishedExamDate, examDateLabel, examEndTimestamp, fullMonthExamFixedDates, fullMonthExamQuoteLabels, fullMonthExamQuoteStart, nextChargeNotice, nextJstDate } from "@/lib/billing/exam-end";
import { fetchPublishedExamDates, readCheckoutExamPlan } from "@/lib/billing/exam-end-client";
import { createHistoryStore } from "@/lib/storage/history";
import { readLastQuestion } from "@/lib/storage/last-question";
import { recordExam } from "@/lib/me/records";

const MESSAGES: Record<string, string> = {
  ...PURCHASE_MESSAGES,
  sign_in_required: "ログインが切れました。もう一度お試しください。",
  subscription_exists: "契約済みか、支払確認中の申込があります。",
  invalid_renewal: "ページを開き直して、使う期間を選び直してください。",
  app_store_subscription_exists: "App Storeで契約済みです。追加購入は不要です。",
  terms_changed: "条件が更新されました。ページを開き直してください。",
  invalid_exam_date: "受験日を選び直してください。",
  exam_writeoff_pending: "前回の最終請求を確認しています。",
  customer_balance_due: "前回のお支払いを確認しています。",
};

const price = PLAN_OFFER.priceYen.toLocaleString("ja-JP");
const monthlyAmount = <span className="whitespace-nowrap">{price}円</span>;
const reconfirm = "内容を確認してから決済へ進んでください。";
const checkoutButton = billingPrimary + " whitespace-normal motion-reduce:transition-none motion-reduce:active:scale-100";

function monthlyChargeNotice(trialDays: number) {
  return nextChargeNotice(Math.floor(Date.now() / 1000), trialDays);
}

function examPaymentTerms(date: string | null, quote: Date | null, fullMonth: boolean, trialDays: number) {
  const requestedEnd = date && quote ? examEndTimestamp(date, quote, fullMonth) : null;
  const anchor = quote ? Math.floor(quote.getTime() / 1000) : null;
  if (!fullMonth) {
    const payment = trialDays > 0
      ? `初回${trialDays}日間無料。無料期間内に終了すれば請求はありません。`
      : `今日${price}円。`;
    return `${payment}${date ? `${examDateLabel(nextJstDate(date))} 0時に自動終了（日本時間）。` : "受験日の翌日に自動終了。"}最終更新分は日割りで、${stripeMinimumYenCharge}円未満なら請求しません。`;
  }
  if (anchor === null || !requestedEnd) {
    return <>今日{monthlyAmount}、以後1か月ごとに{monthlyAmount}。受験日のあと、次の更新日に請求なしで終了。無料期間なし。</>;
  }
  const fixed = fullMonthExamFixedDates(anchor, requestedEnd, PLAN_OFFER.priceYen);
  if (fixed) return <>今日{monthlyAmount}{fixed.renewal && <>、{fixed.renewal}に{monthlyAmount}</>}
    <span className="whitespace-nowrap">（合計{fixed.total}）</span>。<span className="whitespace-nowrap">試験後の{fixed.end}</span>に自動終了。</>;
  const { maxCount, charges, ending } = fullMonthExamQuoteLabels(anchor, requestedEnd, PLAN_OFFER.priceYen);
  return <>今日{monthlyAmount}{maxCount > 1 && <>、以後1か月ごとに{monthlyAmount}</>}（<span className="whitespace-nowrap">計{charges}</span>）。<span className="whitespace-nowrap">{ending}</span>に自動終了。</>;
}

export function AutoCheckout({ terms, returnTo, fallback, today, firstExamDate = today, exam, officialDates, quotedAt,
  examFullMonth = true, examSignupsOpen = true, trialDays = PLAN_OFFER.trialDays, testMode = false, limitSource, fromLimit = !!limitSource,
  intent, trialCheckoutHref, initialExamDate }: {
  terms: string; returnTo: string | null; fallback: string; today: string; firstExamDate?: string; exam?: string;
  officialDates?: PublishedExamDates; quotedAt?: string; examFullMonth?: boolean; examSignupsOpen?: boolean; trialDays?: number; testMode?: boolean; limitSource?: LimitSource; fromLimit?: boolean;
  intent?: CheckoutIntent; trialCheckoutHref?: string; initialExamDate?: string;
}) {
  const fromCurrentOffer = limitSource === PRACTICE_PAYWALL_VERSION;
  const started = useRef(false);
  const viewed = useRef(false);
  const leaving = useRef(false);
  const [pending, setPending] = useState(false);
  const [trialPhase, setTrialPhase] = useState<"checking" | "opening" | "manual">(trialCheckoutHref ? "checking" : "manual");
  const [dates, setDates] = useState<{ exam?: string | null; planDate?: string | null; sessions: PublishedExamDates } | null>(null);
  const trialRequest = intent === "trial" || !!trialCheckoutHref;
  // Keep the plan chosen before sign-in. A trial that cannot open by itself is one tap away.
  const initialRenewal: RenewalChoice | null = trialRequest || intent === "monthly" ? "monthly" : examSignupsOpen ? "exam" : null;
  const [renewal, setRenewal] = useState<RenewalChoice | null>(initialRenewal);
  const [chosenDateOption, setChosenDateOption] = useState<string | null>(initialExamDate ? "manual" : null);
  const [manualDate, setManualDate] = useState(initialExamDate ?? "");
  const [earliestDate, setEarliestDate] = useState(firstExamDate);
  const [quote, setQuote] = useState(quotedAt ? new Date(quotedAt) : null);
  // 無料体験の引き継ぎに失敗して手動になった場合は、ボタンを1画面目に置く（1タップで決済へ）。
  // 上限画面で試験日を選んで来た場合も、確認後1タップで進めるようボタンを先に置く。
  const [quickTrial] = useState(() => (trialRequest && trialDays > 0 && initialRenewal === "monthly")
    || (intent === "exam" && initialRenewal === "exam" && !!initialExamDate));
  const [monthlyNotice, setMonthlyNotice] = useState(() => initialRenewal === "monthly" ? monthlyChargeNotice(trialDays) : "");
  const [paused, setPaused] = useState(!examSignupsOpen);
  const [error, setError] = useState<{ message: string; signIn?: boolean } | null>(null);
  useEffect(() => {
    leaving.current = false;
    return () => { leaving.current = true; };
  }, []);

  function chooseRenewal(choice: RenewalChoice) {
    if (choice === "monthly") setMonthlyNotice(monthlyChargeNotice(trialDays));
    setRenewal(choice);
    setError(previous => previous?.message === reconfirm ? null : previous);
  }

  const refreshMonthlyNotice = useCallback(() => {
    if (renewal !== "monthly" || started.current) return false;
    const notice = monthlyChargeNotice(trialDays);
    if (notice === monthlyNotice) return false;
    setMonthlyNotice(notice);
    setError(previous => previous ?? { message: reconfirm });
    return true;
  }, [monthlyNotice, renewal, trialDays]);

  useEffect(() => {
    if (renewal !== "monthly" || pending) return;
    // Recheck the displayed dates when the page resumes or crosses a date boundary.
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      clearTimeout(timer);
      refreshMonthlyNotice();
      timer = setTimeout(refresh, 60_000 - Date.now() % 60_000);
    };
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [pending, refreshMonthlyNotice, renewal]);

  useEffect(() => {
    if (paused || trialPhase !== "manual") return;
    if (fromLimit && !exam) {
      // A plan from another qualification must not set this order's end date.
      setDates({ sessions: [] });
      return;
    }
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
  }, [exam, firstExamDate, officialDates, paused, fromLimit, trialPhase]);

  // Size the loading cards from the server's dates while the local plan is read.
  const sessions = (dates?.sessions ?? officialDates ?? []).filter(choice => choice.date >= earliestDate);
  const planDate = dates?.planDate && dates.planDate >= earliestDate ? dates.planDate : null;
  const multipleDates = new Set(sessions.map(session => session.date)).size > 1;
  const regional = sessions.some(session => session.regional) || hasRegionalSchedule(dates?.exam ?? exam, sessions);
  const defaultSession = regional || (fromLimit && multipleDates) ? undefined : defaultPublishedExamDate(sessions);
  const dateOption = chosenDateOption ?? (planDate ? "plan" : defaultSession?.key ?? (sessions.length ? "" : "manual"));
  const selectedDate = (dateOption === "plan" ? planDate : dateOption === "manual" ? manualDate
    : sessions.find(session => session.key === dateOption)?.date) || null;
  const valid = selectedDate !== null && selectedDate >= earliestDate && selectedDate < "9999-12-31" && dayNumber(selectedDate) !== null;
  const ready = !!dates || paused;
  const hasSelection = renewal === "monthly" || renewal === "exam" && valid;
  const canSubmit = ready && hasSelection;
  const defaultPlan = initialRenewal;
  const handoffSent = useRef(false);
  const reportHandoff = useCallback((result: "opening" | "manual", reason: string, locks?: boolean) => {
    if (!fromCurrentOffer || testMode || handoffSent.current) return;
    handoffSent.current = true;
    const plan: PaywallPlan = trialRequest ? "trial" : intent === "exam" ? "exam" : intent === "monthly" ? "monthly" : "choose";
    trackPaywall("handoff", false, null, { plan, result, reason, ...(locks === undefined ? {} : { locks }) });
    posthogCapture("checkout_handoff", { plan, result, reason, ...(locks === undefined ? {} : { locks }), platform: "web", paywall_version: PRACTICE_PAYWALL_VERSION });
  }, [fromCurrentOffer, intent, testMode, trialRequest]);
  useEffect(() => {
    // Without a saved attempt there is nothing to consume: report the one-tap form once.
    if (trialCheckoutHref) return;
    reportHandoff("manual", trialRequest ? "no_attempt" : intent === "exam" ? "exam" : "plan_choice");
  }, [intent, reportHandoff, trialCheckoutHref, trialRequest]);
  useEffect(() => {
    if (trialPhase !== "manual" || !limitSource || viewed.current) return;
    viewed.current = true;
    posthogCapture("checkout_plan_viewed", { default_plan: defaultPlan, platform: "web", test_mode: testMode,
      ...(fromCurrentOffer ? { paywall_version: PRACTICE_PAYWALL_VERSION } : {}) });
  }, [defaultPlan, fromCurrentOffer, limitSource, trialPhase, testMode]);

  async function openCheckout(renewal: RenewalChoice, source: "plan_button" | "trial_auto") {
    if (started.current || leaving.current) return;
    const plan: PaywallPlan = renewal === "exam" ? "exam" : trialDays > 0 ? "trial" : "monthly";
    if (source === "plan_button" && fromCurrentOffer && !testMode) trackPaywall("checkout_click", false, null, { plan });
    const examDate = renewal === "exam" ? selectedDate : null;
    started.current = true;
    setPending(true);
    setError(null);
    let navigating = false;
    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ terms, renewal, examDate, ...(examDate && dates?.exam ? { exam: dates.exam } : {}),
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
          setRenewal(null);
          setError({ message: "期間で自動終了するプランは受付を休止しています。" });
          return;
        }
        if (code === "exam_quote_changed" && typeof body.quotedAt === "string") {
          setQuote(new Date(body.quotedAt));
          setError({ message: "終了予定日と支払総額が更新されました。" + reconfirm });
          return;
        }
        if (code === "invalid_exam_date" && typeof body.firstExamDate === "string" && dayNumber(body.firstExamDate) !== null
          && examDate && examDate < body.firstExamDate) {
          setEarliestDate(body.firstExamDate);
          setRenewal("exam");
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
        if (fromCurrentOffer) trackPaywall("checkout", false, null, { plan, result: source === "trial_auto" ? "opening" : "manual" });
        await trackDailyFunnel("checkout_started");
      }
      if (leaving.current) return;
      posthogCapture("checkout_started", { plan: "monthly", test_mode: testMode, source, from_limit: fromLimit, renewal,
        ...(limitSource ? { default_plan: defaultPlan, selected_renewal: renewal } : {}),
        ...(fromCurrentOffer ? { platform: "web", paywall_version: PRACTICE_PAYWALL_VERSION } : {}) },
        typeof body.orderId === "string" ? body.orderId : undefined);
      observeJourney({ stage: "checkout" });
      flushJourney();
      try {
        if (returnTo) {
          saveQuizReturn(window.sessionStorage, returnTo);
          if (typeof body.orderId === "string") saveQuizReturn(window.sessionStorage, returnTo, Date.now(), body.orderId, fromLimit);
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
    const handoff: TrialHandoff = await consumeTrialCheckout(href, signal);
    if (signal.aborted) return;
    if (!handoff.ok || trialDays <= 0) {
      reportHandoff("manual", handoff.ok ? "ineligible" : handoff.reason, handoff.locks);
      setTrialPhase("manual");
      return;
    }
    reportHandoff("opening", "matched", handoff.locks);
    setTrialPhase("opening");
    void openCheckout("monthly", "trial_auto");
  });
  useEffect(() => {
    if (!trialCheckoutHref) return;
    const controller = new AbortController();
    void openTrial(trialCheckoutHref, controller.signal);
    return () => controller.abort();
  }, [trialCheckoutHref]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (trialPhase === "manual" && renewal && canSubmit && !refreshMonthlyNotice()) void openCheckout(renewal, "plan_button");
  }
  const trialTerms = trialDays > 0
    ? <><strong>初回{trialDays}日間無料</strong>（アカウント・カード<span className="whitespace-nowrap">各1回</span>）。<span className="whitespace-nowrap">無料が終わる日に{monthlyAmount}</span>、以後毎月{monthlyAmount}を自動更新。期間内の解約は請求なし。無料体験に使用済みのカードでは申込時に{price}円（税込）を請求します。</>
    : <>申込時に{monthlyAmount}（税込）、以後毎月{monthlyAmount}を自動更新。</>;
  const offeredDate = renewal === "exam" ? valid ? selectedDate : null : planDate ?? defaultSession?.date ?? null;
  const retryHref = planStartHref(returnTo ?? "", limitSource, {
    intent: renewal ?? (trialRequest ? "trial" : undefined), examDate: renewal === "exam" && valid ? selectedDate : null,
  });
  const openingTrial = trialPhase === "opening";
  const examEnd = renewal === "exam" && selectedDate && quote ? examEndTimestamp(selectedDate, quote, examFullMonth) : null;
  const trial = renewal === "exam" && examFullMonth ? 0 : trialDays;
  const notice = renewal === "monthly" ? monthlyNotice
    : quote && nextChargeNotice(Math.floor(quote.getTime() / 1000), trial, examEnd ?? undefined, examFullMonth);
  const checkoutBlock = <>
    {hasSelection && <div id="checkout-summary" aria-live="polite" className="space-y-1 text-[13px] leading-[1.7] text-pretty text-muted-foreground aria-hidden:invisible"
      aria-hidden={!ready} inert={!ready}>
      <p className="text-sm font-bold text-[#1E2A24] dark:text-[#E9EEEA]">{renewal === "exam" ? "期間で自動終了" : "解約まで毎月自動更新"} · 月額{monthlyAmount}（税込）{renewal === "exam" && examFullMonth && "・無料期間なし"}</p>
      {quickTrial && renewal === "exam" ? <p className="font-semibold text-[#1E2A24] dark:text-[#E9EEEA]">{examPaymentTerms(offeredDate, quote, examFullMonth, trialDays)}</p>
        : notice && <p>{trial > 0 && "無料期間が適用される場合、"}{notice}</p>}
      {trial > 0 && renewal === "exam" && <p>以前に無料期間を使ったカードでは、申込時に{monthlyAmount}を請求します。</p>}
      <p>契約管理の「更新設定を変更・解約」からいつでも解約できます。現在の期間末まで利用できます。</p>
    </div>}
    {!ready && <div role="status" className="h-14 rounded-[14px] bg-muted">
      <span className="sr-only">使う期間を読み込んでいます</span>
    </div>}
    {ready && <>
      {error && <p role="alert" className="text-sm font-semibold text-destructive">{error.message}</p>}
      {error?.signIn
        ? <Button asChild size="xl" className={checkoutButton}><Link href={`/auth/signin?switchAccount=1&callbackUrl=${encodeURIComponent(retryHref)}`}>ログインし直す</Link></Button>
        : <Button type="submit" disabled={pending || !canSubmit}
          aria-describedby={renewal ? `${renewal}-billing-summary${canSubmit ? " checkout-summary" : ""}` : undefined}
          size="xl" className={checkoutButton + " disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"}>
          {pending ? "決済画面へ移動しています…" : !renewal ? "期間を選んでください" : !canSubmit ? "受験日を選んでください"
            : renewal === "monthly" && trialDays > 0 ? `${trialDays}日間無料で始める（カード登録へ）` : "決済へ進む"}
        </Button>}
    </>}
  </>;
  return <form onSubmit={submit} className={`p3-page p3-limit mx-auto w-full max-w-lg space-y-3 sm:space-y-4 sm:py-4 ${billingSurface}`}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-1 gap-y-1 [&>p]:text-[13px] [&_strong]:mx-0.5 [&_strong]:text-[28px] sm:[&_strong]:text-[32px]">
      <h1 className={billingTitle}>{openingTrial ? "無料体験のお申し込み" : "使う期間を選ぶ"}</h1>
      <MonthlyPrice compact />
    </div>
    {openingTrial && <p role="status" className="text-sm">決済画面を開いています…</p>}
    {trialPhase === "checking" && <p role="status" className="text-sm">申込内容を確認しています…</p>}
    {trialPhase === "manual" && <>
    {trialRequest && trialDays <= 0 && <p role="status" className="text-sm">このアカウントは無料体験の対象外です。申込前に料金をご確認ください。</p>}
    {trialRequest && trialDays > 0 && renewal === "monthly" && <p role="status" className="text-sm">ログインできました。内容を確認して、下のボタンから無料体験を始めてください。</p>}
    {quickTrial && <>{checkoutBlock}<p className="pt-2 text-sm font-bold">{renewal === "exam" ? "受験日・ほかの期間を変える" : "ほかの期間を選ぶ"}</p></>}
    <ExamEndFields today={earliestDate} exam={dates ? dates.exam : exam} planDate={planDate} sessions={sessions} allowExam={!paused}
      renewal={renewal} onRenewal={chooseRenewal} dateOption={dateOption} onDateOption={setChosenDateOption}
      manualDate={manualDate} onManualDate={setManualDate} disabled={pending} loading={!ready}
      examTerms={examPaymentTerms(offeredDate, quote, examFullMonth, trialDays)} monthlyTerms={trialTerms} />
    {!quickTrial && checkoutBlock}
    <MonthlyLegalLinks />
    {ready && error && !error.signIn && <Link href={fallback} className="study-link">料金・契約の画面へ</Link>}
    </>}
    {returnTo && <Link href={returnTo} onNavigate={() => { leaving.current = true; }}
      className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">元の学習ページに戻る</Link>}
  </form>;
}
