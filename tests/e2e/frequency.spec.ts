import { expect, test } from "./helpers/fixtures";
import { frequencyFixtureExam, frequencyFixtureQuestions } from "./helpers/frequency-data";

const fixtureEnabled = process.env.E2E_FREQUENCY_FIXTURE === "1";

test("公開フラグ無効時は資格トップと通常の問題ページに頻出度を表示しない", async ({ page }) => {
  test.skip(fixtureEnabled, "検品済み固定データを使うビルドでは公開状態を試験する");
  await page.goto("/kikai-hozen3");
  await expect(page.getByRole("link", { name: "頻出順に解く" })).toHaveCount(0);
  const ranking = await page.goto("/kikai-hozen3/frequent");
  expect(ranking?.status()).toBe(404);
  await page.goto("/q/kikai-hozen3/2023-round1/gakka/q3?paper=1");
  await expect(page.getByRole("radiogroup", { name: /選択肢/ })).toBeVisible();
  await expect(page.getByText("この資格での頻出レベル")).toHaveCount(0);
  await expect(page.getByRole("region", { name: "頻出度の根拠" })).toHaveCount(0);
});

test.describe("検品済み固定データで公開した頻出度", () => {
  test.skip(!fixtureEnabled, "公開試験専用の固定データでビルドした環境が必要");
  test.use({ viewport: { width: 390, height: 844 }, colorScheme: "dark" });

  test("資格トップからランキングと頻出順へ進み、キーボードで解答・再開できる", async ({ page, request }) => {
    const path = `/${frequencyFixtureExam}`;
    const practice = `/quiz?mode=frequent&exam=${frequencyFixtureExam}`;
    const sitemap = await request.get("/sitemap/exams.xml");
    expect(sitemap.ok()).toBe(true);
    expect(await sitemap.text()).toContain(`${path}/frequent</loc>`);

    await page.goto(path);
    await expect(page.getByRole("link", { name: "頻出順に解く" })).toBeVisible();
    await page.locator(`a[href="${path}/frequent"]`).click();
    await expect(page).toHaveURL(`${path}/frequent`);
    await expect(page.getByRole("heading", { name: /頻出論点・問題ランキング/ })).toBeVisible();
    await expect(page.locator("meta[name=description]")).toHaveAttribute("content", /2021〜2023年度.*12論点/);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", /\/ap\/frequent$/);
    await expect(page.locator("html")).toHaveClass(/\bdark\b/);
    const list = page.getByRole("list", { name: "頻出論点・問題ランキング" });
    await expect(list.getByRole("link", { name: "代表問題を解く" })).toHaveCount(12);
    await expect(list.locator('li[value="1"]')).toHaveCount(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

    const grants: { id: string; shuffle: boolean }[] = [];
    page.on("request", req => {
      if (req.method() === "POST" && new URL(req.url()).pathname === "/api/billing/question") grants.push(req.postDataJSON());
    });
    const start = page.getByRole("link", { name: "頻出順に解く" });
    await start.focus();
    await start.press("Enter");
    await expect(page).toHaveURL(new RegExp("/quiz\\?mode=frequent&exam=ap"));
    const [higherNumber, lowerNumber, third] = frequencyFixtureQuestions;
    const level = page.getByRole("group", { name: /この資格での頻出レベル 3／3 よく出る/ });
    await expect(level).toBeVisible();
    const evidence = page.getByRole("region", { name: "頻出度の根拠" });
    await expect(evidence).toHaveCount(0);
    await expect(page.getByText("正誤の入れ替えあり", { exact: false })).toHaveCount(0);
    expect(grants).toEqual([{ id: lowerNumber.id, shuffle: false }]);
    await page.getByRole("radiogroup", { name: /選択肢/ }).getByRole("radio").first().focus();
    await page.keyboard.press("1");
    await expect(evidence).toBeVisible();
    await expect(evidence).toContainText("画面試験用の論点 2");
    const details = evidence.locator("summary");
    await details.focus();
    await details.press("Enter");
    await expect(evidence.getByText("2021〜2023年度", { exact: false })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    await page.getByRole("button", { name: "次の問題へ", exact: true }).first().click();
    await expect.poll(() => grants.at(-1)?.id).toBe(higherNumber.id);
    await expect(level).toBeVisible();
    await expect(evidence).toHaveCount(0);

    await page.goto(practice);
    await expect(level).toBeVisible();
    expect(grants.at(-1)).toEqual({ id: higherNumber.id, shuffle: false });
    expect(grants.some(({ id }) => id === third.id)).toBe(false);
  });
});
