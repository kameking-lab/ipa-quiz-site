import { describe, expect, it } from "vitest";
import CategoryPage, { generateMetadata as categoryMetadata } from "@/app/[exam]/topic/[topicSlug]/page";
import { generateMetadata as searchMetadata } from "@/app/search/page";
import { generateMetadata as modeMetadata } from "@/app/modes/topic/page";
import { getAvailableExams, getQuestionsByExamStrict, groupByCategory } from "@/lib/seo/exam-meta";
import { renderExamsSitemapXml, renderMainSitemapXml } from "@/lib/seo/sitemap-xml";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import { SITE_BASE_URL } from "@/lib/seo/config";

describe("ADK collection search boundaries", () => {
  it("advertises exactly the category pages retained by the redirect inventory", async () => {
    const sitemap = new Set([...renderExamsSitemapXml().matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]));
    for (const exam of getAvailableExams()) {
      for (const { category, count } of groupByCategory(getQuestionsByExamStrict(exam))) {
        const path = `/${exam}/topic/${encodeURIComponent(category)}`;
        const destination = mergedTopic(exam, category);
        expect(sitemap.has(SITE_BASE_URL + path), path).toBe(!destination);
        if (count < 4) expect(destination, path).toBeTruthy();
      }
    }
  });

  it("renders retained categories, supplies the final canonical for merged ones and rejects unknown slugs", async () => {
    const exam = "fe";
    const categories = groupByCategory(getQuestionsByExamStrict(exam));
    const kept = categories.find(c => !mergedTopic(exam, c.category))!.category;
    const merged = categories.find(c => mergedTopic(exam, c.category))!.category;
    for (const category of [kept, merged]) {
      const params = Promise.resolve({ exam, topicSlug: category });
      const metadata = await categoryMetadata({ params });
      const dest = mergedTopic(exam, category);
      expect(metadata.alternates?.canonical).toBe(dest ?? `/${exam}/topic/${encodeURIComponent(category)}`);
      expect(metadata.robots).toEqual({ index: !dest, follow: true });
      if (!dest) await expect(CategoryPage({ params })).resolves.toBeTruthy();
    }
    for (const params of [
      { exam: "not-an-exam", topicSlug: kept },
      { exam, topicSlug: "存在しない分野" },
      { exam, topicSlug: "%zz" },
    ]) {
      await expect(CategoryPage({ params: Promise.resolve(params) })).rejects.toThrow();
    }
  });

  it("keeps empty and parameterized search and mode pages crawlable with noindex", async () => {
    for (const params of [{}, { q: "TLS" }, { q: ["TLS", "DNS"] }]) {
      expect((await searchMetadata({ searchParams: Promise.resolve(params) })).robots)
        .toEqual({ index: false, follow: true });
    }
    for (const params of [{}, { exam: "fe" }, { exam: "fp3", session: "gakka" }]) {
      expect((await modeMetadata({ searchParams: Promise.resolve(params) })).robots)
        .toEqual({ index: false, follow: true });
    }
    const sitemap = renderMainSitemapXml();
    expect(sitemap).not.toContain(`<loc>${SITE_BASE_URL}/search</loc>`);
    expect(sitemap).not.toContain(`<loc>${SITE_BASE_URL}/modes/topic</loc>`);
  });
});
