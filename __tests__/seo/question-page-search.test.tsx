import { renderToStaticMarkup } from "react-dom/server";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import QuestionPage, { generateMetadata } from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import YearModePage from "@/app/modes/year/page";
import { ALL_QUESTIONS } from "@/data/questions";
import * as access from "@/lib/billing/practice-access";
import * as analytics from "@/lib/posthog";
import { BILLING_SAMPLE_ID } from "@/lib/billing/sample";
import { questionPagePath } from "@/lib/seo/question-url";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";
import { isReferenceOnlyQuestionId } from "@/lib/questions/assessment";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import * as relatedQuestions from "@/lib/questions/related";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import { topicTagToSlug } from "@/lib/seo/topic-names";
import { parseQuizPoolQuery, selectQuizPool } from "@/lib/questions/quiz-pool-index";
import { projectQuizPool } from "@/lib/questions/quiz-pool-build";
import { indexedTopicContinuation } from "@/lib/questions/question-topic-practice";
import type { Question } from "@/lib/questions/types";
import ministryEssays from "@/data/questions/homusho-senmonshokuin/additional-papers.json";
import courtEssays from "@/data/questions/saibansho-ippan-dai/additional-papers.json";

function props(q: Question) {
  const [, , exam, yearSeason, section, qnum] = questionPagePath(q).split("/");
  return { params: Promise.resolve({ exam, yearSeason, section, qnum }) };
}

function relatedMaterials(doc: Document) {
  return [...doc.querySelectorAll("details")].find(
    details => details.querySelector("summary")?.textContent === "関連資料（似た問題・分野・学習ガイド）",
  );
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
  const resources = relatedMaterials(document);
  expect(resources?.open).toBe(false);
  expect(resources?.querySelector('a[href^="/q/"]')).toBeTruthy();
});

it("links a shared-paper reader to distinct canonical questions in related materials", async () => {
  const params = Promise.resolve({ exam: "nw", yearSeason: "2009-autumn", section: "am1", qnum: "q2" });
  const self = (await generateMetadata({ params })).alternates?.canonical;
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage({ params })), "text/html");
  const resources = relatedMaterials(doc);
  expect(resources?.open).toBe(false);
  const paths = Array.from(doc.querySelectorAll('ul[aria-label="関連する問題"] a[href^="/q/"]'), a => a.getAttribute("href")!);
  paths.push(...Array.from(resources!.querySelectorAll('section li a[href^="/q/"]'), a => a.getAttribute("href")!));
  const published = new Set(getSitemapQuestions().map(questionPagePath));
  expect(paths.length).toBeGreaterThan(0);
  expect(new Set(paths).size).toBe(paths.length);
  expect(paths).not.toContain(self);
  expect(paths.every(path => published.has(path))).toBe(true);
});

it("puts the continuation and three related questions immediately after the full explanation", async () => {
  const q = ALL_QUESTIONS.find(q => q.id === "ap-2024h-am-q1")!;
  const document = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage(props(q))), "text/html");
  const explanation = document.querySelector("#explanation");
  expect(explanation?.querySelector("details")).toBeNull();
  expect(explanation?.textContent).toContain("事後確率");
  const nav = explanation?.nextElementSibling;
  expect(nav?.getAttribute("aria-label")).toBe("解説のあとに学ぶ");
  expect(nav?.querySelector('a[href="/q/ap/2024-spring/am/q2"]')?.textContent).toBe("次の問題へ");
  const topic = nav?.querySelector<HTMLAnchorElement>('a[href^="/quiz?"]');
  expect(topic?.textContent).toBe("この分野を続けて解く");
  const target = new URL(topic!.href);
  expect(Object.fromEntries(target.searchParams)).toMatchObject({
    mode: "topic", exam: "ap", category: "基礎理論", session: "am", exclude: q.id,
  });

  const recommendations = nav?.querySelector('ul[aria-label="関連する問題"]');
  const links = [...recommendations!.querySelectorAll('a[href^="/q/"]')];
  expect(links).toHaveLength(3);
  expect(recommendations?.closest(".paywalled-question")).toBeTruthy();
  expect(recommendations?.closest("details")).toBeNull();
  const resources = relatedMaterials(document)!;
  expect(resources.closest(".paywalled-question")).toBeNull();
  expect(resources.querySelectorAll('a[href^="/q/"]').length).toBeGreaterThan(0);
  for (const link of links) {
    expect(link.classList.contains("truncate")).toBe(false);
    expect([...link.firstElementChild!.classList]).toEqual(expect.arrayContaining(["shrink-0", "whitespace-nowrap"]));
    expect(link.lastElementChild?.classList.contains("truncate")).toBe(true);
    expect(link.getAttribute("href")).not.toBe("/q/ap/2024-spring/am/q2");
    expect(resources.querySelector(`a[href="${link.getAttribute("href")}"]`)).toBeNull();
  }
});

