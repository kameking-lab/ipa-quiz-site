import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { FE_QUESTIONS_2024_CBT_KAMOKU_A } from "@/data/questions/fe/by-year/2024-cbt-kamoku-a";
import type { LLMProvider } from "@/lib/ai/provider";
import { POST } from "@/app/api/copilot/exam-library/route";
import { POST as postCopilot } from "@/app/api/copilot/route";

const comparisonQuestion = FE_QUESTIONS_2024_CBT_KAMOKU_A.find(q => q.qNumber === 4)!;
const io = vi.hoisted(() => ({
  access: vi.fn(), limit: vi.fn(), service: vi.fn(), cap: vi.fn(), cost: vi.fn(),
  reserve: vi.fn(), settle: vi.fn(), countPaid: vi.fn(),
  generate: vi.fn<LLMProvider["streamChat"]>(),
}));
vi.mock("@/lib/ai/access-server", () => ({ resolveAiAccess: io.access }));
vi.mock("@/lib/ai/normal-use-server", () => ({ checkAiNormalUse: io.limit, checkFreeAiServiceUse: io.service }));
vi.mock("@/lib/ai/question-quota-kv", () => ({
  questionQuotaStore: { reserve: io.reserve, settle: io.settle }, recordPaidAiQuestion: io.countPaid,
}));
vi.mock("@/lib/ai/cost-guard", async importOriginal => ({
  ...await importOriginal<typeof import("@/lib/ai/cost-guard")>(), checkMonthlyCostCap: io.cap, recordAiCost: io.cost,
}));
vi.mock("@/lib/ai/provider", () => ({ getProvider: () => ({ name: "gemini", streamChat: io.generate }) }));
vi.mock("@/lib/monitoring/sentry", () => ({ captureException: vi.fn() }));
vi.mock("@/lib/copilot/source", () => ({ getCopilotSource: () => ({
  getQuestion: (id: string) => id === comparisonQuestion.id ? comparisonQuestion : ({
    id: "ap-2023h-am-q1", exam: "ap", year: 2023, season: "spring", session: "am",
    qNumber: 1, type: "multiple-choice", question: "テスト問題", category: "テクノロジ系",
    topicTags: [], choices: { ア: "選択肢" }, answer: "ア", explanation: "解説",
  }),
}) }));
vi.mock("@/lib/copilot/rag-pipeline", () => ({
  runCopilotRAGPipeline: ({ question }: { question: { id: string } }) => ({
    hasGrounding: question.id === comparisonQuestion.id,
    ragResult: { passages: [{ doc: { id: "q:" + question.id } }], topScore: 30, rerankerUsed: "none" },
    ragDirective: null, ragContextBlock: "", citationFooter: "\n- [1] [問題](/q/fe)",
  }),
}));
vi.mock("@/lib/billing/content-policy", () => ({ strictContentGateEnabled: () => false }));
vi.mock("@/lib/exam-library-catalog", () => ({ findExamEntry: () => ({
  label: "試験", subject: "科目", pdfUrl: "https://example.test/test.pdf",
}) }));
vi.mock("@/lib/exam-library-papers", () => ({ loadExamPaper: () => [{
  id: "test-q1", number: 1, text: "テスト問題", images: [], choiceCount: 4, sourcePages: [1],
}] }));

function send(endpoint = "exam-library") {
  const library = endpoint === "exam-library";
  const question = library ? { examId: "lckohyo-TEST01", questionId: "test-q1" } : { question: { id: "ap-2023h-am-q1" } };
  return (library ? POST : postCopilot)(new Request("https://example.test/api/copilot" + (library ? "/exam-library" : ""), {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...question, messages: [{ role: "user", content: "考え方を教えて" }] }),
  }));
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("AI_QUOTA_ROLLOUT", "true");
  vi.stubEnv("GEMINI_API_KEY", "");
  vi.stubEnv("COPILOT_RAG_ENABLED", "false");
  const resetAt = Date.now() + 60_000;
  io.access.mockResolvedValue({ kind: "free", subject: "test-subject" });
  io.limit.mockResolvedValue({ ok: true });
  io.service.mockResolvedValue({ ok: true });
  io.cap.mockResolvedValue({ allowed: true, reservation: { id: "budget" } });
  io.reserve.mockResolvedValue({ status: "reserved", remaining: 2, resetAt, lease: { expiresAt: resetAt } });
  io.settle.mockResolvedValue({ status: "completed", remaining: 2, resetAt });
  io.generate.mockImplementation(async function* (input) {
    yield "テストの回答";
    input.onComplete?.({ finishReason: "STOP", truncated: false, promptTokens: 18, totalTokens: 25 });
  });
});
afterEach(() => vi.unstubAllEnvs());

