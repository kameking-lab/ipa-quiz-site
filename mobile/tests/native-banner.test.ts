import { describe, expect, it, vi } from "vitest";
import { isBannerPage, loadFreeBanner, type NativeBannerBridge } from "../src/native-banner";

const free = { entitled: false, source: "free" } as const;
function fixture() {
  const bridge = {
    config: vi.fn<NativeBannerBridge["config"]>().mockResolvedValue({ enabled: true, privacyOptionsRequired: false }),
    prepareBanner: vi.fn<NativeBannerBridge["prepareBanner"]>().mockResolvedValue({ consent: true, tracking: "authorized" }),
    showBanner: vi.fn<NativeBannerBridge["showBanner"]>().mockResolvedValue(undefined),
    hideBanner: vi.fn<NativeBannerBridge["hideBanner"]>(),
    privacyOptions: vi.fn<NativeBannerBridge["privacyOptions"]>(),
  };
  return { bridge, verify: vi.fn().mockResolvedValue(true) };
}

describe("iOS banner requests", () => {
  it.each([null, { entitled: true, source: "web" }, { entitled: true, source: "app-store" }] as const)(
    "skips the ad bridge for unknown or paid access (%j)", async access => {
      const { bridge, verify } = fixture();
      await loadFreeBanner(bridge, access, "product", () => true, verify);
      expect(bridge.config).not.toHaveBeenCalled();
      expect(bridge.prepareBanner).not.toHaveBeenCalled();
      expect(bridge.showBanner).not.toHaveBeenCalled();
    },
  );

  it("skips consent and initialization when the build has no valid IDs", async () => {
    const { bridge, verify } = fixture();
    bridge.config.mockResolvedValue({ enabled: false, privacyOptionsRequired: false });
    await loadFreeBanner(bridge, free, "product", () => true, verify);
    expect(verify).not.toHaveBeenCalled();
    expect(bridge.prepareBanner).not.toHaveBeenCalled();
    expect(bridge.showBanner).not.toHaveBeenCalled();
  });

  it("stops when the fresh check cannot confirm free access", async () => {
    const { bridge, verify } = fixture();
    verify.mockResolvedValue(false);
    await loadFreeBanner(bridge, free, "product", () => true, verify);
    expect(bridge.prepareBanner).not.toHaveBeenCalled();
    expect(bridge.showBanner).not.toHaveBeenCalled();
  });

  it.each([
    [true, "authorized", "personalized"],
    [true, "denied", "nonPersonalized"],
    [true, "restricted", undefined],
    [true, "notDetermined", undefined],
    [false, "denied", undefined],
    [false, "authorized", undefined],
  ] as const)("applies UMP and ATT together (%s, %s)", async (consent, tracking, mode) => {
    const { bridge, verify } = fixture();
    bridge.prepareBanner.mockResolvedValue({ consent, tracking });
    await loadFreeBanner(bridge, free, "product", () => true, verify);
    if (mode) expect(bridge.showBanner).toHaveBeenCalledExactlyOnceWith({ mode });
    else expect(bridge.showBanner).not.toHaveBeenCalled();
  });

  it("does not start ads when a purchase or route change invalidates the pending privacy check", async () => {
    const { bridge, verify } = fixture();
    let active = true;
    bridge.prepareBanner.mockImplementation(async () => {
      active = false;
      return { consent: true, tracking: "authorized" };
    });
    await loadFreeBanner(bridge, free, "product", () => active, verify);
    expect(bridge.showBanner).not.toHaveBeenCalled();
  });

  it("requires the browse marker and lets an exclusion override it", () => {
    const querySelector = vi.fn<(selectors: string) => Element | null>();
    const page = { querySelector };
    querySelector.mockReturnValueOnce(null);
    expect(isBannerPage(page)).toBe(false);
    const element = {} as Element;
    querySelector.mockReturnValueOnce(element).mockReturnValueOnce(null);
    expect(isBannerPage(page)).toBe(true);
    querySelector.mockReturnValueOnce(element).mockReturnValueOnce(element);
    expect(isBannerPage(page)).toBe(false);
  });

  it("lets the next page prepare after the previous consent call settles", async () => {
    const { bridge, verify } = fixture();
    let active = true;
    let finishConsent!: (value: { consent: boolean; tracking: "authorized" }) => void;
    bridge.prepareBanner.mockImplementationOnce(() => new Promise(resolve => { finishConsent = resolve; }));
    const first = loadFreeBanner(bridge, free, "product", () => active, verify);
    await vi.waitFor(() => expect(bridge.prepareBanner).toHaveBeenCalledTimes(1));
    active = false;
    const second = loadFreeBanner(bridge, free, "product", () => true, verify);
    await vi.waitFor(() => expect(verify).toHaveBeenCalledTimes(2));
    expect(bridge.prepareBanner).toHaveBeenCalledTimes(1);
    finishConsent({ consent: true, tracking: "authorized" });
    await expect(first).resolves.toBe(false);
    await expect(second).resolves.toBe(true);
    expect(bridge.prepareBanner).toHaveBeenCalledTimes(2);
    expect(bridge.showBanner).toHaveBeenCalledTimes(1);
  });
});