it("fills the inline recommendations from other years without repeating those links or the topic question", async () => {
  const params = Promise.resolve({ exam: "sokuryoshi", yearSeason: "2025-annual", section: "am", qnum: "q1" });
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage({ params })), "text/html");
  const nav = doc.querySelector('nav[aria-label="解説のあとに学ぶ"]')!;
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('ul[aria-label="関連する問題"] a')];
  const paths = links.map(link => link.getAttribute("href")!);
  expect(paths).toHaveLength(3);
  expect(new Set(paths).size).toBe(3);
  expect(paths.every(path => /^\/q\/sokuryoshi\/202[2-4]-annual\//u.test(path))).toBe(true);

  const topicHref = nav.querySelector<HTMLAnchorElement>('a[href^="/quiz?"]')!.href;
  const topicId = new URL(topicHref).searchParams.get("question");
  const topicQuestion = ALL_QUESTIONS.find(q => q.id === topicId)!;
  expect(paths).not.toContain(questionPagePath(topicQuestion));

  const resources = relatedMaterials(doc)!;
  expect(resources.open).toBe(false);
  for (const path of paths) expect(resources.querySelector(`a[href="${path}"]`)).toBeNull();
});

it("distinguishes identical question numbers and excerpts by their leading edition labels", async () => {
  const params = Promise.resolve({ exam: "kaijo-hoan-gakko", yearSeason: "2023-annual", section: "gakka-eigo", qnum: "q5" });
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage({ params })), "text/html");
  const links = [...doc.querySelectorAll('ul[aria-label="関連する問題"] a[href$="/q5"]')];
  expect(links).toHaveLength(2);
  const [first, second] = links;
  expect(first.firstElementChild?.textContent).toMatch(/^.+ 問5$/u);
  expect(second.firstElementChild?.textContent).toMatch(/^.+ 問5$/u);
  expect(first.firstElementChild?.textContent).not.toBe(second.firstElementChild?.textContent);
  expect(first.lastElementChild?.textContent).toBe(second.lastElementChild?.textContent);
});

it("keeps the printed question number and subnumber when the official label includes a long subject name", async () => {
  const q = ALL_QUESTIONS.find(q => q.id === "dekyo-charge-5-2024-round2-dekyo-analog1-q48")!;
  vi.spyOn(relatedQuestions, "getSameExamRelatedQuestions").mockReturnValue([q]);
  const params = Promise.resolve({ exam: "dekyo-charge-5", yearSeason: "2024-round2", section: "dekyo-analog1", qnum: "q52" });
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage({ params })), "text/html");
  const label = doc.querySelector(`ul[aria-label="関連する問題"] a[href="${questionPagePath(q)}"] > span:first-child`);
  expect(label?.textContent).toMatch(/第1問 \(1\)$/u);
  expect(label?.textContent).not.toContain("端末設備の接続に関する法規");
});

it("tracks opening related resources and distinguishes the two locations for clicks", async () => {
  const capture = vi.spyOn(analytics, "posthogCapture").mockImplementation(() => {});
  const q = ALL_QUESTIONS.find(q => q.id === "ap-2024h-am-q1")!;
  render(await QuestionPage(props(q)));
  const inline = within(screen.getByRole("list", { name: "関連する問題" })).getAllByRole("link")[0];
  const resources = relatedMaterials(document)!;
  const collapsed = resources.querySelector('a[href^="/q/"]')!;
  expect(inline).toBeVisible();
  expect(collapsed).not.toBeVisible();
  inline.addEventListener("click", event => event.preventDefault(), { once: true });
  fireEvent.click(inline);
  expect(capture).toHaveBeenCalledWith("question_discovery_link_clicked", {
    variant: "related_questions_inline", destination: inline.getAttribute("href"),
  });

  const summary = resources.querySelector("summary")!;
  fireEvent.click(summary);
  await waitFor(() => expect(capture).toHaveBeenCalledWith("question_discovery_resources_opened", { variant: "related_resources_collapsed" }));
  expect(collapsed).toBeVisible();
  collapsed.addEventListener("click", event => event.preventDefault(), { once: true });
  fireEvent.click(collapsed);
  expect(capture).toHaveBeenCalledWith("question_discovery_link_clicked", {
    variant: "related_resources_collapsed", destination: collapsed.getAttribute("href"),
  });
});

