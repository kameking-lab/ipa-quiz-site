import { expect, test } from "./helpers/fixtures";

test.use({ viewport: { width: 390, height: 844 } });

for (const view of [
  {
    name: "question",
    navigation: "問題ナビ",
    ap: "/q/ap/2023-spring/am/q1",
    denken: "/q/denken2/2018-primary/riron/q1-1",
  },
  {
    name: "quiz",
    navigation: "問題の移動",
    ap: "/quiz?mode=year&exam=ap&year=2023&season=spring&session=am&order=1",
    denken: "/quiz?mode=year&source=weakness&exam=denken2&ids=denken2-2018-primary-riron-q1-1",
  },
]) {
  test(`${view.name} keeps the AI composer clear of the fixed navigation on short screens`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 606 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route("**/api/ai/**", route => route.fulfill({ json: {} }));
    await page.route("**/api/copilot", route => route.abort());
    await page.goto(view.ap);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets: { bottom: 34 } });
    const choice = page.getByRole("radio").nth(1);
    await choice.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await choice.click();
    await expect(choice).toBeChecked();
    await page.locator("summary").filter({ hasText: /^AIに質問$/ }).click();
    const input = page.getByRole("textbox", { name: /AIへの質問を入力/ });
    const submit = page.getByRole("button", { name: "送信", exact: true });
    await expect(input).toBeFocused();
    await expect(submit).toBeEnabled();
    const nav = page.getByRole("navigation", { name: view.navigation, exact: true });
    for (const control of [input, submit]) {
      await expect(control).toBeInViewport({ ratio: 1 });
      const box = await control.boundingBox();
      expect(box!.y + box!.height).toBeLessThanOrEqual((await nav.boundingBox())!.y);
    }
    await submit.click({ trial: true });
  });

  test(`${view.name} leaves the last choice tappable above the safe area`, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Safe area emulation requires CDP");
    await page.goto(view.ap);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets: { bottom: 34 } });
    const nav = page.getByRole("navigation", { name: view.navigation, exact: true });
    await expect(nav).toHaveCSS("padding-bottom", "34px");
    const choices = page.getByRole("radio");
    await expect(choices).toHaveCount(4);
    await page.evaluate(() => document.fonts.ready);
    if (view.name === "question") {
      const context = page.locator("h1 span").filter({ hasText: "午前" });
      const lines = await context.evaluate(element => {
        const text = element.firstChild!;
        const start = text.textContent!.indexOf("午前");
        const range = document.createRange();
        range.setStart(text, start);
        range.setEnd(text, start + 2);
        return range.getClientRects().length;
      });
      expect(lines).toBe(1);
    }
    // Check before any action that would scroll the choice into view.
    const tappable = await choices.last().evaluate(button => {
      const { left, width, top, height } = button.getBoundingClientRect();
      let visible = 0;
      while (visible < Math.floor(height) &&
        button.contains(document.elementFromPoint(left + width / 2, top + visible + 0.5))) {
        visible++;
      }
      return visible;
    });
    expect(tappable).toBeGreaterThanOrEqual(44);
  });

  test(`${view.name} keeps parenthesized choice labels on one line`, async ({ page }) => {
    await page.goto(view.denken);
    await expect(page.getByRole("radio")).toHaveCount(15);
    const url = page.url();
    await page.getByRole("radio", { name: /^選択肢 \(ト\):/ }).press("Enter");
    const labels = page.locator('#explanation dl dt, [aria-label="選択肢ごとの解説"] dl dt');
    await expect(labels.first()).toBeVisible();
    await expect(labels.first()).toHaveText("(イ)");
    await page.evaluate(() => document.fonts.ready);
    const wrapped = await labels.evaluateAll(items => items.filter(item => {
      const range = document.createRange();
      range.selectNodeContents(item);
      return new Set(Array.from(range.getClientRects(), rect => rect.top)).size > 1;
    }).map(item => item.textContent));
    expect(wrapped).toEqual([]);
    expect(page.url()).toBe(url);
  });
}

test("quiz footer remains reachable above the desktop navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/quiz?mode=year&exam=ap&year=2023&season=spring&session=am&order=1");
  const nav = page.getByRole("navigation", { name: "問題の移動", exact: true });
  await expect(nav).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  const link = page.getByRole("link", { name: "著作権・出典", exact: true });
  const box = await link.boundingBox();
  expect(box!.y + box!.height).toBeLessThanOrEqual((await nav.boundingBox())!.y);
  await link.click({ trial: true });
});
