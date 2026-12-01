import { nativeClient } from "@/mobile/shared/contracts";

const LIST_ROUTES = new Set(["/", "/review", "/me", "/bookmarks", "/study-plan", "/e-learning/progress"]);
const EDITABLE = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
const BLOCKED = '[data-pull-refresh-disabled], [role="dialog"], [aria-modal="true"], dialog[open]';
const THRESHOLD = 70;

function hasInput(): boolean {
  if (document.activeElement?.matches(EDITABLE)) return true;
  return Array.from(document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    'textarea, input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="range"])',
  )).some(field => field.value.length > 0)
    || Array.from(document.querySelectorAll('[contenteditable]:not([contenteditable="false"])')).some(field => !!field.textContent);
}

function nestedScroll(target: Element): boolean {
  for (let element: Element | null = target; element && element !== document.body && element !== document.documentElement; element = element.parentElement) {
    const style = getComputedStyle(element);
    if ((/(auto|scroll)/.test(style.overflowY) && element.scrollHeight > element.clientHeight)
      || (/(auto|scroll)/.test(style.overflowX) && element.scrollWidth > element.clientWidth)) return true;
  }
  return false;
}

/** Native WebView only. Reload the document so local lists also reread storage. */
export function bindNativePullRefresh(indicator: HTMLElement, pathname: string, reload: () => void): () => void {
  if (!nativeClient() || !LIST_ROUTES.has(pathname)) return () => {};
  let start: { x: number; y: number; url: string } | null = null;
  let distance = 0;
  let vertical = false;
  let loading = false;
  let frame = 0;
  const root = document.documentElement;
  const overscroll = root.style.overscrollBehaviorY;
  root.style.overscrollBehaviorY = "none";

  const blocked = () => window.scrollY > 0 || root.scrollTop > 0 || hasInput() || !!document.querySelector(BLOCKED);
  const reset = () => {
    start = null;
    distance = 0;
    vertical = false;
    if (!loading) indicator.dataset.state = "idle";
  };
  const onStart = (event: TouchEvent) => {
    if (loading) return;
    reset();
    const target = event.target instanceof Element ? event.target : null;
    if (event.touches.length !== 1 || blocked() || !target || target.closest(EDITABLE) || nestedScroll(target)) return;
    start = { x: event.touches[0].clientX, y: event.touches[0].clientY, url: location.href };
  };
  const onMove = (event: TouchEvent) => {
    if (!start || loading) return;
    if (event.touches.length !== 1 || blocked() || location.href !== start.url) { reset(); return; }
    const dx = Math.abs(event.touches[0].clientX - start.x);
    const dy = event.touches[0].clientY - start.y;
    if (!vertical) {
      if (Math.max(dx, Math.abs(dy)) < 8) return;
      if (dy <= 0 || dy <= dx * 1.3) { reset(); return; }
      vertical = true;
    }
    if (dy <= 0 || !event.cancelable) { reset(); return; }
    event.preventDefault();
    distance = dy;
    indicator.dataset.state = dy >= THRESHOLD ? "ready" : "pulling";
    indicator.style.setProperty("--k-pull-y", `${Math.min(56, dy * 0.55)}px`);
    indicator.style.setProperty("--k-pull-turn", `${Math.min(dy / THRESHOLD, 1) * 270}deg`);
  };
  const onEnd = () => {
    if (!start || loading) return;
    if (distance < THRESHOLD || blocked() || location.href !== start.url) { reset(); return; }
    loading = true;
    start = null;
    indicator.dataset.state = "loading";
    // Paint loading before navigation. The new document removes the indicator.
    frame = requestAnimationFrame(() => { frame = requestAnimationFrame(reload); });
  };
  const cancel = () => {
    cancelAnimationFrame(frame);
    loading = false;
    reset();
  };
  document.addEventListener("touchstart", onStart, { passive: true });
  document.addEventListener("touchmove", onMove, { passive: false });
  document.addEventListener("touchend", onEnd);
  document.addEventListener("touchcancel", cancel);
  document.addEventListener("focusin", cancel);
  return () => {
    cancelAnimationFrame(frame);
    root.style.overscrollBehaviorY = overscroll;
    document.removeEventListener("touchstart", onStart);
    document.removeEventListener("touchmove", onMove);
    document.removeEventListener("touchend", onEnd);
    document.removeEventListener("touchcancel", cancel);
    document.removeEventListener("focusin", cancel);
    loading = false;
    reset();
  };
}
