import { test, expect } from "./helpers/fixtures";

test("singleton category redirects directly to the year archive and its explained question works without JavaScript", async ({ browser, request }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const path = `/chintai/topic/${encodeURIComponent("重要事項説明書")}`;
  const redirect = await request.get(path, { maxRedirects: 0 });
  expect(redirect.status()).toBe(301);
  const destination = "/chintai/2024-annual";
  expect(new URL(redirect.headers().location, redirect.url()).pathname).toBe(destination);
  const response = await page.goto(path);
  expect(response?.status()).toBe(200);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://www.kakomon-ai.jp${destination}`);
  const archive = page.locator("details").filter({ has: page.getByText("問題別の解説", { exact: true }) });
  await archive.locator("summary").click();
  const question = archive.locator('a[href="/q/chintai/2024-annual/gakka/q2"]');
  await expect(question).toBeVisible();
  await question.click();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
  const explanation = page.getByRole("region", { name: "解説", exact: true });
  await expect(explanation).toBeVisible();
  expect((await explanation.innerText()).length).toBeGreaterThan(30);
  expect(await page.getByRole("dialog").count()).toBe(0);
  const sitemap = await request.get("/sitemap/exams.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).not.toContain(`<loc>https://www.kakomon-ai.jp${path}</loc>`);
  await context.close();
});

for (const path of ["/search", "/search?q=TLS", "/modes/topic", "/modes/topic?exam=fe"]) {
  test(`${path} is noindex and exposes its heading without ads or a dialog`, async ({ page }) => {
    await page.route("**/*", route => {
      const request = route.request();
      if (request.method() !== "GET" || /googlesyndication|doubleclick|generativelanguage/.test(request.url())) return route.abort();
      return route.continue();
    });
    expect((await page.goto(path, { waitUntil: "domcontentloaded" }))?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator('script[src*="adsbygoogle"], ins.adsbygoogle')).toHaveCount(0);
  });
}

test("the main sitemap excludes search and mode selection", async ({ request }) => {
  const sitemap = await request.get("/sitemap/main.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).not.toContain("<loc>https://www.kakomon-ai.jp/search</loc>");
  expect(xml).not.toContain("<loc>https://www.kakomon-ai.jp/modes/topic</loc>");
});

test("fresh visitors can read the problem, reasoning and privacy contact without a login or consent dialog", async ({ browser }, testInfo) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await context.route("**/*", route => {
    if (route.request().method() !== "GET" || !route.request().url().startsWith(testInfo.project.use.baseURL as string)) return route.abort();
    return route.continue();
  });
  const page = await context.newPage();
  expect((await page.goto("/q/fe/2025-cbt/kamoku-b/q1"))?.status()).toBe(200);
  await expect(page.locator("main h1")).toBeVisible();
  await page.getByRole("button", { name: "採点せずに答えだけ見る" }).click();
  const explanation = page.getByRole("region", { name: "解説", exact: true });
  await expect(explanation).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await explanation.scrollIntoViewIfNeeded();
  await page.screenshot({ path: testInfo.outputPath("visible-explanation-mobile.png") });
  await page.goto("/privacy");
  await expect(page.getByRole("link", { name: "お問い合わせフォーム", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Google の広告設定", exact: true })).toHaveAttribute("href", "https://adssettings.google.com/");
  await context.close();
});
