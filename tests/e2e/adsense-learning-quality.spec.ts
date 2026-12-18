import { test, expect, type Page } from "./helpers/fixtures";

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  // Static learning only: these flows never need an external AI provider call.
  await page.route("**/api/copilot**", route => route.abort());
});

async function measuredCls(page: Page) {
  return page.evaluate(async () => {
    if (!PerformanceObserver.supportedEntryTypes.includes("layout-shift")) throw new Error("Chromium layout-shift observer required");
    const entries: PerformanceEntry[] = [];
    const observer = new PerformanceObserver(list => entries.push(...list.getEntries()));
    observer.observe({ type: "layout-shift", buffered: true });
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    entries.push(...observer.takeRecords());
    observer.disconnect();
    let first = -Infinity, last = -Infinity, score = 0, maximum = 0;
    for (const entry of entries) {
      const shift = entry as PerformanceEntry & { hadRecentInput: boolean; value: number };
      if (shift.hadRecentInput) continue;
      if (shift.startTime - last >= 1000 || shift.startTime - first >= 5000) {
        score = 0;
        first = shift.startTime;
      }
      last = shift.startTime;
      score += shift.value;
      maximum = Math.max(maximum, score);
    }
    return maximum;
  });
}

test("a short question and all five choices fit above the mobile navigation", async ({ page }, testInfo) => {
  await page.goto("/q/kangoshi/2025-annual/am/q76");
  const choices = page.getByRole("radiogroup").getByRole("radio");
  await expect(choices).toHaveCount(5);
  await expect(page.getByRole("radiogroup")).toHaveAttribute("data-shortcuts-ready", "true");
  const cls = await measuredCls(page);
  const last = await choices.last().boundingBox();
  const navigation = await page.getByRole("navigation", { name: "問題ナビ" }).boundingBox();
  expect(last).not.toBeNull();
  expect(navigation).not.toBeNull();
  await testInfo.attach("question-first-screen.json", {
    contentType: "application/json",
    body: JSON.stringify({ url: page.url(), viewport: page.viewportSize(), cls, lastChoice: last, navigation }),
  });
  expect(cls).toBeLessThanOrEqual(0.1);
  expect(last!.y + last!.height).toBeLessThanOrEqual(navigation!.y);
});

test("the appraisal question exposes its first choice with the attribution collapsed", async ({ page }) => {
  await page.goto("/q/kanteishi/2024-annual/riron/q6");
  const source = page.locator('[data-source-presentation="before"] details').filter({ has: page.locator("summary", { hasText: /^出典/ }) });
  const detailsLink = source.getByRole("link", { name: "利用条件", includeHidden: true });
  await expect(source.locator("summary")).toBeInViewport();
  await expect(detailsLink).toBeHidden();
  const first = await page.getByRole("radio").first().boundingBox();
  const navigation = await page.getByRole("navigation", { name: "問題ナビ" }).boundingBox();
  expect(first!.y + first!.height).toBeLessThanOrEqual(navigation!.y);
  await source.locator("summary").click();
  await expect(detailsLink).toBeVisible();
});

