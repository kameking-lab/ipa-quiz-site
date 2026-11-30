import { test, expect, type Page } from "./helpers/fixtures";

import { FP2_2026_MAY_QUESTIONS } from "../../data/questions/fp2";

interface QualificationCase {
  exam: "fp2" | "fp3";
  yearSeason: "2025-published" | "2026-published";
  questionCount: number;
  questionId: string;
  questionNumber: number;
  readerPath: string;
  correctIndex: number;
  choiceCount: number;
  answerUrl: string;
}

const cases: QualificationCase[] = [
  { exam: "fp2", yearSeason: "2026-published", questionCount: FP2_2026_MAY_QUESTIONS.length, questionId: "fp2-2026-published-gakka-q1", questionNumber: 1, readerPath: "/q/fp2/2026-published/gakka/q1", correctIndex: 2, choiceCount: 4, answerUrl: "https://www.jafp.or.jp/exam/mohan/files/g2_202605_qa.pdf" },
  {
    questionCount: 60,
    exam: "fp3",
    yearSeason: "2025-published",
    questionId: "fp3-2025-published-gakka-q31",
    questionNumber: 31,
    readerPath: "/q/fp3/2025-published/gakka/q31",
    correctIndex: 2,
    choiceCount: 3,
    answerUrl: "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
  },
];

async function followBrowseJourney(page: Page, c: QualificationCase): Promise<void> {
  const yearPath = `/${c.exam}/${c.yearSeason}`;
  await page.goto(`/${c.exam}`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  const years = page.getByRole("region", { name: "年度別の過去問", exact: true });
  await years.getByRole("link").and(page.locator(`a[href="${yearPath}"]`)).click();
  // The URL commits after Next.js receives the uncached route response.
  await expect(page).toHaveURL(yearPath, { timeout: 20_000 });

  await page.locator(`a[href*="question=${c.questionId}&"]`).click();
  await expect(page).toHaveURL((url) => url.pathname === "/quiz", { timeout: 20_000 });
  const url = new URL(page.url());
  expect(url.searchParams.get("mode")).toBe("year");
  expect(url.searchParams.get("exam")).toBe(c.exam);
  expect(url.searchParams.get("year")).toBe(c.yearSeason.slice(0, 4));
  expect(url.searchParams.get("season")).toBe("published");
  expect(url.searchParams.get("session")).toBe("gakka");
  expect(url.searchParams.get("question")).toBe(c.questionId);
  expect(url.searchParams.get("returnTo")).toBe(yearPath);
  await expect(page.getByText(`問${c.questionNumber}`, { exact: true })).toBeVisible();
  await expect(page.getByRole("progressbar", { name: "クイズ進捗" })).toHaveAttribute("aria-valuemax", String(c.questionCount));
}

for (const c of cases) {
  test(`${c.exam}: qualification → year/subject → answer → back/progress`, async ({ page }) => {
    test.setTimeout(60_000);
    await followBrowseJourney(page, c);

    if (c.exam === "fp2") {
      await expect(page.getByText("法令基準日: 2025-04-01（この日の制度で解答）")).toBeVisible();
      await expect(page.getByRole("navigation", { name: "解説の公式根拠" })).toHaveCount(0);
    }
    const choices = page.getByRole("radiogroup", { name: /選択肢/ }).getByRole("radio");
    await expect(choices).toHaveCount(c.choiceCount);
    await expect(page.getByRole("region", { name: "正解の解説" })).toHaveCount(0);
    await choices.nth(c.correctIndex).click();
    await expect(page.getByRole("region", { name: "正解の解説" })).toBeVisible();

    const explanations = page.getByRole("region", { name: "選択肢ごとの解説" });
    await expect(explanations).toBeVisible();
    await expect(explanations.locator("dd")).toHaveCount(c.choiceCount);
    await expect(page.getByRole("group", { name: "出典", exact: true }).locator(`a[href="${c.answerUrl}"]`)).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`/${c.exam}/${c.yearSeason}$`));
    await expect(page.getByText(`1 / ${c.questionCount} 解答済み`)).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`/${c.exam}$`));

    const reader = await page.goto(c.readerPath);
    expect(reader?.status()).toBe(200);
    const source = page.getByRole("group", { name: "出典", exact: true });
    await expect(source.locator(`a[href="${c.answerUrl}"]`)).toBeVisible();
    await expect(source).toContainText("日本FP協会");
  });
}

test("denken3 is reachable after content acceptance", async ({ page }) => {
  const response = await page.goto("/denken3");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("電験三種の過去問");
});

