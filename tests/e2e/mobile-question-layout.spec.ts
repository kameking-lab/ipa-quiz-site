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
    if (browserName !== "chromium") {
      // Without CDP, emulate the inset in the same stylesheets and keep all layout assertions.
      await page.route(/\.css(?:\?|$)/, async route => {
        const response = await route.fetch();
        const body = (await response.text()).replace(/env\(safe-area-inset-bottom(?:,[^)]*)?\)/g, "34px");
        await route.fulfill({ response, body });
      });
    }
    await page.goto(view.ap);
    if (browserName === "chromium") {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets: { bottom: 34 } });
    }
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

test("a landscape AI sheet leaves the question visible and never answers it with number keys", async ({ page }) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/api/ai/**", route => route.fulfill({ json: {} }));
  await page.route("**/api/copilot", route => route.abort());
  await page.goto("/q/ap/2023-spring/am/q1");
  await expect(page.locator('[data-shortcuts-ready="true"]')).toBeAttached();
  await page.locator("summary").filter({ hasText: /^AIに質問$/ }).click();
  const sheet = page.getByRole("region", { name: "この問題についてAIに質問" });
  const input = sheet.getByRole("textbox");
  await expect(input).toBeFocused();
  await expect(input).toBeInViewport({ ratio: 1 });
  const first = page.getByRole("region", { name: "問題文", exact: true }).locator("p").first();
  const line = await first.evaluate(p => parseFloat(getComputedStyle(p).lineHeight));
  const top = (await first.boundingBox())!.y;
  expect(top).toBeGreaterThanOrEqual(0);
  expect((await sheet.boundingBox())!.y - top).toBeGreaterThanOrEqual(line * 2);
  const expand = sheet.getByRole("button", { name: "全画面で表示" });
  await expand.press("1");
  await expand.click();
  const modal = page.getByRole("dialog", { name: "この問題についてAIに質問" });
  const collapse = modal.getByRole("button", { name: "全画面を解除" });
  await collapse.press("2");
  await expect(collapse).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(modal).toBeHidden();
  await expect(page.locator("[data-question-answered]")).toHaveCount(0);
  await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
  await page.keyboard.press("3");
  await expect(page.getByRole("radio").nth(2)).toBeChecked();
});

