import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent } from "@testing-library/react";
import { bindNativePullRefresh } from "@/lib/ui/native-pull-refresh";
import { nativeClient } from "@/mobile/shared/contracts";

vi.mock("@/mobile/shared/contracts", () => ({ nativeClient: vi.fn(() => true) }));

let indicator: HTMLDivElement;
let target: HTMLDivElement;
let stop: () => void;
let reload: ReturnType<typeof vi.fn<() => void>>;
const touch = (x: number, y: number) => ({ clientX: x, clientY: y });
function start(element: Element = target) { fireEvent.touchStart(element, { touches: [touch(100, 100)] }); }
function move(x = 100, y = 180, element: Element = target) {
  return fireEvent.touchMove(element, { touches: [touch(x, y)], cancelable: true });
}
function end() { fireEvent.touchEnd(target, { touches: [] }); vi.runAllTimers(); }
function bind(path = "/") { stop = bindNativePullRefresh(indicator, path, reload); }

beforeEach(() => {
  vi.useFakeTimers();
  vi.mocked(nativeClient).mockReturnValue(true);
  window.history.replaceState({}, "", "/");
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
  document.body.innerHTML = '<div id="indicator" data-state="idle"></div><div id="list">一覧</div>';
  indicator = document.querySelector<HTMLDivElement>("#indicator")!;
  target = document.querySelector<HTMLDivElement>("#list")!;
  reload = vi.fn();
  stop = () => {};
});
afterEach(() => { stop(); vi.useRealTimers(); document.body.innerHTML = ""; vi.restoreAllMocks(); });

describe("native pull refresh", () => {
  it("does nothing on the web, including overscroll styling", () => {
    vi.mocked(nativeClient).mockReturnValue(false);
    const listener = vi.spyOn(document, "addEventListener");
    bind(); start(); move(); end();
    expect(reload).not.toHaveBeenCalled();
    expect(listener).not.toHaveBeenCalled();
    expect(document.documentElement.style.overscrollBehaviorY).not.toBe("none");
  });
  it.each(["/quiz", "/quiz/today", "/q/example", "/auth/signin", "/contact", "/me/review/123", "/study-plan/result/123"])("does not bind on %s", path => {
    bind(path); start(); move(); end(); expect(reload).not.toHaveBeenCalled();
  });
  it.each(["/", "/review", "/me", "/bookmarks", "/study-plan", "/e-learning/progress"])("reloads %s only after release and paint", path => {
    bind(path); start(); move();
    expect(indicator).toHaveAttribute("data-state", "ready");
    expect(reload).not.toHaveBeenCalled();
    fireEvent.touchEnd(target, { touches: [] });
    expect(indicator).toHaveAttribute("data-state", "loading");
    expect(reload).not.toHaveBeenCalled();
    vi.runAllTimers(); expect(reload).toHaveBeenCalledTimes(1);
    start(); move(); end(); expect(reload).toHaveBeenCalledTimes(1);
  });
  it("shows pull progress but cancels below 70px or on touchcancel", () => {
    bind(); start(); move(100, 169); end();
    expect(reload).not.toHaveBeenCalled(); expect(indicator.dataset.state).toBe("idle");
    start(); move(100, 150);
    expect(indicator.dataset.state).toBe("pulling");
    expect(indicator.style.getPropertyValue("--k-pull-turn")).not.toBe("");
    fireEvent.touchCancel(target); end(); expect(reload).not.toHaveBeenCalled();
    start(); move(100, 170); end(); expect(reload).toHaveBeenCalledOnce();
  });
  it.each(["horizontal", "upward", "multitouch", "noncancelable", "away from top", "route changed"])("cancels %s gestures", kind => {
    bind();
    if (kind === "away from top") Object.defineProperty(window, "scrollY", { value: 10 });
    start();
    if (kind === "horizontal") move(180, 120);
    if (kind === "upward") move(100, 80);
    if (kind === "multitouch") fireEvent.touchMove(target, { touches: [touch(100, 180), touch(120, 180)] });
    if (kind === "noncancelable") fireEvent.touchMove(target, { touches: [touch(100, 180)], cancelable: false });
    if (kind === "route changed") window.history.replaceState({}, "", "/?mode=weak");
    move(); end(); expect(reload).not.toHaveBeenCalled();
  });
  it.each(["input", "textarea", "contenteditable", "dirty", "sending", "focus during pull", "dialog", "quiz"])("protects %s", kind => {
    bind();
    const field = document.createElement(kind === "textarea" ? "textarea" : kind === "contenteditable" ? "div" : "input");
    document.body.append(field);
    if (kind === "contenteditable") field.setAttribute("contenteditable", "true");
    if (["input", "textarea"].includes(kind)) field.focus();
    if (kind === "dirty" || kind === "sending") (field as HTMLInputElement).value = "unsent";
    if (kind === "sending") (field as HTMLInputElement).disabled = true;
    if (kind === "dialog") target.setAttribute("role", "dialog");
    if (kind === "quiz") target.setAttribute("data-pull-refresh-disabled", "");
    start(kind === "contenteditable" ? field : target); move();
    if (kind === "focus during pull") field.focus();
    end(); expect(reload).not.toHaveBeenCalled();
  });
  it("cancels pending reload if a field receives focus before navigation", () => {
    bind(); start(); move(); fireEvent.touchEnd(target);
    const field = document.createElement("input"); document.body.append(field); field.focus();
    vi.runAllTimers(); expect(reload).not.toHaveBeenCalled();
    expect(indicator.dataset.state).toBe("idle");
  });
  it.each(["X", "Y"])("leaves nested %s scrolling alone even at its top", axis => {
    target.style.setProperty(`overflow-${axis.toLowerCase()}`, "auto");
    Object.defineProperty(target, axis === "X" ? "scrollWidth" : "scrollHeight", { value: 500 });
    Object.defineProperty(target, axis === "X" ? "clientWidth" : "clientHeight", { value: 100 });
    bind(); start(); expect(move()).toBe(true); end(); expect(reload).not.toHaveBeenCalled();
  });
  it("removes listeners, pending reload and restores overscroll on unmount", () => {
    document.documentElement.style.overscrollBehaviorY = "contain";
    bind(); start(); move(); fireEvent.touchEnd(target); stop();
    vi.runAllTimers(); expect(reload).not.toHaveBeenCalled();
    expect(document.documentElement.style.overscrollBehaviorY).toBe("contain");
    start(); move(); end(); expect(reload).not.toHaveBeenCalled();
    document.documentElement.style.overscrollBehaviorY = "";
  });
});
