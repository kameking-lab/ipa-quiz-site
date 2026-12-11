import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { jstDateString } from "@/lib/streak/core";
import { MockExamLanding } from "@/app/mock-exam/MockExamLanding";
import { MOCK_EXAM_CONFIGS, type MockExamCode } from "@/lib/mock-exam/config";

beforeEach(() => { localStorage.clear(); });
afterEach(cleanup);
describe("mock query and return context", () => {
  it("denko2 never renders AP settings or a start action", () => {
    render(<MockExamLanding examFromQuery="denko2" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("未対応");
    expect(screen.queryByRole("button", { name: "模試を開始する" })).not.toBeInTheDocument();
    expect(screen.queryByText("80問")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "第二種電気工事士に戻る" })).toHaveAttribute("href", "/denko2");
  });
  it.each(["unknown", "", "constructor", "toString", "__proto__"])("%s is explicit and offers qualification selection", (exam) => {
    render(<MockExamLanding examFromQuery={exam} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("未対応");
    expect(screen.queryByRole("button", { name: "模試を開始する" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "資格を選ぶ" })).toHaveAttribute("href", "/search");
  });
  it.each(Object.keys(MOCK_EXAM_CONFIGS) as MockExamCode[])("%s uses its own timing and return destination", (exam) => {
    const config = MOCK_EXAM_CONFIGS[exam];
    render(<MockExamLanding examFromQuery={exam} returnTo={`/${exam}/2024-cbt`} />);
    expect(screen.getByRole("heading", { level: 2, name: config.label })).toBeInTheDocument();
    expect(screen.getByText(`${config.questions}問`)).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /パンくず/ }).querySelector("a")).toHaveAttribute("href", `/${exam}/2024-cbt`);
  });
  it("updates query context on client navigation, including an unsupported detour", () => {
    const view = render(<MockExamLanding examFromQuery="ap" />);
    view.rerender(<MockExamLanding examFromQuery="denko2" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("未対応");
    view.rerender(<MockExamLanding examFromQuery="ip" />);
    expect(screen.getByRole("heading", { level: 2, name: MOCK_EXAM_CONFIGS.ip.label })).toBeInTheDocument();
  });
  it.each(["https://example.com", "//example.com", "/\\example.com", "/quiz?exam=ap"])("rejects unsafe or looping returnTo %s", (returnTo) => {
    render(<MockExamLanding examFromQuery="ip" returnTo={returnTo} />);
    expect(screen.getByRole("navigation", { name: /パンくず/ }).querySelector("a")).toHaveAttribute("href", "/ip");
  });
  it("shows the offer for the selected mock only after the quota denial", async () => {
    vi.stubGlobal("fetch", vi.fn(async url => String(url).startsWith("/api/mock-exam/")
      ? Response.json({ error: "daily_limit" }, { status: 429 }) : Response.json({ open: false, sessions: [], requiresLogin: true })));
    try {
      render(<MockExamLanding examFromQuery="ip" countFromQuery="10" />);
      fireEvent.click(screen.getByRole("button", { name: "模試を開始する" }));
      expect(await screen.findByRole("heading", { name: "初めての毎月更新なら7日間無料" })).toBeVisible();
      const target = new URL(screen.getByRole("link", { name: "月額プランで続きを解く" }).getAttribute("href")!, location.origin);
      expect(target.searchParams.get("returnTo")).toBe("/mock-exam?exam=ip&count=10");
      const login = await screen.findByRole("link", { name: "意見を送ってあと10問" });
      expect(new URL(login.getAttribute("href")!, location.origin).searchParams.get("callbackUrl")).toBe(`/mock-exam?exam=ip&count=10&limitedOn=${jstDateString()}#feedback-unlock`);
    } finally { vi.unstubAllGlobals(); }
  });
  it("restores the selected mock and feedback form after sign-in, then offers a fresh start on the next JST day", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-11T23:59:00+09:00"));
    const fetcher = vi.fn(async (url: string) => url.startsWith("/api/mock-exam/")
      ? Response.json({ error: "daily_limit" }, { status: 429 })
      : Response.json({ open: false, sessions: [], eligible: true }));
    vi.stubGlobal("fetch", fetcher);
    window.history.replaceState({}, "", "/mock-exam?exam=ip&count=10&limitedOn=2026-12-11#feedback-unlock");
    try {
      render(<MockExamLanding examFromQuery="ip" countFromQuery="10" />);
      expect(await screen.findByRole("textbox", { name: /自由記述/ })).toBeVisible();
      expect(fetcher.mock.calls.some(([url]) => url.startsWith("/api/mock-exam/"))).toBe(false);
      fireEvent.click(screen.getByRole("button", { name: "模試の利用状態を再確認" }));
      await screen.findByRole("button", { name: "模試の利用状態を再確認" });
      expect(fetcher).toHaveBeenCalledWith("/api/mock-exam/ip?mode=balanced&count=10", expect.anything());
      vi.setSystemTime(new Date("2026-12-12T00:00:01+09:00"));
      fireEvent(window, new Event("pageshow"));
      expect(screen.getByRole("button", { name: "模試を開始する" })).toBeEnabled();
      expect(screen.queryByRole("heading", { name: /日間無料/ })).toBeNull();
    } finally { vi.useRealTimers(); vi.unstubAllGlobals(); window.history.replaceState({}, "", "/"); }
  });
  it("keeps the existing explicit AP default when no exam was specified", () => {
    render(<MockExamLanding />);
    expect(screen.getByRole("heading", { level: 2, name: MOCK_EXAM_CONFIGS.ap.label })).toBeInTheDocument();
  });
});
