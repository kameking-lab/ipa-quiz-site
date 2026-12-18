import { afterEach, describe, expect, it, vi } from "vitest";
import { AD_ANCHOR_BOTTOM_VAR, bottomAnchorHeight, watchBottomAnchor } from "@/lib/ads/anchor-space";

function anchor(rect: { top: number; bottom: number }, attrs: Record<string, string> = {}, position = "fixed") {
  const ins = document.createElement("ins");
  ins.className = "adsbygoogle";
  ins.style.position = position;
  for (const [name, value] of Object.entries(attrs)) ins.setAttribute(name, value);
  vi.spyOn(ins, "getBoundingClientRect").mockReturnValue(new DOMRect(0, rect.top, 1000, rect.bottom - rect.top));
  document.body.append(ins);
  return ins;
}

describe("bottom anchor ad spacing", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    document.documentElement.style.removeProperty(AD_ANCHOR_BOTTOM_VAR);
    vi.restoreAllMocks();
  });

  it("measures only a visible fixed ad resting on the bottom edge", () => {
    const viewport = window.innerHeight;
    expect(bottomAnchorHeight()).toBe(0);
    anchor({ top: 0, bottom: 90 }); // a top anchor is not reserved at the bottom
    anchor({ top: viewport - 300, bottom: viewport - 200 }); // floating mid-screen
    anchor({ top: viewport - 120, bottom: viewport }, {}, "static"); // an in-page ad
    expect(bottomAnchorHeight()).toBe(0);
    anchor({ top: viewport - 100, bottom: viewport }, { "data-anchor-status": "displayed" });
    expect(bottomAnchorHeight()).toBe(100);
  });

  it("ignores a dismissed or hidden anchor", () => {
    const viewport = window.innerHeight;
    anchor({ top: viewport - 100, bottom: viewport }, { "data-anchor-status": "dismissed" });
    anchor({ top: viewport - 80, bottom: viewport }).style.visibility = "hidden";
    expect(bottomAnchorHeight()).toBe(0);
  });

  it("keeps the CSS variable on <html> in step with the anchor and clears it on cleanup", async () => {
    const viewport = window.innerHeight;
    const stop = watchBottomAnchor();
    expect(document.documentElement.style.getPropertyValue(AD_ANCHOR_BOTTOM_VAR)).toBe("");
    const ad = anchor({ top: viewport - 120, bottom: viewport }, { "data-anchor-status": "displayed" });
    await vi.waitFor(() => expect(document.documentElement.style.getPropertyValue(AD_ANCHOR_BOTTOM_VAR)).toBe("120px"));
    ad.setAttribute("data-anchor-status", "dismissed");
    await vi.waitFor(() => expect(document.documentElement.style.getPropertyValue(AD_ANCHOR_BOTTOM_VAR)).toBe(""));
    ad.setAttribute("data-anchor-status", "displayed");
    await vi.waitFor(() => expect(document.documentElement.style.getPropertyValue(AD_ANCHOR_BOTTOM_VAR)).toBe("120px"));
    stop();
    expect(document.documentElement.style.getPropertyValue(AD_ANCHOR_BOTTOM_VAR)).toBe("");
  });
});
