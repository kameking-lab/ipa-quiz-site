/**
 * An AdSense anchor ad is a fixed overlay at the bottom of the screen. Expose
 * its height as `--ad-anchor-bottom` so the page can reserve room below its
 * content and lift our own fixed bottom bars above the ad, instead of the ad
 * covering the last lines of an explanation or the question navigation.
 */
export const AD_ANCHOR_BOTTOM_VAR = "--ad-anchor-bottom";

/** Height in px of the visible anchor ad fixed to the bottom of the viewport, or 0. */
export function bottomAnchorHeight(doc: Document = document): number {
  const view = doc.defaultView;
  if (!view) return 0;
  const viewport = view.innerHeight;
  let height = 0;
  for (const ad of doc.querySelectorAll<HTMLElement>("ins.adsbygoogle")) {
    if (ad.dataset.anchorStatus === "dismissed") continue;
    const style = view.getComputedStyle(ad);
    if (style.position !== "fixed" || style.display === "none" || style.visibility === "hidden") continue;
    const rect = ad.getBoundingClientRect();
    // Only an ad resting on the bottom edge and filling less than the whole screen.
    if (rect.height <= 0 || rect.bottom < viewport - 1 || rect.top <= viewport / 3) continue;
    height = Math.max(height, Math.ceil(viewport - rect.top));
  }
  return height;
}

/** Keep `--ad-anchor-bottom` on <html> in step with the bottom anchor ad. Returns a cleanup function. */
export function watchBottomAnchor(doc: Document = document): () => void {
  const root = doc.documentElement;
  const view = doc.defaultView;
  if (!view) return () => {};
  let frame = 0;
  let current = -1;
  const apply = () => {
    frame = 0;
    const next = bottomAnchorHeight(doc);
    if (next === current) return;
    current = next;
    if (next > 0) root.style.setProperty(AD_ANCHOR_BOTTOM_VAR, `${next}px`);
    else root.style.removeProperty(AD_ANCHOR_BOTTOM_VAR);
  };
  const schedule = () => { if (!frame) frame = view.requestAnimationFrame(apply); };
  const observer = new view.MutationObserver(schedule);
  // Anchors are appended to <body> and resized through their style attribute;
  // the pause/ready flags on <html> hide or show them.
  observer.observe(root, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ["style", "data-anchor-status", "data-ad-status", "data-web-ads-paused", "data-web-ads-reloading"],
  });
  view.addEventListener("resize", schedule);
  apply();
  return () => {
    observer.disconnect();
    view.removeEventListener("resize", schedule);
    if (frame) view.cancelAnimationFrame(frame);
    root.style.removeProperty(AD_ANCHOR_BOTTOM_VAR);
  };
}
