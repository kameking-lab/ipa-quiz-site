import { createRequire } from "node:module";
import { PassThrough } from "node:stream";
import type { ReactElement, ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import QuestionPage from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { POST } from "@/app/api/billing/question/route";
import { QuestionAnswerCard } from "@/components/quiz/QuestionAnswerCard";
import { QuestionPracticeGate } from "@/components/quiz/QuestionPracticeGate";
import { DescriptiveAnswerCard } from "@/components/quiz/DescriptiveAnswerCard";
import type { Question } from "@/lib/questions/types";
import { questionPagePath } from "@/lib/seo/question-url";

const { choice, descriptive, reference, nativeB } = vi.hoisted(() => {
  const choice: Question = {
    id: "ap-billing-detail-test", exam: "ap", year: 2025, season: "spring", session: "am", qNumber: 1,
    type: "multiple-choice", question: "公開する問題本文", choices: { ア: "選択肢その一", イ: "選択肢その二" },
    answer: "イ", officialAnswerNumber: "PROTECTED_OFFICIAL_ANSWER",
    explanation: "PROTECTED_EXPLANATION", choiceExplanations: { イ: "PROTECTED_CHOICE_EXPLANATION" },
    questionNotice: "PROTECTED_CORRECTION_NOTICE", explanationSections: [{ label: "補足", text: "PROTECTED_EXPLANATION_SECTION" }],
    category: "ネットワーク", topicTags: [], difficulty: 1, hasImage: false,
    sourcePdfUrl: "https://example.test/question.pdf", sourceAnswerUrl: "https://example.test/PROTECTED_ANSWER_SOURCE.pdf",
    sourceAttribution: "公開する出典表示", license: "IPA-public",
  };
  const descriptive: Question = {
    ...choice, id: "gyosei-billing-detail-test", exam: "gyosei", season: "annual", session: "gakka", type: "descriptive",
    choices: undefined, choiceExplanations: undefined, answer: "PROTECTED_DESCRIPTIVE_ANSWER",
    modelAnswer: "PROTECTED_MODEL_ANSWER", answerImageUrls: ["/images/PROTECTED_ANSWER_IMAGE.png"],
  };
  const reference: Question = {
    ...choice, exam: "tsushin2", year: 2025, season: "late", session: "gakka", qNumber: 21, id: "tsushin2-2025-late-gakka-q21",
  };
  const nativeB: Question = {
    ...choice, id: "ap-billing-binary-test", type: "native-b", qNumber: 2, answer: "", choices: undefined,
    nativeB: {
      mode: "binary",
      candidates: [{ id: "1", label: "公開候補1", explanation: "PROTECTED_CANDIDATE_EXPLANATION" }, { id: "2", label: "公開候補2" }],
      slots: Array.from({ length: 5 }, (_, index) => ({
        label: `空欄${index + 1}`, prompt: `公開の空欄文${index + 1}`, answer: "2", explanation: "PROTECTED_SLOT_EXPLANATION",
      })),
      bankImageUrls: ["/images/public-bank.png"],
    },
  };
  return { choice, descriptive, reference, nativeB };
});
const quota = vi.hoisted(() => ({
  enabled: true,
  paid: false,
  guestGrant: vi.fn(),
}));

vi.mock("@/data/questions", () => ({
  ALL_QUESTIONS: [choice, descriptive, reference, nativeB],
  QUESTIONS_BY_EXAM: { ap: [choice, nativeB], gyosei: [descriptive], tsushin2: [reference] },
}));
vi.mock("@/data/youtube/videos.json", async () => {
  const { firstVideo } = await import("../youtube/fixtures");
  return { default: [{
    ...firstVideo, periodCode: "spring", from: 1, to: 1, questionIds: [choice.id],
    title: "PROTECTED_VIDEO_TITLE", chapters: [{ startSec: 10, label: "問1", qNumber: 1 }],
  }] };
});
vi.mock("next/image", () => ({ default: () => null }));
vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: ReactNode }) => <a href={href}>{children}</a>,
}));
vi.mock("lucide-react", async (importOriginal) => {
  const icon = () => null;
  return {
    ...await importOriginal<typeof import("lucide-react")>(),
    AlertTriangle: icon, ArrowLeft: icon, ArrowRight: icon, Code2: icon,
    ExternalLink: icon, FileText: icon, GraduationCap: icon,
  };
});
vi.mock("@/components/term-relations/CurrentLearningLinks", () => ({ CurrentLearningLinks: () => null }));
vi.mock("@/lib/questions/pool-server", () => ({
  findQuestionById: async (id: string) => [choice, descriptive, reference].find(q => q.id === id),
}));
vi.mock("@/lib/billing/config", () => ({
  billingConfig: () => ({ mode: "mock", freeDaily: 10 }),
  gateReady: () => quota.enabled,
}));
vi.mock("@/lib/billing/subscription/config", () => ({ monthlySelected: () => false }));
vi.mock("@/lib/billing/runtime", () => ({
  optionalBillingSession: async () => quota.paid ? { user: { id: "member" } } : null,
  sameOrigin: () => {},
  json: (value: unknown, status = 200) => Response.json(value, { status }),
}));
vi.mock("@/lib/billing/guest-practice", () => ({
  guestRealm: () => "test",
  readGuestCookie: () => "guest",
  guestGrant: quota.guestGrant,
  resetAt: () => "2026-12-01T15:00:00.000Z",
}));
vi.mock("@/lib/billing/conversion", () => ({
  conversionChannel: () => "web",
  recordConversion: async () => false,
}));
vi.mock("@/lib/ai/access-config", () => ({ aiQuotaEnabled: () => true }));
vi.mock("@/lib/billing/study-membership", () => ({
  studyMembership: async () => quota.paid ? { source: "web" } : null,
}));

