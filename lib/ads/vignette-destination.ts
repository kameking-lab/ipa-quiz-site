const SITE_ORIGIN = "https://www.kakomon-ai.jp";

const protectedPath = /^\/(?:quiz|billing|auth)(?:\/|$)/;

/** Google applies this opt-out to clicks on the actual anchor. */
export function vignetteAttribute(href?: string): "false" | undefined {
  if (!href || !/^(?:\/|https?:\/\/)/i.test(href)) return;
  try {
    const url = new URL(href, SITE_ORIGIN);
    if (url.origin !== SITE_ORIGIN && url.origin !== "https://kakomon-ai.jp") return;
    const pathname = decodeURIComponent(url.pathname).replace(/\/+$/, "");
    if (protectedPath.test(pathname)) return "false";
  } catch {
    // An invalid URL does not qualify for the opt-out.
  }
}
