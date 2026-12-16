import { expect, test as base, type Page } from "./helpers/fixtures";
import { WEB_ADS_PAUSED, WEB_ADS_SCRIPT_FAILED, WEB_ADS_SCRIPT_ID, WEB_ADS_SCRIPT_URL } from "../../lib/ads/web-ads";
import { SYNC_SESSION_CHANGED } from "../../lib/sync/session-observation";

const test = base.extend<{ useBrowserWebdriver: boolean }>({
  useBrowserWebdriver: [false, { option: true }],
});

test.use({ serviceWorkers: "block" });

const productionOrigin = "https://www.kakomon-ai.jp";
const productionPage = (path: string) => `${productionOrigin}${path}`;
const tag = (page: Page) => page.locator(`#${WEB_ADS_SCRIPT_ID}`);
const fakeAd = (page: Page) => page.locator("[data-test-auto-ad]");

test.beforeEach(async ({ baseURL, context, useBrowserWebdriver }) => {
  if (!baseURL) throw new Error("The ad tests require a loopback web server");
  const upstreamOrigin = new URL(baseURL);
  test.skip(!["localhost", "127.0.0.1"].includes(upstreamOrigin.hostname), "Ad tests require a loopback web server");

  // Exercise the real browser hostname check while serving only the local build.
  await context.route(url => url.origin === productionOrigin, async route => {
    const requested = new URL(route.request().url());
    const upstream = new URL(upstreamOrigin);
    upstream.pathname = requested.pathname;
    upstream.search = requested.search;
    try {
      const response = await route.fetch({ url: upstream.href, maxRedirects: 0 });
      await route.fulfill({ response });
    } catch (error) {
      // Route handlers can still be forwarding prefetches when Playwright closes the page.
      if (!(error instanceof Error) || !/Target page, context or browser has been closed|Fetch response has been disposed/.test(error.message)) {
        throw error;
      }
    }
  });
  await context.addInitScript(({ origin, useBrowserWebdriver }) => {
    if (window !== window.top) return;
    if (!useBrowserWebdriver) Object.defineProperty(navigator, "webdriver", { get: () => false });
    if (location.origin === origin) localStorage.setItem("ipa-quiz:onboarded:v1", "1");
  }, { origin: productionOrigin, useBrowserWebdriver });
  await context.route(WEB_ADS_SCRIPT_URL, route => route.fulfill({
    contentType: "text/javascript",
    body: `const ad = document.createElement("div");
      ad.className = "google-auto-placed";
      ad.dataset.testAutoAd = "";
      const hero = document.querySelector("[data-home-event-art]");
      if (hero) ad.dataset.heroOpacity = getComputedStyle(hero).opacity;
      ad.textContent = "Test Auto Ad";
      document.body.appendChild(ad);`,
  }));
});

test("keeps ad requests and placements out of the loopback site", async ({ page }) => {
  const adRequests: string[] = [];
  page.on("request", request => {
    if (request.url() === WEB_ADS_SCRIPT_URL) adRequests.push(request.url());
  });
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
  await page.goto("/about");
  await expect(page.getByRole("link", { name: "月額プランの条件" })).toBeVisible();
  await page.evaluate(() => new Promise<void>(resolve => requestIdleCallback(() => resolve())));
  await expect(tag(page)).toHaveCount(0);
  await expect(page.locator("ins.adsbygoogle")).toHaveCount(0);
  expect(adRequests).toEqual([]);
});

test("loads once after the free result, including after client navigation", async ({ page }) => {
  let scriptRequests = 0;
  page.on("request", request => { if (request.url() === WEB_ADS_SCRIPT_URL) scriptRequests += 1; });
  let allow!: () => void;
  const pending = new Promise<void>(resolve => { allow = resolve; });
  await page.route("**/api/billing/status", async route => {
    await pending;
    await route.fulfill({ json: { error: "sign_in_required" }, status: 401 });
  });
  const check = page.waitForRequest("**/api/billing/status");
  await page.goto(productionPage("/"));
  await check;
  await expect(tag(page)).toHaveCount(0);
  allow();
  await expect(tag(page)).toHaveCount(1);
  await expect(fakeAd(page)).toBeVisible();
  await page.getByText("サイトマップ・運営情報", { exact: true }).click();
  await page.locator('footer a[href="/blog"]').click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(tag(page)).toHaveCount(1);
  await expect(fakeAd(page)).toHaveCount(1);
  expect(scriptRequests).toBe(1);
});

