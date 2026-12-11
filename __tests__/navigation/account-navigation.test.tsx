import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { AccountNavigationProvider } from "@/components/account/AccountNavigation";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import SettingsPage from "@/app/settings/page";

const state = vi.hoisted(() => ({ pathname: "/", account: null as { id: string } | null }));
vi.mock("next/navigation", () => ({ usePathname: () => state.pathname, useSearchParams: () => new URLSearchParams() }));
vi.mock("@/lib/sync/use-sync-identity", () => ({ useSyncIdentity: () => ({ account: state.account }) }));
vi.mock("@/lib/streak/StreakBadge", () => ({ StreakBadge: () => null }));
vi.mock("@/components/ThemeToggle", () => ({ ThemeToggle: () => null }));
vi.mock("@/components/theme-provider", () => ({ useTheme: () => ({ theme: "light", setTheme: vi.fn() }) }));
vi.mock("@/components/account/CloudSyncPanel", () => ({ CloudSyncPanel: () => null }));
vi.mock("@/app/account/notifications/NotificationSettings", () => ({ NotificationSettings: () => null }));
vi.mock("@/components/pwa/MobileInstallControl", () => ({ MobileInstallControl: () => null }));

beforeEach(() => { state.account = { id: "local-test" }; localStorage.clear(); });
afterEach(cleanup);

it.each(["/auth/signout", "/auth/signin", "/auth/verify-request", "/account/delete"])("keeps the bottom menu off %s", pathname => {
  state.pathname = pathname;
  render(<AccountNavigationProvider><MobileBottomNav /></AccountNavigationProvider>);
  expect(screen.queryByRole("navigation", { name: "モバイル底タブ" })).not.toBeInTheDocument();
});

it.each(["/", "/search", "/e-learning/exams"])("opens the shared menu from the bottom tab on %s", pathname => {
  state.pathname = pathname;
  render(<AccountNavigationProvider><MobileBottomNav /></AccountNavigationProvider>);
  const navigation = within(screen.getByRole("navigation", { name: "モバイル底タブ" }));
  expect(navigation.getAllByRole("link")).toHaveLength(2);
  fireEvent.click(navigation.getByRole("button", { name: "メニュー" }));
  const menu = within(screen.getByRole("dialog", { name: "メニュー" }));
  expect(menu.getByRole("link", { name: "学習記録" })).toHaveAttribute("href", "/me");
  expect(menu.getByRole("link", { name: "料金・月額プラン" })).toHaveAttribute("href", "/billing");
});

it.each([true, false])("has one settings row (signed in: %s)", signedIn => {
  state.account = signedIn ? { id: "local-test" } : null;
  render(<AccountNavigationProvider><SettingsPage /></AccountNavigationProvider>);
  expect(screen.getByRole("link", { name: signedIn ? "アカウント（ログアウト・削除）" : "ログイン" }))
    .toHaveAttribute("href", signedIn ? "/account" : "/auth/signin?callbackUrl=/account");
});