for (const [length, path] of [
  ["long", "/q/kanteishi/2024-annual/riron/q2"],
  ["short", "/q/fp3/2026-published/gakka/q11"],
]) {
  test(`a delayed daily limit preserves the related materials and fixed next link on a ${length} question`, async ({ page }, testInfo) => {
    test.skip(process.env.E2E_QUESTION_QUOTA !== "1", "Requires a server with the mock practice gate enabled");
    const short = length === "short";
    let releaseQuota!: () => void;
    let releaseSchedule!: () => void;
    const pendingQuota = new Promise<void>(resolve => { releaseQuota = resolve; });
    const pendingSchedule = new Promise<void>(resolve => { releaseSchedule = resolve; });
    await page.route("**/api/billing/question", async route => {
      await pendingQuota;
      await route.fulfill({ status: 429, json: { error: "daily_limit" } });
    });
    await page.route("**/api/exam-schedule/*", async route => {
      await pendingSchedule;
      await route.fulfill({ json: { sessions: [] } });
    });
    await page.route("**/api/billing/exam-signups", route => route.fulfill({ json: { open: false } }));
    const checking = page.waitForRequest("**/api/billing/question");
    await page.goto(path);
    const related = page.locator("main summary").filter({ hasText: /^同じ分野の問題$/ });
    const next = page.getByRole("navigation", { name: "問題ナビ" }).getByRole("link", { name: "次の問題へ" });
    const position = () => related.evaluate(el => ({ y: el.getBoundingClientRect().y, scrollY: window.scrollY }));
    try {
      await checking;
      await page.evaluate(() => document.fonts.ready);
      if (short) {
        // Headless Chromium has no mobile toolbar. Recreate a gap between svh and dvh.
        const frame = page.locator(".min-h-svh:has(.paywalled-question)");
        const contentHeight = await frame.evaluate(el => el.getBoundingClientRect().height);
        await page.setViewportSize({ width: 390, height: Math.ceil(contentHeight) + 150 });
        await page.addStyleTag({ content: ".min-h-svh { min-height: calc(100dvh - 150px); }" });
        const height = await frame.evaluate(el => el.getBoundingClientRect().height);
        expect(height).toBeLessThan(page.viewportSize()!.height);
      }
      await related.evaluate(el => el.scrollIntoView({ block: "center" }));
      const before = await position();
      if (!short) expect(before.scrollY).toBeGreaterThan(844);
      releaseQuota();
      const limit = page.getByRole("region", { name: "本日の無料演習の終了" });
      await expect(limit.getByTestId("question-skeleton")).toBeVisible();
      const loading = await position();
      releaseSchedule();
      await expect(limit.getByText("今日の無料10問はここまで", { exact: true })).toBeVisible();
      await expect(next).toBeInViewport();
      const cls = await measuredCls(page);
      const after = await position();
      await testInfo.attach("late-limit.json", { contentType: "application/json", body: JSON.stringify({ before, loading, after, cls }) });
      for (const measurement of [loading, after]) {
        expect(Math.abs(measurement.y - before.y)).toBeLessThanOrEqual(1);
        expect(Math.abs(measurement.scrollY - before.scrollY)).toBeLessThanOrEqual(1);
      }
    } finally { releaseQuota(); releaseSchedule(); }
  });
}

test("FP3 question has a readable explanation and links to the next original", async ({ page }) => {
  await page.goto("/q/fp3/2026-published/gakka/q11");
  await page.getByRole("button", { name: "採点せずに答えだけ見る" }).click();
  const explanation = page.getByRole("region", { name: "解説", exact: true });
  await expect(explanation).toContainText("売りオペ");
  const next = page.getByRole("navigation", { name: "解説のあとに学ぶ" }).getByRole("link", { name: "次の問題へ" });
  await expect(next).toHaveAttribute("href", "/q/fp3/2026-published/gakka/q12");
  await next.click();
  await expect(page).toHaveURL("/q/fp3/2026-published/gakka/q12");
});

for (const paper of [
  { path: "/fp3/2026-published", first: "/q/fp3/2026-published/gakka/q1" },
  { path: "/shika-ishi/2026-annual", first: "/q/shika-ishi/2026-annual/mondai-a/q5" },
  { path: "/chosashi/2025-autumn", first: "/q/chosashi/2025-autumn/am/q11" },
]) {
  test(`${paper.path} exposes static explanation links without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    const response = await page.goto(paper.path);
    expect(response?.status()).toBe(200);
    const explanations = page.locator("details").filter({ has: page.getByText("問題別の解説", { exact: true }) });
    await explanations.locator("summary").click();
    const link = explanations.locator(`a[href="${paper.first}"]`);
    await expect(link).toBeVisible();
    await link.press("Enter");
    await expect(page).toHaveURL(paper.first);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://www.kakomon-ai.jp${paper.first}`);
    await context.close();
  });
}