it("delivers the completed free answer, settles once and records provider usage", async () => {
  const reply = await send();
  expect(reply.status).toBe(200);
  expect(await reply.text()).toContain("テストの回答");
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), true);
  expect(io.cost).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ inputTokens: 18, outputTokens: 7 }));
});

it("delivers and settles a free answer that reached the output limit", async () => {
  io.generate.mockImplementation(async function* (input) {
    yield "テストの途中回答";
    input.onComplete?.({ finishReason: "MAX_TOKENS", truncated: true });
  });
  const reply = await send();
  expect(reply.status).toBe(200);
  expect(await reply.text()).toMatch(/^テストの途中回答\n\n\[応答の途中終了\]/);
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), true);
  expect(io.cost).toHaveBeenCalledOnce();
});

it("releases the free slot when the response body is cancelled before delivery", async () => {
  const buffered = Promise.withResolvers<void>();
  io.generate.mockImplementation(async function* ({ signal }) {
    yield "未配信の途中回答";
    const cancellation = new Promise<never>((_, reject) => {
      signal?.addEventListener("abort", () => reject(signal.reason), { once: true });
    });
    buffered.resolve();
    await cancellation;
  });
  io.settle.mockResolvedValue({ status: "released", remaining: 3, resetAt: Date.now() + 60_000 });
  const reply = await send();
  await buffered.promise;
  await reply.body!.cancel();
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), false);
  expect(io.cost).toHaveBeenCalledOnce();
});

it("keeps the free slot confirmed when the response body is cancelled after delivery", async () => {
  const finishCost = Promise.withResolvers<void>();
  io.cost.mockReturnValue(finishCost.promise);
  const reply = await send();
  const reader = reply.body!.getReader();
  const { value } = await reader.read();
  expect(new TextDecoder().decode(value)).toBe("テストの回答");
  const cancel = reader.cancel();
  finishCost.resolve();
  await cancel;
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), true);
  expect(io.cost).toHaveBeenCalledOnce();
});

it.each(["copilot", "exam-library"])("%s delivers a free answer even when quota settlement fails", async endpoint => {
  io.settle.mockRejectedValue(new Error("unavailable"));
  const reply = await send(endpoint);
  expect(reply.status).toBe(200);
  expect(reply.headers.get("X-AI-Quota-Consumed")).toBe("pending");
  const text = await reply.text();
  expect(text).toContain("テストの回答");
  expect(text).not.toContain("[エラー]");
  const lease = io.settle.mock.calls[0][0];
  expect(io.settle.mock.calls).toEqual([[lease, true], [lease, true], [lease, false]]);
  expect(io.cost).toHaveBeenCalledTimes(1);
});

it.each(["free", "paid"])("stops the %s request at the monthly cost guard", async (kind) => {
  io.access.mockResolvedValue({ kind, subject: "test-subject" });
  io.cap.mockResolvedValue({ allowed: false, reason: "cost_capped" });
  const reply = await send();
  expect(reply.status).toBe(503);
  expect(reply.headers.get("X-AI-RateLimit-Scope")).toBe("service-cost");
  expect(io.limit).toHaveBeenCalledOnce();
  if (kind === "free") {
    expect(io.reserve).toHaveBeenCalledBefore(io.cap);
    expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), false);
  } else {
    expect(io.reserve).not.toHaveBeenCalled();
  }
  expect(io.service).not.toHaveBeenCalled();
  expect(io.generate).not.toHaveBeenCalled();
});
it("delivers paid answers during a free quota outage, with normal-use and cost guards active", async () => {
  io.access.mockResolvedValue({ kind: "paid", subject: "test-subject" });
  io.reserve.mockRejectedValue(new Error("unavailable"));
  io.countPaid.mockRejectedValue(new Error("statistics unavailable"));
  const reply = await send();
  expect(reply.status).toBe(200);
  expect(await reply.text()).toContain("テストの回答");
  expect(io.limit).toHaveBeenCalledOnce();
  expect(io.cap).toHaveBeenCalledOnce();
  expect(io.cost).toHaveBeenCalledOnce();
  expect(io.reserve).not.toHaveBeenCalled();
});
it("settles the same reservation when the client cancels during accounting after reading the answer", async () => {
  const completion = Promise.withResolvers<unknown>();
  io.settle.mockReturnValueOnce(completion.promise);
  const reply = await send();
  const reader = reply.body!.getReader();
  expect(new TextDecoder().decode((await reader.read()).value)).toBe("テストの回答");
  const cancelled = reader.cancel();
  completion.resolve({ status: "completed", remaining: 2, resetAt: Date.now() + 60_000 });
  await cancelled;
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), true);
  expect(io.cost).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ inputTokens: 18, outputTokens: 7 }));
});

