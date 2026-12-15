import { renderToStaticMarkup } from "react-dom/server";
import RecordedQuestionPage from "@/app/me/review/[id]/page";
import { GET as resume } from "@/app/api/home/resume/route";
import QuestionPage, { generateMetadata } from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { getCrossExamRelatedQuestions } from "@/lib/questions/related";
import { paperQuestionPath } from "@/lib/seo/question-paper";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { ALL_QUESTIONS } from "@/data/questions";
import type { Question } from "@/lib/questions/types";
import { getQuestionCanonicalRepresentative, questionRedirects } from "@/lib/seo/question-canonical";
import snapshot from "@/lib/seo/question-redirects.generated.json";
import { questionHeadingDetail, questionSnippet, questionTitle } from "@/lib/seo/question-meta";
import { findQuestionByRoute, questionPagePath } from "@/lib/seo/question-url";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";
import { middleware } from "@/middleware";

const original: Question = {
  id: "ap-2020a-am-q2", exam: "ap", year: 2020, season: "autumn", session: "am", qNumber: 2,
  question: "1バイトが8ビットの場合、2バイトは何ビットか。",
  type: "multiple-choice", choices: { ア: "8", イ: "16", ウ: "32", エ: "64" }, answer: "イ",
  explanation: "2バイトは8ビットの2倍で16ビットとなる。", hasImage: false, difficulty: 1,
  category: "基礎理論", topicTags: [], license: "IPA-public", sourcePdfUrl: "https://example.org/paper.pdf",
};
const repeat: Question = { ...original, id: "fe-2021h-am-q6", exam: "fe", year: 2021, season: "spring", qNumber: 6 };

