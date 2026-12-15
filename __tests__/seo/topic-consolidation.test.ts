import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { middleware } from "@/middleware";
import { ALL_QUESTIONS } from "@/data/questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { buildTopicRedirects } from "@/lib/seo/build-topic-redirects";
import { topicRedirectForPath } from "@/lib/seo/topic-destinations";
import groups from "@/lib/seo/topic-redirects.generated.json";
import { editionExamDates, sessionAnswerSource } from "@/lib/seo/edition-facts";
import { topicEvidence } from "@/lib/seo/topic-evidence";
import { getAllTopics } from "@/lib/seo/topics";
import { renderTopicsSitemapXml } from "@/lib/seo/sitemap-xml";
import { SITE_BASE_URL } from "@/lib/seo/config";

describe("topic consolidation", () => {
  it.each([
    `/kounin/topic/${encodeURIComponent("英語")}`,
    `/topics/${encodeURIComponent("対話文")}`,
  ])("keeps the existing HTTP 301 from %s to the kounin landing page", (path) => {
    const response = middleware(new NextRequest(`https://example.com${path}?from=bookmark`));
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe("https://example.com/kounin?from=bookmark");
  });

  it("keeps published aliases and routes new aliases directly to a retained category", () => {
    const pool = [{ ...ALL_QUESTIONS[0], exam: "sm" as const, category: "管理", topicTags: ["新しい分野", "旧分野"] }];
    const category = `/sm/topic/${encodeURIComponent("管理")}`;
    const published = { [category]: ["topics/廃止分野"], "/nw": ["topics/旧分野"] };

    expect(buildTopicRedirects(pool, published)).toEqual({
      [category]: ["topics/廃止分野", "topics/新しい分野"],
      "/nw": ["topics/旧分野"],
    });
  });

  it("keeps published topic redirects when newly tagged questions change their membership", () => {
    const q = { ...ALL_QUESTIONS[0], exam: "sm" as const, category: "システム戦略",
      topicTags: ["バランススコアカード", "KPI"] };
    const published = { "/ap/2023-autumn": ["topics/バランススコアカード"] };

    expect(buildTopicRedirects([q], published)).toMatchObject(published);
    expect(buildTopicRedirects([q], {})).not.toHaveProperty(["/ap/2023-autumn"]);
  });

  it.each([
    ["/sa/topic/データモデリング", "/sa/2017-autumn"],
    ["/sa/topic/オブジェクト指向", "/sa/2019-autumn"],
    ["/sa/topic/ソフトウェアテスト", "/sa/2019-autumn"],
    ["/sa/topic/エンタープライズアーキテクチャ", "/sa/2016-autumn"],
    ["/topics/プロジェクト管理", "/ap/2021-autumn"],
    ["/topics/モジュール設計", "/ap/2021-autumn"],
    ["/topics/ソフトウェア開発", "/nw/2014-autumn"],
    ["/topics/レビュー", "/topics"],
    ["/topics/ストレージ", "/topics"],
    ["/topics/ソフトウェア保守", `/ip/topic/${encodeURIComponent("マネジメント")}`],
    ["/topics/公開鍵基盤", `/ip/topic/${encodeURIComponent("テクノロジ")}`],
  ])("retains the published redirect from %s", (source, destination) => {
    const response = middleware(new NextRequest("https://example.org" + source));
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe("https://example.org" + destination);
  });

  it("keeps the edge redirect list in sync with the entire published corpus", () => {
    expect(buildTopicRedirects(ALL_QUESTIONS.filter(isPracticeReadyQuestion), groups)).toEqual(groups);
    expect(Object.keys(groups).filter(path => topicRedirectForPath(path))).toEqual([]);
  });

  it("retains existing sources and keeps their destinations out of new redirects", () => {
    const q = { ...ALL_QUESTIONS[0], topicTags: ["MTTR", "MTBF", "信頼性"] };
    const previous = { "/topics/MTTR": ["topics/平均修復時間"], "/sc/2011-spring": ["topics/MTBF"] };
    const generated = buildTopicRedirects([q], previous);
    expect(generated["/topics/MTTR"]).toContain("topics/平均修復時間");
    expect(generated["/sc/2011-spring"]).toContain("topics/MTBF");
    expect(Object.values(generated).flat()).not.toContain("topics/MTTR");
    expect(Object.values(generated).flat()).toContain("topics/信頼性");
    expect(topicRedirectForPath("/topics/MTBF")).toBe("/sc/2011-spring");
  });

  it("sends double-encoded and trailing-slash variants directly to the retained topic", () => {
    const slug = encodeURIComponent("第32回");
    const destination = topicRedirectForPath("/topics/" + slug);
    expect(destination).toBeTruthy();
    for (const path of ["/topics/" + encodeURIComponent(slug), "/topics/" + slug + "/"]) {
      const response = middleware(new NextRequest("https://example.org" + path + "?from=archive"));
      expect(response.status).toBe(301);
      expect(response.headers.get("location")).toBe("https://example.org" + destination + "?from=archive");
    }
  });

  it("returns an HTTP 301 before rendering and preserves query parameters", () => {
    expect(topicRedirectForPath("/topics/topic/" + encodeURIComponent("第32回"))).toBeUndefined();
    for (const path of ["/topics/" + encodeURIComponent("第32回"), "/topics/" + encodeURIComponent("労働経済の分析")]) {
      const response = middleware(new NextRequest("https://example.com" + path + "?from=bookmark"));
      expect(response.status).toBe(301);
      expect(response.headers.get("location")).toBe("https://example.com" + topicRedirectForPath(path) + "?from=bookmark");
    }
  });

  it("sends a double-encoded topic directly to its final destination", () => {
    const canonical = "/topics/" + encodeURIComponent("第32回");
    const destination = topicRedirectForPath(canonical);
    expect(destination).toBeDefined();
    const request = new NextRequest("https://example.com/topics/" + encodeURIComponent(encodeURIComponent("第32回")) + "?from=bookmark");
    const response = middleware(request);
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe("https://example.com" + destination + "?from=bookmark");
  });

  it("lists every retained cross-exam topic exactly once", () => {
    const paths = [...renderTopicsSitemapXml().matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(SITE_BASE_URL, ""));
    expect(paths).toEqual(getAllTopics().map(t => "/topics/" + encodeURIComponent(t.slug)));
    expect(paths.some(path => topicRedirectForPath(path))).toBe(false);
  });

  it("counts a visible subject just once per explanation and keeps private text out of the summary", () => {
    const q = { ...ALL_QUESTIONS[0], question: "証券の金利", category: "金融", topicTags: ["金利", "金利"],
      explanation: "金利についての解説。非公開の解答文。" };
    const evidence = topicEvidence([q, { ...q, id: "another" }], "金融");
    expect(evidence).toEqual({ mentions: "金利（2問）", related: ["金利"] });
    expect(topicEvidence([q], "金融").mentions).toBe("");
  });

  it("shows only recorded dates and a common official answer source for the whole session", () => {
    const q = { ...ALL_QUESTIONS[0], sourceArchiveUrl: undefined, sourceAnswerArchiveUrl: undefined,
      sourcePdfUrl: "https://example.org/questions.pdf", sourceAnswerUrl: "https://example.org/answers.pdf", examDate: "2025-06-01" };
    expect(editionExamDates([q, q])).toBe("2025-06-01");
    expect(sessionAnswerSource([q, q])?.href).toBe(q.sourceAnswerUrl);
    expect(sessionAnswerSource([q, { ...q, sourceAnswerUrl: undefined }])).toBeUndefined();
    expect(sessionAnswerSource([q, { ...q, sourceAnswerUrl: "https://example.org/other.pdf" }])).toBeUndefined();
    expect(sessionAnswerSource([{ ...q, sourceAnswerKind: "intent" }])).toBeUndefined();
  });
});
