import { expect, test } from "./helpers/fixtures";
import { KISHO_STUDY_QUESTIONS } from "../../lib/kisho-study";

function robotsContent(html: string): string {
  return html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']+)["']/i)?.[1]?.toLowerCase() ?? "";
}

test("search and topic navigation stay noindex,follow with and without filters", async ({ request }) => {
  // ADK keeps navigation-only pages out of search, including empty forms.
  for (const path of ["/search", "/search?q=SQL&exam=ap", "/modes/topic", "/modes/topic?exam=ap"]) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    const directives = robotsContent(await response.text()).split(/\s*,\s*/);
    expect(directives, path).toContain("noindex");
    expect(directives, path).toContain("follow");
    expect(directives, path).not.toContain("nofollow");
  }
});

test("interactive quiz shells have an H1 and stream mode stays out of the index", async ({ request, page }) => {
  const quizPath = "/quiz?mode=random&exam=st&session=am2&limit=1";
  const quiz = await request.get(quizPath);
  expect(quiz.ok()).toBe(true);
  expect(await quiz.text()).toMatch(/<h1[^>]*>\s*過去問演習\s*<\/h1>/);
  await page.goto(quizPath);
  await expect(page.locator("h1")).toHaveText("ITストラテジスト試験 ランダム過去問演習");

  const stream = await page.goto("/quiz/stream?exam=st&session=am2");
  expect(stream?.ok()).toBe(true);
  await expect(page.locator("h1")).toHaveText("ITストラテジスト試験 ストリーム過去問演習");
  const streamHtml = await stream!.text();
  expect(robotsContent(streamHtml)).toContain("noindex");
});

test("noindex stream player is omitted from the XML sitemap", async ({ request }) => {
  const sitemap = await request.get("/sitemap/main.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain("/quiz/stream");
});

test("the legacy question sitemap serves XML without a redirect", async ({ request }) => {
  const sitemap = await request.get("/sitemap/questions/0.xml", { maxRedirects: 0 });
  expect(sitemap.status()).toBe(200);
  expect(sitemap.headers()["location"]).toBeUndefined();
  expect(sitemap.headers()["content-type"]).toMatch(/^application\/xml/);
  const xml = await sitemap.text();
  expect(xml).toContain("<urlset ");
  expect(xml.match(/<url>/g)).toHaveLength(10_000);
  expect(xml).not.toContain("<sitemapindex");
});

test("every indexed Kisho practical URL serves its own question and search metadata", async ({ request, page }) => {
  const practical = new Map(KISHO_STUDY_QUESTIONS
    .filter(({ raw }) => raw.type === "descriptive" && (raw.session === "pm1" || raw.session === "pm2") &&
      raw.publicAllowed !== false && raw.needsReview !== true)
    .map(({ raw }) => [`/kisho/study/${raw.id}`, raw]));
  const sitemap = await request.get("/sitemap/exams.xml", { maxRedirects: 0 });
  expect(sitemap.status()).toBe(200);
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => new URL(url))
    .filter(url => url.pathname.startsWith("/kisho/study/"));
  expect(urls).toHaveLength(practical.size);
  expect(urls.map(url => url.pathname).sort()).toEqual([...practical.keys()].sort());

  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const noIndex = /\b(?:noindex|none)\b/i;
  for (const url of urls) {
    const response = await request.get(url.pathname, { maxRedirects: 0 });
    expect(response.status(), url.pathname).toBe(200);
    expect(response.headers()["x-robots-tag"] ?? "", url.pathname).not.toMatch(noIndex);
    const metadata = await page.evaluate(html => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const question = doc.querySelector("section[data-question-id]");
      return {
        id: question?.getAttribute("data-question-id"),
        body: question?.querySelector(":scope > p")?.textContent,
        canonical: [...doc.querySelectorAll('link[rel="canonical"]')].map(link => link.getAttribute("href")),
        title: doc.querySelector("title")?.textContent ?? "",
        description: doc.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
        robots: [...doc.querySelectorAll("meta[name][content]")]
          .filter(meta => /^(?:robots|googlebot(?:-news)?|bingbot)$/i.test(meta.getAttribute("name") ?? ""))
          .map(meta => meta.getAttribute("content")).join(", "),
      };
    }, await response.text());
    const question = practical.get(url.pathname)!;
    expect(metadata.id, url.pathname).toBe(question.id);
    expect(metadata.body, url.pathname).toBe(question.question.replace(/\r\n?/g, "\n"));
    expect(metadata.canonical, url.pathname).toEqual([url.href]);
    expect(metadata.title, url.pathname).toContain(`問${question.qNumber}`);
    expect(metadata.description, url.pathname).toContain(`問${question.qNumber}`);
    expect(metadata.robots, url.pathname).not.toMatch(noIndex);
    titles.add(metadata.title);
    descriptions.add(metadata.description);
  }
  expect(titles.size).toBe(practical.size);
  expect(descriptions.size).toBe(practical.size);
});

test("Kisho practical reader changes question URLs and restores drafts on return", async ({ page }) => {
  const q5 = "/kisho/study/kisho-65-pm1-q05";
  const q6 = "/kisho/study/kisho-65-pm1-q06";
  await page.goto(q5);
  const question = page.getByRole("region", { name: "選択中の原問" });
  await expect(question).toHaveAttribute("data-question-id", "kisho-65-pm1-q05");
  await question.getByRole("textbox").first().fill("試答：992 hPa");
  await question.getByRole("checkbox").first().check();
  await question.getByRole("link", { name: "次の問" }).click();
  await expect(page).toHaveURL(new RegExp(`${q6}$`));
  await expect(page).toHaveTitle(/第65回 実技1 問6/);
  await expect(question).toHaveAttribute("data-question-id", "kisho-65-pm1-q06");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${q6}$`));
  await page.reload();
  await expect(question).toHaveAttribute("data-question-id", "kisho-65-pm1-q06");
  await question.getByRole("link", { name: "前の問" }).click();
  await expect(page).toHaveURL(new RegExp(`${q5}$`));
  await expect(question.getByRole("textbox").first()).toHaveValue("試答：992 hPa");
  await expect(question.getByRole("checkbox").first()).toBeChecked();

  await page.getByRole("link", { name: "第65回 実技1 問6", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${q6}$`));
  await expect(question).toHaveAttribute("data-question-id", "kisho-65-pm1-q06");
});

test("IPA index fallback is not described as a PDF", async ({ request }) => {
  const response = await request.get("/q/ip/2019-autumn/am/q52");
  expect(response.ok()).toBe(true);
  const html = await response.text();
  const renderedText = html.replace(/<!--[\s\S]*?-->/g, "");
  const ipaIndex = renderedText.match(/<a\b[^>]*href="https:\/\/www\.ipa\.go\.jp\/shiken\/mondai-kaiotu\/"[^>]*>([\s\S]*?)<\/a>/g) ?? [];
  expect(ipaIndex.join("\n")).toContain(">IPA公式の過去問一覧");
  expect(ipaIndex.join("\n")).not.toContain("PDF");
});
