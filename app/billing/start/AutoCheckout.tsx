"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "@/components/navigation/IntentLink";
import { planStartHref, saveQuizReturn } from "@/lib/billing/quiz-return";
import { trackDailyFunnel } from "@/lib/analytics/daily-funnel-client";
import { posthogCapture } from "@/lib/posthog";
import { flushJourney, observeJourney } from "@/lib/billing/journey-client";
import { PURCHASE_MESSAGES, purchaseNeedsSignIn } from "@/lib/billing/purchase-messages";
import { Button } from "@/components/ui/button";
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
  examFullMonth = true, examSignupsOpen = true, trialDays = PLAN_OFFER.trialDays, testMode = false, fromLimit = false }: {
  terms: string; returnTo: string | null; fallback: string; today: string; firstExamDate?: string; exam?: string;
  officialDates?: PublishedExamDates; quotedAt?: string; examFullMonth?: boolean; examSignupsOpen?: boolean; trialDays?: number; testMode?: boolean; fromLimit?: boolean;
}) {
  const started = useRef(false);
  const [pending, setPending] = useState(false);
  const [dates, setDates] = useState<{ exam?: string | null; planDate?: string | null; sessions: PublishedExamDates } | null>(null);
  const [renewal, setRenewal] = useState<RenewalChoice | null>(examSignupsOpen ? "exam" : null);
  const [chosenDateOption, setChosenDateOption] = useState<string | null>(null);
  const [manualDate, setManualDate] = useState("");
  const [earliestDate, setEarliestDate] = useState(firstExamDate);
  const [quote, setQuote] = useState(quotedAt ? new Date(quotedAt) : null);
  const [paused, setPaused] = useState(!examSignupsOpen);
  const [error, setError] = useState<{ message: string; signIn?: boolean } | null>(null);
  const self = planStartHref(returnTo ?? "", fromLimit);

  useEffect(() => {
    if (paused) return;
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
  }, [exam, firstExamDate, officialDates, paused]);

  const sessions = dates?.sessions.filter(choice => choice.date >= earliestDate) ?? [];
  const planDate = dates?.planDate && dates.planDate >= earliestDate ? dates.planDate : null;
  const defaultSession = defaultPublishedExamDate(sessions);
  const dateOption = chosenDateOption ?? (planDate ? "plan" : defaultSession?.key ?? "manual");
  const selectedDate = (dateOption === "plan" ? planDate : dateOption === "manual" ? manualDate
    : sessions.find(session => session.key === dateOption)?.date) || null;
  const valid = selectedDate !== null && selectedDate >= earliestDate && selectedDate < "9999-12-31" && dayNumber(selectedDate) !== null;
  const ready = !!dates || paused;
  const canSubmit = ready && (renewal === "monthly" || renewal === "exam" && valid);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (started.current || !canSubmit) return;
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
          setError({ message: "終了予定日と支払総額が更新されました。内容を確認してから決済へ進んでください。" });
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
        setError({ message: MESSAGES[code] ?? "決済画面を開けませんでした。", signIn: purchaseNeedsSignIn(code) });
        return;
      }
      if (body.recovered === true) {
        location.replace(body.url);
        navigating = true;
        return;
      }
      if (!testMode) await trackDailyFunnel("checkout_started");
      posthogCapture("checkout_started", { plan: "monthly", renewal, test_mode: testMode, source: "plan_button" });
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
      setError({ message: "決済画面を開けませんでした。" });
    } finally {
      if (!navigating) { started.current = false; setPending(false); }
    }
  }
  const trialTerms = trialDays > 0
    ? <>初回{trialDays}日間無料（アカウント・カード<span className="whitespace-nowrap">各1回</span>）。<span className="whitespace-nowrap">無料が終わる日に{monthlyAmount}</span>、以後毎月{monthlyAmount}を自動更新。期間内の解約は請求なし。</>
    : <>今日{monthlyAmount}、以後毎月{monthlyAmount}を自動更新。</>;
  const offeredDate = renewal === "exam" ? valid ? selectedDate : null : planDate ?? defaultSession?.date ?? null;
  const examEnd = renewal === "exam" && selectedDate && quote ? examEndTimestamp(selectedDate, quote, examFullMonth) : null;
  const trial = renewal === "exam" && examFullMonth ? 0 : trialDays;
  return <form onSubmit={submit} className="p3-page p3-limit mx-auto w-full max-w-md space-y-4 sm:py-4">
    <div className="space-y-1"><h1 className="text-2xl font-bold">使う期間を選ぶ</h1><MonthlyPrice compact /></div>
    {!ready && <div role="status" className="min-h-56 rounded-xl border border-border bg-card"><span className="sr-only">使う期間を読み込んでいます</span></div>}
    {ready && <>
      <ExamEndFields today={earliestDate} exam={dates?.exam} planDate={planDate} sessions={sessions} allowExam={!paused}
        renewal={renewal} onRenewal={setRenewal} dateOption={dateOption} onDateOption={setChosenDateOption}
        manualDate={manualDate} onManualDate={setManualDate} disabled={pending}
        examTerms={examPaymentTerms(offeredDate, quote, examFullMonth, trialDays)} monthlyTerms={trialTerms} />
      {canSubmit && <div id="checkout-summary" aria-live="polite" className="space-y-1 text-sm leading-6">
        <p className="font-semibold">{renewal === "exam" ? "期間で自動終了" : "解約まで毎月自動更新"} · 月額{monthlyAmount}（税込）{renewal === "exam" && examFullMonth && "・無料期間なし"}</p>
        {quote && <p>{trial > 0 && "無料期間が適用される場合、"}{nextChargeNotice(Math.floor(quote.getTime() / 1000), trial, examEnd ?? undefined, examFullMonth)}</p>}
        {trial > 0 && <p>以前に無料期間を使ったカードでは、申込時に{monthlyAmount}を請求します。</p>}
        <p>契約管理の「更新設定を変更・解約」からいつでも解約できます。現在の期間末まで利用できます。</p>
      </div>}
      {error && <p role="alert" className="text-sm font-semibold text-destructive">{error.message}</p>}
      {error?.signIn
        ? <Button asChild className="min-h-12 w-full"><Link href={`/auth/signin?switchAccount=1&callbackUrl=${encodeURIComponent(self)}`}>ログインし直す</Link></Button>
        : <Button type="submit" disabled={pending || !canSubmit}
          aria-describedby={renewal ? `${renewal}-billing-summary${canSubmit ? " checkout-summary" : ""}` : undefined}
          className="h-auto min-h-12 w-full whitespace-normal py-2 disabled:opacity-100 disabled:bg-[#DDE4DC] disabled:text-[#44564C] dark:disabled:bg-primary-soft dark:disabled:text-primary-soft-foreground">
          {pending ? "決済画面へ移動しています…" : !renewal ? "期間を選んでください" : !canSubmit ? "受験日を選んでください" : "決済へ進む"}
        </Button>}
      <MonthlyLegalLinks />
      {error && !error.signIn && <Link href={fallback} className="text-sm underline">料金・契約の画面へ</Link>}
    </>}
  </form>;
}
