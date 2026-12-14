import { test, expect } from "./helpers/fixtures";

test.use({ serviceWorkers: "block" });
test.beforeEach(async ({ page }) => { await page.route("https://**", (route) => route.abort()); });

test.setTimeout(90_000);
for (const width of [390, 1280]) {
  test(`home search reaches a question in two activations at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const search = page.getByRole("searchbox", { name: "資格名・略称で検索" });
    await expect(search).toBeInViewport();
    await search.fill("ｆｅ");
    const row = page.locator("main").getByRole("link", { name: /^基本情報技術者/ });
    await expect(row).toHaveAttribute("href", "/fe");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await row.click();
    await page.getByRole("region", { name: "今すぐ解く" }).getByRole("link", { name: "今すぐ解く", exact: true }).click();
    await expect(page.getByRole("radio").first()).toBeVisible({ timeout: 30000 });
    expect(new URL(page.url()).searchParams.get("exam")).toBe("fe");
  });
}
test("real saved question and wrong answers stay within the selected exam", async ({ page }) => {
  await page.addInitScript(() => {
    if (window !== window.top) return;
    localStorage.setItem("ipa-quiz:last-question:v1", JSON.stringify({ exam: "ip", year: 2011, season: "autumn", session: "am", qNumber: 1, answeredAt: Date.now() }));
    localStorage.setItem("ipa-quiz:history:v1", JSON.stringify({ entries: [{ id: "ip-2011a-am-q1", selected: "ア", correct: false, at: Date.now() }, { id: "ap-2024a-am-q1", selected: "ア", correct: false, at: Date.now() }], starredIds: [] }));
  });
  await page.goto("/");
  const savedQuestion = page.getByRole("link", { name: "前回の問題を開く", exact: true });
  await expect(savedQuestion).toHaveAttribute("href", "/quiz?mode=year&exam=ip&year=2011&season=autumn&session=am&question=ip-2011a-am-q1", { timeout: 30_000 });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: (process.env.KP2_SCREENSHOTS ?? "test-results") + "/returning-390.png", fullPage: true });


  await savedQuestion.click();
  await expect(page.getByRole("radio").first()).toBeVisible({ timeout: 30_000 });
  expect(new URL(page.url()).searchParams.get("question")).toBe("ip-2011a-am-q1");
});

test("invalid saved coordinates produce no invented progress", async ({ page }) => {
  await page.addInitScript(() => { if (window === window.top) localStorage.setItem("ipa-quiz:last-question:v1", JSON.stringify({ exam: "ip", year: 2099, season: "autumn", session: "am", qNumber: 999, answeredAt: Date.now() })); });
  const resume = page.waitForResponse(response => response.url().includes("/api/home/resume?"));
  await page.goto("/");
  expect((await resume).status()).toBe(404);
  await expect(page.locator('[data-home-state="new"]')).toBeVisible();
  await expect(page.getByPlaceholder("受ける資格は？")).toBeEnabled();
  await expect(page.getByRole("link", { name: "前回の問題を開く", exact: true })).toHaveCount(0);
});

test("year list starts the chosen question without revealing its answer", async ({ page }) => {
  await page.goto("/ip/2011-autumn");
  await expect(page.getByRole("heading", { name: "午前", exact: true })).toBeVisible();
  const question = page.locator('a[href*="question=ip-2011a-am-q2&"]');
  await expect(question).toHaveCount(1);
  await question.click();
  await expect(page.getByRole("radio").first()).toBeVisible({ timeout: 30_000 });
  expect(new URL(page.url()).pathname).toBe("/quiz");
  expect(new URL(page.url()).searchParams.get("question")).toBe("ip-2011a-am-q2");
  const preparedResult = page.locator('[aria-label="解答結果"]');
  await expect(preparedResult).toBeHidden();
  await expect(preparedResult).toHaveAttribute("aria-hidden", "true");
  await expect(preparedResult).toHaveAttribute("inert", "");
  await expect(page.getByRole("heading", { name: "選択肢ごとの解説", exact: true })).toHaveCount(0);
});

test("challenge direct access requires a qualification", async ({ page }) => {
  await page.goto("/challenge");
  await expect(page.getByRole("searchbox")).toBeVisible();
  await expect(page.getByRole("radio")).toHaveCount(0);
  await page.goto("/challenge?exam=ip");
  await expect(page).toHaveURL(/\/quiz\?mode=random&exam=ip&limit=5/, { timeout: 30_000 });
  await expect(page.getByRole("radio").first()).toBeVisible({ timeout: 30_000 });
});

test("answer actions keep focus and next question survives reload on a short phone", async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 606 });
  let aiSubmissions = 0;
  await page.route("**/api/copilot**", (route) => {
    if (route.request().method() === "POST") aiSubmissions++;
    return route.fulfill({ status: 200, body: "", contentType: "text/plain" });
  });
  await page.goto("/quiz?mode=year&exam=ip&year=2011&season=autumn&session=am&order=1");
  await expect(page.getByRole("radio").first()).toBeVisible({ timeout: 30_000 });
  const original = new URL(page.url()).searchParams.get("question");
  await page.getByRole("radio").first().click();
  await expect(page.locator('[aria-label="解答結果"]')).toBeFocused();
  await expect(page.locator('[aria-label="解答結果"]')).toBeInViewport();
  await expect(page.getByRole("button", { name: "次の問題へ", exact: true })).toBeVisible();
  await page.screenshot({ path: (process.env.KP2_SCREENSHOTS ?? "test-results") + "/quiz-result-400x606.png" });
  const ask = page.locator("summary").filter({ hasText: /^AIに質問$/ });
  await ask.focus();
  await page.keyboard.press("Enter");
  expect(new URL(page.url()).searchParams.get("question")).toBe(original);
  // Opening the non-modal sheet focuses the only editor without sending.
  const inline = page.getByRole("region", { name: "この問題についてAIに質問", exact: true });
  await expect(inline).toHaveCount(1);
  await expect(page.getByRole("dialog", { name: "AI コパイロット", exact: true })).toHaveCount(0);
  const input = inline.getByRole("textbox", { name: "AIへの質問を入力（Enter で送信、Shift+Enter で改行）", exact: true });
  await expect(input).toBeVisible();
  await expect(input).toBeFocused();
  await expect(input).toBeInViewport();
  expect(aiSubmissions).toBe(0);
  const inputBox = await input.boundingBox();
  expect(inputBox!.y + inputBox!.height).toBeLessThanOrEqual(606);
  await page.screenshot({ path: (process.env.KP2_SCREENSHOTS ?? "test-results") + "/quiz-ai-400x606.png" });
  await page.keyboard.press("Escape");
  await expect(inline).toBeHidden();
  await expect(ask).toBeFocused();
  expect(new URL(page.url()).searchParams.get("question")).toBe(original);
  expect(aiSubmissions).toBe(0);
  const nextAction = page.getByRole("button", { name: "次の問題へ", exact: true }).first();
  await nextAction.focus();
  await expect(nextAction).toBeFocused();
  await page.keyboard.press("Enter");
  await expect.poll(() => new URL(page.url()).searchParams.get("question")).not.toBe(original);
  const next = new URL(page.url()).searchParams.get("question");
  await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "2");
  await expect(page.getByRole("radio").first()).toBeVisible();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("radio").first()).toBeVisible({ timeout: 30_000 });
  expect(new URL(page.url()).searchParams.get("question")).toBe(next);
});
test("safety paper resumes its real saved question without a guessed score", async ({ page, request }) => {
  const paper = "lckohyo-LC20260401-2";
  const question = `${paper}-q1`;
  const checked = await request.get(`/api/home/resume?paper=${paper}&question=${question}`);
  expect(checked.ok()).toBe(true);
  const meta = await checked.json();
  await page.addInitScript(({ paper, question, total }) => {
    if (window !== window.top) return;
    const summary = { examId: paper, examTitle: "二級ボイラー技士", lastQuestionId: question, updatedAt: new Date().toISOString(), total, answered: 1, correct: 0, incorrect: 0, unscored: 1, scorable: 0 };
    sessionStorage.setItem(`ipa-quiz:exam-library-session:v1:${paper}`, JSON.stringify({ progress: { version: 1, examId: paper, lastQuestionId: question, updatedAt: summary.updatedAt, answers: { [question]: { choice: null, memo: "検証用", submitted: true } } }, summary }));
  }, { paper, question, total: meta.total });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "前回の問題を開く", exact: true })).toHaveAttribute("href", `/e-learning/exams/${paper}?question=${question}`);
  await expect(page.getByRole("heading", { name: meta.name, exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /間違えた/ })).toHaveCount(0);
});