test("denko2 publishes five full sittings with wrong-choice explanations and return progress", async ({ page }) => {
  const response = await page.goto("/denko2");
  expect(response?.status()).toBe(200);
  await page.locator("summary").filter({ hasText: "以前の年度・回も見る" }).click();
  for (const sitting of ["2024-first", "2024-second", "2025-first", "2025-second", "2026-first"]) {
    await expect(page.locator(`a[href='/denko2/${sitting}']`)).toBeVisible();
  }
  await expect(page.locator("a[href='/denko2/skill']")).toBeVisible();
  await page.locator("a[href='/denko2/2024-first']").click();
  await page.locator('a[href*="question=denko2-2024-first-gakka-q1&"]').click();
  const selected = new URL(page.url());
  expect(selected.pathname).toBe("/quiz");
  expect(selected.searchParams.get("question")).toBe("denko2-2024-first-gakka-q1");
  expect(selected.searchParams.get("returnTo")).toBe("/denko2/2024-first");
  await expect(page.getByRole("progressbar", { name: "クイズ進捗" })).toHaveAttribute("aria-valuemax", "50");
  // Official answer is ロ (site label イ); choose ア to exercise a wrong answer.
  await page.getByRole("radiogroup", { name: /選択肢/ }).getByRole("radio").first().click();
  const explanations = page.getByRole("region", { name: "不正解の解説" });
  await expect(explanations).toBeVisible();
  await expect(explanations.getByRole("heading", { name: "あなたが選んだ「ア」が違う理由" })).toBeVisible();
  await expect(explanations.getByRole("region", { name: "選択肢ごとの解説" }).locator("dd")).toHaveCount(3);
  await page.goBack();
  await expect(page).toHaveURL(/\/denko2\/2024-first$/);
  await expect(page.locator('a[href*="question=denko2-2024-first-gakka-q1&"]')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/denko2$/);
  await page.goto("/me");
  await expect(page.getByRole("link", { name: /間違えた問題/ })).toHaveAttribute("href", "/quiz?mode=review&reviewKind=wrong&exam=denko2");
});

test("denko2 complete 2026 sitting publishes question 10 and all-choice explanations", async ({ page }) => {
  const response = await page.goto("/q/denko2/2026-first/gakka/q10");
  expect(response?.status()).toBe(200);
  await expect(page.getByText("低圧屋内配線の分岐回路の設計で", { exact: false })).toBeVisible();
  const choices = page.getByRole("radiogroup", { name: /選択肢/ }).getByRole("radio");
  await expect(choices).toHaveCount(4);
  await expect(page.getByRole("radiogroup", { name: /選択肢/ })).toHaveAttribute("data-shortcuts-ready", "true");
  await choices.nth(2).click(); // Official ハ is mapped to site ウ, the third choice.
  const answerCard = page.getByRole("region", { name: "選択肢と解答", exact: true });
  await expect(answerCard.getByText("正解！", { exact: true })).toBeVisible();
  // The outcome is the answer root's direct live status; nested AI toasts are independent.
  const outcome = answerCard.locator('[data-study-presence-exam="denko2"] > [role="status"]');
  await expect(outcome).toHaveCount(1);
  await expect(outcome).toHaveAttribute("aria-live", "polite");
  await expect(outcome).toHaveAttribute("aria-atomic", "true");
  await expect(outcome).toHaveText("正解です。下に解説があります。");
  const explanations = page.getByRole("region", { name: "解説", exact: true });
  await expect(explanations.getByRole("heading", { name: "各選択肢の解説" })).toBeVisible();
  await expect(explanations.locator("dd")).toHaveCount(4);
});

test("FP2 negative questions explain why a selected true statement is not the answer", async ({ page }) => {
  await page.goto("/q/fp2/2026-published/gakka/q2");
  await page.getByRole("radiogroup", { name: /選択肢/ }).getByRole("radio").first().click();
  await expect(page.getByText("適切な記述なので、本問の正解ではありません。", { exact: false })).toBeVisible();
  await expect(page.getByText("不適切な記述で、本問の正解です。妻は自身の健康保険", { exact: false })).toBeVisible();
  const sources = page.getByRole("group", { name: "出典", exact: true });
  await expect(sources.getByRole("link", { name: "公式問題PDF", exact: true })).toHaveAttribute("href", "https://www.jafp.or.jp/exam/mohan/files/g2_202605_qa.pdf");
  const references = FP2_2026_MAY_QUESTIONS.find((question) => question.qNumber === 2)?.officialReferenceUrls;
  expect(references).toHaveLength(3);
  expect(references?.every((url) => /^https:\/\/www\.mhlw\.go\.jp\//.test(url))).toBe(true);
});

test("FP2 uses the common quiz player with its law reference date and each-choice explanations", async ({ page }) => {
  await page.goto("/quiz?mode=year&exam=fp2&year=2026&season=published&session=gakka&order=1");
  await expect(page.getByText("法令基準日: 2025-04-01（この日の制度で解答）")).toBeVisible();
  await page.getByRole("radiogroup", { name: /選択肢/ }).getByRole("radio").nth(2).click();
  await expect(page.getByRole("region", { name: "正解の解説" })).toBeVisible();
  await expect(page.getByRole("region", { name: "選択肢ごとの解説" }).locator("dd")).toHaveCount(4);
  await expect(page.getByRole("link", { name: "公式公開ページ", exact: true })).toHaveCount(0);
  await expect(page.locator('a[href="https://www.jafp.or.jp/exam/mohan/files/g2_202605_qa.pdf"]').first()).toBeVisible();
});
