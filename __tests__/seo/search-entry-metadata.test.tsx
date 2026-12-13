import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import ExamTopPage, { generateMetadata } from "@/app/[exam]/page";
import { metadata as denken1 } from "@/app/denken1/page";
import { metadata as denken2 } from "@/app/denken2/page";
import { metadata as denken3 } from "@/app/denken3/page";
import { metadata as ipa } from "@/app/ipa/page";
import BlogArticlePage from "@/app/blog/[slug]/page";
import { ALL_QUESTIONS } from "@/data/questions";
import { getAllBlogPosts } from "@/data/blog";
import { JsonLd } from "@/components/seo/JsonLd";
import { getExamQuestionCount } from "@/lib/constants/exam-question-counts";
import { examSearchMetadata } from "@/lib/seo/exam-search-metadata";
import { getAvailableExams, getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";
import { questionPagePath } from "@/lib/seo/question-url";
import { getQuestionCanonicalRepresentative } from "@/lib/seo/question-canonical";
import { questionSnippet, questionTitle } from "@/lib/seo/question-meta";

const entries = ["kankoji2", "nw", "sa", "ap", "kikai-hozen", "kai-toku2", "tsushin2", "sc", "st"] as const;

describe("search entry metadata", () => {
  it("keeps the rendered titles and snippets distinct across all qualification entries", async () => {
    const dedicated = new Map([["denken1", denken1], ["denken2", denken2], ["denken3", denken3]]);
    const metadata = await Promise.all(getAvailableExams().map(exam =>
      dedicated.get(exam) ?? generateMetadata({ params: Promise.resolve({ exam }) })));
    metadata.push(ipa);
    for (const entry of metadata) expect(entry.description).not.toMatch(/無料.{0,3}回数制限な|個別問題の閲覧は無料/);
    const titles = metadata.map(entry => {
      const title = entry.title;
      if (!title || typeof title !== "object" || !("absolute" in title)) throw new Error("Missing absolute entry title");
      return title.absolute;
    });
    expect(new Set(titles).size).toBe(titles.length);
    expect(titles.filter(title => title.length > 35)).toEqual([]);
    expect(new Set(metadata.map(entry => entry.description)).size).toBe(metadata.length);
    expect(metadata.filter(entry => !entry.description || entry.description.length < 80 || entry.description.length > 110)
      .map(entry => entry.alternates?.canonical)).toEqual([]);
    for (const [exam, grade] of [["kuukiatsu-kumitate1", "1級"], ["kuukiatsu-kumitate2", "2級"]] as const) {
      const title = examSearchMetadata(exam, getQuestionsByExamStrict(exam).length).title;
      expect(title).toContain(`空気圧装置組立て技能士 ${grade}`);
      expect(title).not.toContain("シーケンス");
    }
  });

  it.each(entries)("%s advertises its usable count, free explanations and year browsing", async exam => {
    const count = getQuestionsByExamStrict(exam).length;
    const metadata = await generateMetadata({ params: Promise.resolve({ exam }) });
    expect(metadata.openGraph?.title).toContain(`${count.toLocaleString("ja-JP")}問`);
    expect(metadata.openGraph?.title).toContain("解説");
    expect(String(metadata.openGraph?.title).length).toBeLessThanOrEqual(35);
    expect(metadata.description).toContain("年度別・分野別");
    expect(metadata.description).toContain("無料");
    expect(metadata.description?.length).toBeGreaterThanOrEqual(80);
    expect(metadata.description?.length).toBeLessThanOrEqual(110);
    expect(metadata.title).toEqual({ absolute: metadata.openGraph?.title });
    expect(metadata.openGraph?.description).toBe(metadata.description);
    expect(metadata.twitter?.description).toBe(metadata.description);
    expect(metadata.alternates?.canonical).toBe(`/${exam}`);
  });

  it.each(["shika-ishi", "chosashi", "sharoushi"] as const)("preserves the existing partial coverage detail for %s", exam => {
    const count = getQuestionsByExamStrict(exam).length;
    const metadata = examSearchMetadata(exam, count);
    expect(metadata.description).toContain("収録");
    expect(metadata.description.length).toBeLessThanOrEqual(110);
    expect(metadata.title).not.toContain(`全${count.toLocaleString("ja-JP")}問`);
    expect(metadata.description).toContain("無料");
  });

  it.each([["rinsho-kensagishi", 999], ["shinryo-hoshasengishi", 995]] as const)("describes the expanded public corpus for %s", (exam, count) => {
    const questions = getQuestionsByExamStrict(exam);
    expect(questions).toHaveLength(count);
    const yearCount = new Set(questions.map(question => question.year)).size;
    const metadata = examSearchMetadata(exam, count);
    expect(metadata.title).toContain(`${count.toLocaleString("ja-JP")}問`);
    expect(metadata.description).toContain(yearCount + "年分");
    expect(metadata.description).toContain("無料");
  });

  it.each([
    ["ap", "応用情報技術者（AP）", "2025-autumn", "令和7年度 秋期"],
    ["kankoji2", "2級管工事施工管理技士", "2026-late", "令和8年度 後期"],
    ["eiken1", "英検1級", "2026-round2", "2026年度 第2回"],
  ] as const)("shows the latest playable edition and question count on /%s", async (exam, name, key, edition) => {
    const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam }) }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    expect(doc.querySelector("h1")?.textContent).toContain(name);
    expect(doc.querySelector('[aria-current="page"]')?.textContent).toContain(name);
    const hero = doc.querySelector('[data-auto-ad-keep-clear="exam-hero"]')?.textContent;
    expect(hero).toContain(edition);
    expect(hero).toContain(getQuestionsByExamStrict(exam).length.toLocaleString("ja-JP") + "問");
    expect(hero).toContain("解説");
    expect(doc.querySelector('header a[href^="/quiz?"]')).not.toBeNull();
    expect(doc.querySelector("#years a")?.getAttribute("href")).toBe(`/${exam}/${key}`);
  });

  it.each([
    [6, "C0～C3", "エ"],
    [14, "〔定義〕", "ア"],
  ])("keeps AU 2025 autumn morning I Q%i playable under the shared SC canonical", (number, restoredText, answer) => {
    const idSuffix = "-2025a-am1-q" + number;
    const auQuestion = getQuestionsByExamStrict("au").find(q => q.id === "au" + idSuffix);
    const scQuestion = getQuestionsByExamStrict("sc").find(q => q.id === "sc" + idSuffix);
    expect(auQuestion?.question).toContain(restoredText);
    expect(auQuestion?.answer).toBe(answer);
    expect(scQuestion).toBeDefined();
    expect(getQuestionCanonicalRepresentative([auQuestion!, scQuestion!], auQuestion!)).toBe(scQuestion);
  });

  it("keeps titles and snippets distinct on canonical question pages", () => {
    const allTitles = ALL_QUESTIONS.map(questionTitle);
    expect(new Set(allTitles).size).toBe(ALL_QUESTIONS.length);
    const snippets = new Map<string, string>();
    const collisions: string[] = [];
    const outliers: string[] = [];
    for (const q of getSitemapQuestions()) {
      const path = questionPagePath(q);
      const title = questionTitle(q);
      const description = questionSnippet(q);
      const previousSnippet = snippets.get(description);
      if (previousSnippet && previousSnippet !== path) collisions.push(previousSnippet + " / " + path);
      snippets.set(description, path);
      if (!description || Array.from(description).length > 158 || !title.includes("｜答えと解説｜")) {
        outliers.push(path + " (" + title.length + " title, " + description.length + " description)");
      }
    }
    expect(collisions).toEqual([]);
    expect(outliers).toEqual([]);
  });
});