describe("repeated printed questions", () => {
  it.each([
    ["/q/ap/2013-autumn/am/q7", "/q/nw/2015-spring/am1/q3"],
    ["/q/ap/2015-spring/am/q54", "/q/sm/2015-spring/am1/q19"],
    ["/q/sc/2017-spring/am1/q9", "/q/nw/2017-spring/am1/q9"],
    ["/q/ap/2018-spring/am/q8", "/q/sa/2018-spring/am1/q3"],
  ])("keeps the spring booklet destination for %s when later exam views are added", (from, to) => {
    const redirects = questionRedirects(ALL_QUESTIONS);
    expect(redirects[from]).toBe(to);
    expect(redirects[to]).toBeUndefined();
    const target = findQuestionByRoute(ALL_QUESTIONS, paramsFor(to))!;
    expect(getQuestionCanonicalRepresentative(ALL_QUESTIONS, target).id).toBe(target.id);
  });

  it("keeps both redirects to 2012 when SM shares the 2019 autumn morning-I booklet", () => {
    const target = "/q/sc/2012-autumn/am1/q1";
    const sm = findQuestionByRoute(ALL_QUESTIONS, paramsFor("/q/sm/2019-autumn/am1/q1"))!;
    const redirects = questionRedirects(ALL_QUESTIONS);
    expect(redirects["/q/ap/2012-autumn/am/q1"]).toBe(target);
    expect(redirects["/q/sc/2019-autumn/am1/q1"]).toBe(target);
    expect(redirects[target]).toBeUndefined();
    expect(questionPagePath(getQuestionCanonicalRepresentative(ALL_QUESTIONS, sm))).toBe(target);
  });

  it("keeps the 2019 autumn AP archive destination separate from the shared SC booklet", () => {
    const base = "https://example.org";
    const ap = "/q/ap/2019-autumn/am/q78";
    const archive = "/ap/q/2019-autumn-am/q78";
    expect(questionRedirects(ALL_QUESTIONS)[ap]).toBeUndefined();
    for (const path of [archive, archive + "/", ap + "/"]) {
      const response = middleware(new NextRequest(base + path));
      expect(response.status, path).toBe(301);
      expect(response.headers.get("location"), path).toBe(base + ap);
    }
    expect(middleware(new NextRequest(base + ap)).status).toBe(200);

    const target = "/q/sc/2019-autumn/am1/q30";
    for (const exam of ["db", "pm", "sm"]) {
      const question = findQuestionByRoute(ALL_QUESTIONS, paramsFor(`/q/${exam}/2019-autumn/am1/q30`))!;
      expect(questionPagePath(getQuestionCanonicalRepresentative(ALL_QUESTIONS, question)), exam).toBe(target);
    }
  });

  it.each([
    ["/q/ap/2013-autumn/am/q35", "/q/sa/2013-autumn/am1/q12", "/q/ap/2009-autumn/am/q36"],
    ["/q/sa/2017-autumn/am2/q13", "/q/sa/2013-autumn/am2/q13", "/q/sa/2015-autumn/am2/q13"],
  ])("keeps the published destination of %s when %s is added", (published, added, destination) => {
    const redirects = questionRedirects(ALL_QUESTIONS);
    expect(redirects[published]).toBe(destination);
    expect(redirects[added]).toBe(destination);
    expect(redirects[destination]).toBeUndefined();
  });

  it.each([
    ["/q/st/2017-autumn/am1/q6", "/q/ap/2021-spring/am/q17", ["/q/ap/2025-spring/am/q14"]],
    ["/q/st/2017-autumn/am1/q25", "/q/ap/2012-autumn/am/q66", ["/q/ap/2017-autumn/am/q66"]],
    ["/q/st/2019-autumn/am1/q1", "/q/sc/2012-autumn/am1/q1", ["/q/sc/2019-autumn/am1/q1", "/q/ap/2012-autumn/am/q1"]],
  ] as const)("canonicalizes %s to %s and preserves its published redirects", (added, target, sources) => {
    const question = findQuestionByRoute(ALL_QUESTIONS, paramsFor(added))!;
    expect(questionPagePath(getQuestionCanonicalRepresentative(ALL_QUESTIONS, question))).toBe(target);
    const redirects = questionRedirects(ALL_QUESTIONS);
    for (const source of sources) expect(redirects[source]).toBe(target);
    expect(redirects[target]).toBeUndefined();
  });

  it.each([
    ["/q/st/2015-autumn/am1/q13", "/q/ap/2015-autumn/am/q42"],
    ["/q/st/2015-autumn/am1/q16", "/q/ap/2015-autumn/am/q46"],
    ["/q/st/2015-autumn/am1/q24", "/q/ap/2013-spring/am/q66"],
    ["/q/st/2015-autumn/am1/q26", "/q/ap/2017-spring/am/q66"],
    ["/q/st/2016-autumn/am1/q17", "/q/ap/2016-autumn/am/q50"],
    ["/q/st/2017-autumn/am1/q8", "/q/ap/2017-autumn/am/q24"],
    ["/q/st/2017-autumn/am1/q22", "/q/ap/2014-autumn/am/q60"],
    ["/q/st/2018-autumn/am1/q21", "/q/ap/2018-autumn/am/q58"],
    ["/q/st/2019-autumn/am1/q4", "/q/ap/2010-autumn/am/q5"],
    ["/q/st/2019-autumn/am1/q30", "/q/ap/2023-autumn/am/q78"],
  ])("redirects %s to %s and keeps the AP archive redirect", (added, target) => {
    const base = "https://example.org";
    for (const path of [added, target + "/"]) {
      const response = middleware(new NextRequest(base + path));
      expect(response.status, path).toBe(301);
      expect(response.headers.get("location"), path).toBe(base + target);
    }
    expect(middleware(new NextRequest(base + target)).status).toBe(200);
  });

  it.each([
    ["/q/ap/2017-autumn/am/q66", "/q/ap/2012-autumn/am/q66", "/q/sa/2017-autumn/am1/q25"],
    ["/q/ap/2025-spring/am/q14", "/q/ap/2021-spring/am/q17", "/q/sa/2017-autumn/am1/q6"],
    ["/q/sc/2019-autumn/am1/q1", "/q/sc/2012-autumn/am1/q1", "/q/sa/2019-autumn/am1/q1"],
  ])("keeps the published redirect from %s to %s after adding %s", (from, to, added) => {
    const redirects = questionRedirects(ALL_QUESTIONS);
    expect(redirects[from]).toBe(to);
    expect(redirects[to]).toBeUndefined();
    const question = findQuestionByRoute(ALL_QUESTIONS, paramsFor(added))!;
    expect(questionPagePath(getQuestionCanonicalRepresentative(ALL_QUESTIONS, question))).toBe(to);
  });

  it("retains the question ID and AP sitting across history and resume", async () => {
    const id = "ap-2025a-am-q4";
    const path = "/q/ap/2025-autumn/am/q4?paper=1";
    await expect(RecordedQuestionPage({ params: Promise.resolve({ id }) })).rejects.toMatchObject({
      digest: `NEXT_REDIRECT;replace;${path};307;`,
    });
    const response = await resume(new NextRequest("https://example.org/api/home/resume?exam=ap&year=2025&season=autumn&session=am&qNumber=4"));
    expect(await response.json()).toMatchObject({ sourceHref: path, href: expect.stringContaining("question=" + id) });
    expect(middleware(new NextRequest("https://example.org" + path)).status).toBe(200);
  });

  it("uses one stable destination across editions and exams", () => {
    for (const pool of [[original, repeat], [repeat, original]]) {
      expect(getQuestionCanonicalRepresentative(pool, repeat)).toBe(original);
      expect(questionRedirects(pool)).toEqual({ [questionPagePath(repeat)]: questionPagePath(original) });
    }
  });

  it("merges shared figures only if the figure and other material match", () => {
    const figure = { hasImage: true, imageUrls: ["/common.webp"] };
    const a = { ...original, ...figure };
    const b = { ...repeat, ...figure };
    expect(getQuestionCanonicalRepresentative([a, b], b)).toBe(a);
    expect(questionRedirects([a, { ...b, imageUrls: ["/other.webp"] }])).toEqual({});
    expect(questionRedirects([a, { ...b, questionNotice: "参考表を参照" }])).toEqual({});
  });

  it("keeps the live destination of a retired morning-I paper slot", () => {
    const earlier: Question = { ...original, id: "sc-2020a-am1-q2", exam: "sc", session: "am1" };
    const live: Question = { ...repeat, id: "sc-2021h-am1-q6", exam: "sc", session: "am1" };
    const retired: Question = { ...live, id: "nw-2021h-am1-q6", exam: "nw", needsReview: true };
    const pool = [earlier, live, retired];
    expect(getQuestionCanonicalRepresentative(pool, retired)).toBe(live);
    expect(questionRedirects(pool)).toEqual({ [questionPagePath(earlier)]: questionPagePath(live) });
  });

  it("preserves the published SC redirect after NW adds the 2019 autumn paper", () => {
    const from = "/q/sc/2019-autumn/am1/q1";
    const to = "/q/sc/2012-autumn/am1/q1";
    const nw = findQuestionByRoute(ALL_QUESTIONS, paramsFor("/q/nw/2019-autumn/am1/q1"))!;
    const redirects = questionRedirects(ALL_QUESTIONS);
    expect(redirects[from]).toBe(to);
    expect(redirects[to]).toBeUndefined();
    expect(questionPagePath(getQuestionCanonicalRepresentative(ALL_QUESTIONS, nw))).toBe(to);
  });

  it("requires identical material, answer and playable sources", () => {
    const changes: Partial<Question>[] = [
      { choices: { ...repeat.choices, ア: "4" } }, { answer: "ア" }, { requiredSelections: 2 },
      { part: "a" }, { questionAudioUrl: "/listening.mp3" }, { choiceImageUrls: { ア: "/a.svg" } },
      { imageUrls: ["/figure.png"] }, { originalContent: { body: "別の資料" } },
      { question: original.question.replace("8", "9") }, { question: original.question.replace("何", "何千") },
      { publicAllowed: false }, { needsReview: true }, { explanation: "正解はイです。" },
    ];
    for (const change of changes) {
      expect(questionRedirects([{ ...original, ...change }, repeat]), JSON.stringify(change)).toEqual({});
    }
  });

  it("sends every repeat to a listed canonical in one 301, including query parameters", () => {
    const redirects = questionRedirects(ALL_QUESTIONS);
    expect(redirects).toEqual(snapshot);
    expect(Object.keys(redirects).length).toBeGreaterThan(0);
    const listed = new Set(getSitemapQuestions().map(questionPagePath));
    const failures: string[] = [];
    const byPath = new Map(ALL_QUESTIONS.map(q => [questionPagePath(q), q]));
    for (const [from, to] of Object.entries(redirects)) {
      const response = middleware(new NextRequest("https://example.org" + from + "?ref=paper"));
      const paper = new NextRequest("https://example.org" + paperQuestionPath(byPath.get(from)!));
      if (paper.nextUrl.pathname !== from || middleware(paper).status !== 200 ||
          listed.has(from) || !listed.has(to) || response.status !== 301 ||
          response.headers.get("location") !== "https://example.org" + to + "?ref=paper" ||
          middleware(new NextRequest("https://example.org" + to)).status !== 200) failures.push(from);
    }
    expect(failures).toEqual([]);
  });
});

