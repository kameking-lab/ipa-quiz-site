import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { PostHog } from "posthog-js";
import { setPostHogClient } from "@/lib/posthog";
import { AutoCheckout } from "@/app/billing/start/AutoCheckout";
import { PurchaseStatus } from "@/app/billing/PurchaseStatus";
vi.mock("@/app/billing/QuizResumeLinks", () => ({ QuizResumeLinks: () => null }));
vi.mock("@/app/billing/ManageSubscriptionButton", () => ({ ManageSubscriptionButton: () => null }));
const capture = vi.fn().mockReturnValue({});
const track = vi.hoisted(() => vi.fn());
const trackDaily = vi.hoisted(() => vi.fn());
vi.mock("@/lib/analytics/events", () => ({ trackEvent: track }));
vi.mock("@vercel/analytics", () => ({ track: trackDaily }));
beforeEach(() => {
  localStorage.clear(); sessionStorage.clear(); capture.mockClear(); track.mockClear(); trackDaily.mockClear();
  history.replaceState({}, "", "/billing?utm_source=tsugino_shikaku&utm_content=fp3.hero");
  setPostHogClient({ capture } as unknown as PostHog);
});
afterEach(() => { cleanup(); setPostHogClient(null); vi.unstubAllGlobals(); });

it.each(["exam", "monthly"])("records %s once without sending the order ID or exam date", async renewal => {
  const fetcher = vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_fixture", orderId: "private-order" }));
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal("location", { ...window.location, replace: vi.fn() });
  render(<AutoCheckout terms="test" returnTo={null} fallback="/billing" today="2026-11-19" testMode limitSource="trial_first_v1" />);
  expect(screen.getByRole("radio", { name: "期間で自動終了" })).toBeChecked();
  if (renewal === "monthly") fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
  else fireEvent.change(screen.getByLabelText("受験日"), { target: { value: "2026-12-27" } });
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await waitFor(() => expect(capture.mock.calls.some(call => call[0] === "checkout_started")).toBe(true));
  const events = capture.mock.calls.filter(call => call[0] === "checkout_started");
  expect(events).toHaveLength(1);
  expect(events[0][1]).toMatchObject({ plan: "monthly", test_mode: true, paywall_version: "trial_first_v1", utm_content: "fp3.hero",
    default_plan: "exam", selected_renewal: renewal });
  expect(events[0][1]).toMatchObject({ plan: "monthly", renewal, test_mode: true, utm_content: "fp3.hero" });
  expect(JSON.stringify(events)).not.toContain("private-order");
  expect(JSON.stringify(events)).not.toContain("2026-12-27");
  expect(fetcher).toHaveBeenCalledWith("/api/billing/checkout", expect.objectContaining({
    body: JSON.stringify({ terms: "test", renewal, examDate: renewal === "exam" ? "2026-12-27" : null }),
  }));
  expect(fetcher).toHaveBeenCalledTimes(1);
});
it.each([false, true])("counts a live paywall checkout only when a new session is created (recovered=%s)", async recovered => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/fixture", recovered })));
  vi.stubGlobal("location", { ...window.location, replace: vi.fn() });
  render(<AutoCheckout terms="terms" today="2026-12-11" returnTo={null} fallback="/billing" examSignupsOpen={false} limitSource="trial_first_v1" />);
  fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await waitFor(() => expect(location.replace).toHaveBeenCalledOnce());
  const steps = track.mock.calls.map(([event]) => event);
  expect(steps).toEqual((recovered ? ["checkout_click"] : ["checkout_click", "checkout"]).map(step => ({
    name: "practice_paywall", step, paywall_version: "trial_first_v1",
  })));
});

it("records the default for a pre-rollout link without assigning an offer version", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/fixture" })));
  vi.stubGlobal("location", { ...window.location, replace: vi.fn() });
  render(<AutoCheckout terms="terms" today="2026-12-11" returnTo={null} fallback="/billing" limitSource="limit" />);
  fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await waitFor(() => expect(location.replace).toHaveBeenCalledOnce());
  expect(track).not.toHaveBeenCalled();
  const checkout = capture.mock.calls.find(([name]) => name === "checkout_started")?.[1];
  expect(checkout).toMatchObject({ default_plan: "exam", selected_renewal: "monthly" });
  expect(checkout).not.toHaveProperty("paywall_version");
});

it("does not count a failed checkout", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "sign_in_required" }, { status: 401 })));
  render(<AutoCheckout terms="test" returnTo={null} fallback="/billing" today="2026-11-19" />);
  fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await screen.findByRole("alert");
  expect(capture.mock.calls.some(call => call[0] === "checkout_started")).toBe(false);
});
it.each(["pending", "failed", "refunded", "expired"])("does not count a %s status as a completed application", async status => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ entitled: false, expiresAt: null, purchase: { id: "private-order", status, expiresAt: null } })));
  render(<PurchaseStatus order="private-order" canceled testMode={false} />);
  await waitFor(() => expect(screen.getByRole("button", { name: "購入状況を再確認" })).toBeEnabled());
  expect(capture.mock.calls.some(call => call[0] === "checkout_completed")).toBe(false);
});
it("counts paid and entitled confirmation once across remounts, retaining attribution after sign-in", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ billingModel: "subscription", entitled: true, expiresAt: null,
    purchase: { id: "private-order", status: "paid", expiresAt: null } })));
  const view = render(<PurchaseStatus order="private-order" testMode={false} />);
  await screen.findByText("購入が完了しました");
  view.unmount(); render(<PurchaseStatus order="private-order" testMode={false} />);
  await screen.findByText("購入が完了しました");
  const events = capture.mock.calls.filter(call => call[0] === "checkout_completed");
  expect(events).toHaveLength(1);
  expect(events[0][1]).toMatchObject({ test_mode: false, plan: "monthly", utm_source: "tsugino_shikaku" });
  expect(JSON.stringify(events)).not.toContain("private-order");
});

