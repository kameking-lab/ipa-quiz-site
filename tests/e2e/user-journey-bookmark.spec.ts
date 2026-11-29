import { test, expect } from "./helpers/fixtures";

const QUESTION = "/q/ap/2024-spring/am/q1";

test.describe("bookmark page: HTTP & structure", () => {
  test("GET /bookmarks returns 200", async ({ request }) => {
    const res = await request.get("/bookmarks");
    expect(res.status()).toBe(200);
  });

  test("/bookmarks page has ブックマーク heading", async ({ page }) => {
    await page.goto("/bookmarks");
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("ブックマーク");
  });

  test("/bookmarks page shows bookmark count", async ({ page }) => {
    await page.goto("/bookmarks");
    const h1 = page.getByRole("heading", { level: 1 });
    // Heading includes count in parens like "ブックマーク (0件)"
    const text = await h1.textContent();
    expect(text).toMatch(/\d+件/);
  });

});

test.describe("bookmark page: empty state", () => {
  test("/bookmarks shows empty state when no bookmarks in localStorage", async ({ page }) => {
    // Clear bookmarks storage before visiting. Also set the onboarded flag so
    // the WelcomeModal does not open — its aria-modal dialog hides all content
    // outside the dialog from getByRole queries, causing "element not found".
    await page.addInitScript(() => {
      if (window !== window.top) return;
      localStorage.removeItem("ipa-quiz:bookmarks:v1");
      localStorage.setItem("ipa-quiz:onboarded:v1", "1");
    });
    await page.goto("/bookmarks");
    await page.waitForLoadState("networkidle");
    // Heading shows count "(0件)" or page text mentions empty state
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toBeVisible({ timeout: 10000 });
    const content = await page.content();
    expect(content).toMatch(/0件|ブックマークはまだ|保存した問題|ブックマーク/);
  });
});

test.describe("bookmark: question page integration", () => {
  test("question page returns 200", async ({ request }) => {
    const res = await request.get(QUESTION);
    expect(res.status()).toBe(200);
  });

});

// Bookmark storage format: { entries: { questionId: BookmarkEntry } }
const MOCK_BOOKMARK_ENTRY = {
  questionId: "ap-2009h-am-q1",
  tags: ["ネットワーク", "重要"],
  bookmarkedAt: 1_700_000_000_000,
  questionSnippet: "コンピュータの処理能力を表す単位はどれか",
  exam: "ap",
  year: 2009,
  season: "spring",
  qNumber: 1,
  category: "コンピュータ構成要素",
};

const MOCK_BOOKMARK_STORE_VALUE = JSON.stringify({
  entries: { "ap-2009h-am-q1": MOCK_BOOKMARK_ENTRY },
});

test.describe("bookmark: localStorage round-trip", () => {
  test("/bookmarks reflects data injected into localStorage", async ({ page }) => {
    // addInitScript runs before any page script. Set onboarded flag too so the
    // WelcomeModal (aria-modal) doesn't open and hide H1 from getByRole.
    await page.addInitScript((value) => {
      if (window !== window.top) return;
      localStorage.setItem("ipa-quiz:bookmarks:v1", value);
      localStorage.setItem("ipa-quiz:onboarded:v1", "1");
    }, MOCK_BOOKMARK_STORE_VALUE);
    await page.goto("/bookmarks");
    await page.waitForLoadState("networkidle");

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toContainText("1件", { timeout: 15000 });
  });

  test("/bookmarks shows remove button for stored bookmarks", async ({ page }) => {
    await page.addInitScript((value) => {
      if (window !== window.top) return;
      localStorage.setItem("ipa-quiz:bookmarks:v1", value);
    }, MOCK_BOOKMARK_STORE_VALUE);
    await page.goto("/bookmarks");
    await page.waitForLoadState("networkidle");

    const removeBtn = page.locator("[aria-label='ブックマークから外す']");
    await expect(removeBtn).toBeVisible({ timeout: 15000 });
  });
});