test("the question page uses auto ads and shows three related questions above the disclosure", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
  await page.goto(productionPage("/q/ap/2024-spring/am/q1"));
  await expect(fakeAd(page)).toBeVisible();
  await expect(page.locator("[data-ad-placement], ins.adsbygoogle")).toHaveCount(0);
  const continuation = page.getByRole("navigation", { name: "解説のあとに学ぶ" });
  const inlineLinks = continuation.getByRole("list", { name: "関連する問題" }).getByRole("link");
  await expect(inlineLinks).toHaveCount(3);
  for (const link of await inlineLinks.all()) await expect(link).toBeVisible();

  const related = page.locator("main details").filter({
    has: page.locator("summary", { hasText: /^関連資料（似た問題・分野・学習ガイド）$/ }),
  });
  const link = related.locator('a[href^="/q/"]').first();
  await expect(related).toHaveJSProperty("open", false);
  await expect(link).toBeAttached();
  await expect(link).toBeHidden();
  await related.locator("summary").click();
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  await link.click();
  await expect(page).toHaveURL(productionPage(href!));
});

test("related links keep different editions of the same question number readable on narrow screens", async ({ page }) => {
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
  await page.goto(productionPage("/q/kaijo-hoan-gakko/2023-annual/gakka-eigo/q5"));
  const list = page.getByRole("list", { name: "関連する問題" });
  const repeatedNumber = list.locator('a[href$="/q5"] > span:first-child');
  await expect(list.getByRole("link")).toHaveCount(3);
  await expect(repeatedNumber).toHaveCount(2);
  const editions = await repeatedNumber.allTextContents();
  expect(editions[0]).toMatch(/^.+ 問5$/u);
  expect(editions[1]).toMatch(/^.+ 問5$/u);
  expect(editions[0]).not.toBe(editions[1]);

  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const layout = await list.evaluate(ul => {
      const bounds = ul.getBoundingClientRect();
      const heading = ul.previousElementSibling!.getBoundingClientRect();
      const rows = [...ul.querySelectorAll("a")].map(link => {
        const row = link.getBoundingClientRect();
        const label = link.firstElementChild!.getBoundingClientRect();
        const excerpt = getComputedStyle(link.lastElementChild!);
        return {
          singleLine: row.height === parseFloat(getComputedStyle(link).lineHeight),
          aligned: row.left === heading.left,
          labelFits: label.right <= bounds.right && label.right <= window.innerWidth,
          excerptEllipsis: excerpt.textOverflow === "ellipsis",
        };
      });
      return { height: bounds.bottom - heading.top, rows, fits: ul.scrollWidth <= ul.clientWidth };
    });
    expect(layout.rows).toEqual(Array.from({ length: 3 }, () => ({
      singleLine: true, aligned: true, labelFits: true, excerptEllipsis: true,
    })));
    expect(layout.height).toBeLessThanOrEqual(96);
    expect(layout.fits).toBe(true);
  }
});

test("an unavailable membership check pauses ads while the next question still opens", async ({ page }) => {
  let checks = 0;
  let recover!: () => void;
  const recovered = new Promise<void>(resolve => { recover = resolve; });
  await page.route("**/api/billing/status", async route => {
    checks += 1;
    if (checks === 2) return route.fulfill({ status: 503, json: { error: "billing_unavailable" } });
    if (checks > 2) await recovered;
    await route.fulfill({ json: { entitled: false } });
  });
  await page.goto(productionPage("/q/fp3/2026-published/gakka/q11"));
  await expect(fakeAd(page)).toBeVisible();
  const documentRequests: string[] = [];
  page.on("request", request => { if (request.isNavigationRequest()) documentRequests.push(request.url()); });
  try {
    const checked = page.waitForResponse(response => response.url().endsWith("/api/billing/status") && response.status() === 503);
    await page.evaluate(event => window.dispatchEvent(new Event(event)), SYNC_SESSION_CHANGED);
    await checked;
    await expect(page.locator("html")).toHaveAttribute(WEB_ADS_PAUSED, "");
    await expect(fakeAd(page)).toBeHidden();

    await page.getByRole("navigation", { name: "解説のあとに学ぶ" }).getByRole("link", { name: "次の問題へ" }).click();
    await expect(page).toHaveURL(/\/q\/fp3\/2026-published\/gakka\/q12$/);
    recover();
    await expect(fakeAd(page)).toBeVisible();
    expect(documentRequests).toEqual([]);
    expect(checks).toBe(3);
  } finally {
    recover();
  }
});

test.describe("automated browser", () => {
  test.use({ useBrowserWebdriver: true });

  test("keeps ads out of an eligible question with webdriver enabled", async ({ page }) => {
    let adRequests = 0;
    page.on("request", request => { if (request.url() === WEB_ADS_SCRIPT_URL) adRequests += 1; });
    await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
    await page.goto(productionPage("/q/kangoshi/2025-annual/am/q76"));
    expect(await page.evaluate(() => navigator.webdriver)).toBe(true);
    await expect(page.getByRole("radiogroup")).toHaveAttribute("data-shortcuts-ready", "true");
    await page.evaluate(() => new Promise<void>(resolve => requestIdleCallback(() => resolve())));
    await expect(tag(page)).toHaveCount(0);
    await expect(page.locator("[data-ad-placement], ins.adsbygoogle")).toHaveCount(0);
    expect(adRequests).toBe(0);
  });
});