// Next bundles its Flight renderer. Give only that renderer React's server
// entry so the same test can also render and hydrate with ordinary React DOM.
const requireNode = createRequire(import.meta.url);
type ModuleResolution = (specifier: string, context: { parentURL?: string }) => object;
const { registerHooks }: {
  registerHooks(hooks: { resolve: (specifier: string, context: { parentURL?: string }, nextResolve: ModuleResolution) => object }): { deregister(): void };
} = requireNode("node:module");
const reactServer = requireNode.resolve("next/dist/compiled/react/react.react-server");
const serverResolution = registerHooks({
  resolve(specifier, context, nextResolve) {
    const serverReact = specifier === "react" && context.parentURL?.includes("react-server-dom-webpack-server.");
    return nextResolve(serverReact ? reactServer : specifier, context);
  },
});
const flight: {
  registerClientReference(component: object, id: string, name: string): void;
  renderToPipeableStream(model: ReactElement, manifest: object, options: { onError: (error: unknown) => void }): { pipe(destination: PassThrough): void };
} = requireNode("next/dist/compiled/react-server-dom-webpack/server.node");
serverResolution.deregister();

// Vitest does not compile "use client" imports into a Next client manifest.
const clientManifest = Object.fromEntries(Object.entries({
  QuestionAnswerCard, QuestionPracticeGate, DescriptiveAnswerCard,
}).map(([name, component]) => {
  flight.registerClientReference(component, "test:question-page", name);
  return [`test:question-page#${name}`, { id: name, name, chunks: [] }];
}));

async function renderFlight(page: ReactElement) {
  const stream = new PassThrough();
  let payload = "";
  return new Promise<string>((resolve, reject) => {
    stream.setEncoding("utf8");
    stream.on("data", (chunk: string) => { payload += chunk; });
    stream.on("end", () => resolve(payload));
    stream.on("error", reject);
    flight.renderToPipeableStream(page, clientManifest, { onError: reject }).pipe(stream);
  });
}

async function renderPage(question: Question) {
  const path = questionPagePath(question);
  const [, , exam, yearSeason, section, qnum] = path.split("/");
  window.history.replaceState({}, "", path);
  return QuestionPage({ params: Promise.resolve({ exam, yearSeason, section, qnum }) });
}

function structuredData(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.querySelector('script[type="application/ld+json"]')?.textContent ?? "";
}

function expectPublicPayload(payload: string, question: Question) {
  expect(payload).toContain(question.question);
  expect(payload).toContain("LearningResource");
  expect(payload).toContain("BreadcrumbList");
  expect(payload).toContain("paywalled-question");
  expect(payload).not.toMatch(/acceptedAnswer|suggestedAnswer|VideoObject|PROTECTED_/);
}

