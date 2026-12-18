import { fireEvent, render } from "@testing-library/react";
import { getRedirectUrl, unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import ExamTopPage from "@/app/[exam]/page";
import ExamYearSeasonPage from "@/app/[exam]/[yearSeason]/page";
import { GET as resolveLegacyExam } from "@/app/api/legacy-exam/[...path]/route";
import { generateMetadata as quizMetadata } from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { generateMetadata as originalMetadata } from "@/app/denken3/[edition]/[subject]/[number]/page";
import { DENKEN3_NATIVE_QUESTIONS } from "@/lib/denken3/native";
import { renderExamsSitemapXml } from "@/lib/seo/sitemap-xml";
import { questionSitemapChunks, priorityQuestionSitemapEntries } from "@/lib/seo/question-sitemap-chunks";
import ExamTopicPage from "@/app/[exam]/topic/[topicSlug]/page";
import TopicPage from "@/app/topics/[slug]/page";
import { generateMetadata as studyMetadata } from "@/app/kisho/study/[id]/page";
import { GET as questionSitemap, generateStaticParams } from "@/app/sitemap/questions/[id]/route";
import { collectionQuestionPath, editionQuestionPath } from "@/lib/seo/collection-questions";
import { GET as sitemapIndex } from "@/app/sitemap.xml/route";
import { QuestionDiscoveryLinks } from "@/components/analytics/QuestionDiscoveryLinks";
import { ExamQuestionLinks } from "@/components/seo/ExamQuestionLinks";
import * as analytics from "@/lib/posthog";
import { SITE_BASE_URL } from "@/lib/seo/config";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { questionPagePath } from "@/lib/seo/question-url";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import { getAllTopics, getQuestionsByTopic } from "@/lib/seo/topics";
import nextConfig from "@/next.config";

const canonical = new Set(getSitemapQuestions().map(questionPagePath));

it.each(["ap", "kangoshi", "takken", "nw"] as const)("keeps the printed slots and their canonical destinations on /%s", async exam => {
  const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam }) }));
  const doc = new DOMParser().parseFromString(html, "text/html");
  const block = doc.querySelector('[aria-labelledby="exam-question-links"]')!;
  const hrefs = [...block.querySelectorAll('a[href^="/q/"]')].map(a => a.getAttribute("href"));
  expect(hrefs.length).toBeGreaterThan(0);
  expect(hrefs.length).toBeLessThanOrEqual(36);
  expect(new Set(hrefs).size).toBe(hrefs.length);
  const slots = new Map(getQuestionsByExamStrict(exam).map(q => [editionQuestionPath(q), q]));
  const destinations = hrefs.map(href => {
    const q = slots.get(href!)!;
    expect(q.exam).toBe(exam);
    return collectionQuestionPath(q);
  });
  expect(new Set(destinations).size).toBe(hrefs.length);
  expect(destinations.every(path => canonical.has(path))).toBe(true);
  expect(block.querySelector(`h3 a[href^="/${exam}/"]`)).not.toBeNull();
  expect(block.querySelector(`a[href="/${exam}"]`)).toBeNull();
});

it.each([
  ["sg", "/q/sg/2019-spring/am/q5", "問5"],
  ["kikenbutsu-otsu4", "/q/kikenbutsu-otsu4/2026-published/gakka/q34", "問34"],
] as const)("opens the printed question in the displayed %s exam", (exam, path, label) => {
  const html = renderToStaticMarkup(<ExamQuestionLinks exam={exam} />);
  const doc = new DOMParser().parseFromString(html, "text/html");
  expect(doc.querySelector(`a[href="${path}?paper=1"]`)?.textContent).toContain(label);
});

