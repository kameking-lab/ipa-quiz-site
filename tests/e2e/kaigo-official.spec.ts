import { test, expect } from "./helpers/fixtures";

test.describe("介護福祉士 第34回〜第38回", () => {
  test("exam hub shows 625 questions and each year shows 125 with the independence notice", async ({ page }) => {
    await page.goto("/kaigo");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("介護福祉士");
    await expect(page.getByText(/収録\s*625\s*問/u)).toBeVisible();
    await expect(page.getByText(/同センターとは関係ありません/).filter({ visible: true }).first()).toBeVisible();
    await page.goto("/kaigo/2024-annual");
    await expect(page.getByText("125 問", { exact: true })).toBeVisible();
    await expect(page.getByText(/第37回（試験日 令和7年1月26日）の全125問/)).toBeVisible();
    await expect(page.getByText(/第38回（試験日 令和8年1月25日）の全125問/)).toHaveCount(0);
    await page.goto("/kaigo/2025-annual");
    await expect(page.getByText("125 問", { exact: true })).toBeVisible();
    await expect(page.getByText(/第38回（試験日 令和8年1月25日）の全125問/)).toBeVisible();
    await expect(page.getByText(/総合問題 問題114〜125/).first()).toBeVisible();
    await page.goto("/kaigo/2023-annual");
    await expect(page.getByText("125 問", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("第36回（2024年実施）");
    await expect(page.getByText("第36回の全125問です。", { exact: false })).toBeVisible();
    await expect(page.getByText(/第38回（試験日/)).toHaveCount(0);
    await page.goto("/kaigo/2022-annual");
    await expect(page.getByText("125 問", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("第35回（2023年実施）");
    await expect(page.getByText(/第35回（試験日 令和5年1月29日）の全125問/)).toBeVisible();
    await page.goto("/kaigo/2021-annual");
    await expect(page.getByText("125 問", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("第34回（2022年実施）");
    await expect(page.getByText(/第34回（試験日 令和4年1月30日）の全125問/)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test("question page keeps ruby, numbers choices 1-5, and grades in place", async ({ page }) => {
    await page.goto("/q/kaigo/2025-annual/gakka/q120");
    await expect(page.locator("ruby").first()).toContainText("粥状");
    await expect(page.locator("rt").first()).toHaveText("じゅくじょう");
    const choices = page.getByRole("radio");
    await expect(choices).toHaveCount(5);
    await expect(choices.first()).toHaveAccessibleName(/^選択肢 1:/);
    await choices.nth(4).click();
    await expect(page.getByText("正解！").first()).toBeVisible();
    await expect(page.getByRole("group", { name: "採点結果" }).getByText(/^正解: 5(?:$| —)/).first()).toBeVisible();
    await expect(page.getByText(/社会福祉振興・試験センターとは関係ありません/).filter({ visible: true }).first()).toBeVisible();
  });

  test("older paper and answer links are labeled as saved copies", async ({ page }) => {
    await page.goto("/q/kaigo/2021-annual/gakka/q1");
    const source = page.getByRole("group", { name: "出典", exact: true });
    await expect(source.getByRole("link", { name: "公式問題PDF（保存版）", exact: true }))
      .toHaveAttribute("href", /\/k_am_01_34\.pdf$/);
    await source.locator("summary").filter({ hasText: "出典の詳細" }).click();
    await expect(source.getByRole("link", { name: "公式正答PDF（保存版）", exact: true }))
      .toHaveAttribute("href", /\/k_kijun_seitou\.pdf$/);
  });

  test("figure-only choices of question 49 render the cropped official figures", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto("/q/kaigo/2025-annual/gakka/q49");
    const figures = page.getByRole("img", { name: /選択肢[1-5]の図（公式問題PDFより）/ });
    await expect(figures).toHaveCount(5);
    await expect(figures.first()).toBeVisible();
    expect(await figures.first().evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(100);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test("第37回問題121は公式系図を表示し、選択肢2を正答として採点する", async ({ page }) => {
    await page.goto("/q/kaigo/2024-annual/gakka/q121");
    const figure = page.getByRole("img", { name: "問121の図表1" });
    await expect(figure).toBeVisible();
    expect(await figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(500);
    const choices = page.getByRole("radio");
    await expect(choices).toHaveCount(5);
    await choices.nth(1).click();
    await expect(page.getByText("正解！").first()).toBeVisible();
  });
});