describe("article end practice card", () => {
  it("renders exactly one counted end card for each qualification article and keeps the opening practice link", async () => {
    for (const post of getAllBlogPosts().filter(post => post.exam)) {
      const html = renderToStaticMarkup(await BlogArticlePage({ params: Promise.resolve({ slug: post.slug }) }));
      const document = new DOMParser().parseFromString(html, "text/html");
      const cards = [...document.querySelectorAll("main > section")].filter(section => section.querySelector('a[href="/billing"]'));
      expect(cards, post.slug).toHaveLength(1);
      expect(cards[0].textContent, post.slug).toContain("問題・解説は全資格共通で1日10問まで無料");
      const cta = cards[0].querySelector("a[aria-label]");
      expect(cta, post.slug).not.toBeNull();
      const body = document.querySelector("#article-body");
      expect(body, post.slug).not.toBeNull();
      expect(body!.compareDocumentPosition(cards[0]) & Node.DOCUMENT_POSITION_FOLLOWING, post.slug).toBeTruthy();
      if (post.practicePlacement === "none") {
        expect(cta?.getAttribute("href"), post.slug).toBe(`/${post.exam}`);
      } else {
        const label = `この資格の過去問を解く（全${getExamQuestionCount(post.exam!).toLocaleString("ja-JP")}問）`;
        expect(cta?.textContent, post.slug).toContain(label);
        expect(cta?.getAttribute("aria-label"), post.slug).toContain(label);
        expect(cta?.getAttribute("href"), post.slug).toBe(`/quiz?mode=random&exam=${post.exam}`);
      }
      const opening = document.querySelector('header a[href="#article-practice"]');
      if (opening && post.practicePlacement === "after-body") expect(opening.textContent).toBe("本文のあとに1問解く");
    }
  }, 120_000);
});

it("serializes script-like question and FAQ text into parseable JSON-LD without ending the script", () => {
  const data = { "@context": "https://schema.org", "@type": "Question", name: '比較 x < 5 </script><script>alert("test")</script>', acceptedAnswer: { "@type": "Answer", text: "解説" } };
  const html = renderToStaticMarkup(<JsonLd data={data} />);
  const document = new DOMParser().parseFromString(html, "text/html");
  expect(document.querySelectorAll("script")).toHaveLength(1);
  expect(JSON.parse(document.querySelector("script")!.textContent!)).toEqual(data);
});
