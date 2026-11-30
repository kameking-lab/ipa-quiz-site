import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuestionPracticeGate } from "@/components/quiz/QuestionPracticeGate";
import { PurchaseStatus } from "@/app/billing/PurchaseStatus";
import { planStartHref, safeQuizReturn, saveQuizReturn } from "@/lib/billing/quiz-return";
import { resetFunnelEventsForTest } from "@/lib/billing/funnel-client";
import { buildQuestionJsonLd, withQuotaPaywall } from "@/lib/seo/question-jsonld";
import type { Question } from "@/lib/questions/types";

const access = { kind: "guest", freeDaily: 10, remaining: 0, resetAt: "2026-11-07T15:00:00.000Z", retryAfter: null };
const preview = { exam: "ap", choices: { ア: "選択肢テキスト" } } as const;
const question: Question = {
  id: "quota-jsonld-question", exam: "ap", year: 2023, season: "spring", session: "am", qNumber: 1,
  type: "multiple-choice", question: "問題文のテスト", choices: { ア: "選択肢一", イ: "選択肢二" },
  answer: "ア", explanation: "解説文のテスト", category: "ネットワーク", topicTags: [],
  difficulty: 1, hasImage: false, sourcePdfUrl: "https://example.test/question.pdf", license: "IPA-public",
};
const beacon = vi.fn<(url: string, data: Blob) => boolean>(() => true);
beforeEach(() => {
  window.history.replaceState({}, "", "/q/ap/2023-spring/am/1");
  resetFunnelEventsForTest();
  beacon.mockClear();
  Object.defineProperty(navigator, "sendBeacon", { configurable: true, value: beacon });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); sessionStorage.clear(); vi.restoreAllMocks(); });
const read = (blob: Blob) => new Promise<string>(resolve => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.readAsText(blob); });
const funnelCalls = () => beacon.mock.calls.filter(([url]) => url === "/api/funnel");
const events = () => funnelCalls().map(call => ({ text: () => read(call[1]) }));

describe("individual question pages count toward the shared daily free 10", () => {
  it("keeps the public preview past the quota, shows the limit screen and counts free_limit_reached", async () => {
    const fetcher = vi.fn(async () => Response.json({ error: "daily_limit", access }, { status: 429 }));
    vi.stubGlobal("fetch", fetcher);
    const { container } = render(<QuestionPracticeGate id="ap-2023h-am-q1" preview={preview} />);
    expect(await screen.findByRole("heading", { name: "今日の無料10問はここまで" })).toBeTruthy();
    expect(screen.getByText("選択肢テキスト")).toBeVisible();
    expect(container.querySelector(".paywalled-question")).toBeEmptyDOMElement();
    expect(screen.getByRole("link", { name: /月額プランに申し込む/ })).toHaveAttribute("href", "/billing/start?returnTo=" + encodeURIComponent("/q/ap/2023-spring/am/1"));
    expect(fetcher).toHaveBeenCalledWith("/api/billing/question", expect.objectContaining({ method: "POST", body: JSON.stringify({ id: "ap-2023h-am-q1", shuffle: false, detail: true }) }));
    await waitFor(() => expect(funnelCalls()).toHaveLength(1));
    expect(await events()[0].text()).toBe(JSON.stringify({ event: "free_limit_reached" }));
    const conversions = beacon.mock.calls.filter(([url]) => url === "/api/funnel/conversion");
    expect(conversions).toHaveLength(1);
    expect(await read(conversions[0][1])).toBe(JSON.stringify({ event: "offer_viewed" }));
  });
  it.each([["billing_unavailable", 503], ["not_found", 404]])("keeps only the preview after %s and offers a retry", async (error, status) => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error, access }, { status })));
    const { container } = render(<QuestionPracticeGate id="q" preview={preview} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("利用枠を確認できませんでした。");
    expect(screen.getByText("選択肢テキスト")).toBeVisible();
    expect(screen.getByRole("button", { name: "再確認" })).toBeVisible();
    expect(screen.queryByRole("heading", { name: "今日の無料10問はここまで" })).toBeNull();
    expect(container.querySelector(".paywalled-question")).toBeEmptyDOMElement();
  });
  it("gives crawlers the public preview without counting", async () => {
    const fetcher = vi.fn(); vi.stubGlobal("fetch", fetcher);
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)");
    const { container } = render(<QuestionPracticeGate id="q" preview={preview} />);
    await act(async () => {});
    expect(fetcher).not.toHaveBeenCalled();
    expect(screen.getByText("選択肢テキスト")).toBeVisible();
    expect(container.querySelector(".paywalled-question")).toBeEmptyDOMElement();
  });
  it("declares the protected part as paywalled content", () => {
    const plain = buildQuestionJsonLd({ question, pageUrlAbs: "https://www.kakomon-ai.jp/q/x", title: "t" });
    const marked = withQuotaPaywall(plain) as unknown as { "@graph": { "@type": string; isAccessibleForFree?: boolean; hasPart?: unknown }[] };
    const resource = marked["@graph"].find(node => node["@type"] === "LearningResource")!;
    expect(resource.isAccessibleForFree).toBe(false);
    const original = plain["@graph"][0] as unknown as { isAccessibleForFree: boolean; hasPart: unknown };
    expect(resource.hasPart).toEqual([
      expect.objectContaining({ "@type": "Question", text: question.question }),
      { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: ".paywalled-question" },
    ]);
    expect(resource.hasPart).not.toEqual(expect.arrayContaining([expect.objectContaining({ acceptedAnswer: expect.anything() })]));
    expect(original.hasPart).toHaveProperty("acceptedAnswer");
    expect(original.isAccessibleForFree).toBe(true);
  });
  it("keeps the paywall marker when the original question is image-only", () => {
    const imageQuestion: Question = { ...question, choices: { ア: "原本のア", イ: "原本のイ" } };
    const plain = buildQuestionJsonLd({ question: imageQuestion, pageUrlAbs: "https://www.kakomon-ai.jp/q/x", title: "t" });
    expect(plain["@graph"][0]).not.toHaveProperty("hasPart");
    expect(withQuotaPaywall(plain)["@graph"][0]).toMatchObject({
      isAccessibleForFree: false,
      hasPart: [{ "@type": "WebPageElement", cssSelector: ".paywalled-question" }],
    });
  });
});

