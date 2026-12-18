// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PurchaseStatus } from "@/app/billing/PurchaseStatus";
import { AutoCheckout } from "@/app/billing/start/AutoCheckout";
import { SubscriptionEnding } from "@/app/billing/SubscriptionEnding";
import { ManageSubscriptionButton } from "@/app/billing/ManageSubscriptionButton";
import { readQuizReturn } from "@/lib/billing/quiz-return";
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); sessionStorage.clear(); localStorage.clear(); });
// The submit button reads "決済へ進む", or "N日間無料で始める（カード登録へ）" for a trial.
const CHECKOUT_BUTTON = /^(決済へ進む|\d+日間無料で始める（カード登録へ）)$/;
describe("monthly purchase copy and status", () => {
  it("keeps renewal opt-in when the exam offer is unavailable at page load", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2027-01-31T00:00:00Z"));
    render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2027-01-31"
      quotedAt="2027-01-31T00:00:00Z" trialDays={0} examSignupsOpen={false} />);
    const monthly = screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" });
    expect(monthly).not.toBeChecked();
    expect(screen.getByRole("button", { name: "期間を選んでください" })).toBeDisabled();
    fireEvent.click(monthly);
    const button = screen.getByRole("button", { name: CHECKOUT_BUTTON });
    expect(button).toHaveAccessibleDescription(/解約まで毎月自動更新.*月額\s*980円\s*（税込）.*次回請求日 2月28日.*更新設定を変更・解約/);
  });
  it.each(["midnight", "pageshow", "visibilitychange", "focus", "submit"])("refreshes the recurring charge date on %s before checkout", async trigger => {
    vi.useFakeTimers();
    const quotedAt = "2027-01-03T00:30:00+09:00";
    vi.setSystemTime(new Date(quotedAt));
    const fetcher = vi.fn(async () => Response.json({ error: "subscription_exists" }, { status: 409 }));
    vi.stubGlobal("fetch", fetcher);
    render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2027-01-03" quotedAt={quotedAt} />);
    fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
    const button = screen.getByRole("button", { name: CHECKOUT_BUTTON });
    expect(button).toHaveAccessibleDescription(/次回請求日 1月10日（1月3日申込の場合）。次回請求日 1月11日（1月4日申込の場合）。/);
    if (trigger === "midnight") {
      vi.setSystemTime(new Date("2027-01-03T23:59:00+09:00"));
      act(() => vi.advanceTimersByTime(60_000));
    } else {
      vi.setSystemTime(new Date("2027-01-04T00:30:00+09:00"));
      if (trigger === "submit") fireEvent.click(button);
      else fireEvent(trigger === "visibilitychange" ? document : window, new Event(trigger));
    }
    expect(button).toHaveAccessibleDescription(trigger === "midnight" ? /次回請求日 1月11日。/ : /次回請求日 1月11日（1月4日申込の場合）。次回請求日 1月12日（1月5日申込の場合）。/);
    expect(screen.getByRole("alert")).toHaveTextContent("内容を確認してから決済へ進んでください。");
    expect(fetcher).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(button); });
    expect(fetcher).toHaveBeenCalledExactlyOnceWith("/api/billing/checkout", expect.objectContaining({
      body: JSON.stringify({ terms: "terms", renewal: "monthly", examDate: null }),
    }));
  });
  it.each([null, "2026-03-16"])("books cancellation through the same form for exam date %s", async examDate => {
    const periodEnd = "2026-02-28T00:00:00Z";
    const fetcher = vi.fn(async () => Response.json({ management: { orderId: "order", periodEnd, examDate: null, cancelAtPeriodEnd: true } }));
    vi.stubGlobal("fetch", fetcher);
    render(<SubscriptionEnding today="2026-02-01" initial={{
      orderId: "order", periodEnd, examDate, cancelAtPeriodEnd: false, nextRenewal: { at: periodEnd, monthlyAmount: 980 },
    }} />);
    fireEvent.click(screen.getByRole("button", { name: "更新設定を変更・解約" }));
    fireEvent.click(screen.getByRole("radio", { name: /で解約$/ }));
    fireEvent.click(screen.getByRole("button", { name: "解約を予約" }));
    expect(await screen.findByText(/解約予約済み/)).toBeInTheDocument();
    expect(fetcher).toHaveBeenCalledExactlyOnceWith("/api/billing/ending", expect.objectContaining({
      method: "PATCH", body: JSON.stringify({ orderId: "order", kind: "cancel" }),
    }));
    expect(screen.queryByText(/次回更新日/)).toBeNull();
  });
  it("opens the subscription portal in one click", async () => {
    const url = "https://billing.stripe.com/p/session/monthly";
    const assign = vi.fn();
    vi.stubGlobal("location", { ...window.location, assign });
    const fetcher = vi.fn(async () => Response.json({ url }));
    vi.stubGlobal("fetch", fetcher);
    render(<ManageSubscriptionButton label="契約・お支払い" />);
    fireEvent.click(screen.getByRole("button", { name: "契約・お支払い" }));
    await waitFor(() => expect(assign).toHaveBeenCalledExactlyOnceWith(url));
    expect(fetcher).toHaveBeenCalledExactlyOnceWith("/api/billing/portal", expect.objectContaining({ method: "POST", body: "{}" }));
  });
  it("opens Stripe Checkout once after submitting the exam date and remembers the question to return to", async () => {
    const fetchMock = vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_fixture", orderId: "order-1" }));
    vi.stubGlobal("fetch", fetchMock);
    const replace = vi.fn();
    vi.stubGlobal("location", { ...window.location, replace });
    render(<AutoCheckout terms={"a".repeat(64)} returnTo="/q/ap/2023-spring/am/1" fallback="/billing" today="2026-11-19" exam="ap"
      officialDates={[{ key: "first", date: "2026-12-06", label: "公式日程のテスト", sourceUrl: "https://example.invalid/exam" }]} quotedAt="2026-11-19T00:00:00Z" />);
    expect(screen.getByRole("radio", { name: "期間で自動終了" })).toBeChecked();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByRole("combobox", { name: "試験の回" })).toHaveValue("first");
    expect(screen.getByRole("radio", { name: "期間で自動終了" })).toHaveAccessibleDescription(/今日\s*980円\s*（合計980円）\s*。\s*試験後の\s*12月19日\s*に自動終了。/);
    const monthly = screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" });
    expect(screen.getByText("初回7日間無料", { selector: "strong" })).toBeVisible();
    expect(monthly).toHaveAccessibleDescription(/初回7日間無料\s（アカウント・カード\s*各1回\s*）。\s*無料が終わる日に\s*980円\s*、以後毎月\s*980円\s*を自動更新。期間内の解約は請求なし。/);
    expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).not.toBeChecked();
    expect(screen.getByRole("button", { name: CHECKOUT_BUTTON })).toHaveAccessibleDescription(/期間で自動終了.*次回請求なし.*更新設定を変更・解約/);
    fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
    await waitFor(() => expect(replace).toHaveBeenCalledWith("https://checkout.stripe.com/c/pay/cs_test_fixture"));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/billing/checkout", expect.objectContaining({ method: "POST",
      body: JSON.stringify({ terms: "a".repeat(64), renewal: "exam", examDate: "2026-12-06", exam: "ap", quoteStart: Date.parse("2026-11-19T00:00:00Z") / 1000,
        returnTo: "/q/ap/2023-spring/am/1" }) }));
    expect(readQuizReturn(sessionStorage, Date.now(), "order-1")).toBe("/q/ap/2023-spring/am/1");
    expect(readQuizReturn(sessionStorage)).toBe("/q/ap/2023-spring/am/1");
  });
  it("shows one short error and a way to the plan page when checkout cannot open", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "subscription_exists" }, { status: 409 })));
    render(<AutoCheckout terms={"a".repeat(64)} returnTo={null} fallback="/billing" today="2026-11-19" />);
    fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
    fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
    expect(await screen.findByRole("alert")).toHaveTextContent("契約済みか、支払確認中の申込があります。");
    expect(screen.getByRole("link", { name: "料金・契約の画面へ" })).toHaveAttribute("href", "/billing");
  });
  it("shows the full charge count range when the quote depends on the checkout time", () => {
    render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2027-01-31" exam="kaigo"
      quotedAt="2027-01-30T23:59:00Z" officialDates={[{ key: "boundary", date: "2027-02-28", label: "試験日", sourceUrl: "https://example.invalid/exam" }]} />);
    expect(screen.getByRole("radio", { name: "期間で自動終了" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "期間で自動終了" })).toHaveAccessibleDescription(/計1〜2回・980〜1,960円\s*）。\s*3月1日〜3月31日\s*に自動終了。/);
  });
  it("requires another submit after the price and end date quote changes", async () => {
    const fetchMock = vi.fn(async () => Response.json({ error: "exam_quote_changed", quotedAt: "2027-01-31T00:00:00Z" }, { status: 409 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2027-01-31" exam="kaigo"
      quotedAt="2027-01-30T23:59:00Z" officialDates={[{ key: "boundary", date: "2027-02-28", label: "試験日", sourceUrl: "https://example.invalid/exam" }]} />);
    fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
    expect(await screen.findByRole("alert")).toHaveTextContent("終了予定日と支払総額が更新されました");
    expect(screen.getByRole("radio", { name: "期間で自動終了" })).toHaveAccessibleDescription(/今日\s*980円\s*、2月28日に\s*980円\s*（合計1,960円）\s*。\s*試験後の\s*3月31日\s*に自動終了。/);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("requires a new confirmation when an already-open signup is paused", async () => {
    const fetchMock = vi.fn(async () => Response.json({ error: "exam_signup_paused" }, { status: 409 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2027-01-31" exam="kaigo"
      officialDates={[{ key: "boundary", date: "2027-02-28", label: "試験日", sourceUrl: "https://example.invalid/exam" }]} />);
    fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
    expect(await screen.findByRole("alert")).toHaveTextContent("受付を休止しています");
    expect(screen.queryByRole("radio", { name: "期間で自動終了" })).toBeNull();
    expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).not.toBeChecked();
    expect(screen.getByRole("button", { name: "期間を選んでください" })).toBeDisabled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("labels legacy recurring billing as a renewal date and the monthly rate", () => {
    render(<SubscriptionEnding today="2026-02-01" initial={{
      orderId: "order", periodEnd: "2026-02-28T00:00:00Z", examDate: null, cancelAtPeriodEnd: false,
      nextRenewal: { at: "2026-02-28T00:00:00Z", monthlyAmount: 980 },
    }} />);
    expect(screen.getByText(/次回更新日.*月額980円（税込）/)).toHaveTextContent("2026年2月28日 9:00（日本時間）");
    expect(screen.queryByText(/請求予定/)).toBeNull();
  });
  it.each([["duplicate_purchase_google","Google"],["duplicate_purchase_apple","Apple"],["duplicate_purchase_google_apple","Google / Apple"]])("shows only the other login method for %s", async (code,provider) => {
    vi.stubGlobal("fetch", vi.fn(async()=>Response.json({error:code},{status:409})));
    render(<AutoCheckout terms={"a".repeat(64)} returnTo={null} fallback="/billing" today="2026-11-19" />);
    fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
    fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
    expect(await screen.findByRole("alert")).toHaveTextContent(`このメールアドレスの別のアカウント（${provider}）で購入済みです。そちらでログインしてください。`);
  });
  it("shows period-end cancellation and management without claiming no auto-renewal", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ billingModel: "subscription", entitled: true, canManage: true,
      subscription: { status: "active", cancelAtPeriodEnd: true, periodEnd: "2026-02-28T00:00:00Z" },
      purchase: { id: "fixture", status: "paid", expiresAt: "2026-02-28T00:00:00Z" } })));
    render(<PurchaseStatus order="fixture" />);
    await waitFor(() => expect(screen.getByText("期間末の解約予約済みです。次回の自動更新は停止します。")).toBeTruthy());
    fireEvent.click(screen.getByText("注文・契約の詳細"));
    expect(screen.queryByText(/自動更新はありません/)).toBeNull();
    expect(screen.getByRole("button", { name: "契約管理・解約・支払方法の変更" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "購入が完了しました" })).toBeTruthy();
  });
});