for (const viewport of [{ width: 375, height: 667 }, { width: 390, height: 844 }]) {
  test(`AI follow-up keeps the question and latest exchange visible at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route("**/api/ai/**", route => route.fulfill({ json: {} }));
    const reply = "255 は2進数で 11111111 です。AND で下位8ビットを取り出せます。";
    await page.route("**/api/copilot", route => route.fulfill({ body: reply, contentType: "text/plain; charset=utf-8" }));
    await page.goto("/q/ap/2023-spring/am/q1");
    await page.getByRole("radio").first().click();
    const trigger = page.locator("summary").filter({ hasText: /^AIに質問$/ });
    await trigger.click();
    const sheet = page.getByRole("region", { name: "この問題についてAIに質問" });
    const input = sheet.getByRole("textbox");
    await expect(input).toBeFocused();
    const initial = (await sheet.boundingBox())!;
    expect(initial.height / viewport.height).toBeGreaterThanOrEqual(0.55);
    expect(initial.height / viewport.height).toBeLessThanOrEqual(0.65);
    const question = page.getByRole("region", { name: "問題文", exact: true });
    const first = question.locator("p").first();
    const lineHeight = await first.evaluate(p => parseFloat(getComputedStyle(p).lineHeight));
    const textTop = (await first.boundingBox())!.y;
    expect(textTop).toBeGreaterThanOrEqual(0);
    expect(initial.y - textTop).toBeGreaterThanOrEqual(lineHeight * 2);
    const actions = sheet.getByRole("group", { name: "クイックアクション" });
    await expect(actions).toBeVisible();
    await input.fill("なぜ AND を使うの？");
    await input.press("Enter");
    await expect(actions).toBeHidden();
    const bubbles = sheet.getByRole("log").locator(":scope > div");
    await expect(bubbles).toHaveCount(2);
    await expect(bubbles.last()).toContainText(reply);
    for (const bubble of await bubbles.all()) await expect(bubble).toBeInViewport({ ratio: 1 });
    await expect(input).toBeInViewport({ ratio: 1 });

    await sheet.getByRole("button", { name: "全画面で表示" }).click();
    const modal = page.getByRole("dialog", { name: "この問題についてAIに質問" });
    await expect(modal).toHaveAttribute("aria-modal", "true");
    await expect.poll(async () => (await modal.boundingBox())!.height).toBe(viewport.height);
    expect(await trigger.evaluate(el => !!el.closest("[inert]"))).toBe(true);
    const handle = modal.getByRole("button", { name: "全画面を解除" });
    await handle.press("Shift+Tab");
    await expect(modal.getByRole("link", { name: "プライバシーポリシー" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(handle).toBeFocused();
    await handle.click();
    await expect.poll(async () => (await sheet.boundingBox())!.height).toBe(initial.height);
    await expect(question).toBeVisible();
    expect(await trigger.evaluate(el => !!el.closest("[inert]"))).toBe(false);
    await input.fill("続きの質問");
    await sheet.getByRole("button", { name: "全画面で表示" }).click();
    await expect(modal).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(modal).toHaveCount(0);
    expect(await trigger.evaluate(el => !!el.closest("[inert]"))).toBe(false);
    await expect(input).toHaveValue("続きの質問");
    await expect(bubbles).toHaveCount(2);
    const dock = (await sheet.boundingBox())!;
    const column = (await question.boundingBox())!;
    expect(dock.width).toBeGreaterThanOrEqual(400);
    expect(dock.width).toBeLessThanOrEqual(480);
    expect(column.width).toBeGreaterThanOrEqual(560);
    expect(column.x + column.width).toBeLessThanOrEqual(dock.x);
    await input.press("Escape");
    await expect(sheet).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(input).toHaveValue("続きの質問");
    await expect(bubbles).toHaveCount(2);
  });
}

test("a four-line draft leaves room for the conversation and quota notice above the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.route("**/api/ai/**", route => route.fulfill({
    json: { kind: "free", remaining: 0, resetAt: Date.now() + 60_000 },
  }));
  await page.route("**/api/copilot", route => route.abort());
  await page.goto("/q/ap/2023-spring/am/q1");
  await page.locator("summary").filter({ hasText: /^AIに質問$/ }).click();
  const sheet = page.getByRole("region", { name: "この問題についてAIに質問" });
  const input = sheet.getByRole("textbox");
  await expect(input).toBeFocused();
  await page.evaluate(() => {
    Object.defineProperty(visualViewport, "height", { configurable: true, value: innerHeight - 320 });
    visualViewport!.dispatchEvent(new Event("resize"));
  });
  const notice = sheet.getByRole("complementary", { name: "今日の無料AI質問" });
  await expect(notice).toBeVisible();
  const initial = (await sheet.boundingBox())!;
  await input.fill("質問です\n条件を\n順に\n教えてください");
  await expect.poll(async () => (await sheet.boundingBox())!.height).toBeGreaterThan(initial.height);
  const editor = (await input.boundingBox())!;
  expect(editor.height).toBeGreaterThanOrEqual(4 * 24);
  expect(editor.y + editor.height).toBeLessThanOrEqual(667 - 320);
  const log = (await sheet.getByRole("log").boundingBox())!;
  expect(log.height).toBeGreaterThanOrEqual(64);
  const status = (await notice.getByRole("status").boundingBox())!;
  expect(status.y).toBeGreaterThanOrEqual(log.y + log.height);
  expect(status.y + status.height).toBeLessThanOrEqual(editor.y);
  await expect(notice.getByRole("status")).toBeInViewport({ ratio: 1 });
  await notice.getByRole("button", { name: "今日はここまで" }).click();
  await expect(notice).toBeHidden();
  await expect(input).toBeFocused();
});

test("the question text below original material is visible when the sheet opens", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.route("**/api/ai/**", route => route.fulfill({ json: {} }));
  await page.route("**/api/copilot", route => route.abort());
  await page.goto("/q/kaikeishi/2026-round1/kansa/q1");
  const question = page.getByRole("region", { name: "問題文", exact: true });
  await expect(question.getByText("原問を見る")).toBeVisible();
  await page.getByRole("radio").first().click();
  await page.locator("summary").filter({ hasText: /^AIに質問$/ }).click();
  await expect(page.getByRole("textbox", { name: /AIへの質問を入力/ })).toBeFocused();
  const first = question.locator(":scope > p").filter({ hasText: "財務諸表監査" }).first();
  const visible = await first.evaluate(element => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return Array.from(range.getClientRects()).filter(rect => rect.top >= 0 &&
      element.contains(document.elementFromPoint(rect.left + 2, rect.bottom - 1))).length;
  });
  expect(visible).toBeGreaterThanOrEqual(2);
});

test("a saved draft waits for the prepared quiz explanation to become interactive", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("kakomon:ai-checkout-draft:copilot:ap-2023h-am-q1", "前回の下書き"));
  await page.route("**/api/ai/**", route => route.fulfill({ json: {} }));
  await page.route("**/api/copilot", route => route.abort());
  await page.goto("/quiz?mode=year&exam=ap&year=2023&season=spring&session=am&order=1");
  const trigger = page.locator("summary").filter({ hasText: /^AIに質問$/ });
  await expect(page.locator('[aria-label="解答結果"][inert]').locator("summary").filter({ hasText: /^AIに質問$/ })).toHaveCount(1);
  const choice = page.getByRole("radio").first();
  await choice.focus();
  await expect(trigger.locator("..")).not.toHaveAttribute("open");
  const input = page.getByRole("textbox", { name: /AIへの質問を入力/ });
  await expect(input).toHaveCount(0);
  await expect(choice).toBeFocused();
  await choice.press("Enter");
  await expect(input).toHaveValue("前回の下書き");
  await expect(input).toBeFocused();
  await page.getByRole("button", { name: "全画面で表示" }).click();
  await page.keyboard.press("Escape");
  await expect(input).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("reading a long reply keeps the scroll position through later chunks and resizing", async ({ page }) => {
  await page.route("**/api/ai/**", route => route.fulfill({ json: {} }));
  await page.route("**/api/copilot", route => route.abort());
  await page.goto("/q/ap/2023-spring/am/q1");
  await page.evaluate(() => {
    const original = window.fetch;
    window.fetch = async (url, init) => {
      if (url !== "/api/copilot") return original(url, init);
      const encoder = new TextEncoder();
      return new Response(new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode("桁をそろえて考えます。".repeat(100)));
          window.addEventListener("finish-reply", () => {
            controller.enqueue(encoder.encode("\n\n最後に結果を確認します。"));
            controller.close();
          }, { once: true });
        },
      }));
    };
  });
  await page.locator("summary").filter({ hasText: /^AIに質問$/ }).click();
  const input = page.getByRole("textbox", { name: /AIへの質問を入力/ });
  await input.fill("詳しく教えて");
  await input.press("Enter");
  const log = page.getByRole("log", { name: /コパイロット/ });
  await expect(log).toContainText("桁をそろえて");
  const position = await log.evaluate(el => {
    el.scrollTop = 500;
    return el.scrollTop;
  });
  expect(position).toBe(500);
  await page.evaluate(() => window.dispatchEvent(new Event("finish-reply")));
  await expect(log).toContainText("最後に結果を確認します。");
  await page.getByRole("button", { name: "全画面で表示" }).click();
  await expect(page.getByRole("dialog", { name: "この問題についてAIに質問" })).toBeVisible();
  expect(await log.evaluate(el => el.scrollTop)).toBe(position);
});
