import { test, expect } from "./helpers/fixtures";

/**
 * 致命傷③: a blog article rendered the RAW per-exam count (IP = 2,398) and the
 * RAW grand total (14,402) while every other surface shows the indexable SSOT
 * counts (IP = 2,381 / total 12,653). The blog page read
 * QUESTIONS_BY_EXAM[...].length / ALL_QUESTIONS.length instead of the SSOT.
 *
 * This guards the behaviour, not a literal: the blog CTA count and the home
 * exam-list count both derive from the same SSOT, so they MUST be equal. No
 * hardcoded number — the assertion auto-follows the SSOT as the dataset grows,
 * and it would have failed pre-fix (2,398 ≠ 2,381).
 */

test.describe("blog ↔ exam-list question-count consistency (SSOT)", () => {
  test("IP blog CTA count equals the IPA exam-list IP count", async ({ page, request }) => {
    await page.goto("/ipa");
    const card = page.getByRole("link", { name: /^ITパスポートの過去問を選ぶ/ });
    const count = (await card.innerText()).match(/([\d,]+)\s*問/);
    expect(count, "the IP exam card shows its question count").not.toBeNull();
    const home = Number(count![1].replace(/,/g, ""));

    const blogHtml = await (await request.get("/blog/ip-nani-kara-benkyou")).text();
    // React inserts comment markers at interpolation boundaries.
    const clean = blogHtml.replace(/<!--[^>]*-->/g, "");
    const m = clean.match(/この資格の過去問を解く（全([\d,]+)問）/);
    expect(clean).toContain("問題・解説は全資格共通で1日10問まで無料");
    expect(m, "blog IP CTA must show the qualification's question count").not.toBeNull();
    const blog = Number(m![1].replace(/,/g, ""));

    // The whole point: the blog must show the SSOT (indexable) count, identical
    // to the rest of the site — not the raw dataset length.
    expect(blog).toBe(home);
  });
});
