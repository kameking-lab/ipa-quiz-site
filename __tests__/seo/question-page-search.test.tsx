import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import QuestionPage, { generateMetadata } from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { ALL_QUESTIONS } from "@/data/questions";
import * as access from "@/lib/billing/practice-access";
import { BILLING_SAMPLE_ID } from "@/lib/billing/sample";
import { questionPagePath } from "@/lib/seo/question-url";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";
import { isReferenceOnlyQuestionId } from "@/lib/questions/assessment";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import { topicTagToSlug } from "@/lib/seo/topic-names";
import type { Question } from "@/lib/questions/types";

function props(q: Question) {
  const [, , exam, yearSeason, section, qnum] = questionPagePath(q).split("/");
  return { params: Promise.resolve({ exam, yearSeason, section, qnum }) };
}

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); });

it("renders the heading, printed text, choices and commentary before hydration", async () => {
  const q = ALL_QUESTIONS.find(q => q.exam === "kangoshi" && q.question.includes("バソプレシンが作用する腎臓の部位"))!;
  const document = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage(props(q))), "text/html");
  expect(document.querySelector("h1")?.textContent).toContain("看護師");
  expect(document.querySelector('[aria-label="問題文"]')?.textContent).toContain(q.question);
  for (const choice of Object.values(q.choices!)) {
    expect(document.querySelector('[aria-label="選択肢と解答"]')?.textContent).toContain(choice);
  }
  expect(document.querySelector("#explanation")?.textContent).toContain(q.explanation.split("。")[0]);
  const resources = [...document.querySelectorAll("details")].find(
    details => details.querySelector("summary")?.textContent === "関連資料",
  );
  expect(resources?.open).toBe(true);
  const same = [...resources!.querySelectorAll("section")].find(section =>
    section.querySelector("h3")?.textContent === "同じ分野の問題");
  const expected = new Set(getSitemapQuestions().filter(x => x.exam === q.exam && x.category === q.category).map(questionPagePath));
  const links = [...same!.querySelectorAll("a")];
  expect(links.length).toBeGreaterThan(0);
  expect(links.length).toBeLessThanOrEqual(5);
  expect(links.every(link => expected.has(link.getAttribute("href")!))).toBe(true);
  expect(resources?.querySelector('a[href^="/q/"]')).not.toBeNull();
});

it("links a shared-paper reader to distinct canonical questions in related materials", async () => {
  const params = Promise.resolve({ exam: "nw", yearSeason: "2009-autumn", section: "am1", qnum: "q2" });
  const self = (await generateMetadata({ params })).alternates?.canonical;
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage({ params })), "text/html");
  const paths = [...doc.querySelectorAll('details[open] section li a[href^="/q/"]')].map(a => a.getAttribute("href")!);
  const crumbs = doc.querySelector('nav[aria-label="パンくずリスト"]')!;
  expect([...crumbs.querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual(["/", "/nw", "/nw/2009-autumn"]);
  expect(crumbs.querySelector('[aria-current="page"]')?.textContent).toContain("2");
  const neighbors = [...doc.querySelectorAll('nav[aria-label="問題ナビ"] a')].map(a => a.getAttribute("href"));
  expect(neighbors).toEqual(["/q/sc/2009-autumn/am1/q1", "/q/sc/2009-autumn/am1/q4"]);
  expect(paths.some(path => neighbors.includes(path))).toBe(false);
  const published = new Set(getSitemapQuestions().map(questionPagePath));
  expect(paths.length).toBeGreaterThan(0);
  expect(new Set(paths).size).toBe(paths.length);
  expect(paths).not.toContain(self);
  expect(paths.every(path => published.has(path))).toBe(true);
});

it("uses canonical Denken3 originals for previous and next links", async () => {
  const params = Promise.resolve({ exam: "denken3", yearSeason: "2025-second", section: "kikai", qnum: "q2" });
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage({ params })), "text/html");
  const original = "/denken3/2025-lower/machine";
  expect(doc.querySelector('nav[aria-label="問題ナビ"] a')?.getAttribute("href")).toBe(`${original}/q1`);
  expect(doc.querySelector('nav[aria-label="解説のあとに学ぶ"] a')?.getAttribute("href")).toBe(`${original}/q3`);
  expect(doc.querySelector('link[rel="next"]')?.getAttribute("href")).toMatch(new RegExp(`${original}/q3$`));
  expect((await generateMetadata({ params })).alternates?.canonical).toBe("/denken3/2025-lower/machine/q2");
});

it("ships the stored transcript alongside the scan", async () => {
  const q = ALL_QUESTIONS.find(q => q.id === "kogai-18-2026-annual-gakka-q17")!;
  const document = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage(props(q))), "text/html");
  const transcript = q.originalContent!.body!.trim().split(/\s+/u).find(word => word.length >= 3)!;
  expect(document.querySelector('[aria-label="原問の資料"]')?.textContent).toContain(transcript);
  expect(document.querySelector('[aria-label="問題文"] img')?.getAttribute("src")).toBe(q.imageUrls![0]);
});

it("links to the final topic and omits topic URLs with no published page", async () => {
  const tag = "第32回";
  const retained = ALL_QUESTIONS.find(q => q.topicTags.slice(0, 3).includes(tag) && isPracticeReadyQuestion(q))!;
  const slug = topicTagToSlug(tag);
  const destination = mergedTopic("topics", slug);
  expect(destination).toBeTruthy();
  const retainedHtml = renderToStaticMarkup(await QuestionPage(props(retained)));
  expect(retainedHtml).toContain(`href="${destination}"`);
  expect(retainedHtml).not.toContain(`href="/topics/${encodeURIComponent(slug)}"`);

  const missingTag = "リスニング・場面に応じた応答";
  const reference = ALL_QUESTIONS.find(q => q.topicTags.slice(0, 3).includes(missingTag) && isReferenceOnlyQuestionId(q.id))!;
  const referenceHtml = renderToStaticMarkup(await QuestionPage(props(reference)));
  expect(referenceHtml).not.toContain(`href="/topics/${encodeURIComponent(topicTagToSlug(missingTag))}"`);
  expect((await generateMetadata(props(reference))).robots).toMatchObject({ index: false });
});

it("restricts excerpts and structured answers to publicly available answers", async () => {
  const sample = ALL_QUESTIONS.find(q => q.id === BILLING_SAMPLE_ID)!;
  const regular = ALL_QUESTIONS.find(q => q.id === "fp2-202405-gakka-q53")!;
  const gate = vi.spyOn(access, "practiceGateEnabled").mockReturnValue(true);
  const limited = await generateMetadata(props(regular));
  const conclusion = regular.explanation.split("。")[0];
  expect(JSON.stringify(limited)).not.toContain(conclusion);
  const html = renderToStaticMarkup(await QuestionPage(props(regular)));
  const document = new DOMParser().parseFromString(html, "text/html");
  const json = document.querySelector('script[type="application/ld+json"]')!.textContent;
  expect(json).toContain(".paywalled-question");
  expect(json).not.toMatch(/acceptedAnswer|suggestedAnswer/);
  expect((await generateMetadata(props(sample))).description).toContain(sample.explanation.slice(0, 15));
  gate.mockReturnValue(false);
  expect((await generateMetadata(props(regular))).description).toContain(conclusion);
  vi.stubEnv("WEB_STRICT_CONTENT_GATE", "true");
  const strict = await generateMetadata(props(sample));
  expect(strict.robots).toMatchObject({ index: false });
  expect(JSON.stringify(strict)).not.toContain(sample.explanation.slice(0, 15));
});
