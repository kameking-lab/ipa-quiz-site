const SITE_ORIGIN = "https://www.kakomon-ai.jp";

const practiceDestinations = [
  /^\/(?:quiz|billing|auth|q)(?:\/|$)/,
  /^\/(?:mock-exam|challenge|review|practice\/weakness)$/,
  /^\/me\/review\/[^/]+$/,
  /^\/e-learning\/exams\/(?!qualifications(?:\/|$))[^/]+$/,
  /^\/chusho-secondary\/[^/]+\/[^/]+\/[^/]+$/,
  /^\/(?:essay\/[^/]+\/[^/]+|essays\/[^/]+\/[^/]+\/[^/]+\/[^/]+)$/,
  /^\/(?:denken[123]\/(?:secondary\/)?[^/]+\/[^/]+\/[^/]+|kisho\/study\/[^/]+)$/,
  /^\/(?:fp[23]\/practical|fp1\/applied|sharoushi\/sentaku)\/[^/]+\/[^/]+$/,
  /^\/denko2\/skill\/[^/]+$/,
];

/** Google applies this opt-out to clicks on the actual anchor. */
export function vignetteAttribute(href?: string): "false" | undefined {
  if (!href || !/^(?:\/|https?:\/\/)/i.test(href)) return;
  try {
    const url = new URL(href, SITE_ORIGIN);
    if (url.origin !== SITE_ORIGIN && url.origin !== "https://kakomon-ai.jp") return;
    const pathname = decodeURIComponent(url.pathname).replace(/\/+$/, "");
    if (practiceDestinations.some(pattern => pattern.test(pathname))) return "false";
  } catch {
    // An invalid URL does not qualify for the opt-out.
  }
}
