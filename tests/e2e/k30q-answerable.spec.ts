import { test, expect } from "./helpers/fixtures";

// k30q: questions whose answer could not be chosen, and questions shown only as
// an official page image. Each case is clicked the way a learner would.
test.describe("every practice question can be answered", () => {
  test("危険物乙4: transcribed stem and choices are text and selectable", async ({ page }) => {
    await page.goto("/quiz?mode=year&exam=kikenbutsu-otsu4&question=kikenbutsu-otsu4-2026-published-q1");
    const main = page.getByRole("main", { name: "問題と解説" });
    await expect(main.getByText("法別表第1に掲げる第4類の危険物の品名に該当しないものは、次のうちどれか。")).toBeVisible({ timeout: 20_000 });
    await expect(main.getByText("公式原問画像")).toHaveCount(0);
    await expect(main.locator('img[src*="/images/questions/kikenbutsu-otsu4/"]')).toHaveCount(0);
    const radios = page.getByRole("radiogroup").getByRole("radio");
    await expect(radios).toHaveCount(5);
    const answer = radios.filter({ hasText: "アルキルアルミニウム" });
    await answer.click();
    await expect(answer).toHaveAttribute("aria-checked", "true");
    await expect(page.locator('[aria-label="正解の解説"]')).toBeVisible();
  });

  test("漢検5級: a written question offers its answer instead of an empty screen", async ({ page }) => {
    await page.goto("/quiz?mode=year&exam=kanken-5&question=kanken-5-2026-round1-gakka-q40");
    const card = page.getByRole("region", { name: "記述式の公式正解例" });
    await expect(card).toBeVisible({ timeout: 20_000 });
    // The card also holds the source disclosure's "出典の詳細" summary; open the answer one.
    await card.locator("summary").filter({ hasText: /公式解答|公式正解例/ }).click();
    await expect(card.getByText("8", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: /次の問題へ|結果を見る/ })).toBeVisible();
  });
});