it("keeps the subject of a clipped question in the heading and snippet without its answer", () => {
  const q = {
    ...original,
    question: "ネットワーク上でデータを送信するために使うプロトコルのうち、最も適切なものはどれか。",
    explanation: "正解はイです。16を選びます。",
  };
  for (const value of [questionTitle(q), questionHeadingDetail(q), questionSnippet(q), questionSnippet(q, true)]) {
    expect(value).toContain("ネットワーク");
    expect(value).toContain("基礎理論");
    expect(value).not.toMatch(/正解は|16を選びます/);
  }
});

it.each([
  ["kanri-eiyoshi", "わが国の国勢調査に関する記述である。最も適当なのはどれか。1つ選べ。", "国勢調査"],
  ["zensho-english", "英文の空欄に入る語を選びなさい。\n\nPlease (　) me for the delay.", "Please"],
  ["zensho-calc", "次の金額の小計を求めなさい。すべて単位は円。\n30,000、45,000", "30,000"],
] as const)("identifies the printed item in %s", (exam, question, keyword) => {
  const item: Question = { ...original, exam, question };
  for (const text of [questionTitle(item), questionSnippet(item), questionHeadingDetail(item)]) {
    expect(text).toContain(keyword);
  }
});

function paramsFor(path: string) {
  const [, , exam, yearSeason, section, qnum] = path.split("/");
  return { exam, yearSeason, section, qnum };
}

