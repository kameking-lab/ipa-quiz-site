import { expect, test } from "./helpers/fixtures";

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

test("IPA index fallback is not described as a PDF", async ({ request }) => {
  const response = await request.get("/q/ip/2019-autumn/am/q52");
  expect(response.ok()).toBe(true);
  const html = await response.text();
  const renderedText = html.replace(/<!--[\s\S]*?-->/g, "");
  const ipaIndex = renderedText.match(/<a\b[^>]*href="https:\/\/www\.ipa\.go\.jp\/shiken\/mondai-kaiotu\/"[^>]*>([\s\S]*?)<\/a>/g) ?? [];
  expect(ipaIndex.join("\n")).toContain(">IPA公式の過去問一覧");
  expect(ipaIndex.join("\n")).not.toContain("PDF");
});
