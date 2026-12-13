import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/SiteHeader";
import { trackEvent } from "@/lib/analytics/events";

const state = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => state.pathname }));
vi.mock("@/lib/streak/StreakBadge", () => ({ StreakBadge: () => null }));
vi.mock("@/lib/analytics/events", () => ({ trackEvent: vi.fn() }));
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

it.each(["/", "/fp3", "/shika-ishi", "/fe/2025-cbt", "/e-learning/exams"])(
  "opens the shared menu on %s",
  (pathname) => {
    state.pathname = pathname;
    render(<SiteHeader />);
    expect(screen.queryByRole("link", { name: "学習記録" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "メニュー" }));
    const menu = within(screen.getByRole("dialog", { name: "メニュー" }));
    expect(menu.getByRole("link", { name: "学習記録" })).toHaveAttribute("href", "/me");
    const billing = menu.getByRole("link", { name: "料金・月額プラン" });
    expect(billing).toHaveAttribute("href", "/billing");
    document.addEventListener("click", event => event.preventDefault(), { once: true });
    fireEvent.click(billing);
    expect(trackEvent).toHaveBeenCalledWith({ name: "billing_link_click", placement: "header_menu" });
    expect(screen.queryByRole("dialog", { name: "メニュー" })).toBeNull();
  },
);
