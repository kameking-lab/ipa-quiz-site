import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Blob as NodeBlob } from "node:buffer";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

let pathname = "/q/sc/2025/am2/1";
vi.mock("next/navigation", () => ({ usePathname: () => pathname, useSearchParams: () => new URLSearchParams(location.search) }));
beforeEach(() => { vi.useFakeTimers(); vi.resetModules(); vi.stubGlobal("Blob", NodeBlob); pathname = "/q/sc/2025/am2/1"; window.history.replaceState({}, "", pathname + "?email=private&token=private"); vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", ""); });
afterEach(() => { cleanup(); vi.clearAllTimers(); vi.useRealTimers(); vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); sessionStorage.clear(); });

it("records page views once per navigation and answers even without the external SDK", async () => {
  const beacon = vi.fn<(url: string, body?: Blob) => boolean>(() => true); Object.defineProperty(navigator, "sendBeacon", { configurable: true, value: beacon });
  const fetcher = vi.fn(async () => new Response(null, { status: 204 })); vi.stubGlobal("fetch", fetcher);
  const activityCalls = () => beacon.mock.calls.filter(([url]) => url === "/api/activity");
  const { ActivityTracker } = await import("@/components/analytics/ActivityTracker");
  const { posthogCapture } = await import("@/lib/posthog");
  const { flushActivity } = await import("@/lib/analytics/activity-client");
  const { rerender } = render(<ActivityTracker />);
  rerender(<ActivityTracker />);
  posthogCapture("page_view", { path: location.href }); // external page view must not double count
  posthogCapture("question_answered", { exam: "sc", questionId: "private-question", userId: "private-user" });
  act(() => { vi.advanceTimersByTime(2000); });
  expect(activityCalls()).toHaveLength(1);
  expect(fetcher).toHaveBeenCalledWith("/api/funnel/conversion", expect.objectContaining({ body: '{"event":"guest_answered"}', keepalive: true }));
  const payload = JSON.parse(await activityCalls()[0][1]!.text());
  expect(payload.events).toEqual([{ event: "page_view", qualification: "sc", page: "question" }, { event: "question_answered", qualification: "sc", page: "question" }]);
  pathname = "/ap"; window.history.replaceState({}, "", pathname); rerender(<ActivityTracker />);
  act(flushActivity); expect(activityCalls()).toHaveLength(2);
  pathname = "/admin"; window.history.replaceState({}, "", pathname); rerender(<ActivityTracker />); act(flushActivity); expect(activityCalls()).toHaveLength(2);
});

it("falls back to a keepalive request when beacon cannot queue and never resends accepted counts", async () => {
  const beacon = vi.fn<(url: string, body?: Blob) => boolean>(() => false); Object.defineProperty(navigator, "sendBeacon", { configurable: true, value: beacon });
  const fetcher = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async () => new Response(null, { status: 204 })); vi.stubGlobal("fetch", fetcher);
  const { captureActivity, flushActivity } = await import("@/lib/analytics/activity-client");
  captureActivity("exam_library_answered", { hubSlug: "sagyo-kankyo-sokuteishi", examId: "private" }); flushActivity(); flushActivity();
  expect(fetcher).toHaveBeenCalledTimes(1);
  expect(fetcher).toHaveBeenCalledWith("/api/activity", expect.objectContaining({ keepalive: true, credentials: "omit" }));
  expect(JSON.parse(String(fetcher.mock.calls[0][1]?.body)).events[0].qualification).toBe("sagyo-kankyo-sokuteishi");
});

it("flushes before page hide and does not send arbitrary events or auth/admin visits", async () => {
  const beacon = vi.fn(() => true); Object.defineProperty(navigator, "sendBeacon", { configurable: true, value: beacon });
  const { ActivityTracker } = await import("@/components/analytics/ActivityTracker");
  const { captureActivity, flushActivity } = await import("@/lib/analytics/activity-client");
  render(<ActivityTracker />);
  act(() => window.dispatchEvent(new Event("pagehide")));
  expect(beacon).toHaveBeenCalledTimes(1);
  captureActivity("user_signed_in", { email: "private" });
  window.history.replaceState({}, "", "/auth/signin"); captureActivity("page_view"); flushActivity();
  expect(beacon).toHaveBeenCalledTimes(1);
});

it("sends separate continuation actions for native users without initializing PostHog", async () => {
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "configured-web-key");
  vi.stubGlobal("Capacitor", { isNativePlatform: () => true });
  const beacon = vi.fn<(url: string, body?: Blob) => boolean>(() => true);
  Object.defineProperty(navigator, "sendBeacon", { configurable: true, value: beacon });
  const { getPostHogClient } = await import("@/lib/posthog");
  const { PostHogProvider } = await import("@/components/PostHogProvider");
  const { ExplanationContinuation } = await import("@/components/quiz/ExplanationContinuation");
  const { flushActivity } = await import("@/lib/analytics/activity-client");
  const { finishExplanationContinuation } = await import("@/lib/analytics/explanation-continuation");
  render(<><PostHogProvider /><ExplanationContinuation exam="sc" questionId="sc-private-id" answered destinations={{
    nextHref: "/q/sc/2025/am2/2", nextQuestionId: "sc-next",
    topic: { href: "/quiz?mode=topic&question=sc-topic", questionId: "sc-topic" },
  }} /></>);

  fireEvent.click(screen.getByRole("link", { name: "次の問題へ" }), { ctrlKey: true });
  const topic = screen.getByRole("link", { name: "この分野を続けて解く" });
  // Next Link would intercept only an actual router transition. JSDOM cannot navigate.
  document.addEventListener("click", event => event.preventDefault(), { once: true });
  fireEvent.click(topic);
  window.history.replaceState({}, "", "/quiz?mode=topic&question=sc-topic");
  finishExplanationContinuation("sc-topic");
  finishExplanationContinuation("sc-topic");
  act(flushActivity);

  expect(getPostHogClient()).toBeNull();
  const payload = JSON.parse(await beacon.mock.calls[0][1]!.text());
  expect(payload.events).toEqual([
    { event: "explanation_next_clicked", qualification: "sc", page: "question" },
    { event: "explanation_topic_clicked", qualification: "sc", page: "question" },
    { event: "explanation_topic_reached", qualification: "sc", page: "quiz" },
  ]);
});
