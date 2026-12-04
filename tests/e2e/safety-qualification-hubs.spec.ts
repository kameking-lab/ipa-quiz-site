import { expect, test } from "./helpers/fixtures";

const FIRST_HUB = "/e-learning/exams/qualifications/dai-1-shu-eisei-kanrisha";

function jsonLd(html: string): unknown[] {
  return [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap((match) => {
      const parsed: unknown = JSON.parse(match[1]);
      return Array.isArray(parsed) ? parsed : [parsed];
    });
}

test.describe("safety qualification hubs", () => {
  test("first-class health supervisor has unique SEO signals and real paper links", async ({ page }) => {
    const response = await page.goto(FIRST_HUB);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: "第一種衛生管理者の過去問" }),
    ).toBeVisible();
    await expect(page).toHaveTitle(/第一種衛生管理者/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /第一種衛生管理者/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://www.kakomon-ai.jp${FIRST_HUB}`,
    );
    const paper = page.getByRole("region", { name: "科目・公表回を選ぶ" }).locator('a[href^="/eisei1/"]').first();
    await expect(paper).toBeVisible();
    expect((await page.request.get((await paper.getAttribute("href"))!)).status()).toBe(200);

    const html = await page.content();
    const schemas = jsonLd(html) as Array<Record<string, unknown>>;
    const breadcrumb = schemas.find(schema => schema["@type"] === "BreadcrumbList");
    expect(breadcrumb?.itemListElement).toEqual([
      expect.objectContaining({ position: 1, name: "ホーム" }),
      expect.objectContaining({ position: 2, item: "https://www.kakomon-ai.jp/e-learning/exams" }),
      expect.objectContaining({ position: 3, name: "第一種衛生管理者", item: `https://www.kakomon-ai.jp${FIRST_HUB}` }),
    ]);
  });

  test("measurement and consultant paper links stay within each qualification", async ({ page }) => {
    const seen = new Set<string>();
    for (const [slug, prefix, excludedSubject] of [
      ["sagyo-kankyo-sokuteishi", "emkohyo-", null],
      ["rodo-anzen-consultant", "cskohyo-", "労働衛生一般"],
      ["rodo-eisei-consultant", "cskohyo-", "産業安全一般"],
    ] as const) {
      await page.goto(`/e-learning/exams/qualifications/${slug}`);
      const papers = page.getByRole("region", { name: "科目・公表回を選ぶ" });
      const hrefs = await papers.getByRole("link").evaluateAll(links => links.map(link => (link as HTMLAnchorElement).pathname));
      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) {
        expect(href).toMatch(new RegExp(`^/e-learning/exams/${prefix}`));
        expect(seen.has(href)).toBe(false);
        seen.add(href);
      }
      if (excludedSubject) await expect(papers.getByRole("heading", { name: excludedSubject, exact: true })).toHaveCount(0);
    }
  });

  test("legacy filters redirect to canonical hubs and invalid filters recover cleanly", async ({ request }) => {
    const legacy = await request.get(
      "/e-learning/exams?group=lckohyo&subject=%E7%AC%AC%E4%B8%80%E7%A8%AE%E8%A1%9B%E7%94%9F%E7%AE%A1%E7%90%86%E8%80%85",
      { maxRedirects: 0 },
    );
    expect(legacy.status()).toBe(308);
    const location = new URL(legacy.headers().location, "http://localhost");
    expect(location.pathname).toBe(FIRST_HUB);
    expect(location.searchParams.get("subject")).toBe("第一種衛生管理者");

    const invalid = await request.get("/e-learning/exams?group=unknown&subject=unknown", {
      maxRedirects: 0,
    });
    expect(invalid.status()).toBe(308);
    expect(invalid.headers().location).toBe("/e-learning/exams");

    const nonHub = await request.get(
      "/e-learning/exams?group=lckohyo&subject=%E6%BD%9C%E6%B0%B4%E5%A3%AB",
    );
    expect(nonHub.status()).toBe(200);
    const html = await nonHub.text();
    expect(html).toMatch(/<meta[^>]+name="robots"[^>]+noindex/);
    expect(html).toContain(
      'rel="canonical" href="https://www.kakomon-ai.jp/e-learning/exams"',
    );
  });

  test("unknown qualification slug is a real 404", async ({ request }) => {
    const response = await request.get("/e-learning/exams/qualifications/not-a-real-qualification");
    expect(response.status()).toBe(404);
  });
});