async function renderQuestion(path: string) {
  const html = renderToStaticMarkup(await QuestionPage({ params: Promise.resolve(paramsFor(path)) }));
  return new DOMParser().parseFromString(html, "text/html");
}

it("walks forward and back through repeated paper slots, following the actual middleware", async () => {
  const base = "https://example.org";
  const paper = "/q/dekyo-chief-2/2024-second/gakka/q";
  let url = new URL(paper + 163, base);
  for (const [step, number] of [163, 164, 165, 166, 165, 164, 163].entries()) {
    const response = middleware(new NextRequest(url));
    const location = response.headers.get("location");
    if (location) url = new URL(location, url);
    expect(url.pathname).toBe(paper + number);
    const document = await renderQuestion(url.pathname);
    const forward = step < 3;
    const links = document.querySelectorAll('nav[aria-label="問題ナビ"] a');
    const href = links[forward ? 1 : 0].getAttribute("href")!;
    if (forward) expect(document.querySelector('nav[aria-label="解説のあとに学ぶ"] a')?.getAttribute("href")).toBe(href);
    const rel = document.querySelector(forward ? 'link[rel="next"]' : 'link[rel="prev"]')!;
    const link = new URL(rel.getAttribute("href")!);
    expect(link.pathname + link.search).toBe(href);
    url = new URL(href, base);
  }
  const meta = await generateMetadata({ params: Promise.resolve(paramsFor(paper + 164)) });
  expect(meta.alternates?.canonical).toBe(paper + 102);
});

