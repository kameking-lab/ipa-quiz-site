import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomeAppPromo } from "@/components/app-store/HomeAppPromo";
import { MobileInstallProvider } from "@/components/pwa/MobileInstallProvider";
import { LS_KEYS } from "@/lib/storage/keys";

const android = "Mozilla/5.0 (Linux; Android 15) Chrome/140.0 Mobile Safari/537.36";
const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Version/18.0 Mobile Safari/604.1";
const keys = ["userAgent", "platform", "maxTouchPoints", "standalone", "getInstalledRelatedApps"] as const;
const descriptors = keys.map(key => [key, Object.getOwnPropertyDescriptor(navigator, key)] as const);
let standalone = false;
let displayListeners: Set<() => void>;

function device(userAgent: string, platform = "Linux armv8l", touches = 1) {
  Object.defineProperties(navigator, {
    userAgent: { configurable: true, value: userAgent },
    platform: { configurable: true, value: platform },
    maxTouchPoints: { configurable: true, value: touches },
    standalone: { configurable: true, value: false },
  });
}
function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>(done => { resolve = done; });
  return { promise, resolve };
}
type Choice = { outcome: "accepted" | "dismissed"; platform: string };
function installEvent(choice = Promise.resolve<Choice>({ outcome: "dismissed", platform: "web" })) {
  const event = Object.assign(new Event("beforeinstallprompt", { cancelable: true }), {
    prompt: vi.fn(async () => {}), userChoice: choice,
  });
  act(() => { window.dispatchEvent(event); });
  return event;
}
function home() {
  return render(<MobileInstallProvider><HomeAppPromo className="print:hidden mt-4" /></MobileInstallProvider>);
}
const slot = () => screen.getByTestId("home-app-promo");
const button = () => within(slot()).getByRole("button", { name: "ホーム画面に追加" });
const expectEmpty = () => expect(slot()).toBeEmptyDOMElement();

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  standalone = false;
  displayListeners = new Set();
  device(android);
  Reflect.deleteProperty(navigator, "getInstalledRelatedApps");
  vi.stubGlobal("matchMedia", vi.fn((media: string) => ({
    get matches() { return media === "(display-mode: standalone)" && standalone; },
    media,
    addEventListener: (_type: string, listener: () => void) => { displayListeners.add(listener); },
    removeEventListener: (_type: string, listener: () => void) => { displayListeners.delete(listener); },
  })));
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  delete (window as unknown as { Capacitor?: unknown }).Capacitor;
  for (const [key, descriptor] of descriptors) {
    if (descriptor) Object.defineProperty(navigator, key, descriptor);
    else Reflect.deleteProperty(navigator, key);
  }
});

