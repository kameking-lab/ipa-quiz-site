import { beforeEach, expect, it, vi } from "vitest";

const bridge = vi.hoisted(() => ({
  getPlatform: vi.fn(),
  isPluginAvailable: vi.fn(),
  requestReview: vi.fn(),
}));
vi.mock("@capacitor/core", () => ({
  Capacitor: bridge,
  registerPlugin: () => ({ requestReview: bridge.requestReview }),
}));

import { rememberStudyReviewPurchase, requestStudyReview, setStudyReviewAdActive } from "@/mobile/src/study-review";

beforeEach(() => {
  setStudyReviewAdActive(false);
  sessionStorage.clear();
  localStorage.clear();
  vi.resetAllMocks();
  bridge.getPlatform.mockReturnValue("ios");
  bridge.isPluginAvailable.mockReturnValue(true);
});

it("leaves web and older iOS builds without a review prompt", async () => {
  bridge.getPlatform.mockReturnValueOnce("web");
  expect(await requestStudyReview()).toBe(false);
  bridge.isPluginAvailable.mockReturnValueOnce(false);
  expect(await requestStudyReview()).toBe(false);
  expect(bridge.requestReview).not.toHaveBeenCalled();
});

it("treats the native guard's decision as authoritative", async () => {
  bridge.requestReview.mockResolvedValue({ requested: false });
  expect(await requestStudyReview()).toBe(false);
  expect(await requestStudyReview()).toBe(false);
  expect(bridge.requestReview).toHaveBeenCalledTimes(1);
});

it("suppresses review while a banner is active and for five minutes after it leaves", async () => {
  vi.useFakeTimers();
  try {
    bridge.requestReview.mockResolvedValue({ requested: true });
    setStudyReviewAdActive(true);
    await vi.advanceTimersByTimeAsync(6 * 60_000);
    expect(await requestStudyReview()).toBe(false);
    setStudyReviewAdActive(false);
    await vi.advanceTimersByTimeAsync(5 * 60_000 - 1);
    expect(await requestStudyReview()).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(await requestStudyReview()).toBe(true);
  } finally { vi.useRealTimers(); }
});

it("suppresses review requests immediately following a purchase", async () => {
  rememberStudyReviewPurchase();
  expect(await requestStudyReview()).toBe(false);
  expect(bridge.requestReview).not.toHaveBeenCalled();
});
