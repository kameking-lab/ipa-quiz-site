import { describe, expect, it } from "vitest";

import TopicHubPage, { generateMetadata, generateStaticParams } from "@/app/topics/[slug]/page";
import groups from "@/lib/seo/topic-redirects.generated.json";
import { topicRedirectForPath } from "@/lib/seo/topic-destinations";
import { getAllTopics, getQuestionsByTopic } from "@/lib/seo/topics";

// The index and sitemap link only to retained slugs. They render on first access.
describe("/topics/[slug] resolves every linked topic and nothing else", () => {
  it("prerenders nothing at build time", async () => {
    expect(await generateStaticParams()).toEqual([]);
  });

  it("every topic the /topics index links resolves (metadata and page)", async () => {
    const unresolved: string[] = [];
    for (const t of getAllTopics()) {
      const params = Promise.resolve({ slug: t.slug });
      const metadata = await generateMetadata({ params });
      if (metadata.alternates?.canonical !== `/topics/${encodeURIComponent(t.slug)}`) unresolved.push(t.slug);
    }
    expect(unresolved).toEqual([]);
    // 実ページも描画できること（代表として先頭とロングテール末尾）
    const all = getAllTopics();
    for (const t of [all[0]!, all[all.length - 1]!]) {
      await expect(TopicHubPage({ params: Promise.resolve({ slug: t.slug }) })).resolves.toBeTruthy();
    }
  });

  it("resolves a retired slug containing a literal percent sign without double decoding", () => {
    const [destination, sources] = Object.entries(groups).find(([, sources]) =>
      sources.some(key => key.startsWith("topics/") && key.includes("%")))!;
    const key = sources.find(key => key.startsWith("topics/") && key.includes("%"))!;
    const path = "/topics/" + encodeURIComponent(key.slice("topics/".length));
    expect(path).toContain("%25");
    expect(topicRedirectForPath(path)).toBe(destination);
    expect(topicRedirectForPath("/topics/%zz")).toBeUndefined();
  });

  it("returns 404 for unknown, alias and malformed slugs", async () => {
    const spaced = getAllTopics().find((t) => t.slug.includes("-") && !t.tag.includes("-"));
    const bad = ["存在しないトピック名-xyz", "%zz", ...(spaced ? [spaced.tag] : [])];
    for (const slug of bad) {
      await expect(TopicHubPage({ params: Promise.resolve({ slug }) }), slug).rejects.toThrow();
      const metadata = await generateMetadata({ params: Promise.resolve({ slug }) });
      expect(metadata.robots, slug).toEqual({ index: false });
    }
  });
});

/**
 * getQuestionsByTopic() は内部キャッシュ TOPIC_TO_QUESTIONS の配列を返すが、
 * /topics/[slug] ページが返り値に対して直接 .sort() を呼んでいる。参照をそのまま
 * 返すと破壊的操作が共有キャッシュを汚染し、長寿命サーバでリクエストを跨いで
 * トピックの問題順序が破壊される。getter はコピーを返してキャッシュを不変に保つ。
 */
describe("getQuestionsByTopic returns an isolated copy", () => {
  it("caller mutation does not corrupt the shared cache", () => {
    const tag = getAllTopics()[0].tag;
    const first = getQuestionsByTopic(tag);
    expect(first.length).toBeGreaterThan(1);
    const snapshot = first.map((q) => q.id);

    // 呼び出し側がインプレースで配列を破壊（/topics/[slug] の .sort() を模す）
    first.reverse();

    const second = getQuestionsByTopic(tag);
    expect(second.map((q) => q.id)).toEqual(snapshot);
  });
});
