import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { PostHog } from "posthog-js";
import { setPostHogClient } from "@/lib/posthog";
import { AutoCheckout } from "@/app/billing/start/AutoCheckout";
import { PurchaseStatus } from "@/app/billing/PurchaseStatus";
vi.mock("@/app/billing/QuizResumeLinks", () => ({ QuizResumeLinks: () => null }));
vi.mock("@/app/billing/ManageSubscriptionButton", () => ({ ManageSubscriptionButton: () => null }));
// The submit button reads "決済へ進む", or "N日間無料で始める（カード登録へ）" for a trial.
const CHECKOUT_BUTTON = /^(決済へ進む|\d+日間無料で始める（カード登録へ）)$/;
const capture = vi.fn().mockReturnValue({});
const track = vi.hoisted(() => vi.fn());
vi.mock("@/lib/analytics/events", () => ({ trackEvent: track }));
beforeEach(() => {
  localStorage.clear(); sessionStorage.clear(); capture.mockClear(); track.mockClear();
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
  fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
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
  fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
  await waitFor(() => expect(location.replace).toHaveBeenCalledOnce());
  const steps = track.mock.calls.map(([event]) => event);
  expect(steps).toEqual([
    { name: "practice_paywall", step: "handoff", paywall_version: "trial_first_v1", plan: "choose", result: "manual", reason: "plan_choice" },
    { name: "practice_paywall", step: "checkout_click", paywall_version: "trial_first_v1", plan: "trial" },
    ...recovered ? [] : [{ name: "practice_paywall", step: "checkout", paywall_version: "trial_first_v1", plan: "trial", result: "manual" }],
  ]);
});

it("records the default for a pre-rollout link without assigning an offer version", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/fixture" })));
  vi.stubGlobal("location", { ...window.location, replace: vi.fn() });
  render(<AutoCheckout terms="terms" today="2026-12-11" returnTo={null} fallback="/billing" limitSource="limit" />);
  fireEvent.click(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" }));
  fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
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
  fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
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
  fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
  await waitFor(() => expect(location.replace).toHaveBeenCalledOnce());
  expect(fetcher).toHaveBeenCalledWith("/api/billing/checkout", expect.objectContaining({
    body: JSON.stringify({ terms: "terms", renewal: "exam", examDate: "2027-01-31", exam: "ap" }),
  }));
  expect(capture).toHaveBeenCalledWith("checkout_started", expect.objectContaining({
    default_plan: "exam", selected_renewal: "exam",
  }), expect.objectContaining({ send_instantly: true }));
});