it("keeps each Denko2 sitting link unique alongside the direct question links", async () => {
  const top = await ExamTopPage({ params: Promise.resolve({ exam: "denko2" }) });
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(top), "text/html");
  for (const sitting of ["2024-first", "2024-second", "2025-first", "2025-second", "2026-first"]) {
    const links = doc.querySelectorAll(`a[href="/denko2/${sitting}"]`);
    expect(links).toHaveLength(1);
    expect(links[0].closest("#years")).not.toBeNull();
  }
  expect(doc.querySelector('#years details a[href="/denko2/2024-first"]')).not.toBeNull();
  expect(doc.querySelector('h3 a[href="/denko2/2024-first#question-list"]')).not.toBeNull();
  expect(doc.querySelector('a[href^="/q/denko2/2024-first/"]')).not.toBeNull();

  const edition = await ExamYearSeasonPage({ params: Promise.resolve({ exam: "denko2", yearSeason: "2024-first" }) });
  const editionDoc = new DOMParser().parseFromString(renderToStaticMarkup(edition), "text/html");
  expect(editionDoc.querySelector('#question-list a[href*="question=denko2-2024-first-gakka-q1&"]')).not.toBeNull();
});

it("advertises every question in a small collection only when question pages are indexable", () => {
  const questions = getQuestionsByExamStrict("ap").slice(0, 12);
  expect(questions).toHaveLength(12);
  const block = <ExamQuestionLinks exam="ap" questions={questions} />;
  const html = renderToStaticMarkup(block);
  const doc = new DOMParser().parseFromString(html, "text/html");
  const links = [...doc.querySelectorAll('a[href^="/q/"]')].map(a => a.getAttribute("href"));
  expect(new Set(links)).toEqual(new Set(questions.map(editionQuestionPath)));
  vi.stubEnv("WEB_STRICT_CONTENT_GATE", "true");
  try {
    expect(renderToStaticMarkup(block)).toBe("");
  } finally {
    vi.unstubAllEnvs();
  }
});

it("keeps every published question under its edition with at most 200 preview cards", async () => {
  const exam = "ip";
  const category = "テクノロジ";
  expect(mergedTopic(exam, category)).toBeUndefined();
  const questions = getQuestionsByExamStrict(exam).filter(q => q.category === category);
  const html = renderToStaticMarkup(await ExamTopicPage({
    params: Promise.resolve({ exam, topicSlug: encodeURIComponent(category) }),
  }));
  const doc = new DOMParser().parseFromString(html, "text/html");
  expect(questions.length).toBeGreaterThanOrEqual(465);
  const cards = doc.querySelectorAll('section[aria-labelledby^="topic-edition-"] ul:not([aria-label]) a');
  expect(cards.length).toBeGreaterThan(0);
  expect(cards.length).toBeLessThanOrEqual(200);
  for (const [key, edition] of Map.groupBy(questions, q => `${q.year}-${q.season}`)) {
    const section = doc.querySelector(`section[aria-labelledby="topic-edition-${key}"]`)!;
    expect(section.querySelector("h2")?.textContent).toBeTruthy();
    const paths = [...section.querySelectorAll("a[href]")].map(a => a.getAttribute("href"));
    expect(new Set(paths)).toEqual(new Set(edition.map(editionQuestionPath)));
  }
});

it("includes NW-specific and explicitly labelled common morning questions in the same sitting", () => {
  const html = renderToStaticMarkup(<ExamQuestionLinks exam="nw" />);
  const doc = new DOMParser().parseFromString(html, "text/html");
  const sitting = doc.querySelector('h3 a[href="/nw/2025-spring"]')!.closest("div")!;
  expect(sitting.querySelector('a[href^="/q/nw/2025-spring/am2/"]')).not.toBeNull();
  const shared = [...sitting.querySelectorAll('a[href*="/am1/"]')];
  expect(shared.length).toBeGreaterThan(0);
  expect(shared.every(link => link.textContent?.includes("高度試験共通"))).toBe(true);
});