it("tracks the exercise URL and question ID once on each next link", async () => {
  const capture = vi.spyOn(analytics, "posthogCapture").mockImplementation(() => {});
  const q = ALL_QUESTIONS.find(q => q.id === "denken3-2025-lower-machinery-q01")!;
  render(await QuestionPage(props(q)));
  const destination = "/q/denken3/2025-second/kikai/q2";
  for (const [name, variant] of [["解説のあとに学ぶ", "explanation_footer"], ["問題ナビ", "fixed_navigation"]]) {
    const nav = screen.getByRole("navigation", { name });
    const link = within(nav).getByRole("link", { name: "次の問題へ" });
    expect(link).toHaveAttribute("href", destination);
    link.addEventListener("click", event => event.preventDefault(), { once: true });
    capture.mockClear();
    fireEvent.click(link);
    expect(capture).toHaveBeenCalledExactlyOnceWith("explanation_continuation_clicked", expect.objectContaining({
      variant, destination, nextQuestionId: "denken3-2025-lower-machinery-q02",
    }));
  }
});

it("shows the keyed reason in the answer result before the ordered choice explanations", async () => {
  const q = ALL_QUESTIONS.find(q => q.id === "ap-2025h-am-q1")!;
  render(await QuestionPage(props(q)));
  fireEvent.click(screen.getByRole("radio", { name: /^選択肢 ア/ }));
  const result = screen.getByRole("group", { name: "採点結果" });
  const choices = screen.getByRole("region", { name: "選択肢ごとの解説" });
  expect(result).toHaveTextContent("正解: エ — P→¬QとQ→¬Pはどちらも真→偽なので、前件の論理和は偽です。");
  expect(screen.getByRole("region", { name: "解説" })).toHaveTextContent("PとQが真なら、¬Pと¬Qは偽です。");
  expect(result.compareDocumentPosition(choices)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  expect(Array.from(choices.querySelectorAll("dt"), term => term.textContent)).toEqual(["ア", "イ", "ウ", "エ"]);
  expect(choices.querySelector('[data-selected-choice="true"]')).toHaveTextContent("あなたが選んだ誤答の理由");
});

it("keeps the choices, image dimensions and continuation without a manual ad reservation", async () => {
  const q = ALL_QUESTIONS.find(q => q.id === "fp2-202405-gakka-q53")!;
  const html = renderToStaticMarkup(await QuestionPage(props(q)));
  const document = new DOMParser().parseFromString(html, "text/html");
  expect(document.querySelector('[role="radiogroup"]')).not.toBeNull();
  expect(document.querySelector('[data-ad-placement], ins.adsbygoogle')).toBeNull();
  expect(document.querySelector('[aria-label="問題文"] img')?.getAttribute("width")).toBe("1009");
  expect(document.querySelector('[aria-label="問題文"] img')?.getAttribute("height")).toBe("325");
  expect(document.querySelector("#explanation")?.nextElementSibling?.getAttribute("aria-label"))
    .toBe("解説のあとに学ぶ");
});

it("omits the after-choices ad on a descriptive question", async () => {
  const html = renderToStaticMarkup(await QuestionPage({ params: Promise.resolve({
    exam: "chosashi", yearSeason: "2025-autumn", section: "am", qnum: "q11",
  }) }));
  const document = new DOMParser().parseFromString(html, "text/html");
  expect(document.querySelector('[aria-label="問題文"]')).not.toBeNull();
  expect(document.querySelector('[data-ad-placement="question_after_choices_v1"]')).toBeNull();
});

it("keeps Denken3 previous and next links on the exercise routes", async () => {
  const params = Promise.resolve({ exam: "denken3", yearSeason: "2025-second", section: "kikai", qnum: "q2" });
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage({ params })), "text/html");
  const practice = "/q/denken3/2025-second/kikai";
  expect(doc.querySelector('nav[aria-label="問題ナビ"] a')?.getAttribute("href")).toBe(`${practice}/q1`);
  expect(doc.querySelector('nav[aria-label="解説のあとに学ぶ"] a')?.getAttribute("href")).toBe(`${practice}/q3`);
  expect(doc.querySelector('link[rel="next"]')?.getAttribute("href")).toMatch(new RegExp(`${practice}/q3$`));
  expect((await generateMetadata({ params })).alternates?.canonical).toBe("/denken3/2025-lower/machine/q2");
});