describe("home app promotion", () => {
  it.each([
    [iphone, "iPhone", 1],
    ["Mozilla/5.0 (iPad; CPU OS 18_0) Safari/605.1.15", "iPad", 5],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari/605.1.15", "MacIntel", 5],
  ])("shows only the unchanged official badge on iPhone/iPad: %s", (ua, platform, touches) => {
    device(ua as string, platform as string, touches as number);
    home();
    expect(within(slot()).getAllByRole("link")).toHaveLength(1);
    const badge = within(slot()).getByRole("img", { name: "過去問AIをApp Storeでダウンロード" });
    expect(badge).toHaveAttribute("src", "/brand/download-on-the-app-store-ja.svg");
    expect(badge).toHaveAttribute("height", "40");
    expect(within(slot()).queryByRole("button")).not.toBeInTheDocument();
    expect(slot().textContent).toBe("");
  });

  it("offers Android only an available native install prompt, with the current app icon", () => {
    home();
    expectEmpty();
    installEvent();
    expect(button()).toBeEnabled();
    expect(within(slot()).getAllByRole("button")).toHaveLength(1);
    expect(within(slot()).queryByRole("link")).not.toBeInTheDocument();
    expect(slot().querySelector('img[alt=""]')).toHaveAttribute("src", "/icon-192.png");
    expect(slot().textContent?.trim()).toBe("ホーム画面に追加");
  });

  it("opens the browser prompt immediately once and retains the disabled button during processing", async () => {
    home();
    const choice = deferred<Choice>();
    const event = installEvent(choice.promise);
    const trigger = button();
    fireEvent.click(trigger);
    expect(event.prompt).toHaveBeenCalledTimes(1);
    expect(trigger).toBeDisabled();
    expect(trigger).toHaveAttribute("aria-busy", "true");
    expect(trigger.textContent?.trim()).toBe("ホーム画面に追加");
    fireEvent.click(trigger);
    expect(event.prompt).toHaveBeenCalledTimes(1);
    await act(async () => { choice.resolve({ outcome: "accepted", platform: "web" }); });
    expectEmpty();
  });

  it("suppresses dismissal for this visit even after another event and provider remount", async () => {
    const view = home();
    installEvent();
    await act(async () => { fireEvent.click(button()); });
    expectEmpty();
    installEvent();
    expectEmpty();
    view.unmount();
    home();
    installEvent();
    expectEmpty();
    cleanup();
    sessionStorage.clear();
    home();
    installEvent();
    expect(button()).toBeEnabled();
  });

  it("retains dismissal in memory when session storage is unavailable", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
    home();
    installEvent();
    await act(async () => { fireEvent.click(button()); });
    installEvent();
    expectEmpty();
  });

  it("waits for related-app detection before showing anything", async () => {
    const lookup = deferred<{ platform: string; url: string }[]>();
    Object.defineProperty(navigator, "getInstalledRelatedApps", { configurable: true, value: () => lookup.promise });
    home();
    installEvent();
    expectEmpty();
    await act(async () => { lookup.resolve([]); });
    expect(button()).toBeEnabled();
  });

  it("never flashes when the asynchronous related-app lookup finds this app", async () => {
    const lookup = deferred<{ platform: string; url: string }[]>();
    Object.defineProperty(navigator, "getInstalledRelatedApps", { configurable: true, value: () => lookup.promise });
    home();
    installEvent();
    expectEmpty();
    await act(async () => { lookup.resolve([{ platform: "webapp", url: new URL("/manifest.webmanifest", location.origin).href }]); });
    expectEmpty();
    installEvent();
    expectEmpty();
  });

  it("hides for a stored installation and on appinstalled", () => {
    localStorage.setItem(LS_KEYS.mobileInstalled, "1");
    const view = home();
    installEvent();
    expectEmpty();
    view.unmount();
    localStorage.removeItem(LS_KEYS.mobileInstalled);
    home();
    installEvent();
    expect(button()).toBeVisible();
    act(() => { window.dispatchEvent(new Event("appinstalled")); });
    expectEmpty();
  });

  it.each([android, iphone])("hides in standalone mode: %s", ua => {
    device(ua);
    standalone = true;
    home();
    installEvent();
    expectEmpty();
  });

  it("hides when the display switches to standalone", () => {
    home();
    installEvent();
    expect(button()).toBeVisible();
    act(() => { standalone = true; displayListeners.forEach(listener => listener()); });
    expectEmpty();
  });

  it.each([android, iphone])("hides inside the native app: %s", ua => {
    device(ua);
    (window as unknown as { Capacitor: unknown }).Capacitor = { isNativePlatform: () => true };
    home();
    installEvent();
    expectEmpty();
  });

  it("hides on desktop and leaves its browser install event untouched", () => {
    device("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0", "Win32", 0);
    home();
    expect(installEvent().defaultPrevented).toBe(false);
    expectEmpty();
  });

  it("keeps the slot empty during server rendering before device detection", async () => {
    const { renderToString } = await import("react-dom/server");
    const html = renderToString(<MobileInstallProvider><HomeAppPromo /></MobileInstallProvider>);
    expect(html).not.toMatch(/<button|<a |<img/);
    expect(html).toContain("h-[60px]");
  });

  it("handles a rejected browser prompt without a manual dialog or extra copy", async () => {
    home();
    const event = installEvent();
    event.prompt.mockRejectedValueOnce(new Error("unavailable"));
    await act(async () => { fireEvent.click(button()); });
    expectEmpty();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