it.each(["copilot", "exam-library"])("%s checks the IP but skips the shared service counter and cost cap for exhausted quota", async (endpoint) => {
  io.reserve.mockResolvedValue({ status: "exhausted", remaining: 0, resetAt: Date.now() + 60_000 });
  const response = await send(endpoint);
  expect(await response.json()).toMatchObject({ error: "ai_daily_quota_exhausted" });
  expect(io.limit).toHaveBeenCalledTimes(1);
  expect(io.service).not.toHaveBeenCalled();
  expect(io.cap).not.toHaveBeenCalled();
  expect(io.generate).not.toHaveBeenCalled();
});

it.each(["copilot", "exam-library"])("%s releases a free slot when the shared service cap rejects the generation", async (endpoint) => {
  io.service.mockResolvedValue({ ok: false, scope: "service-global", reason: "hour", resetAt: Date.now() + 60_000 });
  io.settle.mockResolvedValue({ status: "released", remaining: 3, resetAt: Date.now() + 60_000 });
  const response = await send(endpoint);
  expect(response.status).toBe(429);
  expect(await response.json()).toMatchObject({ error: "rate_limited", scope: "service-global" });
  expect(io.reserve).toHaveBeenCalledBefore(io.service);
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), false);
  expect(io.cost).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ inputTokens: 0, outputTokens: 0 }));
  expect(io.generate).not.toHaveBeenCalled();
});

function compare(selectedChoice: string, comparisonChoices = ["69", "73", "77", "80"]) {
  return postCopilot(new Request("https://example.test/api/copilot", {
    method: "POST",
    body: JSON.stringify({
      question: { id: comparisonQuestion.id }, selectedChoice, comparisonChoices,
      quickAction: "why-wrong", responseLength: "short", messages: [{ role: "user", content: "比較" }],
    }),
  }));
}

it("並べ替え後も同じ誤答だけが再試行になり、同じ記号の別の誤答は新規になる", async () => {
  const completed = new Set<string>();
  io.reserve.mockImplementation(async ({ limit }, request) => {
    const key = JSON.stringify(request);
    const resetAt = Date.now() + 60_000;
    return {
      status: completed.has(key) ? "repeat" : "reserved",
      remaining: limit - completed.size, resetAt, lease: { key, expiresAt: resetAt },
    };
  });
  io.settle.mockImplementation(async ({ key }, delivered) => {
    if (delivered) completed.add(key);
    return { status: delivered ? "completed" : "released", remaining: 0, resetAt: Date.now() + 60_000 };
  });
  io.generate.mockImplementation(async function* (input) {
    yield JSON.stringify({ status: "compared", sentence: "改善後の値を両方使うと、稼働率は80％です。[1]" });
    input.onComplete?.({ finishReason: "STOP", truncated: false });
  });

  const shuffled = ["77", "80", "69", "73"];
  for (const [key, choices, expected, count] of [
    ["ア", undefined, "pending", 1], // 69
    ["ア", shuffled, "pending", 2], // 77
    ["ウ", undefined, "0", 2], // 77
    ["ウ", shuffled, "0", 2], // 69
  ] as const) {
    const response = await compare(key, choices);
    expect(response.headers.get("X-AI-Quota-Consumed")).toBe(expected);
    expect(await response.text()).toContain("80％");
    expect(completed.size).toBe(count);
  }
  expect(io.settle).toHaveBeenCalledTimes(4);
  expect(io.cost).toHaveBeenCalledTimes(4);
});

it.each([
  "根拠が不十分なため、試験実施団体の資料をご確認ください。[1]",
  "掲載資料だけでは正誤を判定できません。[1]",
  '{"status":"insufficient"}',
  '{"status":"insufficient","sentence":"判断材料がありません。[1]"}',
  '{"status":"compared","sentence":"根拠が不十分なため、試験実施団体の資料をご確認ください。[1]"}',
  '{"status":"compared","sentence":"引用なし。"}',
  '{"status":"compared","sentence":"別の出典。[2]"}',
  '{"status":"compared","sentence":"一文。二文。[1]"}',
  '{"status":"compared","sentence":"途中で切れた。[1]',
])("比較が成立しないときは表示せず無料枠を戻し、実測費用だけを計上する (%s)", async text => {
  io.generate.mockImplementation(async function* (input) {
    yield text;
    input.onComplete?.({ finishReason: "STOP", truncated: false, promptTokens: 18, totalTokens: 25 });
  });
  const response = await compare("ウ");
  expect(await response.text()).toBe("");
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), false);
  expect(io.cost).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ inputTokens: 18, outputTokens: 7 }));
});

it("並べ替え後の正解、不正な記号や選択肢は無料枠の予約前に拒否する", async () => {
  const shuffled = ["77", "80", "69", "73"];
  expect((await compare("イ", shuffled)).status).toBe(400);
  expect((await compare("ア・イ", shuffled)).status).toBe(400);
  expect((await compare("ア", ["77", "77", "69", "73"])).status).toBe(400);
  expect(io.reserve).not.toHaveBeenCalled();
  expect(io.generate).not.toHaveBeenCalled();
});
