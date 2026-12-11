import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import QuestionPage, { generateMetadata } from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { ALL_QUESTIONS } from "@/data/questions";
import * as access from "@/lib/billing/practice-access";
import { BILLING_SAMPLE_ID } from "@/lib/billing/sample";
import { questionPagePath } from "@/lib/seo/question-url";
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
});

it("reserves the ad after the choices and commentary by default, before the next-question link", async () => {
  vi.stubEnv("NEXT_PUBLIC_ADSENSE_QUESTION_AFTER_CHOICES_SLOT", undefined);
  const q = ALL_QUESTIONS.find(q => q.id === "fp2-202405-gakka-q53")!;
  const html = renderToStaticMarkup(await QuestionPage(props(q)));
  const document = new DOMParser().parseFromString(html, "text/html");
  const choices = document.querySelector('[role="radiogroup"]')!;
  const ad = document.querySelector('[data-ad-placement="question_after_choices_v1"]')!;
  const explanation = document.querySelector("#explanation")!;
  const next = document.querySelector('[aria-label="解説のあとに学ぶ"]')!;
  expect(ad.querySelector("ins")).toBeNull(); // No inventory until membership is checked.
  expect(ad.classList.contains("h-[100px]")).toBe(true);
  expect(document.querySelector('[aria-label="問題文"] img')?.getAttribute("width")).toBe("1009");
  expect(document.querySelector('[aria-label="問題文"] img')?.getAttribute("height")).toBe("325");
  expect(choices.compareDocumentPosition(ad)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  expect(explanation.compareDocumentPosition(ad)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  expect(ad.compareDocumentPosition(next)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
});

it("omits the after-choices ad on a descriptive question", async () => {
  const html = renderToStaticMarkup(await QuestionPage({ params: Promise.resolve({
    exam: "chosashi", yearSeason: "2025-autumn", section: "am", qnum: "q11",
  }) }));
  const document = new DOMParser().parseFromString(html, "text/html");
  expect(document.querySelector('[aria-label="問題文"]')).not.toBeNull();
  expect(document.querySelector('[data-ad-placement="question_after_choices_v1"]')).toBeNull();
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
