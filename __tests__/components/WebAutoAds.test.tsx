/// <reference types="vitest/jsdom" />
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ContentEndAd } from "@/components/ads/ContentEndAd";
import { WebAutoAds } from "@/components/ads/WebAutoAds";
import {
  WEB_ADS_ERROR_PAGE_ID, WEB_ADS_MEMBERSHIP_CHANNEL, WEB_ADS_PAUSED, WEB_ADS_READY, WEB_ADS_RELOADING,
  WEB_ADS_SCRIPT_ID, WEB_ADS_SCRIPT_URL, webAdsNavigation,
} from "@/lib/ads/web-ads";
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
  const root = document.documentElement;
  const advance = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
  const free = () => Response.json({ entitled: false });
  const unavailable = () => Response.json({}, { status: 503 });
  const sessionChanged = () => window.dispatchEvent(new Event(SYNC_SESSION_CHANGED));

  async function finishScriptLoad() {
    await act(async () => {});
    flushIdle();
    fireEvent.load(script()!);
    expect(root).toHaveAttribute(WEB_ADS_READY);
  }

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
    script()?.remove();
    document.documentElement.removeAttribute(WEB_ADS_PAUSED);
    document.documentElement.removeAttribute(WEB_ADS_RELOADING);
    delete document.documentElement.dataset.homeEventLayout;
    sessionStorage.clear();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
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
    // Anchor ads only at the bottom, never over the site header.
    expect(script()).toHaveAttribute("data-overlays", "bottom");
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
    ["503", async () => unavailable()],
    ["invalid JSON", async () => new Response("{")],
    ["network error", async () => { throw new TypeError("Network error"); }],
  ])("resumes an existing ad after retrying a membership %s", async (_failure, fail) => {
    vi.useFakeTimers();
    const reload = vi.spyOn(webAdsNavigation, "reload").mockImplementation(() => {});
    request.mockResolvedValueOnce(free()).mockImplementationOnce(fail).mockResolvedValueOnce(free());
    render(<WebAutoAds />);
    await finishScriptLoad();

    await act(async () => { sessionChanged(); });
    expect(root).toHaveAttribute(WEB_ADS_PAUSED);
    expect(root).not.toHaveAttribute(WEB_ADS_READY);
    await advance(999);
    expect(request).toHaveBeenCalledTimes(2);
    await advance(1);
    expect(request).toHaveBeenCalledTimes(3);
    expect(root).not.toHaveAttribute(WEB_ADS_PAUSED);
    expect(root).toHaveAttribute(WEB_ADS_READY);
    expect(reload).not.toHaveBeenCalled();
  });

  it.each([
    ["seconds", () => "6", 6_000],
    ["HTTP date", () => new Date(Date.now() + 8_000).toUTCString(), 8_000],
    ["capped", () => "600", 60_000],
  ])("honors a 429 Retry-After in %s even after focus and navigation", async (_format, header, delay) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-16T00:00:00Z"));
    request.mockResolvedValueOnce(new Response(null, { status: 429, headers: { "Retry-After": header() } }))
      .mockResolvedValueOnce(free());
    const { rerender } = render(<WebAutoAds />);
    await act(async () => {});
    for (const pathname of ["/about", "/billing/terms", "/blog"]) {
      hooks.pathname = pathname;
      history.pushState(null, "", pathname);
      rerender(<WebAutoAds />);
    }
    fireEvent(window, new Event("focus"));
    fireEvent(window, new Event("online"));
    await advance(delay - 1);
    expect(request).toHaveBeenCalledTimes(1);
    expect(root).toHaveAttribute(WEB_ADS_PAUSED);
    expect(script()).toBeNull();

    await advance(1);
    expect(request).toHaveBeenCalledTimes(2);
    flushIdle();
    expect(script()).not.toBeNull();
  });

  it("schedules a single check after navigation when the last retry returned 429", async () => {
    vi.useFakeTimers();
    request.mockResolvedValueOnce(unavailable()).mockResolvedValueOnce(unavailable())
      .mockResolvedValueOnce(new Response(null, { status: 429, headers: { "Retry-After": "6" } }))
      .mockResolvedValueOnce(free());
    const { rerender } = render(<WebAutoAds />);
    await advance(3_000);
    expect(request).toHaveBeenCalledTimes(3);
    await advance(2_000);
    for (const pathname of ["/q/fp2/2024-may/gakka/q53", "/q/fp2/2024-may/gakka/q54"]) {
      hooks.pathname = pathname;
      history.pushState(null, "", pathname);
      rerender(<WebAutoAds />);
    }
    await advance(3_999);
    expect(request).toHaveBeenCalledTimes(3);
    expect(script()).toBeNull();

    await advance(1);
    expect(request).toHaveBeenCalledTimes(4);
    flushIdle();
    expect(script()).not.toBeNull();
    await advance(120_000);
    expect(request).toHaveBeenCalledTimes(4);
  });

  it("keeps the Retry-After deadline across the reload that discards existing ads", async () => {
    vi.useFakeTimers();
    const reload = vi.spyOn(webAdsNavigation, "reload").mockImplementation(() => {});
    request.mockResolvedValueOnce(free()).mockResolvedValueOnce(unavailable()).mockResolvedValueOnce(unavailable())
      .mockResolvedValueOnce(new Response(null, { status: 429, headers: { "Retry-After": "90" } }))
      .mockResolvedValueOnce(free());
    const adPage = render(<WebAutoAds />);
    await finishScriptLoad();
    sessionChanged();
    await advance(3_000);
    expect(reload).toHaveBeenCalledOnce();
    expect(request).toHaveBeenCalledTimes(4);

    adPage.unmount();
    script()?.remove();
    root.removeAttribute(WEB_ADS_RELOADING);
    await advance(2_000);
    render(<WebAutoAds />);
    fireEvent(window, new Event("focus"));
    await advance(57_999);
    expect(request).toHaveBeenCalledTimes(4);
    expect(script()).toBeNull();

    await advance(1);
    expect(request).toHaveBeenCalledTimes(5);
    flushIdle();
    expect(script()).not.toBeNull();
    expect(reload).toHaveBeenCalledOnce();
  });

  it.each(["headers", "body"])("aborts a check that stalls while awaiting %s after 10 seconds and retries", async phase => {
    vi.useFakeTimers();
    let signal: AbortSignal | null | undefined;
    request.mockImplementationOnce(async (_url, init) => {
      signal = init?.signal;
      const stalled = new Promise<never>((_, reject) => {
        signal?.addEventListener("abort", () => reject(signal?.reason), { once: true });
      });
      if (phase === "headers") return stalled;
      const response = free();
      vi.spyOn(response, "json").mockReturnValue(stalled);
      return response;
    }).mockResolvedValueOnce(free());
    render(<WebAutoAds />);
    await advance(9_999);
    expect(signal?.aborted).toBe(false);
    expect(script()).toBeNull();
    await advance(1);
    expect(signal?.aborted).toBe(true);
    expect(root).toHaveAttribute(WEB_ADS_PAUSED);
    expect(request).toHaveBeenCalledTimes(1);
    await advance(1_000);
    expect(request).toHaveBeenCalledTimes(2);
    flushIdle();
    expect(script()).not.toBeNull();
  });

  it("rechecks unknown on the next eligible pathname without duplicating a running or paid check", async () => {
    vi.useFakeTimers();
    let confirmPaid!: (response: Response) => void;
    const pending = new Promise<Response>(resolve => { confirmPaid = resolve; });
    request.mockResolvedValueOnce(unavailable()).mockReturnValueOnce(pending);
    const { rerender } = render(<WebAutoAds />);
    await act(async () => {});
    for (const pathname of ["/q/fp2/2024-may/gakka/q53", "/q/fp2/2024-may/gakka/q54"]) {
      hooks.pathname = pathname;
      history.pushState(null, "", pathname);
      rerender(<WebAutoAds />);
      expect(request).toHaveBeenCalledTimes(2);
    }
    await act(async () => { confirmPaid(Response.json({ entitled: true })); });
    hooks.pathname = "/q/fp2/2024-may/gakka/q55";
    history.pushState(null, "", hooks.pathname);
    rerender(<WebAutoAds />);
    await advance(120_000);
    expect(request).toHaveBeenCalledTimes(2);
    flushIdle();
    expect(script()).toBeNull();
  });

  it("discards an ad-bearing document once when both retries fail", async () => {
    vi.useFakeTimers();
    const reload = vi.spyOn(webAdsNavigation, "reload").mockImplementation(() => {});
    request.mockResolvedValueOnce(free()).mockImplementation(async () => unavailable());
    render(<WebAutoAds />);
    await finishScriptLoad();
    await act(async () => { sessionChanged(); });
    await advance(1_000);
    expect(request).toHaveBeenCalledTimes(3);
    expect(reload).not.toHaveBeenCalled();
    await advance(2_000);
    expect(request).toHaveBeenCalledTimes(4);
    expect(root).toHaveAttribute(WEB_ADS_PAUSED);
    expect(root).toHaveAttribute(WEB_ADS_RELOADING);

    fireEvent(window, new Event("focus"));
    fireEvent(window, new Event(SYNC_SESSION_CHANGED));
    await advance(120_000);
    expect(request).toHaveBeenCalledTimes(4);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("stops retrying without a script and starts a new check on later navigation", async () => {
    vi.useFakeTimers();
    const reload = vi.spyOn(webAdsNavigation, "reload").mockImplementation(() => {});
    request.mockImplementation(async () => unavailable());
    const { rerender } = render(<WebAutoAds />);
    await advance(120_000);
    expect(request).toHaveBeenCalledTimes(3);
    expect(reload).not.toHaveBeenCalled();
    expect(script()).toBeNull();

    request.mockResolvedValueOnce(free());
    hooks.pathname = "/about";
    history.pushState(null, "", hooks.pathname);
    rerender(<WebAutoAds />);
    await act(async () => {});
    expect(request).toHaveBeenCalledTimes(4);
    flushIdle();
    expect(script()).not.toBeNull();
  });

  it("coalesces repeated focus and online events while visible into one check at the free check deadline", async () => {
    vi.useFakeTimers();
    const reload = vi.spyOn(webAdsNavigation, "reload").mockImplementation(() => {});
    request.mockResolvedValueOnce(free()).mockResolvedValueOnce(Response.json({ entitled: true }));
    const { rerender } = render(<WebAutoAds />);
    await finishScriptLoad();
    vi.spyOn(document, "hidden", "get").mockReturnValue(false);
    await advance(10_000);
    for (const event of ["focus", "online", "focus"]) fireEvent(window, new Event(event));
    hooks.pathname = "/q/fp2/2024-may/gakka/q54";
    history.pushState(null, "", hooks.pathname);
    rerender(<WebAutoAds />);
    await advance(49_999);
    fireEvent(window, new Event("focus"));
    expect(request).toHaveBeenCalledTimes(1);
    expect(root).not.toHaveAttribute(WEB_ADS_PAUSED);
    expect(root).toHaveAttribute(WEB_ADS_READY);

    await advance(1);
    expect(request).toHaveBeenCalledTimes(2);
    // A routine recheck of a confirmed free visit does not hide the ads already shown.
    expect(root).not.toHaveAttribute(WEB_ADS_PAUSED);
    expect(reload).toHaveBeenCalledTimes(1);
    await advance(120_000);
    expect(request).toHaveBeenCalledTimes(2);
  });

  it.each(["focus first", "visibilitychange first"])("checks immediately when a hidden tab becomes visible (%s)", async order => {
    vi.useFakeTimers();
    const reload = vi.spyOn(webAdsNavigation, "reload").mockImplementation(() => {});
    let confirmPurchase!: (response: Response) => void;
    const membership = new Promise<Response>(resolve => { confirmPurchase = resolve; });
    request.mockResolvedValueOnce(free()).mockReturnValueOnce(membership);
    render(<WebAutoAds />);
    await finishScriptLoad();
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    const visibilityChange = () => fireEvent(document, new Event("visibilitychange"));
    const focus = () => fireEvent(window, new Event("focus"));
    visibilityChange();
    expect(request).toHaveBeenCalledOnce();

    await advance(10_000);
    hidden.mockReturnValue(false);
    if (order === "focus first") focus();
    visibilityChange();
    expect(request).toHaveBeenCalledTimes(2);
    focus();
    expect(request).toHaveBeenCalledTimes(2);
    expect(request.mock.calls[1][1]?.signal?.aborted).toBe(false);
    // Returning to the tab keeps the free visit's ads visible while the check runs.
    expect(root).not.toHaveAttribute(WEB_ADS_PAUSED);
    expect(root).toHaveAttribute(WEB_ADS_READY);

    await act(async () => { confirmPurchase(Response.json({ entitled: true })); });
    expect(reload).toHaveBeenCalledOnce();
    await advance(60_000);
    expect(request).toHaveBeenCalledTimes(2);
  });

  it.each(["paid broadcast", "session change", "persisted pageshow"])("checks immediately on %s even after confirming free", async event => {
    vi.useFakeTimers();
    const reload = vi.spyOn(webAdsNavigation, "reload").mockImplementation(() => {});
    const channel = new EventTarget();
    vi.stubGlobal("BroadcastChannel", vi.fn(function (name: string) {
      expect(name).toBe(WEB_ADS_MEMBERSHIP_CHANNEL);
      return Object.assign(channel, { close: vi.fn() });
    }));
    request.mockResolvedValueOnce(free()).mockResolvedValueOnce(Response.json({ entitled: true }));
    render(<WebAutoAds />);
    await finishScriptLoad();
    fireEvent(window, new Event("focus"));
    expect(request).toHaveBeenCalledOnce();

    await act(async () => {
      if (event === "paid broadcast") channel.dispatchEvent(new MessageEvent("message", { data: "paid" }));
      else if (event === "session change") sessionChanged();
      else window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
      expect(root).toHaveAttribute(WEB_ADS_PAUSED);
      expect(root).not.toHaveAttribute(WEB_ADS_READY);
    });
    expect(request).toHaveBeenCalledTimes(2);
    expect(reload).toHaveBeenCalledTimes(1);
    await advance(60_000);
    expect(request).toHaveBeenCalledTimes(2);
  });

  it("cancels the pending retry when a session change confirms paid", async () => {
    vi.useFakeTimers();
    request.mockResolvedValueOnce(unavailable()).mockResolvedValueOnce(Response.json({ entitled: true }));
    render(<WebAutoAds />);
    await act(async () => {});
    await act(async () => { sessionChanged(); });
    await advance(120_000);
    expect(request).toHaveBeenCalledTimes(2);
    flushIdle();
    expect(script()).toBeNull();
    expect(root).toHaveAttribute(WEB_ADS_PAUSED);
  });

  it("ignores a stale free response when a session change confirms paid during a check", async () => {
    let finishFree!: (response: Response) => void;
    const pending = new Promise<Response>(resolve => { finishFree = resolve; });
    request.mockReturnValueOnce(pending).mockResolvedValueOnce(Response.json({ entitled: true }));
    render(<WebAutoAds />);

    await act(async () => { sessionChanged(); });
    expect(request.mock.calls[0][1]?.signal?.aborted).toBe(true);
    await act(async () => { finishFree(free()); });
    flushIdle();
    expect(request).toHaveBeenCalledTimes(2);
    expect(script()).toBeNull();
    expect(root).toHaveAttribute(WEB_ADS_PAUSED);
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

  it("does not check membership or load ads when navigator.webdriver is true", () => {
    Object.defineProperty(navigator, "webdriver", { configurable: true, value: true });
    try {
      render(<WebAutoAds />);
      fireEvent(window, new Event("online"));
      sessionChanged();
      flushIdle();
      expect(request).not.toHaveBeenCalled();
      expect(script()).toBeNull();
    } finally {
      Reflect.deleteProperty(navigator, "webdriver");
    }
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
