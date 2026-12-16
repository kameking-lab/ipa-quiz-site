import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { fireEvent, render, screen } from "@testing-library/react";
import ExamTopPage, { generateMetadata } from "@/app/[exam]/page";
import ExamYearPage from "@/app/[exam]/[yearSeason]/page";
import Fp1AppliedIndex from "@/app/fp1/applied/page";
import YearModePage from "@/app/modes/year/page";
import Denken1Page, { metadata as denken1 } from "@/app/denken1/page";
import Denken2Page, { metadata as denken2 } from "@/app/denken2/page";
import Denken2SecondaryPage from "@/app/denken2/secondary/page";
import Denken3Page, { metadata as denken3 } from "@/app/denken3/page";
import { metadata as ipa } from "@/app/ipa/page";
import BlogArticlePage from "@/app/blog/[slug]/page";
import MockExamPage from "@/app/mock-exam/page";
import { ALL_QUESTIONS } from "@/data/questions";
import { getAllBlogPosts } from "@/data/blog";
import { JsonLd } from "@/components/seo/JsonLd";
import { ExamStudyGuideLink } from "@/components/exam/ExamStudyGuideLink";
import { flushActivity } from "@/lib/analytics/activity-client";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { getExamQuestionCount } from "@/lib/constants/exam-question-counts";
import * as analytics from "@/lib/posthog";
import { examSearchMetadata } from "@/lib/seo/exam-search-metadata";
import * as examMeta from "@/lib/seo/exam-meta";
import { getAvailableExams, getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";
import { questionPagePath } from "@/lib/seo/question-url";
import { getQuestionCanonicalRepresentative } from "@/lib/seo/question-canonical";
import { questionSnippet, questionTitle } from "@/lib/seo/question-meta";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import { FP1_APPLIED_EDITIONS } from "@/lib/fp1/applied";
import { examCoverageYears } from "@/lib/seo/exam-year-coverage";
import { SECONDARY_QUESTIONS, secondaryQuestionPath } from "@/lib/denken2/secondary";

const entries = ["fp3", "kankoji2", "nw", "sa", "ap", "kikai-hozen", "kai-toku2", "tsushin2", "sc", "st"] as const;
const studyGuideExams = ["ap", "sc", "nw", "fp3", "kankoji2"] as const;

describe("search entry metadata", () => {
  it.each([
    ["ip", "ITパスポート", "ストラテジ系35問", "www.ipa.go.jp"],
    ["takken", "宅建", "宅建業法20問", "www.retio.or.jp"],
    ["kikenbutsu-otsu4", "危険物乙4", "法令15問", "www.shoubo-shiken.or.jp"],
    ["fe", "基本情報技術者", "科目Aが20問", "www.ipa.go.jp"],
    ["denko2", "第二種電気工事士", "配線図20問", "www.shiken.or.jp"],
  ] as const)("links the exam overview and three review areas from /%s", async (exam, name, scoring, officialHost) => {
    const metadata = await generateMetadata({ params: Promise.resolve({ exam }) });
    expect(metadata.openGraph?.title).toContain(name);
    expect(metadata.alternates?.canonical).toBe(`/${exam}`);
    const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam }) }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const guide = doc.querySelector('[aria-labelledby="exam-guide-heading"]');
    expect(guide?.textContent).toContain(scoring);
    expect(guide?.querySelector(`a[href^="https://${officialHost}/"]`)).not.toBeNull();
    const links = [...(guide?.querySelectorAll<HTMLAnchorElement>('a[href*="/topic/"], a[href^="/quiz?"]') ?? [])];
    expect(links).toHaveLength(3);
    for (const link of links) {
      const url = new URL(link.getAttribute("href")!, "https://kakomon-ai.jp");
      const isPractice = url.pathname === "/quiz";
      const category = isPractice ? url.searchParams.get("category")! : decodeURIComponent(url.pathname.split("/").at(-1)!);
      const count = getQuestionsByExamStrict(exam).filter(q => q.category === category).length;
      expect(count).toBeGreaterThan(0);
      expect(link.textContent).toContain(`${count.toLocaleString("ja-JP")}問`);
      expect(isPractice).toBe(Boolean(mergedTopic(exam, category)));
      if (isPractice) expect(url.searchParams.get("exam")).toBe(exam);
    }
  });

  it("distinguishes the FE CBT questions from the legacy morning and afternoon papers", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ exam: "fe" }) });
    expect(metadata.openGraph?.title).toContain("科目A・B、旧午前・午後");
    expect(metadata.openGraph?.title).toContain("1,956問");
    expect(metadata.description).toContain("科目A・Bの公開問題104問と旧午前・午後1,852問");
  });

  it("keeps the rendered titles and snippets distinct across all qualification entries", async () => {
    const dedicated = new Map([["denken1", denken1], ["denken2", denken2], ["denken3", denken3]]);
    const metadata = await Promise.all(getAvailableExams().map(exam =>
      dedicated.get(exam) ?? generateMetadata({ params: Promise.resolve({ exam }) })));
    metadata.push(ipa);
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

  it.each([
    ["ap", "応用情報技術者", "科目A", "#years"],
    ["sc", "情報処理安全確保支援士", "旧情報セキュリティスペシャリスト", "/quiz?mode=random&exam=sc&session=am2"],
    ["nw", "ネットワークスペシャリスト", "午後I・II", "/mock-exam?exam=nw&count=10"],
    ["fp3", "FP3級", "学科ときんざい実技の過去問", "/fp3/practical"],
    ["kankoji2", "2級管工事施工管理技士", "第一次検定", "#years"],
  ] as const)("shows a data-backed title and study guide on /%s", async (exam, name, coverage, href) => {
    const metadata = await generateMetadata({ params: Promise.resolve({ exam }) });
    const questions = getQuestionsByExamStrict(exam);
    const years = examCoverageYears(questions);
    const title = metadata.openGraph?.title;
    expect(title).toContain(name);
    expect(title).toContain("過去問");
    if (years.length) expect(title).toContain(`${years.length}年分`);
    expect(title).toContain("無料");
    if (years.length) expect(metadata.description).toContain(`${years.length}年度分`);
    expect(metadata.description).toContain(`${questions.length.toLocaleString("ja-JP")}問収録`);
    expect(metadata.description).toContain(coverage);
    expect(metadata.description).toContain(`1日${PLAN_OFFER.freeDaily}問まで無料`);

    const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam }) }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const guide = doc.querySelector('[aria-labelledby="exam-guide-heading"]');
    const cbtSummaries = [...doc.querySelectorAll("summary")].filter(summary => summary.textContent === "試験日程とCBT移行について");
    expect(cbtSummaries).toHaveLength(["ap", "sc", "nw"].includes(exam) ? 1 : 0);
    expect(guide?.querySelector("h2")?.textContent).toBe("試験概要と過去問の学び方");
    expect(guide?.querySelector(`a[href="${href}"]`)).toBeTruthy();
    if (href === "#years") expect(doc.getElementById("years")).toBeTruthy();
    expect(guide?.querySelector('ul[aria-label="試験ガイドの出典"] a[href^="https://"]')).toBeTruthy();

    const visibleFaq = Array.from(guide?.querySelectorAll("dl > div") ?? []);
    expect(visibleFaq).toHaveLength(2);
    const json = guide?.querySelector('script[type="application/ld+json"]')?.textContent;
    expect(JSON.parse(json ?? "null")).toMatchObject({
      "@type": "FAQPage",
      mainEntity: visibleFaq.map(item => ({
        "@type": "Question",
        name: item.querySelector("dt")?.textContent,
        acceptedAnswer: { "@type": "Answer", text: item.querySelector("dd")?.textContent },
      })),
    });
  });

  it.each(studyGuideExams)("keeps the /%s exam information available when no questions are public", async exam => {
    const getQuestions = vi.spyOn(examMeta, "getQuestionsByExamStrict").mockReturnValue([]);
    try {
      const props = { params: Promise.resolve({ exam }) };
      const metadata = await generateMetadata(props);
      expect(metadata.openGraph?.title).toContain("試験概要・出題分野");
      expect(JSON.stringify([metadata.openGraph?.title, metadata.description, metadata.openGraph?.images]))
        .not.toMatch(/0年分|(^|\D)0問|収録|無料|解説つき/);
      const doc = new DOMParser().parseFromString(renderToStaticMarkup(await ExamTopPage(props)), "text/html");
      const guide = doc.querySelector('[aria-labelledby="exam-guide-heading"]');
      expect(guide?.querySelector("h2")?.textContent).toBe("試験概要");
      expect(guide?.querySelector('a[href^="https://"]')).toBeTruthy();
      expect(guide?.textContent).not.toMatch(/過去問AIでの進め方|まで無料|個別に練習できます/);
      expect(doc.querySelector('#years, a[href="#years"], header a[href^="/quiz?"], a[href^="/mock-exam?"]')).toBeNull();
      expect(doc.querySelector('header [data-auto-ad-keep-clear="exam-hero"]')?.textContent).toContain("公開している演習問題はありません");
    } finally {
      getQuestions.mockRestore();
    }
  });

  it.each(["false", "true"])("renders accurate AP and FP3 free practice FAQ text with strict mode %s", async strict => {
    vi.stubEnv("WEB_STRICT_CONTENT_GATE", strict);
    try {
      for (const exam of ["ap", "fp3"]) {
        const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam }) }));
        const doc = new DOMParser().parseFromString(html, "text/html");
        const guide = doc.querySelector('[aria-labelledby="exam-guide-heading"]');
        const answers = JSON.parse(guide?.querySelector('script[type="application/ld+json"]')?.textContent ?? "null");
        const freePractice = `演習は1日${PLAN_OFFER.freeDaily}問まで無料です。`;
        expect(Array.from(guide?.querySelectorAll("dd") ?? [], item => item.textContent)).toContain(freePractice);
        expect(answers.mainEntity).toContainEqual(expect.objectContaining({ acceptedAnswer: { "@type": "Answer", text: freePractice } }));
        expect(doc.querySelector("header")?.textContent).not.toContain("登録なし");
        expect(guide?.textContent).not.toContain("登録なし");
        expect(JSON.stringify(answers)).not.toContain("登録なし");
      }
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("opens the NW short practice with 10 questions and 16 minutes preselected", async () => {
    const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam: "nw" }) }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const guide = doc.querySelector('[aria-labelledby="exam-guide-heading"]');
    expect(guide?.textContent).toContain("本番形式は全25問・40分");
    const link = guide?.querySelector<HTMLAnchorElement>('a[href^="/mock-exam?"]');
    expect(link?.textContent).toContain("10問・16分");
    const url = new URL(link!.getAttribute("href")!, window.location.origin);
    const view = render(await MockExamPage({ searchParams: Promise.resolve(Object.fromEntries(url.searchParams)) }));
    expect(view.getByText("10問")).toBeInTheDocument();
    expect(view.getByText("16分")).toBeInTheDocument();
    expect(view.getByText(/短時間演習です/)).toBeInTheDocument();
    expect(view.queryByText("25問")).not.toBeInTheDocument();
    expect(view.queryByText("40分")).not.toBeInTheDocument();
  });

  it("links directly to the official second-stage problem PDF from the plumbing exam FAQ", async () => {
    const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam: "kankoji2" }) }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const links = Array.from(doc.querySelectorAll('[aria-labelledby="exam-guide-heading"] dd a'));
    expect(links.find(link => link.textContent?.includes("第二次検定の問題（PDF）"))?.getAttribute("href"))
      .toBe("https://www.jctc.jp/wjctcp/wp-content/uploads/2026/11/20261116k_mondaib.pdf");
  });

  it("omits the new guide on untargeted exam tops", async () => {
    const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam: "sg" }) }));
    expect(html).not.toContain('id="exam-guide-heading"');
  });

  it("sends study guide navigation to first-party activity with no PostHog SDK", () => {
    const capture = vi.spyOn(analytics, "posthogCapture");
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 }));
    const previousUrl = window.location.href;
    vi.stubGlobal("fetch", fetcher);
    window.history.replaceState({}, "", "/ap");
    try {
      expect(analytics.getPostHogClient()).toBeNull();
      render(<ExamStudyGuideLink exam="ap" href="#years" destination="study">年度別の過去問</ExamStudyGuideLink>);
      fireEvent.click(screen.getByRole("link", { name: "年度別の過去問" }));
      expect(capture).toHaveBeenCalledWith("exam_study_guide_link_clicked", {
        exam: "ap",
        href: "#years",
        destination: "study",
      });
      flushActivity();
      const requests = fetcher.mock.calls.filter(([url]) => url === "/api/activity");
      expect(requests).toHaveLength(1);
      expect(JSON.parse(String(requests[0][1]?.body))).toEqual({
        events: [{ event: "exam_study_guide_link_clicked", qualification: "ap", page: "other" }],
      });
    } finally {
      capture.mockRestore();
      window.history.replaceState({}, "", previousUrl);
      vi.unstubAllGlobals();
    }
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
    expect(metadata.description).toContain(yearCount + "年度分");
    expect(metadata.description).toContain("無料");
  });

  it("counts years once when several sittings are published and links every sitting", async () => {
    const exam = "kikai-hozen-denki3";
    const props = { params: Promise.resolve({ exam }) };
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(await ExamTopPage(props)), "text/html");
    expect(doc.querySelector('[data-auto-ad-keep-clear="exam-hero"]')?.textContent).toContain("2023〜2026年度の4年度分を収録");
    expect((await generateMetadata(props)).description).toContain("4年度分");
    const expected = [...new Set(getQuestionsByExamStrict(exam).map(q => `/${exam}/${q.year}-${q.season}`))].sort();
    const yearLinks = [...doc.querySelectorAll<HTMLAnchorElement>('#years a')].map(link => link.getAttribute("href")).sort();
    expect(yearLinks).toEqual(expected);
    const modePage = await YearModePage({ searchParams: Promise.resolve({ exam }) });
    const modeDoc = new DOMParser().parseFromString(renderToStaticMarkup(modePage), "text/html");
    expect([...modeDoc.querySelectorAll(`details a[href^="/${exam}/"]`)].map(link => link.getAttribute("href")).sort()).toEqual(expected);
    const yearSeason = expected[0].split("/").at(-1)!;
    const archive = await ExamYearPage({ params: Promise.resolve({ exam, yearSeason }) });
    const archiveDoc = new DOMParser().parseFromString(renderToStaticMarkup(archive), "text/html");
    expect(archiveDoc.querySelector(`nav a[href="/${exam}"]`)).not.toBeNull();
  });

  it.each([
    ["ahaki-anma", [2021, 2022, 2023, 2024, 2025], "2021〜2025年度の5年度分を収録"],
    ["aigan-kangoshi", [2022, 2023, 2024, 2025], "2022〜2025年度の4年度分を収録"],
  ] as const)("counts the fiscal year of each annual sitting for %s", async (exam, years, label) => {
    expect(examCoverageYears(getQuestionsByExamStrict(exam))).toEqual(years);
    const props = { params: Promise.resolve({ exam }) };
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(await ExamTopPage(props)), "text/html");
    expect(doc.querySelector('[data-auto-ad-keep-clear="exam-hero"]')?.textContent).toContain(label);
    expect((await generateMetadata(props)).description).toContain(`${years.length}年度分`);
  });

  it.each(["suken", "kikenbutsu-otsu4", "fp3"] as const)("does not count publication years as sittings for %s", async (exam) => {
    const questions = getQuestionsByExamStrict(exam);
    expect(new Set(questions.map(q => q.year)).size).toBeGreaterThan(1);
    expect(examCoverageYears(questions)).toEqual([]);
    const props = { params: Promise.resolve({ exam }) };
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(await ExamTopPage(props)), "text/html");
    expect(doc.querySelector('[data-auto-ad-keep-clear="exam-hero"]')?.textContent).not.toContain("年度分を収録");
    expect((await generateMetadata(props)).description).not.toMatch(/\d+年度分/);
  });

  it.each([
    ["denken1", Denken1Page, denken1, "2021〜2026年度の6年度分を収録", 6],
    ["denken2", Denken2Page, denken2, "2016〜2026年度の11年度分を収録", 11],
    ["denken3", Denken3Page, denken3, "2017〜2026年度のうち7年度分を収録", 7],
  ] as const)("includes native papers and regular questions in the coverage for %s", (_exam, Page, metadata, label, count) => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<Page />), "text/html");
    expect(doc.querySelector("h1 + p")?.textContent).toBe(label);
    expect(metadata.description).toContain(`${count}年度分`);
  });

  it("links to every published Denken 2 secondary original from its year list", () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<Denken2SecondaryPage />), "text/html");
    const paths = [...doc.querySelectorAll('a[href^="/denken2/secondary/"]')].map(link => link.getAttribute("href"));
    expect(paths.sort()).toEqual(SECONDARY_QUESTIONS.map(secondaryQuestionPath).sort());
  });

  it("labels the Kanji exam archive with its actual month and preserves the fiscal-year URL", async () => {
    const exam = "kanken-4";
    const yearSeason = "2024-february";
    const mode = await YearModePage({ searchParams: Promise.resolve({ exam }) });
    const hub = await ExamTopPage({ params: Promise.resolve({ exam }) });
    const archive = await ExamYearPage({ params: Promise.resolve({ exam, yearSeason }) });
    const doc = (page: React.ReactNode) => new DOMParser().parseFromString(renderToStaticMarkup(page), "text/html");
    expect(doc(mode).querySelector(`details a[href="/${exam}/${yearSeason}"]`)?.textContent).toBe("2025年2月試験");
    expect(doc(hub).querySelector(`#years a[href="/${exam}/${yearSeason}"]`)?.textContent).toContain("2025年2月試験");
    expect(doc(archive).querySelector("h1")?.textContent).toContain("2025年2月試験");
  });

  it("links from FP1 to the index of every applied exam sitting", async () => {
    const page = await ExamTopPage({ params: Promise.resolve({ exam: "fp1" }) });
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(page), "text/html");
    expect(doc.querySelector('header a[href="/fp1/applied"]')).not.toBeNull();
    const index = new DOMParser().parseFromString(renderToStaticMarkup(<Fp1AppliedIndex />), "text/html");
    expect([...index.querySelectorAll('a[href^="/fp1/applied/"]')].map(link => link.getAttribute("href")))
      .toEqual(FP1_APPLIED_EDITIONS.map(edition => `/fp1/applied/${edition}`));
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
      const cta = cards[0].querySelector("a[aria-label]");
      expect(cta, post.slug).not.toBeNull();
      const body = document.querySelector("#article-body");
      expect(body, post.slug).not.toBeNull();
      expect(body!.compareDocumentPosition(cards[0]) & Node.DOCUMENT_POSITION_FOLLOWING, post.slug).toBeTruthy();
      if (post.practicePlacement === "none") {
        expect(cta?.getAttribute("href"), post.slug).toBe(`/${post.exam}`);
      } else {
        const label = `この資格の過去問を解く（全${getExamQuestionCount(post.exam!).toLocaleString("ja-JP")}問・無料）`;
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
