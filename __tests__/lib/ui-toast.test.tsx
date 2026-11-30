import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Toaster } from "@/components/ui/Toaster";
import { flashToast, showToast, showToastAcrossReload, takeFlashToast } from "@/lib/ui/toast";

afterEach(() => {
  vi.useRealTimers();
  window.sessionStorage.clear();
});

describe("toast bus", () => {
  it("shows a message in the always-mounted live region, then hides it", () => {
    vi.useFakeTimers();
    render(<Toaster />);
    const region = screen.getByRole("status");
    expect(region).toHaveAttribute("aria-live", "polite");
    act(() => showToast("保存しました"));
    expect(region).toHaveTextContent("保存しました");
    act(() => { vi.advanceTimersByTime(2600); });
    expect(region).toBeEmptyDOMElement();
  });

  it("replays a parked message once after a reload, and drops stale ones", () => {
    flashToast("送信しました", "success");
    expect(takeFlashToast()).toEqual({ message: "送信しました", tone: "success" });
    expect(takeFlashToast()).toBeNull();
    flashToast("古い通知");
    expect(takeFlashToast(Date.now() + 120_000)).toBeNull();
  });

  it("parks the message only when the page goes away while it is shown", () => {
    vi.useFakeTimers();
    showToastAcrossReload("10問追加されました");
    window.dispatchEvent(new Event("pagehide"));
    expect(takeFlashToast()?.message).toBe("10問追加されました");
    showToastAcrossReload("残らない通知");
    act(() => { vi.advanceTimersByTime(3000); });
    window.dispatchEvent(new Event("pagehide"));
    expect(takeFlashToast()).toBeNull();
  });

  it("shows a parked message when the Toaster mounts", () => {
    flashToast("ブックマークしました");
    render(<Toaster />);
    expect(screen.getByRole("status")).toHaveTextContent("ブックマークしました");
  });
});
