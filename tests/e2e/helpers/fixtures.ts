import { test as base, type BrowserContext } from "@playwright/test";

// Every spec imports `test` / `expect` from here instead of "@playwright/test".
export * from "@playwright/test";

/**
 * Free web visitors get the real AdSense script. On CI that brings in ad
 * iframes, overlays and vignettes: a vignette can send a just-clicked page back
 * (history.back) and a same-origin ad iframe re-runs the test's init scripts,
 * wiping localStorage that the test has just saved. Neither is what a spec checks.
 */
export const AD_NETWORK = /^https:\/\/([a-z0-9-]+\.)*(googlesyndication\.com|doubleclick\.net|adtrafficquality\.google|fundingchoicesmessages\.google\.com)\//;

/** Use this on contexts a spec creates itself with browser.newContext(). */
export async function blockAdNetwork(context: BrowserContext): Promise<void> {
  await context.route(AD_NETWORK, route => route.abort());
}

export const test = base.extend({
  // Routes registered later (page.route or context.route in a spec, e.g. a fake
  // ad script in web-auto-ads.spec.ts) take precedence over this default.
  context: async ({ context }, provide) => {
    await blockAdNetwork(context);
    await provide(context);
  },
});
