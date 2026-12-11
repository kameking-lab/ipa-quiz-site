import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { PostHog } from "posthog-js";
import { setPostHogClient } from "@/lib/posthog";
import { AutoCheckout } from "@/app/billing/start/AutoCheckout";
import { PurchaseStatus } from "@/app/billing/PurchaseStatus";
vi.mock("@/app/billing/QuizResumeLinks", () => ({ QuizResumeLinks: () => null }));
vi.mock("@/app/billing/ManageSubscriptionButton", () => ({ ManageSubscriptionButton: () => null }));
const capture = vi.fn();
const track = vi.hoisted(() => vi.fn());
vi.mock("@/lib/analytics/events", () => ({ trackEvent: track }));
beforeEach(() => {
  localStorage.clear(); sessionStorage.clear(); capture.mockClear(); track.mockClear();
  history.replaceState({}, "", "/billing?utm_source=tsugino_shikaku&utm_content=fp3.hero");
  setPostHogClient({ capture } as unknown as PostHog);
});
afterEach(() => { cleanup(); setPostHogClient(null); vi.unstubAllGlobals(); });

it("records a confirmed checkout once, with UTM and test realm, without sending the order ID", async () => {
  const fetcher = vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_fixture", orderId: "private-order" }));
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal("location", { ...window.location, replace: vi.fn() });
  render(<AutoCheckout terms="test" returnTo={null} fallback="/billing" today="2026-11-19" testMode limitSource="trial_first_v1" />);
  expect(screen.getByRole("radio", { name: "毎月更新" })).toBeChecked();
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await waitFor(() => expect(capture.mock.calls.some(call => call[0] === "checkout_started")).toBe(true));
  const events = capture.mock.calls.filter(call => call[0] === "checkout_started");
  expect(events).toHaveLength(1);
  expect(events[0][1]).toMatchObject({ plan: "monthly", test_mode: true, paywall_version: "trial_first_v1", utm_content: "fp3.hero",
    default_plan: "monthly_trial", selected_renewal: "monthly" });
  expect(JSON.stringify(events)).not.toContain("private-order");
  expect(fetcher).toHaveBeenCalledTimes(1);
});
it.each([false, true])("counts a live paywall checkout only when a new session is created (recovered=%s)", async recovered => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/fixture", recovered })));
  vi.stubGlobal("location", { ...window.location, replace: vi.fn() });
  render(<AutoCheckout terms="terms" today="2026-12-11" returnTo={null} fallback="/billing" examSignupsOpen={false} limitSource="trial_first_v1" />);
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
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await waitFor(() => expect(location.replace).toHaveBeenCalledOnce());
  expect(track).not.toHaveBeenCalled();
  const checkout = capture.mock.calls.find(([name]) => name === "checkout_started")?.[1];
  expect(checkout).toMatchObject({ default_plan: "monthly_trial", selected_renewal: "monthly" });
  expect(checkout).not.toHaveProperty("paywall_version");
});

it("does not count a failed checkout", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "sign_in_required" }, { status: 401 })));
  render(<AutoCheckout terms="test" returnTo={null} fallback="/billing" today="2026-11-19" />);
  fireEvent.click(screen.getByRole("radio", { name: "毎月更新" }));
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

it("records the monthly default even when the learner switches to the exam date", async () => {
  const fetcher = vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/c/pay/fixture" }));
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal("location", { ...window.location, replace: vi.fn() });
  render(<AutoCheckout terms="terms" returnTo={null} fallback="/billing" today="2026-12-11" limitSource="trial_first_v1" testMode
    officialDates={[{ key: "winter", date: "2027-01-31", label: "試験", sourceUrl: "https://example.com/" }]} />);
  const exam = screen.getByRole("radio", { name: "試験日まで" });
  expect(exam).not.toBeChecked();
  expect(screen.getByRole("radio", { name: "毎月更新" })).toBeChecked();
  fireEvent.click(exam);
  expect(screen.getByRole("combobox", { name: "試験の回" })).toHaveValue("winter");
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await waitFor(() => expect(location.replace).toHaveBeenCalledOnce());
  expect(fetcher).toHaveBeenCalledWith("/api/billing/checkout", expect.objectContaining({
    body: JSON.stringify({ terms: "terms", examDate: "2027-01-31" }),
  }));
  expect(capture).toHaveBeenCalledWith("checkout_started", expect.objectContaining({
    default_plan: "monthly_trial", selected_renewal: "exam",
  }));
});
