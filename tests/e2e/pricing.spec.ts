import { test, expect } from "./helpers/fixtures";

test("the shared menu opens the monthly plan before reaching the free limit", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("navigation", { name: "グローバルナビゲーション" });
  await header.getByRole("link", { name: "メニュー", exact: true }).click();
  const menu = page.getByRole("navigation", { name: "わたしのメニュー" });
  const plan = menu.getByRole("link", { name: "料金・月額プラン", exact: true });
  await expect(plan).toHaveCount(1);
  await plan.click();
  await expect(page).toHaveURL(/\/billing$/);
  await expect(page.getByRole("heading", { name: "月額プラン", exact: true })).toBeVisible();
});

// 教育貢献プロジェクト方針により /pricing は恒久削除済み。middleware の GONE_PATHS で
// 410 Gone を返す（404 より強い「もう辿らなくてよい」シグナルでクロール資産を回復）。
// 詳細は middleware.ts と smoke-routes.spec.ts を参照。
test.describe("/pricing は恒久削除（410 Gone）", () => {
  test("/pricing は 410 を返す", async ({ request }) => {
    const res = await request.get("/pricing");
    expect(res.status()).toBe(410);
  });

  test("/about の料金案内が無料範囲と月額プランを伝えている", async ({ page }) => {
    await page.goto("/about");
    const heading = page.getByRole("heading", { name: "料金について", exact: true });
    await expect(heading).toBeVisible();
    const section = heading.locator("+ section");
    await expect(section.getByText("教育貢献プロジェクト", { exact: true })).toBeVisible();
    await expect(section.getByText(/原紙と保存済みの学習履歴は無料で閲覧できます。/)).toBeVisible();
    await expect(section.getByText(/個別問題の閲覧・連続演習・復習は、ログインなしでも全資格共通で1日10問まで無料です。同じ日に同じ問題を再度取得しても、追加では数えません。無料枠は日本時間0時に更新します。/)).toBeVisible();
    await expect(section.getByText(/履歴の同期などは無料ログインで利用できます。/)).toBeVisible();
    await expect(section.getByText(/月額プランは税込980円で毎月自動更新され/)).toBeVisible();
    await expect(section.getByRole("link", { name: "月額プランの条件", exact: true })).toHaveAttribute("href", "/billing/terms");
  });

  test("Sitemap returns 200", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toMatch(/xml/);
  });
});