it.each([
  ["q2-5", "MTU"], ["q3-1", "ポートスキャン"], ["q3-3", "ホームゲートウェイ"],
])("omits the answer in a subject label on %s, regardless of access", async (number, answer) => {
  const path = "/q/dekyo-digital2/2026-round1/riron/" + number;
  const q = findQuestionByRoute(ALL_QUESTIONS, paramsFor(path))!;
  expect(q.category).toBe(answer);
  const page = await renderQuestion(path);
  const headings = [...page.querySelectorAll("h1, details h2, details h3")].map(h => h.textContent).join("");
  expect(headings.normalize("NFKC")).not.toContain(answer);
  for (const value of [questionTitle(q), questionHeadingDetail(q), questionSnippet(q), questionSnippet(q, true)]) {
    expect(value.normalize("NFKC")).not.toContain(answer);
  }
});

it.each(["② Ｍ Ｔ Ｕ", "（２）MTU", "２．ｍｔｕ"])("checks fallback tags and numbered choices (%s)", choice => {
  const q = { ...original, question: "最も適切なものはどれか。", category: "MTUの設定", topicTags: ["MTU"],
    choices: { ...original.choices, イ: choice }, explanation: "MTUが通信に使われる。" };
  expect(questionTitle(q) + questionSnippet(q, true) + questionHeadingDetail(q)).not.toContain("MTU");
});

it("uses the question alone for a combination even when the conclusion is paraphrased", () => {
  const q = findQuestionByRoute(ALL_QUESTIONS, paramsFor("/q/chori-nara/2024-annual/gakka/q9"))!;
  for (const explanation of [q.explanation, "人工の光で明るくするのは照明で、百五十ルクスが目安となる。"]) {
    const snippet = questionSnippet({ ...q, explanation }, true);
    expect(snippet).toBe(questionSnippet(q));
    expect(snippet).toContain("室内環境");
    expect(snippet).not.toMatch(/照明|150|百五十/);
  }
});

it("renders the final electrical topic link without a shadowed category URL", async () => {
  const page = await renderQuestion("/q/denken3/2017-primary/denryoku/q1");
  const tag = [...page.querySelectorAll("a")].find(link => link.textContent === "#ダムの種別");
  const destination = mergedTopic("topics", "ダムの種別");
  expect(destination).toMatch(/^\/denken3(?:\/\d{4}-primary)?$/);
  expect(tag?.getAttribute("href")).toBe(destination);
  expect(page.querySelector('a[href^="/denken3/topic/"]')).toBeNull();
});

it("fills cross-exam slots after excluding redirects and the current representative", async () => {
  const canonical = "/q/chori-kansai/2024-annual/gakka/q1";
  const from = "/q/chori-nara/2024-annual/gakka/q1";
  for (const path of [canonical, from]) {
    const current = findQuestionByRoute(ALL_QUESTIONS, paramsFor(path))!;
    const { questions } = getCrossExamRelatedQuestions(current, ALL_QUESTIONS, 5);
    expect(questions).toHaveLength(5);
    const document = await renderQuestion(path);
    for (const q of questions) {
      const target = questionPagePath(q);
      expect(target).not.toBe(canonical);
      expect(Object.hasOwn(snapshot, target)).toBe(false);
      expect(document.querySelector('details a[href="' + target + '"]')).toBeTruthy();
    }
  }
});