test("worked guide contains its problem, comparison, and check and the old URL is a 301", async ({ page, request }, testInfo) => {
  // Auto ads may inject their own slots on eligible pages; stub Google so only page-authored ad units are counted.
  await page.route("https://pagead2.googlesyndication.com/**", route => route.fulfill({ contentType: "text/javascript", body: "" }));
  const redirect = await request.get("/blog/fe-jisseki-mondai-bunseki", { maxRedirects: 0 });
  expect(redirect.status()).toBe(301);
  expect(redirect.headers().location).toBe("/blog/fe-hinnshutsu-ronten-toppu10");
  await page.goto("/blog/fe-hinnshutsu-ronten-toppu10");
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: /4の倍数/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /科目B 問1の問題/ })).toHaveAttribute("href", "/q/fe/2025-cbt/kamoku-b/q1");
  expect(await page.locator("table").count()).toBeGreaterThanOrEqual(2);
  expect(await page.locator("ins.adsbygoogle").count()).toBe(0);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
  await page.screenshot({ path: testInfo.outputPath("worked-guide-mobile.png"), fullPage: true });
  await page.screenshot({ path: testInfo.outputPath("worked-guide-viewport.png") });
});

test("dental and land-surveyor pages distinguish originals and independent explanations", async ({ page }) => {
  await page.goto("/q/chosashi/2025-autumn/am/q11");
  await expect(page.locator('[data-ad-placement="question_after_choices_v1"]')).toHaveCount(0);
  const source = page.getByRole("group", { name: "出典", exact: true });
  await source.getByText("出典の詳細", { exact: true }).click();
  await expect(source.getByRole("link", { name: "公式答案用紙", exact: true }).first()).toBeVisible();
  await expect(source.getByRole("link", { name: /公式出題の趣旨/ }).first()).toBeVisible();
  await expect(page.locator("main")).not.toContainText("IPAシラバス");
  await page.goto("/q/shika-ishi/2026-annual/mondai-a/q5");
  expect(await page.locator('main img[src*="shika-ishi"]').count()).toBeGreaterThan(0);
  await expect(page.locator('footer a[href="/license"]', { hasText: "著作権・出典" })).toBeVisible();
  const related = page.locator("main details").filter({ has: page.locator("summary", { hasText: /^同じ分野の問題$/ }) });
  await expect(related).not.toContainText("歯科医師・第119回");
});

for (const source of [
  { exam: "fp3", path: "/q/fp3/2026-published/gakka/q11" },
  { exam: "shika-ishi", path: "/q/shika-ishi/2026-annual/mondai-a/q5" },
  { exam: "chosashi", path: "/q/chosashi/2025-autumn/am/q11" },
]) {
  test(`${source.exam} enters the same records menu from a question`, async ({ page }) => {
    await page.goto(source.path);
    const header = page.getByRole("navigation", { name: "グローバルナビゲーション" });
    await expect(header.getByRole("button", { name: "メニュー", exact: true })).toHaveAttribute("aria-haspopup", "dialog");
  });
}

test("excluded learning, navigation and error routes never initialize Google ads for free users", async ({ page }) => {
  const adRequests: string[] = [];
  await page.route("**/api/billing/status", route => route.fulfill({ json: { entitled: false } }));
  await page.route("https://pagead2.googlesyndication.com/**", route => route.fulfill({ contentType: "text/javascript", body: "" }));
  page.on("request", request => {
    if (/googlesyndication\.com|doubleclick\.net|fundingchoicesmessages\.google\.com/.test(request.url())) adRequests.push(request.url());
  });
  for (const path of ["/search", "/modes/topic?exam=fe", "/quiz?mode=random&exam=fp3&session=gakka", "/missing-qualification-quality-page"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(path.startsWith("/missing-") ? 404 : 200);
    await page.evaluate(() => new Promise<void>(resolve => requestIdleCallback(() => resolve())));
    await expect(page.locator("ins.adsbygoogle")).toHaveCount(0);
    await expect(page.locator('script[src*="googlesyndication"], script[src*="fundingchoices"]')).toHaveCount(0);
  }
  expect(adRequests).toEqual([]);
});
