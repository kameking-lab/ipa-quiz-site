import { expect, test, type Page } from "./helpers/fixtures";
import { questionAfterChoicesSlot, WEB_ADS_PAUSED, WEB_ADS_SCRIPT_FAILED, WEB_ADS_SCRIPT_ID, WEB_ADS_SCRIPT_URL } from "../../lib/ads/web-ads";

test.use({ serviceWorkers: "block" });

const productionOrigin = "https://www.kakomon-ai.jp";
const productionPage = (path: string) => `${productionOrigin}${path}`;
const tag = (page: Page) => page.locator(`#${WEB_ADS_SCRIPT_ID}`);
const fakeAd = (page: Page) => page.locator("[data-test-auto-ad]");
const questionAd = (page: Page) => page.locator('[data-ad-placement="question_after_choices_v1"]');

test.beforeEach(async ({ baseURL, context }) => {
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
  await context.addInitScript(origin => {
    if (window === window.top && location.origin === origin) {
      localStorage.setItem("ipa-quiz:onboarded:v1", "1");
    }
  }, productionOrigin);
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

for (const outcome of ["filled", "unfilled", "blocked", "paid"]) {
  test(`the question ad keeps the next link stable when ${outcome}`, async ({ page }) => {
    const slotId = questionAfterChoicesSlot();
    const entitled = outcome === "paid";
    await page.setViewportSize({ width: 390, height: 844 });
    let releaseScript!: () => void;
    const pendingScript = new Promise<void>(resolve => { releaseScript = resolve; });
    await page.route(WEB_ADS_SCRIPT_URL, async route => {
      await pendingScript;
      if (outcome === "blocked") return route.abort();
      await route.fulfill({ contentType: "text/javascript", body: `
        window.adsbygoogle = { push() {
          const unit = document.querySelector('ins.adsbygoogle');
          unit.dataset.adStatus = ${JSON.stringify(outcome)};
          if (unit.dataset.adStatus === 'filled') {
            const creative = document.createElement('div');
            creative.style.height = '100px';
            creative.textContent = 'Test display ad';
            unit.appendChild(creative);
          } else {
            unit.style.display = 'none';
          }
        } };`,
      });
    });
    let releaseMembership!: () => void;
    const pending = new Promise<void>(resolve => { releaseMembership = resolve; });
    await page.route("**/api/billing/status", async route => {
      await pending;
      await route.fulfill({ json: { entitled } });
    });
    const checked = page.waitForResponse("**/api/billing/status");
    await page.goto(productionPage("/q/kangoshi/2025-annual/am/q76"));
    const host = questionAd(page);
    const unit = host.locator("ins");
    const next = page.getByRole("navigation", { name: "解説のあとに学ぶ" });
    const related = page.locator("main summary").filter({ hasText: /^関連資料$/ });
    const position = async () => ({
      nextY: await next.evaluate(el => el.getBoundingClientRect().y),
      ...await related.evaluate(el => ({ y: el.getBoundingClientRect().y, scrollY: window.scrollY })),
    });
    try {
      await page.evaluate(() => document.fonts.ready);
      await host.scrollIntoViewIfNeeded();
      expect((await host.boundingBox())?.height).toBe(100);
      const before = await position();
      await expect(page.locator("ins.adsbygoogle")).toHaveCount(0);
      releaseMembership();
      await checked;
      if (entitled) {
        await page.evaluate(() => new Promise<void>(resolve => requestIdleCallback(() => resolve())));
        await expect(tag(page)).toHaveCount(0);
      } else {
        await expect(tag(page)).toHaveCount(1);
        await expect(unit).toHaveCount(0);
        releaseScript();
        if (outcome === "blocked") {
          await expect(tag(page)).toHaveAttribute(WEB_ADS_SCRIPT_FAILED, "");
          await expect(unit).toHaveCount(0);
          expect(await page.evaluate(() => window.adsbygoogle)).toBeUndefined();
        } else {
          await expect(unit).toHaveAttribute("data-ad-slot", slotId);
          await expect(unit).toHaveAttribute("data-ad-status", outcome);
          if (outcome === "filled") await expect(unit.getByText("Test display ad")).toBeVisible();
          else await expect(unit).toBeHidden();
        }
      }
      expect((await host.boundingBox())?.height).toBe(100);
      const after = await position();
      expect(Math.abs(after.nextY - before.nextY)).toBeLessThanOrEqual(1);
      expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1);
      expect(Math.abs(after.scrollY - before.scrollY)).toBeLessThanOrEqual(1);
    } finally { releaseMembership(); releaseScript(); }
  });
}

test("an unavailable membership check pauses ads without interrupting the next question", async ({ page }) => {
  let checks = 0;
  let unavailable = false;
  await page.route("**/api/billing/status", route => {
    checks += 1;
    return unavailable ? route.fulfill({ status: 503, json: { error: "billing_unavailable" } })
      : route.fulfill({ json: { entitled: false } });
  });
  await page.goto(productionPage("/q/fp3/2026-published/gakka/q11"));
  await questionAd(page).scrollIntoViewIfNeeded();
  await expect(questionAd(page).locator("ins")).toHaveCount(1);
  await expect(fakeAd(page)).toBeVisible();

  unavailable = true;
  const checked = page.waitForResponse(response => response.url().endsWith("/api/billing/status") && response.status() === 503);
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await checked;
  await expect(page.locator("html")).toHaveAttribute(WEB_ADS_PAUSED, "");
  await expect(fakeAd(page)).toBeHidden();
  const beforeNavigation = checks;
  const documentRequests: string[] = [];
  page.on("request", request => { if (request.isNavigationRequest()) documentRequests.push(request.url()); });
  await page.getByRole("navigation", { name: "解説のあとに学ぶ" }).getByRole("link", { name: "次の問題へ" }).click();
  await expect(page).toHaveURL(/\/q\/fp3\/2026-published\/gakka\/q12$/);
  await questionAd(page).scrollIntoViewIfNeeded();
  await expect(questionAd(page).locator("ins")).toHaveCount(0);
  expect(documentRequests).toEqual([]);
  expect(checks).toBe(beforeNavigation);

  unavailable = false;
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await expect(questionAd(page).locator("ins")).toHaveCount(1);
  expect(documentRequests).toEqual([]);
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
