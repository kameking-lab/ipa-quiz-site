import { expect, it, vi } from "vitest";
import { isPracticeBreak, practiceAdsFor } from "../src/native-interstitial";
import { verifyFreeNativeAccess } from "../src/native-banner";

function fixture() {
  const bridge = {
    config: vi.fn().mockResolvedValue({ enabled: true, interstitialEnabled: true }),
    preloadInterstitial: vi.fn().mockResolvedValue({ loaded: true }),
    interstitialReady: vi.fn().mockResolvedValue({ ready: true }),
    showInterstitial: vi.fn().mockResolvedValue({ dismissed: true, showPlanHint: true }),
  };
  const verify = vi.fn().mockResolvedValue(true);
  let current = true;
  return { bridge, verify, stop: () => { current = false; }, ads: () => practiceAdsFor(bridge, "product", () => current, verify) };
}

it.each([0, 1, 9, 11, 19, 21])("leaves %d answers without a break", answers => {
  expect(isPracticeBreak(answers, true)).toBe(false);
});

it.each([10, 20, 30])("allows a %d-answer result only with a next question", answers => {
  expect(isPracticeBreak(answers, true)).toBe(true);
  expect(isPracticeBreak(answers, false)).toBe(false);
});

it.each([{ enabled: true }, { enabled: false, interstitialEnabled: true }])("ignores an older or disabled bridge (%j)", async config => {
  const { bridge, verify, ads } = fixture();
  bridge.config.mockResolvedValue(config);
  expect(await ads()).toBeNull();
  expect(verify).not.toHaveBeenCalled();
  expect(bridge.preloadInterstitial).not.toHaveBeenCalled();
});

it("checks access before preloading and checks again before presenting", async () => {
  const { bridge, ads, verify } = fixture();
  const active = (await ads())!;
  expect(await active.preload()).toBe(true);
  verify.mockResolvedValue(false);
  expect(await active.show()).toEqual({ dismissed: false });
  expect(verify.mock.calls).toEqual([[4000], [1800]]);
  expect(bridge.showInterstitial).not.toHaveBeenCalled();
});

it("continues immediately when the SDK has not loaded an ad", async () => {
  const { bridge, ads, verify } = fixture();
  bridge.interstitialReady.mockResolvedValue({ ready: false });
  expect(await (await ads())!.show()).toEqual({ dismissed: false });
  expect(verify).not.toHaveBeenCalled();
  expect(bridge.showInterstitial).not.toHaveBeenCalled();
});

it("ignores a fresh response that arrives after account or page state changes", async () => {
  const { bridge, ads, verify, stop } = fixture();
  verify.mockImplementation(async () => { stop(); return true; });
  expect(await (await ads())!.show()).toEqual({ dismissed: false });
  expect(bridge.showInterstitial).not.toHaveBeenCalled();
});

it("passes along the dismissal decision and skips bridge errors", async () => {
  const { bridge, ads } = fixture();
  const active = (await ads())!;
  expect(await active.show()).toEqual({ dismissed: true, showPlanHint: true });
  bridge.showInterstitial.mockRejectedValueOnce(new Error("UNAVAILABLE"));
  expect(await active.show()).toEqual({ dismissed: false });
});

const response = (entitlement: object, requiresAppLogin = false) => Response.json({
  entitlement, requiresAppLogin, configuration: { sdkKey: "public-sdk-placeholder", productId: "product" },
});

it("accepts only a current free identity from the entitlement POST", async () => {
  const signal = new AbortController().signal;
  const free = { entitled: false, source: "free", userId: "learner", appUserId: "device-account" };
  const fetch = vi.fn()
    .mockResolvedValueOnce(response(free))
    .mockResolvedValueOnce(response({ ...free, entitled: true, source: "web" }))
    .mockResolvedValueOnce(response({ ...free, entitled: true, source: "app-store" }))
    .mockResolvedValueOnce(response(free, true))
    .mockResolvedValueOnce(response({ ...free, userId: "another-account" }))
    .mockResolvedValueOnce(new Response(null, { status: 503 }));
  vi.stubGlobal("fetch", fetch);
  try {
    expect(await verifyFreeNativeAccess("learner", "product", signal)).toBe(true);
    for (let i = 0; i < 5; i++) expect(await verifyFreeNativeAccess("learner", "product", signal)).toBe(false);
    expect(fetch).toHaveBeenCalledWith("/api/mobile/entitlement", { method: "POST", cache: "no-store", signal });
  } finally {
    vi.unstubAllGlobals();
  }
});
