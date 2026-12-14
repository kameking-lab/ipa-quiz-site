import { test, expect } from "./helpers/fixtures";

test.beforeEach(async ({ baseURL }) => {
  expect(process.env.E2E_BASE_URL, "Use only the candidate CI server").toBeUndefined();
  expect(baseURL).toBe("http://127.0.0.1:3000");
});

test("purchase offer is one button with one line of terms, and the full conditions are one tap away at narrow width", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/billing");
  const offer = page.locator('section[aria-labelledby="monthly-price"]');
  await expect(offer).toContainText("月額980円（税込）");
  const conditions = offer.locator("#monthly-terms");
  await expect(conditions.getByText("自動終了か毎月自動更新。解約は契約管理から。", { exact: true })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  expect(await conditions.evaluate(element => element.clientHeight / parseFloat(getComputedStyle(element).lineHeight))).toBe(1);
  const closed = offer.getByText("現在、新規申込を受け付けていません。", { exact: true });
  await expect(offer.locator("[data-monthly-plan]")).toHaveCount(await closed.isVisible() ? 0 : 1);
  await expect(offer.getByRole("link", { name: "利用規約" })).toHaveAttribute("href", "/terms");
  await expect(offer.getByRole("link", { name: "プライバシーポリシー" })).toHaveAttribute("href", "/privacy");
  await expect(offer.getByText(/返信を受けて内容を確認してから|申込前に返信/)).toHaveCount(0);
  const terms = offer.getByRole("link", { name: "条件・特商法表示" });
  await expect(terms).toHaveAttribute("href", "/billing/terms");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await terms.click();
  await expect(page.getByRole("heading", { name: /特定商取引法に基づく表示/ })).toBeVisible();
  const refund = page.locator("dl > div").filter({ has: page.getByText("返金・異議申し立て", { exact: true }) });
  await expect(refund).toBeVisible();
  await expect(refund).toContainText("法令上の権利は制限しません");
  await expect(refund).toContainText("日割返金はありません");
  await expect(page.getByText(/ご請求があれば遅滞なく開示します/)).toBeVisible();
});

test("difficulty FAQ does not assert unverified scoring sources", async ({ page }) => {
  await page.goto("/faq");
  const question = page.getByText("問題の難易度表示はどのように決まりますか？", { exact: true });
  await expect(question).toBeVisible();
  await question.click();
  await expect(page.getByText("難易度表示は学習時の目安です。", { exact: true })).toBeVisible();
  await expect(page.getByText(/受験者正答率（IPA 統計）/)).toHaveCount(0);
});

test("success and cancel without an order do not falsely claim a completed purchase or send billing requests", async ({ page }) => {
  const billingRequests: string[] = [];
  await page.route("**/api/billing/**", route => { billingRequests.push(route.request().url()); return route.abort(); });
  for (const path of ["/billing/success", "/billing/cancel"]) {
    await page.goto(path);
    await expect(page.getByRole("status").filter({ hasText: "注文番号を確認できません" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "購入が完了しました" })).toHaveCount(0);
  }
  expect(billingRequests).toEqual([]);
});
