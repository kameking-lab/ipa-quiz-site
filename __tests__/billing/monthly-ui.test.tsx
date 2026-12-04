// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PurchaseStatus } from "@/app/billing/PurchaseStatus";
import { AutoCheckout } from "@/app/billing/start/AutoCheckout";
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
    expect(screen.getByRole("radio", { name: "試験日まで" })).toHaveAccessibleDescription(/今日980円\s*。\s*試験後の\s*12月19日\s*に自動終了。/);
    expect(screen.getByText(/初回7日間無料。11月26日に980円、以後毎月。/)).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "毎月更新" })).not.toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
    await waitFor(() => expect(replace).toHaveBeenCalledWith("https://checkout.stripe.com/c/pay/cs_test_fixture"));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/billing/checkout", expect.objectContaining({ method: "POST",
      body: JSON.stringify({ terms: "a".repeat(64), examDate: "2026-12-06", exam: "ap", returnTo: "/q/ap/2023-spring/am/1" }) }));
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
  it("omits the total when the charge count can change before Checkout expires", () => {
    render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2026-12-04" exam="kaigo"
      quotedAt="2026-12-04T09:30:00Z" officialDates={[{ key: "boundary", date: "2027-01-04", label: "試験日", sourceUrl: "https://example.invalid/exam" }]} />);
    expect(screen.getByRole("radio", { name: "試験日まで" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "試験日まで" })).toHaveAccessibleDescription(/今日980円\s*、1月4日に\s*980円\s*。\s*試験後の\s*2月4日\s*に自動終了。/);
    expect(screen.queryByText(/合計/)).not.toBeInTheDocument();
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