test("keeps the script out of a paid member's first page", async ({ page }) => {
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: true } }));
  const checked = page.waitForResponse("**/api/billing/status");
  await page.goto(productionPage("/about"));
  await checked;
  await page.evaluate(() => new Promise<void>(resolve => requestIdleCallback(() => resolve())));
  await expect(tag(page)).toHaveCount(0);
});

test("allows the seasonal home hero to paint before ads", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.setFixedTime(new Date("2026-10-31T12:00:00Z"));
  let releaseImage!: () => void;
  const pendingImage = new Promise<void>(resolve => { releaseImage = resolve; });
  const background = "**/images/home/event-scenes/halloween.webp";
  await page.route(background, async route => {
    await pendingImage;
    await route.fulfill({ contentType: "image/gif", body: Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64") });
  });
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
  const imageRequested = page.waitForRequest(background);
  const membershipChecked = page.waitForResponse("**/api/billing/status");
  await page.goto(productionPage("/"), { waitUntil: "domcontentloaded" });
  try {
    await Promise.all([imageRequested, membershipChecked]);
    await page.evaluate(() => new Promise<void>(resolve => requestIdleCallback(() => resolve())));
    await expect(tag(page)).toHaveCount(0);
  } finally {
    releaseImage();
  }
  await expect(page.locator('[data-home-event-art="halloween"]')).toHaveAttribute("data-home-event-ready", "true");
  await expect(fakeAd(page)).toBeVisible();
  await expect(fakeAd(page)).toHaveAttribute("data-hero-opacity", "1");
});

test("keeps the script out of the app WebView", async ({ page }) => {
  await page.addInitScript(() => { if (window !== window.top) return; Object.assign(window, { Capacitor: { isNativePlatform: () => true } }); });
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
  await page.goto(productionPage("/about"));
  await expect(page.locator("html")).toHaveClass(/\bnative-app\b/);
  await expect(tag(page)).toHaveCount(0);
});

for (const path of ["/quiz?mode=random&exam=ap&limit=3", "/auth/signin", "/billing/terms", "/settings", "/q/ad-test-missing/2009-spring/am/q1"]) {
  test(`keeps the script out of ${path}`, async ({ page }) => {
    await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
    await page.goto(productionPage(path));
    await expect(page).toHaveURL(url => url.pathname === path.split("?")[0]);
    await page.evaluate(() => new Promise<void>(resolve => requestIdleCallback(() => resolve())));
    await expect(tag(page)).toHaveCount(0);
  });
}

test("clears a running script on a client-side transition to billing", async ({ page }) => {
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
  await page.goto(productionPage("/about"));
  await expect(fakeAd(page)).toBeVisible();
  const documentRequest = page.waitForRequest(request => request.isNavigationRequest() &&
    new URL(request.url()).pathname === "/billing/terms");
  await page.getByRole("link", { name: "月額プランの条件" }).click();
  await documentRequest;
  await page.waitForLoadState("load");
  await expect(tag(page)).toHaveCount(0);
  await expect(fakeAd(page)).toHaveCount(0);
});

test("keeps client navigation after a blocked script", async ({ page }) => {
  await page.route(WEB_ADS_SCRIPT_URL, route => route.abort());
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
  await page.goto(productionPage("/about"));
  await expect(tag(page)).toHaveAttribute(WEB_ADS_SCRIPT_FAILED, "");
  await page.getByRole("link", { name: "月額プランの条件" }).click();
  await expect(page).toHaveURL(/\/billing\/terms$/);
  await expect(tag(page)).toHaveAttribute(WEB_ADS_SCRIPT_FAILED, "");
  await expect(fakeAd(page)).toHaveCount(0);
});

test("clears ads when purchase confirmation in another tab changes eligibility", async ({ context, page }) => {
  let entitled = false;
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled } }));
  await page.goto(productionPage("/about"));
  await expect(fakeAd(page)).toBeVisible();
  const reload = page.waitForRequest(request => request.isNavigationRequest() &&
    new URL(request.url()).pathname === "/about");

  const order = "ca570a11-78e4-4b70-b1ec-85ed89b76a01";
  const purchase = await context.newPage();
  await purchase.route(url => url.pathname === "/api/billing/status" && url.searchParams.get("order") === order,
    route => {
      entitled = true;
      return route.fulfill({ json: { entitled, purchase: { id: order, status: "paid" } } });
    });
  try {
    await purchase.goto(productionPage(`/billing/success?order=${order}`));
    await expect(purchase.getByRole("heading", { name: "購入が完了しました" })).toBeVisible();
    await expect(tag(purchase)).toHaveCount(0);
  } finally {
    await purchase.close();
  }

  await reload;
  await page.waitForLoadState("load");
  await expect(tag(page)).toHaveCount(0);
  await expect(fakeAd(page)).toHaveCount(0);
});
