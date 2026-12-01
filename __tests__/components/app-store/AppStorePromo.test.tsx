import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const nav = vi.hoisted(() => ({ pathname: "/q/ap" }));
vi.mock("next/navigation", () => ({ usePathname: () => nav.pathname }));
import { AppStorePromo } from "@/components/app-store/AppStorePromo";
import { APP_STORE, appStoreItunesMetadata } from "@/lib/app-store";

afterEach(() => {
  cleanup();
  nav.pathname = "/q/ap";
  vi.unstubAllGlobals();
  delete (window as unknown as { Capacitor?: unknown }).Capacitor;
});

describe("App Store promo", () => {
  it("enables the Smart App Banner for the 過去問AI App Store page", () => {
    expect(APP_STORE.url).toBe("https://apps.apple.com/jp/app/id6830358918");
    expect(appStoreItunesMetadata()).toEqual({ appId: "6830358918" });
  });

  it("renders one accessible official badge for web visitors", () => {
    const { container } = render(<AppStorePromo className="print:hidden mt-4" />);
    const link = screen.getByRole("link", { name: "過去問AIをApp Storeでダウンロード" });
    expect(link).toHaveAttribute("href", APP_STORE.url);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    const badge = screen.getByRole("img");
    expect(badge).toHaveAttribute("src", "/brand/download-on-the-app-store-ja.svg");
    expect(badge).toHaveAttribute("height", "40");
    expect(link).toHaveClass("p-2.5");
    expect(container.textContent).toBe("");
    expect(link.parentElement).toHaveClass("print:hidden", "mt-4", "native-app-hidden");
  });

  it("stays hidden inside the iOS app", () => {
    (window as unknown as { Capacitor: { isNativePlatform: () => boolean } }).Capacitor = { isNativePlatform: () => true };
    const { container } = render(<AppStorePromo />);
    expect(container).toBeEmptyDOMElement();
  });

  it("still appears when the Capacitor bridge reports a web platform", () => {
    (window as unknown as { Capacitor: { isNativePlatform: () => boolean } }).Capacitor = { isNativePlatform: () => false };
    render(<AppStorePromo />);
    expect(screen.getByRole("link")).toHaveAttribute("href", APP_STORE.url);
  });

  it("does not flash during server rendering before native detection", async () => {
    const { renderToString } = await import("react-dom/server");
    expect(renderToString(<AppStorePromo />)).toBe("");
  });

  it("never inserts a badge while hydrating inside the native app", async () => {
    const { renderToString } = await import("react-dom/server");
    const { hydrateRoot } = await import("react-dom/client");
    const promo = <AppStorePromo className="print:hidden mt-4" />;
    const container = document.createElement("div");
    container.innerHTML = renderToString(promo);
    const inserted: Node[] = [];
    const observer = new MutationObserver(records => records.forEach(record => inserted.push(...record.addedNodes)));
    observer.observe(container, { childList: true, subtree: true });
    (window as unknown as { Capacitor: { isNativePlatform: () => boolean } }).Capacitor = { isNativePlatform: () => true };
    let root: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => { root = hydrateRoot(container, promo); });
      expect(container).toBeEmptyDOMElement();
      expect(inserted).toHaveLength(0);
    } finally {
      await act(async () => root?.unmount());
      observer.disconnect();
    }
  });

  it("is not shown to Android visitors (there is only an iPhone app)", () => {
    vi.stubGlobal("navigator", { ...navigator, userAgent: "Mozilla/5.0 (Linux; Android 15) Chrome/140 Mobile" });
    render(<AppStorePromo />);
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("keeps the footer badge on the PC home page", () => {
    nav.pathname = "/";
    render(<AppStorePromo hideOnHome />);
    expect(screen.getByRole("link", { name: "過去問AIをApp Storeでダウンロード" })).toBeInTheDocument();
  });

  it("does not repeat the footer badge on the iPhone home page", () => {
    vi.stubGlobal("navigator", { ...navigator, userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) Safari/605.1" });
    nav.pathname = "/";
    const { unmount } = render(<AppStorePromo hideOnHome />);
    expect(screen.queryByRole("link")).toBeNull();
    unmount();
    nav.pathname = "/settings";
    render(<AppStorePromo hideOnHome />);
    expect(screen.getByRole("link", { name: "過去問AIをApp Storeでダウンロード" })).toBeInTheDocument();
  });
});
