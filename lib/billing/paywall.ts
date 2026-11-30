/** Wrapper class of the part of a study page that the daily free quota can replace (client-safe). */
export const PAYWALLED_CLASS = "paywalled-question";
/** The same element as a CSS selector, declared in JSON-LD (isAccessibleForFree=false). */
export const PAYWALLED_SELECTOR = `.${PAYWALLED_CLASS}`;
/** Crawlers and link previews read the public page without consuming a grant. */
export const PRACTICE_CRAWLER_UA = /bot|crawler|spider|slurp|crawl|bingpreview|mediapartners|google-inspectiontool|googleother|lighthouse|facebookexternalhit|embedly|preview/i;
