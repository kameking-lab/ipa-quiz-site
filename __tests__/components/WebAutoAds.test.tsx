/// <reference types="vitest/jsdom" />
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuestionAfterChoicesAd } from "@/components/ads/QuestionAfterChoicesAd";
import { ContentEndAd } from "@/components/ads/ContentEndAd";
import { WebAutoAds } from "@/components/ads/WebAutoAds";
import { WEB_ADS_ERROR_PAGE_ID, WEB_ADS_SCRIPT_ID, WEB_ADS_SCRIPT_URL, questionAfterChoicesSlot, webAdsNavigation } from "@/lib/ads/web-ads";
import { SYNC_SESSION_CHANGED } from "@/lib/sync/session-observation";

const hooks = vi.hoisted(() => ({ pathname: "/", native: false }));
vi.mock("next/navigation", () => ({ usePathname: () => hooks.pathname }));
vi.mock("@/mobile/shared/contracts", () => ({ nativeClient: () => hooks.native }));

describe("WebAutoAds", () => {
  const request = vi.fn<typeof fetch>();
  let idle: Map<number, () => void>;
  let readyState: DocumentReadyState;
  const flushIdle = () => act(() => { for (const task of idle.values()) task(); idle.clear(); });
  const script = () => document.getElementById(WEB_ADS_SCRIPT_ID) as HTMLScriptElement | null;

  beforeEach(() => {
    hooks.pathname = "/";
    hooks.native = false;
    jsdom.reconfigure({ url: "https://www.kakomon-ai.jp/" });
    readyState = "complete";
    vi.spyOn(document, "readyState", "get").mockImplementation(() => readyState);
    request.mockReset();
    vi.stubGlobal("fetch", request);
    vi.stubGlobal("BroadcastChannel", undefined);
    idle = new Map();
    let id = 0;
    vi.stubGlobal("requestIdleCallback", (task: () => void) => { idle.set(++id, task); return id; });
    vi.stubGlobal("cancelIdleCallback", (handle: number) => idle.delete(handle));
  });

  afterEach(() => {
    cleanup();
    delete window.adsbygoogle;
    script()?.remove();
    document.documentElement.removeAttribute("data-web-ads-paused");
    document.documentElement.removeAttribute("data-web-ads-reloading");
    delete document.documentElement.dataset.homeEventLayout;
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it.each([
    ["guest", "www.kakomon-ai.jp", { error: "sign_in_required" }, 401],
    ["signed-in free member", "kakomon-ai.jp", { entitled: false }, 200],
  ])("loads once at idle for a confirmed %s on %s even beside a blog slot", async (_kind, hostname, body, status) => {
    jsdom.reconfigure({ url: `https://${hostname}/` });
    request.mockImplementation(async () => Response.json(body, { status }));
    render(<><WebAutoAds /><ContentEndAd /></>);
    await waitFor(() => expect(idle.size).toBe(1));
    expect(script()).toBeNull();
    flushIdle();
    expect(script()).toHaveAttribute("src", WEB_ADS_SCRIPT_URL);
    await act(async () => { window.dispatchEvent(new Event(SYNC_SESSION_CHANGED)); });
    flushIdle();
    expect(document.querySelectorAll(`script[src="${WEB_ADS_SCRIPT_URL}"]`)).toHaveLength(1);
  });

  it.each(["localhost:3000", "127.0.0.1:3000", "ipa-quiz-site-preview.vercel.app", "example.com", "www.kakomon-ai.jp.example.com"])(
    "skips the membership check and ad script on %s", async host => {
      jsdom.reconfigure({ url: `http://${host}/` });
      request.mockResolvedValue(Response.json({ entitled: false }));
      await act(async () => { render(<WebAutoAds />); });
      flushIdle();
      expect(request).not.toHaveBeenCalled();
      expect(script()).toBeNull();
    },
  );

  it.each([
    [{ entitled: true }, 200],
    [{ entitled: true, appStore: true }, 200],
    [{ error: "billing_unavailable" }, 503],
    [{ error: "wrong_401" }, 401],
    [{}, 200],
  ])("keeps ads blocked for %j (HTTP %i)", async (body, status) => {
    request.mockResolvedValue(Response.json(body, { status }));
    await act(async () => { render(<WebAutoAds />); });
    expect(request).toHaveBeenCalledTimes(1);
    flushIdle();
    expect(script()).toBeNull();
  });

  it.each([
    ["", "true"], ["invalid", "true"], ["1234567890", ""],
  ])("keeps the manual unit off without a valid ID and confirmed exclusion (%s, %s)", (slot, excluded) => {
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_QUESTION_AFTER_CHOICES_SLOT", slot);
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_Q_AUTO_ADS_EXCLUDED", excluded);
    expect(questionAfterChoicesSlot()).toBeUndefined();
  });

  it.each([false, true])("requests the after-choices unit only on a confirmed free question visit (entitled=%s)", async entitled => {
    hooks.pathname = "/q/fp2/2024-may/gakka/q53";
    history.replaceState(null, "", hooks.pathname);
    const slot = "1234567890";
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_Q_AUTO_ADS_EXCLUDED", "true");
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_QUESTION_AFTER_CHOICES_SLOT", slot);
    request.mockImplementation(async () => Response.json({ entitled }));
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 358, 100));
    vi.stubGlobal("IntersectionObserver", undefined);
    const { container } = render(<><WebAutoAds /><QuestionAfterChoicesAd slot={slot} /></>);
    const host = container.querySelector("[data-ad-placement]")!;
    expect(host.querySelector("ins")).toBeNull();
    await act(async () => {});
    flushIdle();
    if (entitled) {
      expect(host.querySelector("ins")).toBeNull();
      expect(window.adsbygoogle).toBeUndefined();
    } else {
      await waitFor(() => expect(host.querySelector("ins")).toHaveAttribute("data-ad-slot", slot));
      await act(async () => { window.dispatchEvent(new Event("focus")); });
      expect(window.adsbygoogle).toHaveLength(1);
    }
  });

  it("waits while the initial check is unresolved", () => {
    request.mockReturnValue(new Promise(() => {}));
    render(<WebAutoAds />);
    expect(request).toHaveBeenCalledTimes(1);
    flushIdle();
    expect(script()).toBeNull();
  });

  it("waits for the browser load event before starting the check", () => {
    readyState = "interactive";
    render(<WebAutoAds />);
    expect(request).not.toHaveBeenCalled();
    expect(script()).toBeNull();
  });

  it("waits for the seasonal home hero even when hydration inserts it after window load", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    try {
      request.mockResolvedValue(Response.json({ entitled: false }));
      document.documentElement.dataset.homeEventLayout = "labor";
      const slot = document.createElement("div");
      slot.className = "p3-event-art-slot";
      const { container } = render(<WebAutoAds />);
      container.appendChild(slot);
      await act(async () => {});
      flushIdle();
      expect(script()).toBeNull();

      const picture = document.createElement("picture");
      const image = document.createElement("img");
      vi.spyOn(image, "complete", "get").mockReturnValue(false);
      picture.appendChild(image);
      slot.appendChild(picture);
      act(() => vi.advanceTimersByTime(5000));
      flushIdle();
      expect(script()).toBeNull();

      await act(async () => { picture.setAttribute("data-home-event-ready", "true"); });
      act(() => vi.advanceTimersByTime(250));
      flushIdle();
      expect(script()).toHaveAttribute("src", WEB_ADS_SCRIPT_URL);
    } finally { vi.useRealTimers(); }
  });

  it("does not check membership or load ads in the native app", () => {
    hooks.native = true;
    render(<WebAutoAds />);
    expect(request).not.toHaveBeenCalled();
    expect(script()).toBeNull();
  });

  it.each(["/quiz", "/quiz/today", "/auth/signin", "/account/dashboard", "/me", "/settings/api-keys",
    "/billing/success", "/checkout/result", "/admin", "/api/questions", "/api-docs", "/offline", "/search", "/modes/topic", "/%71uiz/today"])(
    "does not check membership or load ads on %s", pathname => {
      hooks.pathname = pathname;
      history.replaceState(null, "", pathname);
      render(<WebAutoAds />);
      expect(request).not.toHaveBeenCalled();
      expect(script()).toBeNull();
    },
  );

  it("excludes a not-found response whose pathname looks eligible", () => {
    render(<><WebAutoAds /><div id="main-content"><main id={WEB_ADS_ERROR_PAGE_ID} /></div></>);
    expect(request).not.toHaveBeenCalled();
    expect(script()).toBeNull();
  });

  it("cancels a queued tag if navigation reaches an excluded page", async () => {
    request.mockResolvedValue(Response.json({ entitled: false }));
    const { rerender } = render(<WebAutoAds />);
    await waitFor(() => expect(idle.size).toBe(1));
    hooks.pathname = "/quiz/today";
    history.pushState(null, "", hooks.pathname);
    rerender(<WebAutoAds />);
    flushIdle();
    expect(script()).toBeNull();
  });

  it("leaves navigation alone after the tag fails to load", async () => {
    const reload = vi.spyOn(webAdsNavigation, "reload").mockImplementation(() => {});
    request.mockResolvedValueOnce(Response.json({ entitled: false }));
    const { rerender } = render(<WebAutoAds />);
    await waitFor(() => expect(idle.size).toBe(1));
    flushIdle();
    fireEvent.error(script()!);
    hooks.pathname = "/settings";
    history.pushState(null, "", hooks.pathname);
    rerender(<WebAutoAds />);
    expect(reload).not.toHaveBeenCalled();
  });

  it.each(["paid", "excluded", "error"])("reloads an ad-bearing document when it becomes %s", async reason => {
    const reload = vi.spyOn(webAdsNavigation, "reload").mockImplementation(() => {});
    request.mockResolvedValueOnce(Response.json({ entitled: false }));
    const { rerender } = render(<><WebAutoAds /><div id="main-content" /></>);
    await waitFor(() => expect(idle.size).toBe(1));
    flushIdle();
    expect(script()).not.toBeNull();

    if (reason === "paid") {
      request.mockResolvedValueOnce(Response.json({ entitled: true }));
      window.dispatchEvent(new Event(SYNC_SESSION_CHANGED));
    } else if (reason === "excluded") {
      hooks.pathname = "/settings";
      history.pushState(null, "", hooks.pathname);
      rerender(<><WebAutoAds /><div id="main-content" /></>);
    } else {
      rerender(<><WebAutoAds /><div id="main-content"><main id={WEB_ADS_ERROR_PAGE_ID} /></div></>);
    }
    await waitFor(() => expect(reload).toHaveBeenCalledTimes(1));
    expect(document.documentElement).toHaveAttribute("data-web-ads-reloading");
  });
});