it("records the exam default when the learner switches back to the exam date", async () => {
  const fetcher = vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/fixture" }));
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal("location", { ...window.location, replace: vi.fn() });
  render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2026-12-11" limitSource="trial_first_v1" testMode
    exam="ap" officialDates={[{ key: "winter", date: "2027-01-31", label: "試験", sourceUrl: "https://example.com/" }]} />);
  const exam = screen.getByRole("radio", { name: "期間で自動終了" });
  expect(exam).toBeChecked();
  fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
  expect(exam).not.toBeChecked();
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).toBeChecked();
  fireEvent.click(exam);
  expect(screen.getByRole("combobox", { name: "試験の回" })).toHaveValue("winter");
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await waitFor(() => expect(location.replace).toHaveBeenCalledOnce());
  expect(fetcher).toHaveBeenCalledWith("/api/billing/checkout", expect.objectContaining({
    body: JSON.stringify({ terms: "terms", renewal: "exam", examDate: "2027-01-31", exam: "ap" }),
  }));
  expect(capture).toHaveBeenCalledWith("checkout_started", expect.objectContaining({
    default_plan: "exam", selected_renewal: "exam",
  }), expect.objectContaining({ send_instantly: true }));
});

vi.mock("@/lib/frequency/config", async original => ({
  ...await original<typeof import("@/lib/frequency/config")>(),
  FREQUENCY_PUBLIC: true,
}));

it("attributes the frequent-mode Checkout and confirmed purchase on both analytics services", async () => {
  const returnTo = "/quiz?mode=frequent&exam=ap&question=ap-2025a-am-q1";
  const fetcher = vi.fn(async (url: string) => url === "/api/billing/checkout"
    ? Response.json({ url: "https://checkout.stripe.com/c/pay/fixture", orderId: "frequent-order" })
    : Response.json({ billingModel: "subscription", entitled: true, expiresAt: null,
      purchase: { id: "frequent-order", status: "paid", expiresAt: null, returnTo } }));
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal("location", { ...window.location, replace: vi.fn() });
  const form = render(<AutoCheckout terms="terms" today="2026-12-11" returnTo={returnTo} fallback="/billing"
    examSignupsOpen={false} limitSource="trial_first_v1" />);
  fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await waitFor(() => expect(capture).toHaveBeenCalledWith("checkout_started",
    expect.objectContaining({ source: "frequent", checkout_trigger: "plan_button" }), expect.anything()));
  expect(track).toHaveBeenCalledWith({ name: "checkout_started", source: "frequent", plan: "monthly" });
  expect(track).toHaveBeenCalledWith(expect.objectContaining({ name: "practice_paywall", step: "checkout", mode: "frequent" }));
  expect(trackDaily).not.toHaveBeenCalledWith("checkout_started");
  form.unmount();

  const confirmation = render(<PurchaseStatus order="frequent-order" testMode={false} />);
  await screen.findByText("購入が完了しました");
  confirmation.unmount();
  render(<PurchaseStatus order="frequent-order" testMode={false} />);
  await screen.findByText("購入が完了しました");
  const completed = { name: "checkout_completed", source: "frequent", plan: "monthly" };
  expect(track.mock.calls.filter(([event]) => event.name === "checkout_completed")).toEqual([[completed]]);
  expect(capture.mock.calls.filter(([name]) => name === "checkout_completed")).toEqual([[
    "checkout_completed", expect.objectContaining({ source: "frequent", plan: "monthly" }), expect.anything(),
  ]]);
});

it.each([false, true])("shares the daily analytics marker with a previous checkout (frequent=%s)", async firstFrequent => {
  const returnTo = "/quiz?mode=frequent&exam=ap&question=ap-2025h-am-q1";
  let checkout = 0;
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({
    url: "https://checkout.stripe.com/c/pay/fixture", orderId: `order-${++checkout}`,
  })));
  const replace = vi.fn();
  vi.stubGlobal("location", { ...window.location, replace });
  const firstPath = firstFrequent ? returnTo : returnTo.replace("mode=frequent", "mode=random");
  for (const [index, path] of [firstPath, returnTo].entries()) {
    const view = render(<AutoCheckout terms="terms" today="2026-12-11" returnTo={path} fallback="/billing"
      examSignupsOpen={false} />);
    fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
    fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
    await waitFor(() => expect(replace).toHaveBeenCalledTimes(index + 1));
    view.unmount();
  }
  expect(trackDaily.mock.calls.filter(([name]) => name === "checkout_started"))
    .toEqual(firstFrequent ? [] : [["checkout_started"]]);
  expect(track.mock.calls.filter(([event]) => event.name === "checkout_started"))
    .toEqual(firstFrequent ? [[{ name: "checkout_started", plan: "monthly", source: "frequent" }]] : []);
  expect(capture.mock.calls.filter(([name]) => name === "checkout_started").map(([, event]) => event.source))
    .toEqual([firstFrequent ? "frequent" : "plan_button", "frequent"]);
});
