// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PurchaseStatus } from "@/app/billing/PurchaseStatus";
import { AutoCheckout } from "@/app/billing/start/AutoCheckout";
import { SubscriptionEnding } from "@/app/billing/SubscriptionEnding";
import { readQuizReturn } from "@/lib/billing/quiz-return";
afterEach(() => { cleanup(); vi.unstubAllGlobals(); sessionStorage.clear(); localStorage.clear(); });
describe("monthly purchase copy and status", () => {
  it("opens Stripe Checkout once after submitting the exam date and remembers the question to return to", async () => {
    const fetchMock = vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_fixture", orderId: "order-1" }));
    vi.stubGlobal("fetch", fetchMock);
    const replace = vi.fn();
    vi.stubGlobal("location", { ...window.location, replace });
    render(<AutoCheckout terms={"a".repeat(64)} returnTo="/q/ap/2023-spring/am/1" fallback="/billing" today="2026-11-19" exam="ap"
      officialDates={[{ key: "first", date: "2026-12-06", label: "公式日程のテスト", sourceUrl: "https://example.invalid/exam" }]} quotedAt="2026-11-19T00:00:00Z" />);
    expect(screen.getByRole("radio", { name: "試験日まで" })).toBeChecked();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByRole("combobox", { name: "試験の回" })).toHaveValue("first");
    expect(screen.getByRole("radio", { name: "試験日まで" })).toHaveAccessibleDescription(/今日\s*980円\s*（合計980円）\s*。\s*試験後の\s*12月19日\s*に自動終了。/);
    const monthly = screen.getByRole("radio", { name: "毎月更新" });
    expect(monthly).toHaveAccessibleDescription(/初回7日間無料（アカウント・カード\s*各1回\s*）。\s*無料が終わる日に\s*980円\s*、以後毎月\s*980円\s*を自動更新。期間内の解約は請求なし。/);
    expect(screen.getByRole("radio", { name: "毎月更新" })).not.toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
    await waitFor(() => expect(replace).toHaveBeenCalledWith("https://checkout.stripe.com/c/pay/cs_test_fixture"));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/billing/checkout", expect.objectContaining({ method: "POST",
      body: JSON.stringify({ terms: "a".repeat(64), examDate: "2026-12-06", exam: "ap", quoteStart: Date.parse("2026-11-19T00:00:00Z") / 1000,
        returnTo: "/q/ap/2023-spring/am/1" }) }));
    expect(readQuizReturn(sessionStorage, Date.now(), "order-1")).toBe("/q/ap/2023-spring/am/1");
    expect(readQuizReturn(sessionStorage)).toBe("/q/ap/2023-spring/am/1");
  });
  it("shows one short error and a way to the plan page when checkout cannot open", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "subscription_exists" }, { status: 409 })));
    render(<AutoCheckout terms={"a".repeat(64)} returnTo={null} fallback="/billing" today="2026-11-19" />);
    fireEvent.click(screen.getByRole("radio", { name: "毎月更新" }));
    fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("契約済みか、支払確認中の申込があります。");
    expect(screen.getByRole("link", { name: "料金・契約の画面へ" })).toHaveAttribute("href", "/billing");
  });
  it("shows the full charge count range when the quote depends on the checkout time", () => {
    render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2027-01-31" exam="kaigo"
      quotedAt="2027-01-30T23:59:00Z" officialDates={[{ key: "boundary", date: "2027-02-28", label: "試験日", sourceUrl: "https://example.invalid/exam" }]} />);
    expect(screen.getByRole("radio", { name: "試験日まで" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "試験日まで" })).toHaveAccessibleDescription(/計1〜2回・980〜1,960円\s*）。\s*3月1日〜3月31日\s*に自動終了。/);
  });
  it("requires another submit after the price and end date quote changes", async () => {
    const fetchMock = vi.fn(async () => Response.json({ error: "exam_quote_changed", quotedAt: "2027-01-31T00:00:00Z" }, { status: 409 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2027-01-31" exam="kaigo"
      quotedAt="2027-01-30T23:59:00Z" officialDates={[{ key: "boundary", date: "2027-02-28", label: "試験日", sourceUrl: "https://example.invalid/exam" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("終了予定日と支払総額が更新されました");
    expect(screen.getByRole("radio", { name: "試験日まで" })).toHaveAccessibleDescription(/今日\s*980円\s*、2月28日に\s*980円\s*（合計1,960円）\s*。\s*試験後の\s*3月31日\s*に自動終了。/);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("requires a new confirmation when an already-open signup is paused", async () => {
    const fetchMock = vi.fn(async () => Response.json({ error: "exam_signup_paused" }, { status: 409 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2027-01-31" exam="kaigo"
      officialDates={[{ key: "boundary", date: "2027-02-28", label: "試験日", sourceUrl: "https://example.invalid/exam" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("受付を休止しています");
    expect(screen.queryByRole("radio", { name: "試験日まで" })).toBeNull();
    expect(screen.getByRole("radio", { name: "毎月更新" })).toBeChecked();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("labels legacy recurring billing as a renewal date and the monthly rate", () => {
    render(<SubscriptionEnding today="2026-02-01" initial={{
      orderId: "order", periodEnd: "2026-02-28T00:00:00Z", examDate: null, cancelAtPeriodEnd: false,
      nextRenewal: { at: "2026-02-28T00:00:00Z", monthlyAmount: 980 },
    }} />);
    expect(screen.getByText(/次回更新日.*月額980円（税込）/)).toBeInTheDocument();
    expect(screen.queryByText(/請求予定/)).toBeNull();
  });
  it("continues keyboard navigation when opening and closing the renewal settings", () => {
    render(<SubscriptionEnding today="2026-02-01" initial={{
      orderId: "order", periodEnd: "2026-02-28T00:00:00Z", examDate: "2026-02-27", cancelAtPeriodEnd: false,
    }} />);
    const edit = screen.getByRole("button", { name: "更新設定を変更" });
    expect(edit).not.toHaveFocus();
    edit.focus();
    fireEvent.click(edit);
    expect(screen.getByRole("radio", { name: "試験日で自動終了" })).toHaveFocus();
    expect(screen.getByLabelText("受験日")).toHaveValue("2026-02-27");
    fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
    expect(screen.getByRole("button", { name: "更新設定を変更" })).toHaveFocus();
  });
  it("focuses the confirmation when the cancellation removes the edit button", async () => {
    const initial = { orderId: "order", periodEnd: "2026-02-28T00:00:00Z", examDate: null, cancelAtPeriodEnd: false };
    const fetchMock = vi.fn(async () => Response.json({ management: { ...initial, cancelAtPeriodEnd: true } }));
    vi.stubGlobal("fetch", fetchMock);
    render(<SubscriptionEnding today="2026-02-01" initial={initial} />);
    fireEvent.click(screen.getByRole("button", { name: "更新設定を変更" }));
    expect(screen.getByRole("radio", { name: "毎月更新" })).toHaveFocus();
    fireEvent.click(screen.getByRole("radio", { name: /で解約$/ }));
    const submit = screen.getByRole("button", { name: "解約を予約" });
    submit.focus();
    fireEvent.click(submit);
    await waitFor(() => expect(screen.getByRole("status")).toHaveFocus());
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith("/api/billing/ending", expect.objectContaining({
      method: "PATCH", body: JSON.stringify({ orderId: "order", kind: "cancel" }),
    }));
  });
  it("returns focus to the edit button when disabling the save button leaves focus on the body", async () => {
    const initial = { orderId: "order", periodEnd: "2026-02-28T00:00:00Z", examDate: null, cancelAtPeriodEnd: false };
    const response = Promise.withResolvers<Response>();
    vi.stubGlobal("fetch", vi.fn(() => response.promise));
    render(<SubscriptionEnding today="2026-02-01" initial={initial} />);
    fireEvent.click(screen.getByRole("button", { name: "更新設定を変更" }));
    const submit = screen.getByRole("button", { name: "保存" });
    submit.focus();
    fireEvent.click(submit);
    expect(submit).toBeDisabled();

    // JSDOM keeps focus on disabled buttons, so simulate the browser's fallback.
    const activeElement = vi.spyOn(document, "activeElement", "get").mockReturnValue(document.body);
    try {
      response.resolve(Response.json({ management: initial }));
      await screen.findByRole("button", { name: "更新設定を変更" });
    } finally {
      activeElement.mockRestore();
    }
    expect(screen.getByRole("button", { name: "更新設定を変更" })).toHaveFocus();
  });
  it.each([false, true])("preserves focus outside the form during save (outside element blurred: %s)", async (blurOutside) => {
    const initial = { orderId: "order", periodEnd: "2026-02-28T00:00:00Z", examDate: null, cancelAtPeriodEnd: false };
    const response = Promise.withResolvers<Response>();
    vi.stubGlobal("fetch", vi.fn(() => response.promise));
    render(<><a href="#contract">契約・お支払い</a><SubscriptionEnding today="2026-02-01" initial={initial} /></>);
    fireEvent.click(screen.getByRole("button", { name: "更新設定を変更" }));
    const submit = screen.getByRole("button", { name: "保存" });
    submit.focus();
    fireEvent.click(submit);
    expect(submit).toBeDisabled();
    const outsideLink = screen.getByRole("link", { name: "契約・お支払い" });
    outsideLink.focus();
    if (blurOutside) outsideLink.blur();

    response.resolve(Response.json({ management: initial }));

    await screen.findByRole("button", { name: "更新設定を変更" });
    expect(blurOutside ? document.body : outsideLink).toHaveFocus();
  });
  it.each([["duplicate_purchase_google","Google"],["duplicate_purchase_apple","Apple"],["duplicate_purchase_google_apple","Google / Apple"]])("shows only the other login method for %s", async (code,provider) => {
    vi.stubGlobal("fetch", vi.fn(async()=>Response.json({error:code},{status:409})));
    render(<AutoCheckout terms={"a".repeat(64)} returnTo={null} fallback="/billing" today="2026-11-19" />);
    fireEvent.click(screen.getByRole("radio", { name: "毎月更新" }));
    fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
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