it("ships the stored transcript alongside the scan", async () => {
  const q = ALL_QUESTIONS.find(q => q.id === "kogai-18-2026-annual-gakka-q17")!;
  const document = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage(props(q))), "text/html");
  const transcript = q.originalContent!.body!.trim().split(/\s+/u).find(word => word.length >= 3)!;
  expect(document.querySelector('[aria-label="原問の資料"]')?.textContent).toContain(transcript);
  expect(document.querySelector('[aria-label="問題文"] img')?.getAttribute("src")).toBe(q.imageUrls![0]);
});

it.each([...ministryEssays, ...courtEssays] as Question[])("shows the model answer for $id only inside the disclosure", async q => {
  const markup = renderToStaticMarkup(await QuestionPage(props(q)));
  const { container, getByText, unmount } = render(<div dangerouslySetInnerHTML={{ __html: markup }} />);
  try {
    const summary = getByText("学習用参考例を確認する");
    const details = summary.closest("details");
    const example = q.modelAnswer!.split("\n\n")[1];
    const paragraph = getByText(example);
    expect(details).toContainElement(paragraph);
    expect(container.querySelector("#explanation")).toHaveTextContent(q.explanation.split("。")[0]);
    expect(paragraph).not.toBeVisible();
    fireEvent.click(summary);
    expect(paragraph).toBeVisible();
  } finally {
    unmount();
  }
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

it("continues AP autumn 2009 Q1, Q2 and Q3 in order across the public page and quiz", async () => {
  const pool = ALL_QUESTIONS.filter(item => item.exam === "ap");
  const first = pool.find(item => item.id === "ap-2009a-am-q1")!;
  render(await QuestionPage(props(first)));
  const firstHref = screen.getByRole("link", { name: "この分野を続けて解く" }).getAttribute("href")!;
  const indexed = projectQuizPool(pool);
  function follow(href: string, from: Question, expectedId: string) {
    const params = new URL(href, window.location.origin).searchParams;
    expect(params.get("question")).toBe(expectedId);
    const { poolIds } = selectQuizPool(parseQuizPoolQuery(params), new Map([["ap", indexed]]));
    expect(poolIds).toContain(expectedId);
    expect(poolIds).not.toContain(from.id);
    return pool.find(item => item.id === expectedId)!;
  }

  const second = follow(firstHref, first, "ap-2009a-am-q2");
  follow(indexedTopicContinuation(second, indexed.rows).href, second, "ap-2009a-am-q3");
});

it("offers the topic list when no other same-topic question is available", async () => {
  const question = ALL_QUESTIONS.find(item => item.id === "ap-2013a-am-q75")!;
  render(await QuestionPage(props(question)));
  expect(screen.getByRole("link", { name: "分野の一覧を見る" })).toHaveAttribute("href", "/modes/topic?exam=ap&session=am");
});

it("links Denken 3 2017 power Q1 to an annual list whose sittings are playable", async () => {
  const question = ALL_QUESTIONS.find(item => item.id === "denken3-2017-primary-denryoku-q1")!;
  const view = render(await QuestionPage(props(question)));
  const href = screen.getByRole("link", { name: "年度別演習の一覧を見る" }).getAttribute("href");
  expect(href).toBe("/modes/year?exam=denken3");
  view.unmount();

  render(await YearModePage({ searchParams: Promise.resolve({ exam: "denken3" }) }));
  const sittings = screen.getAllByRole("link").filter(link => link.getAttribute("href")?.startsWith("/quiz?"));
  expect(sittings.length).toBeGreaterThan(0);
  const indexed = projectQuizPool(ALL_QUESTIONS.filter(item => item.exam === "denken3"));
  for (const link of sittings) {
    const params = new URL((link as HTMLAnchorElement).href).searchParams;
    const query = parseQuizPoolQuery(params);
    expect(query.redirectHref).toBeUndefined();
    expect(selectQuizPool(query, new Map([["denken3", indexed]])).poolIds.length).toBeGreaterThan(0);
  }
});
