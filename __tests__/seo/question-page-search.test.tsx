import { renderToStaticMarkup } from "react-dom/server";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import QuestionPage, { generateMetadata } from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { ALL_QUESTIONS } from "@/data/questions";
import * as access from "@/lib/billing/practice-access";
import * as analytics from "@/lib/posthog";
import { BILLING_SAMPLE_ID } from "@/lib/billing/sample";
import { questionPagePath } from "@/lib/seo/question-url";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";
import { isReferenceOnlyQuestionId } from "@/lib/questions/assessment";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import { topicTagToSlug } from "@/lib/seo/topic-names";
import { parseQuizPoolQuery, selectQuizPool } from "@/lib/questions/quiz-pool-index";
import { projectQuizPool } from "@/lib/questions/quiz-pool-build";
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
  expect(resources?.querySelector('a[href^="/q/"]')).not.toBeNull();
});

it("links a shared-paper reader to distinct canonical questions in related materials", async () => {
  const params = Promise.resolve({ exam: "nw", yearSeason: "2009-autumn", section: "am1", qnum: "q2" });
  const self = (await generateMetadata({ params })).alternates?.canonical;
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage({ params })), "text/html");
  const paths = [...doc.querySelectorAll('details[open] section li a[href^="/q/"]')].map(a => a.getAttribute("href")!);
  const published = new Set(getSitemapQuestions().map(questionPagePath));
  expect(paths.length).toBeGreaterThan(0);
  expect(new Set(paths).size).toBe(paths.length);
  expect(paths).not.toContain(self);
  expect(paths.every(path => published.has(path))).toBe(true);
});

it("puts both continuation links immediately after the full explanation in the public question page", async () => {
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
});

it("uses the original reader's URL and question ID for both next links", async () => {
  const capture = vi.spyOn(analytics, "posthogCapture").mockImplementation(() => {});
  const q = ALL_QUESTIONS.find(q => q.id === "denken3-2025-lower-machinery-q01")!;
  render(await QuestionPage(props(q)));
  const destination = "/denken3/2025-lower/machine/q2";
  for (const [name, variant] of [["解説のあとに学ぶ", "explanation_footer"], ["問題ナビ", "fixed_navigation"]]) {
    const nav = screen.getByRole("navigation", { name });
    const link = within(nav).getByRole("link", { name: "次の問題へ" });
    expect(link).toHaveAttribute("href", destination);
    link.addEventListener("click", event => event.preventDefault(), { once: true });
    capture.mockClear();
    fireEvent.click(link);
    expect(capture).toHaveBeenCalledExactlyOnceWith("explanation_continuation_clicked", expect.objectContaining({
      variant, destination, nextQuestionId: "denken3-2025-lower-machine-q02",
    }));
  }
});

it("moves the opening reason into the answer result before the ordered choice explanations", async () => {
  const q = ALL_QUESTIONS.find(q => q.id === "ap-2025h-am-q1")!;
  render(await QuestionPage(props(q)));
  fireEvent.click(screen.getByRole("radio", { name: /^選択肢 ア/ }));
  const result = screen.getByRole("group", { name: "採点結果" });
  const choices = screen.getByRole("region", { name: "選択肢ごとの解説" });
  expect(result).toHaveTextContent("正解: エ — PとQが真なら、¬Pと¬Qは偽です。");
  expect(result.compareDocumentPosition(choices)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  expect(Array.from(choices.querySelectorAll("dt"), term => term.textContent)).toEqual(["ア", "イ", "ウ", "エ"]);
  expect(choices.querySelector('[data-selected-choice="true"]')).toHaveTextContent("あなたが選んだ誤答の理由");
});

it("places the configured ad after the choices, full commentary and continuation links", async () => {
  vi.stubEnv("NEXT_PUBLIC_ADSENSE_Q_AUTO_ADS_EXCLUDED", "true");
  vi.stubEnv("NEXT_PUBLIC_ADSENSE_QUESTION_AFTER_CHOICES_SLOT", "1234567890");
  const q = ALL_QUESTIONS.find(q => q.id === "fp2-202405-gakka-q53")!;
  const html = renderToStaticMarkup(await QuestionPage(props(q)));
  const document = new DOMParser().parseFromString(html, "text/html");
  const choices = document.querySelector('[role="radiogroup"]')!;
  const ad = document.querySelector('[data-ad-placement="question_after_choices_v1"]')!;
  const explanation = document.querySelector("#explanation")!;
  const next = document.querySelector('[aria-label="解説のあとに学ぶ"]')!;
  expect(ad.querySelector("ins")).toBeNull(); // No inventory until membership is checked.
  expect(document.querySelector('[aria-label="問題文"] img')?.getAttribute("width")).toBe("1009");
  expect(document.querySelector('[aria-label="問題文"] img')?.getAttribute("height")).toBe("325");
  expect(choices.compareDocumentPosition(ad)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  expect(explanation.compareDocumentPosition(ad)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  expect(explanation.nextElementSibling).toBe(next);
  expect(document.querySelectorAll('[data-ad-placement="question_after_choices_v1"]')).toHaveLength(1);
  expect(next.compareDocumentPosition(ad)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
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

it.each([
  ["ap-2009a-am-q1", true],
  ["ap-2013a-am-q75", false],
] as const)("continues %s at a different question or offers the topic list", async (id, canContinue) => {
  const q = ALL_QUESTIONS.find(item => item.id === id)!;
  const document = new DOMParser().parseFromString(renderToStaticMarkup(await QuestionPage(props(q))), "text/html");
  const navigation = document.querySelector('nav[aria-label="解説のあとに学ぶ"]')!;
  const topic = [...navigation.querySelectorAll("a")].find(link => link.textContent === (canContinue ? "この分野を続けて解く" : "分野の一覧を見る"))!;
  const target = new URL(topic.href);
  if (!canContinue) {
    expect(target.pathname).toBe("/modes/topic");
    expect(target.searchParams.get("exam")).toBe("ap");
    return;
  }
  const initial = target.searchParams.get("question");
  expect(initial).toBeTruthy();
  expect(initial).not.toBe(id);
  const query = parseQuizPoolQuery(target.searchParams);
  const indexed = projectQuizPool(ALL_QUESTIONS.filter(item => item.exam === q.exam));
  const { poolIds } = selectQuizPool(query, new Map([[q.exam, indexed]]));
  expect(poolIds).toContain(initial);
  expect(poolIds).not.toContain(id);
});