beforeEach(() => {
  quota.enabled = true;
  quota.paid = false;
  quota.guestGrant.mockReset();
  vi.stubEnv("WEB_STRICT_CONTENT_GATE", "false");
  vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", "false");
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it.each([
  { name: "無料枠内の10問目", paid: false, limited: false },
  { name: "無料枠到達後の未閲覧問題", paid: false, limited: true },
  { name: "有料会員", paid: true, limited: false },
])("$name の初期 HTML・RSC・JSON-LD は公開情報だけを送り、許可後に解答を表示する", async ({ paid, limited }) => {
  quota.paid = paid;
  quota.guestGrant.mockResolvedValue(limited ? { status: "limit", ids: [] } : { status: "ok", used: 10 });
  const grants: Response[] = [];
  const api = vi.fn(async (url: string, init: RequestInit) => {
    if (url !== "/api/billing/question") return Response.json({});
    const response = await POST(new Request(new URL(url, window.location.origin), init));
    grants.push(response.clone());
    return response;
  });
  vi.stubGlobal("fetch", api);

  const page = await renderPage(choice);
  const html = renderToStaticMarkup(page);
  const rsc = await renderFlight(page);
  for (const payload of [html, rsc]) {
    expectPublicPayload(payload, choice);
    expect(payload).toContain(choice.choices!.イ);
    expect(payload).toContain(choice.sourceAttribution);
  }
  expectPublicPayload(structuredData(html), choice);
  expect(api).not.toHaveBeenCalled();

  const { container } = render(page);
  if (limited) {
    expect(await screen.findByRole("heading", { name: "今日の無料10問はここまで" })).toBeVisible();
    expect(screen.getByText(choice.choices!.イ!)).toBeVisible();
    expect(container.innerHTML).not.toContain("PROTECTED_");
  } else {
    fireEvent.click(await screen.findByRole("radio", { name: /選択肢 イ: 選択肢その二/ }));
    expect(await screen.findByText(choice.explanation)).toBeVisible();
    expect(screen.getByText(choice.choiceExplanations!.イ!)).toBeVisible();
    expect(screen.getByRole("link", { name: "YouTubeで見る" })).toHaveAttribute("href", "https://www.youtube.com/watch?v=TestVideo01&t=10s");
    expect(container.innerHTML).toContain("VideoObject");
  }
  expect(grants).toHaveLength(1);
  const grant = grants[0];
  expect(grant.status).toBe(limited ? 429 : 200);
  const body = await grant.json();
  if (limited) {
    expect(body.error).toBe("daily_limit");
    expect(body).not.toHaveProperty("question");
    expect(body).not.toHaveProperty("explanationVideo");
  } else {
    expect(body.question).toMatchObject({ answer: choice.answer, explanation: choice.explanation });
    expect(body.explanationVideo).toMatchObject({ startSec: 10, video: { title: "PROTECTED_VIDEO_TITLE" } });
  }
  expect(quota.guestGrant).toHaveBeenCalledTimes(paid ? 0 : 1);
  expectPublicPayload(structuredData(container.innerHTML), choice);
});

it("keeps model answers out of the gated payload and restores the published answer markup with the gate off", async () => {
  const gated = await renderPage(descriptive);
  expectPublicPayload(await renderFlight(gated), descriptive);
  expectPublicPayload(structuredData(renderToStaticMarkup(gated)), descriptive);

  quota.enabled = false;
  const open = await renderPage(descriptive);
  const html = renderToStaticMarkup(open);
  expect(structuredData(html)).toContain("suggestedAnswer");
  expect(structuredData(html)).toContain(descriptive.modelAnswer);
  expect(await renderFlight(open)).toContain(descriptive.explanation);
  const openChoiceHtml = renderToStaticMarkup(await renderPage(choice));
  expect(structuredData(openChoiceHtml)).toContain("acceptedAnswer");
  expect(openChoiceHtml).toContain("VideoObject");
});

it("publishes the native-B word bank and slot prompts without serializing nested answers", async () => {
  const page = await renderPage(nativeB);
  for (const payload of [await renderFlight(page), renderToStaticMarkup(page)]) {
    expectPublicPayload(payload, nativeB);
    expect(payload).toContain("公開候補2");
    expect(payload).toContain("公開の空欄文5");
    expect(payload).toContain("/images/public-bank.png");
    expect(payload).not.toContain('"answer"');
  }
});

it("grants published reference answers only on the detail surface and only after quota approval", async () => {
  const request = (detail?: boolean) => new Request("https://example.test/api/billing/question", {
    method: "POST", body: JSON.stringify({ id: reference.id, detail }),
  });
  expect((await POST(request())).status).toBe(409);
  expect(quota.guestGrant).not.toHaveBeenCalled();

  quota.guestGrant.mockResolvedValueOnce({ status: "limit" }).mockResolvedValueOnce({ status: "ok", used: 1 });
  const limited = await POST(request(true));
  expect(limited.status).toBe(429);
  expect(await limited.json()).not.toHaveProperty("question");
  const granted = await POST(request(true));
  expect(granted.status).toBe(200);
  expect(await granted.json()).toMatchObject({ question: { id: reference.id, answer: reference.answer } });
});