describe("return path after purchase", () => {
  it("accepts question and quiz pages but never billing, sign-in, API or other origins", () => {
    expect(safeQuizReturn("/q/ap/2023-spring/am/1")).toBe("/q/ap/2023-spring/am/1");
    expect(safeQuizReturn("/quiz?mode=year&question=q1")).toBe("/quiz?mode=year&question=q1");
    expect(safeQuizReturn("/essay/pm/pm-2024-q1")).toBe("/essay/pm/pm-2024-q1");
    for (const bad of ["/quiz?mode=year", "/billing", "/billing/start?returnTo=/q/a", "/auth/signin", "/api/funnel", "//evil.example/q", "https://evil.example/q", "/q/a#x", "/q/\\evil"]) expect(safeQuizReturn(bad)).toBeNull();
    expect(planStartHref("/q/a")).toBe("/billing/start?returnTo=%2Fq%2Fa");
    expect(planStartHref("https://evil.example")).toBe("/billing/start");
  });
  it("goes straight back to the question once the purchase is confirmed, counting purchase_returned", async () => {
    saveQuizReturn(sessionStorage, "/q/ap/2023-spring/am/1", Date.now(), "order-1");
    const replace = vi.fn();
    vi.stubGlobal("location", { ...window.location, replace });
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ billingModel: "subscription", entitled: true, expiresAt: null, purchase: { id: "order-1", status: "paid", expiresAt: null } })));
    render(<PurchaseStatus order="order-1" testMode={false} />);
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/q/ap/2023-spring/am/1"));
    expect(await events()[0].text()).toBe(JSON.stringify({ event: "purchase_returned" }));
  });
  it("counts a return from Checkout without paying", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ entitled: false, expiresAt: null, purchase: { id: "order-2", status: "pending", expiresAt: null } })));
    render(<PurchaseStatus order="order-2" canceled testMode={false} />);
    await waitFor(() => expect(beacon).toHaveBeenCalled());
    expect(await events()[0].text()).toBe(JSON.stringify({ event: "checkout_canceled" }));
  });
});
