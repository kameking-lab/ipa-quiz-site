import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test("FP3 practical figures open at original width and scroll on mobile", async ({ page }) => {
  await page.goto("/fp3/practical/202605/3");
  const panel = page.getByRole("region", { name: "問題文" }).getByRole("button", { name: /原典の資料.*を拡大/ });
  const thumbnail = panel.getByRole("img");
  await expect(thumbnail).toHaveAttribute("width", "914");
  await expect(thumbnail).toHaveAttribute("height", "395");
  const previewWidth = (await thumbnail.boundingBox())!.width;
  expect(previewWidth).toBeLessThan(390);
  const originalUrl = page.url();
  await panel.tap();

  const dialog = page.getByRole("dialog", { name: /原典の資料.*の拡大図/ });
  const image = dialog.getByRole("img");
  await expect(image).toBeVisible();
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(914);
  expect((await image.boundingBox())!.width).toBe(914);
  const scroller = dialog.getByRole("region", { name: "図表のスクロール領域" });
  const offset = await scroller.evaluate(element => {
    element.scrollLeft = element.scrollWidth;
    return element.scrollLeft;
  });
  expect(offset).toBeGreaterThan(500);
  await dialog.getByRole("button", { name: "拡大図を閉じる" }).tap();
  await expect(dialog).not.toBeVisible();
  expect(page.url()).toBe(originalUrl);
});

test("Denko2 reserves space for a delayed question diagram", async ({ page }) => {
  let release!: () => void;
  const blocked = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/images/denko2/2026-first/q1.png", async route => {
    await blocked;
    await route.continue();
  });
  try {
    await page.goto("/q/denko2/2026-first/gakka/q1", { waitUntil: "domcontentloaded" });
    const image = page.getByRole("region", { name: "問題文" }).locator('img[src$="/q1.png"]');
    await expect(image).toHaveAttribute("width", "549");
    await expect(image).toHaveAttribute("height", "243");
    await image.scrollIntoViewIfNeeded();
    await page.evaluate(() => document.fonts.ready);
    const answers = page.getByRole("region", { name: "選択肢と解答" });
    const before = (await answers.boundingBox())!.y;
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(0);
    release();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(549);
    expect(Math.abs((await answers.boundingBox())!.y - before)).toBeLessThan(1);
  } finally {
    release();
  }
});