it("consolidates single-answer electrical originals across both URL families and keeps subquestions distinct", async () => {
  const examXml = renderExamsSitemapXml();
  const advertised = new Set([...priorityQuestionSitemapEntries(), ...questionSitemapChunks()
    .filter(chunk => chunk.exam === "denken3").flatMap(chunk => chunk.entries)].map(entry => entry.path));
  const quiz = getQuestionsByExamStrict("denken3");
  const byId = new Map(quiz.map(q => [q.id, q]));
  // Source PDF and printed number also cover 機械, whose two ID schemes differ.
  const overlaps = DENKEN3_NATIVE_QUESTIONS.filter(original => original.slots.length === 1).flatMap(original =>
    quiz.filter(q => !q.part && q.sourcePdfUrl === original.sourcePdfUrl && q.qNumber === original.number)
      .map(q => ({ original, q })),
  );
  expect(overlaps.length).toBeGreaterThanOrEqual(47);
  for (const { original, q } of overlaps) {
    const path = `/denken3/${original.sitting}/${original.subject}/q${original.number}`;
    const originalParams = { edition: original.sitting, subject: original.subject, number: `q${original.number}` };
    const quizParams = { exam: q.exam, yearSeason: `${q.year}-${q.season}`, section: q.session, qnum: `q${q.qNumber}` };
    expect((await originalMetadata({ params: Promise.resolve(originalParams) })).alternates?.canonical).toBe(path);
    expect((await quizMetadata({ params: Promise.resolve(quizParams) })).alternates?.canonical).toBe(path);
    expect(examXml).toContain(`<loc>${SITE_BASE_URL}${path}</loc>`);
    expect(advertised.has(questionPagePath(q))).toBe(false);
  }
  const original = "/denken3/2025-lower/law/q1";
  const q = byId.get("denken3-2025-lower-law-q01")!;
  const html = renderToStaticMarkup(<ExamQuestionLinks exam="denken3" questions={[q]} />);
  expect(html).toContain(`href="${original}"`);
  expect(html).not.toContain(`href="${questionPagePath(q)}"`);
  const machinery = byId.get("denken3-2025-lower-machinery-q01")!;
  const machineryOriginal = "/denken3/2025-lower/machine/q1";
  const machineryHtml = renderToStaticMarkup(<ExamQuestionLinks exam="denken3" questions={[machinery]} />);
  expect(machineryHtml).toContain(`href="${questionPagePath(machinery)}"`);
  expect(machineryHtml).not.toContain(`href="${machineryOriginal}"`);
  for (const [section, canonical] of [["houki", original], ["kikai", machineryOriginal]]) {
    const path = ["q", "denken3", "2025-second", section, "q01"];
    const redirect = await resolveLegacyExam(new NextRequest(SITE_BASE_URL + "/" + path.join("/") + "?ref=archive"), {
      params: Promise.resolve({ path }),
    });
    expect(redirect.status).toBe(308);
    expect(redirect.headers.get("location")).toBe(SITE_BASE_URL + canonical + "?ref=archive");
  }
  for (const part of ["q11a", "q11b"]) {
    const path = `/q/denken3/2025-second/houki/${part}`;
    const params = { exam: "denken3", yearSeason: "2025-second", section: "houki", qnum: part };
    expect((await quizMetadata({ params: Promise.resolve(params) })).alternates?.canonical).toBe(path);
    expect(advertised.has(path)).toBe(true);
  }
});

it("keeps the machinery practice ID and tracks explanation links on the edition page", async () => {
  const edition = await ExamYearSeasonPage({ params: Promise.resolve({ exam: "denken3", yearSeason: "2025-second" }) });
  const capture = vi.spyOn(analytics, "posthogCapture").mockImplementation(() => {});
  try {
    const view = render(edition);
    const details = view.getByText("問題別の解説").closest("details")!;
    const practice = "/q/denken3/2025-second/kikai/q1";
    expect(details.querySelector('a[href="/denken3/2025-lower/machine/q1"]')).toBeNull();
    const link = details.querySelector(`a[href="${practice}"]`)!;
    link.addEventListener("click", event => event.preventDefault());
    fireEvent.click(link);
    expect(capture).toHaveBeenCalledExactlyOnceWith("question_discovery_link_clicked", { variant: "exam_year", destination: practice });
  } finally {
    capture.mockRestore();
  }
});

