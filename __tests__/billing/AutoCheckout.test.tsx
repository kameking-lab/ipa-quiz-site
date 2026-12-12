import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { AutoCheckout } from "@/app/billing/start/AutoCheckout";

const capture = vi.hoisted(() => vi.fn());
vi.mock("@/lib/posthog", () => ({ posthogCapture: capture }));

afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.clearAllMocks(); });

it.each([0, 7])("starts with monthly renewal from the daily limit when trialDays=%i", async trialDays => {
  const fetcher = vi.fn(async () => Response.json({ error: "purchase_check_unavailable" }, { status: 503 }));
  vi.stubGlobal("fetch", fetcher);
  render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing?from=limit" today="2026-11-19" limitSource="limit"
    trialDays={trialDays} officialDates={[{ key: "winter", date: "2027-01-31", label: "試験", sourceUrl: "https://example.com/" }]} />);
  const monthly = screen.getByRole("radio", { name: "毎月更新" });
  expect(monthly).toBeChecked();
  expect(screen.getByRole("radio", { name: "試験日まで" })).not.toBeChecked();
  expect(monthly).toHaveAccessibleDescription(trialDays ? /初回7日間無料.*使用済みのカードでは申込時に980円（税込）/ : /申込時に\s*980円/);
  if (!trialDays) expect(monthly).not.toHaveAccessibleDescription(/日間無料/);
  expect(fetcher).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await screen.findByRole("alert");
  expect(fetcher).toHaveBeenCalledWith("/api/billing/checkout", expect.objectContaining({
    body: JSON.stringify({ terms: "terms", examDate: null }),
  }));
});

it("shows and measures the limit default once while the exam schedule is pending", async () => {
  let finishSchedule!: (response: Response) => void;
  const fetcher = vi.fn(async (url: string) => url === "/api/exam-schedule/ap"
    ? new Promise<Response>(resolve => { finishSchedule = resolve; })
    : Response.json({ error: "purchase_check_unavailable" }, { status: 503 }));
  vi.stubGlobal("fetch", fetcher);
  render(<StrictMode><AutoCheckout terms="terms" returnTo="/q/ap/2023-spring/am/q12" fallback="/billing" today="2026-11-19"
    exam="ap" limitSource="trial_first_v1" /></StrictMode>);

  expect(screen.getByRole("radio", { name: "毎月更新" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "試験日まで" })).toBeDisabled();
  expect(screen.getByRole("status")).toHaveTextContent("試験日程を読み込んでいます");
  expect(capture).toHaveBeenCalledExactlyOnceWith("checkout_plan_viewed", {
    default_plan: "monthly_trial", platform: "web", paywall_version: "trial_first_v1", test_mode: false,
  });
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await screen.findByRole("alert");
  expect(fetcher).toHaveBeenCalledWith("/api/billing/checkout", expect.objectContaining({
    body: JSON.stringify({ terms: "terms", examDate: null, returnTo: "/q/ap/2023-spring/am/q12" }),
  }));
  finishSchedule(Response.json({ sessions: [] }));
  await waitFor(() => expect(screen.getByRole("radio", { name: "試験日まで" })).toBeEnabled());
  fireEvent.click(screen.getByRole("radio", { name: "試験日まで" }));
  expect(screen.getByLabelText("受験日")).toBeVisible();
  expect(capture).toHaveBeenCalledOnce();
});

it("prefills the published date for a regular checkout without counting a limit impression", () => {
  render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2026-11-19"
    officialDates={[{ key: "winter", date: "2027-01-31", label: "試験", sourceUrl: "https://example.com/" }]} />);
  expect(screen.getByRole("radio", { name: "試験日まで" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "毎月更新" })).not.toBeChecked();
  expect(capture).not.toHaveBeenCalled();
});

it.each(["purchase_email_unverified", "duplicate_purchase_google", "duplicate_purchase"])("offers account sign-in for %s and preserves the quiz return path", async code => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: code }, { status: 409 })));
  const returnTo = "/q/ap/2023-spring/am/q12";
  render(<AutoCheckout terms="terms" returnTo={returnTo} fallback="/billing" today="2026-11-19" />);
  fireEvent.click(screen.getByRole("radio", { name: "毎月更新" }));
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  expect(await screen.findByRole("alert")).toHaveTextContent(/ログイン/);
  const link = await screen.findByRole("link", { name: "ログインし直す" });
  const href = new URL(link.getAttribute("href")!, window.location.origin);
  expect(href.pathname).toBe("/auth/signin");
  expect(href.searchParams.get("switchAccount")).toBe("1");
  expect(href.searchParams.get("callbackUrl")).toBe(`/billing/start?returnTo=${encodeURIComponent(returnTo)}&intent=monthly`);
});

it("keeps the plan fallback for a checkout service error", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "purchase_check_unavailable" }, { status: 503 })));
  render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2026-11-19" />);
  fireEvent.click(screen.getByRole("radio", { name: "毎月更新" }));
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  expect(await screen.findByRole("link", { name: "料金・契約の画面へ" })).toHaveAttribute("href", "/billing");
  expect(screen.queryByRole("link", { name: "ログインし直す" })).toBeNull();
});

it("refreshes the earliest exam date if checkout crosses the booking cutoff", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "invalid_exam_date", firstExamDate: "2026-11-20" }, { status: 400 })));
  render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2026-11-19" />);
  expect(screen.getByRole("radio", { name: "毎月更新" })).not.toBeChecked();
  expect(screen.getByRole("radio", { name: "試験日まで" })).not.toBeChecked();
  expect(screen.getByRole("button", { name: "期間を選んでください" })).toBeDisabled();
  expect(screen.queryByLabelText("受験日")).toBeNull();
  fireEvent.click(screen.getByRole("radio", { name: "試験日まで" }));
  const date = await screen.findByLabelText("受験日");
  expect(screen.getByRole("button", { name: "受験日を選んでください" })).toBeDisabled();
  expect(date).toHaveAttribute("min", "2026-11-19");
  fireEvent.change(date, { target: { value: "2026-11-19" } });
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("11月19日を受験日とする申込受付は終了しました");
  expect(await screen.findByLabelText("受験日")).toHaveAttribute("min", "2026-11-20");
});
