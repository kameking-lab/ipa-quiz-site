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
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { dayNumber } from "@/lib/study-plan/pace";
import { defaultPublishedExamDate, examDateLabel, examEndTimestamp, fullMonthExamFixedDates, fullMonthExamQuoteLabels, fullMonthExamQuoteStart, nextJstDate, trialFirstChargeAt } from "@/lib/billing/exam-end";
import { fetchPublishedExamDates, readCheckoutExamPlan } from "@/lib/billing/exam-end-client";
import { createHistoryStore } from "@/lib/storage/history";
import { readLastQuestion } from "@/lib/storage/last-question";
import { recordExam } from "@/lib/me/records";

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

function examPaymentTerms(date: string | null, quote: Date | null, fullMonth: boolean, trialDays: number) {
  const requestedEnd = date && quote ? examEndTimestamp(date, quote, fullMonth) : null;
  const anchor = quote ? Math.floor(quote.getTime() / 1000) : null;
  if (!fullMonth) {
    const payment = trialDays > 0
      ? `初回${trialDays}日間無料。${requestedEnd && anchor !== null && requestedEnd <= trialFirstChargeAt(anchor, trialDays)
        ? "無料期間内に終了する場合は請求なし。" : `無料期間が終わる日に${price}円。`}`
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
  examFullMonth = true, examSignupsOpen = true, trialDays = PLAN_OFFER.trialDays, testMode = false, fromLimit = false }: {
  terms: string; returnTo: string | null; fallback: string; today: string; firstExamDate?: string; exam?: string;
  officialDates?: PublishedExamDates; quotedAt?: string; examFullMonth?: boolean; examSignupsOpen?: boolean; trialDays?: number; testMode?: boolean; fromLimit?: boolean;
}) {
  const started = useRef(false);
  const [pending, setPending] = useState(false);
  const [dates, setDates] = useState<{ exam?: string | null; planDate?: string | null; sessions: PublishedExamDates } | null>(null);
  const [chosenRenewal, setChosenRenewal] = useState<RenewalChoice | null>(null);
  const [chosenDateOption, setChosenDateOption] = useState<string | null>(null);
  const [manualDate, setManualDate] = useState("");
  const [earliestDate, setEarliestDate] = useState(firstExamDate);
  const [quote, setQuote] = useState(quotedAt ? new Date(quotedAt) : null);
  const [paused, setPaused] = useState(!examSignupsOpen);
  const [error, setError] = useState<{ message: string; signIn?: boolean } | null>(null);
  const self = planStartHref(returnTo ?? "", fromLimit);

  useEffect(() => {
    if (paused) return;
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
  }, [exam, firstExamDate, officialDates, paused, fromLimit]);

  // Size the loading cards from the server's dates while the local plan is read.
  const sessions = (dates?.sessions ?? officialDates ?? []).filter(choice => choice.date >= earliestDate);
  const planDate = dates?.planDate && dates.planDate >= earliestDate ? dates.planDate : null;
  const multipleDates = new Set(sessions.map(session => session.date)).size > 1;
  const defaultSession = fromLimit && multipleDates ? undefined : defaultPublishedExamDate(sessions);
  const renewal = paused
    ? fromLimit && chosenRenewal !== "monthly" ? null : "monthly"
    : chosenRenewal ?? (planDate || defaultSession ? "exam" : null);
  const dateOption = chosenDateOption ?? (planDate ? "plan" : defaultSession?.key ?? (sessions.length ? "" : "manual"));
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
        body: JSON.stringify({ terms, examDate, ...(examDate && dates?.exam ? { exam: dates.exam } : {}),
          ...(examDate && examFullMonth && quote ? { quoteStart: fullMonthExamQuoteStart(quote.getTime() / 1000) } : {}),
          ...(returnTo ? { returnTo } : {}) }),
      });
      const value: unknown = await response.json().catch(() => ({}));
      const body = value && typeof value === "object" ? value as { url?: unknown; orderId?: unknown; error?: unknown; recovered?: unknown; firstExamDate?: unknown; quotedAt?: unknown } : {};
      if (!response.ok || typeof body.url !== "string") {
        const code = typeof body.error === "string" ? body.error : "";
        if (code === "exam_signup_paused") {
          setPaused(true);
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
        setError({ message: MESSAGES[code] ?? "決済画面を開けませんでした。", signIn: purchaseNeedsSignIn(code) });
        return;
      }
      if (body.recovered === true) {
        location.replace(body.url);
        navigating = true;
        return;
      }
      if (!testMode) await trackDailyFunnel("checkout_started");
      posthogCapture("checkout_started", { plan: "monthly", test_mode: testMode, source: "plan_button", from_limit: fromLimit, renewal },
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
      setError({ message: "決済画面を開けませんでした。" });
    } finally {
      if (!navigating) { started.current = false; setPending(false); }
    }
  }
  const trialTerms = trialDays > 0
    ? <><strong>初回{trialDays}日間無料</strong>（アカウント・カード<span className="whitespace-nowrap">各1回</span>）。<span className="whitespace-nowrap">無料が終わる日に{monthlyAmount}</span>、以後毎月{monthlyAmount}を自動更新。期間内の解約は請求なし。</>
    : <>今日{monthlyAmount}、以後毎月{monthlyAmount}を自動更新。</>;
  const offeredDate = renewal === "exam" ? valid ? selectedDate : null : planDate ?? defaultSession?.date ?? null;
  return <form onSubmit={submit} className="p3-page p3-limit mx-auto w-full max-w-lg space-y-4 sm:py-4">
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h1 className="text-xl font-bold sm:text-2xl">使う期間を選ぶ</h1>
      <MonthlyPrice compact />
    </div>
    <ExamEndFields today={earliestDate} exam={dates ? dates.exam : exam} planDate={planDate} sessions={sessions} allowExam={!paused}
      renewal={renewal} onRenewal={setChosenRenewal} dateOption={dateOption} onDateOption={setChosenDateOption}
      manualDate={manualDate} onManualDate={setManualDate} disabled={pending} loading={!ready}
      examTerms={<>{examPaymentTerms(offeredDate, quote, examFullMonth, trialDays)}{examFullMonth && "無料期間なし。"}</>} monthlyTerms={trialTerms} />
    {!ready && <div role="status" className="h-14 rounded-xl bg-muted">
      <span className="sr-only">使う期間を読み込んでいます</span>
    </div>}
    {ready && <>
      {error && <p role="alert" className="text-sm font-semibold text-destructive">{error.message}</p>}
      {error?.signIn
        ? <Button asChild size="xl" className="min-h-14 w-full"><Link href={`/auth/signin?switchAccount=1&callbackUrl=${encodeURIComponent(self)}`}>ログインし直す</Link></Button>
        : <Button type="submit" disabled={pending || !canSubmit}
          aria-describedby={renewal === "exam" ? "exam-billing-summary" : renewal === "monthly" ? "monthly-billing-summary" : undefined}
          size="xl" className="min-h-14 w-full whitespace-normal px-4 py-3 transition-transform disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100">
          {pending ? "決済画面へ移動しています…" : !renewal ? "期間を選んでください" : !canSubmit ? "受験日を選んでください" : "決済へ進む"}
        </Button>}
      <MonthlyLegalLinks />
      {error && !error.signIn && <Link href={fallback} className="study-link">料金・契約の画面へ</Link>}
    </>}
  </form>;
}