it("offers a collection covering each omitted strategy question after the first 200", async () => {
  const slug = "ストラテジ";
  const pool = getQuestionsByTopic(slug).filter(q => q.exam === "ip");
  expect(pool.length).toBeGreaterThanOrEqual(823);
  const html = renderToStaticMarkup(await TopicPage({ params: Promise.resolve({ slug }) }));
  const doc = new DOMParser().parseFromString(html, "text/html");
  const shown = new Set([...doc.querySelectorAll('a[href^="/q/"]')].map(a => a.getAttribute("href")));
  const more = new Set([...doc.querySelectorAll('nav[aria-label="続きの問題一覧"] a')].map(a => a.getAttribute("href")));
  expect(shown.size).toBe(200);
  for (const q of pool.filter(q => !shown.has(questionPagePath(q)))) {
    expect(more.has(`/ip/topic/${encodeURIComponent(q.category)}`) || more.has(`/ip/${q.year}-${q.season}`)).toBe(true);
  }
});

it("links to distinct canonical questions on a cross-exam topic page", async () => {
  const { slug } = getAllTopics()[0];
  const page = await TopicPage({ params: Promise.resolve({ slug }) });
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(page), "text/html");
  const paths = [...doc.querySelectorAll('a[href^="/q/"]')].map(a => a.getAttribute("href")!);
  expect(paths.length).toBeGreaterThan(0);
  expect(new Set(paths).size).toBe(paths.length);
  expect(paths.every(path => canonical.has(path))).toBe(true);
});

it("points the weather exam study reader at the published copy of the same question", async () => {
  const q = getQuestionsByExamStrict("kisho").find(q => q.id === "kisho-65-ippan-q01")!;
  expect((await studyMetadata({ params: Promise.resolve({ id: q.id }) })).alternates?.canonical).toBe(questionPagePath(q));
});

it("serves the original numbered sitemap directly and lists it after the current chunks", async () => {
  const response = await unstable_getResponseFromNextConfig({ url: SITE_BASE_URL + "/sitemap/questions/0.xml", nextConfig });
  expect(response.status).toBe(200);
  expect(getRedirectUrl(response)).toBeNull();
  const id = "0.xml";
  expect(await generateStaticParams()).toContainEqual({ id });
  const legacy = await questionSitemap(new Request(SITE_BASE_URL + "/sitemap/questions/" + id), { params: Promise.resolve({ id }) });
  expect(legacy.status).toBe(200);
  expect(legacy.headers.get("content-type")).toMatch(/^application\/xml/);
  expect((await legacy.text()).match(/<url>/g)).toHaveLength(10_000);
  const xml = await (await sitemapIndex()).text();
  expect(xml).toMatch(/<loc>[^<]+\/sitemap\/questions\/[a-z0-9-]+-1\.xml<\/loc>/);
  // 12/3 以前に送信済みの旧形式も、Google の再取得のため試験別の後ろに載せる。
  expect(xml.indexOf("/sitemap/questions/0.xml")).toBeGreaterThan(xml.search(/\/sitemap\/questions\/[a-z0-9-]+-1\.xml/));
});

it("records the source of a click without adding tracking parameters to the link", () => {
  const capture = vi.spyOn(analytics, "posthogCapture").mockImplementation(() => {});
  try {
    const path = "/q/ap/2025-spring/am/q1";
    const view = render(<QuestionDiscoveryLinks variant="qualification_top">
      <a href={path} onClick={e => e.preventDefault()}><span>問1</span></a>
    </QuestionDiscoveryLinks>);
    fireEvent.click(view.getByText("問1"));
    expect(capture).toHaveBeenCalledExactlyOnceWith("question_discovery_link_clicked", {
      variant: "qualification_top", destination: path,
    });
    expect(view.getByRole("link")).toHaveAttribute("href", path);
  } finally {
    capture.mockRestore();
  }
});
