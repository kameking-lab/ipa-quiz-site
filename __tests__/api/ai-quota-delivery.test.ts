import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { LLMProvider } from "@/lib/ai/provider";
import { POST } from "@/app/api/copilot/exam-library/route";
import { POST as postCopilot } from "@/app/api/copilot/route";
import { POST as legacyEssayGrading } from "@/lib/essay/legacy-grade";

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
vi.mock("@/lib/ai/provider", async importOriginal => ({
  ...await importOriginal<typeof import("@/lib/ai/provider")>(),
  getProvider: () => ({ name: "gemini", streamChat: io.generate }),
}));
vi.mock("@/lib/monitoring/sentry", () => ({ captureException: vi.fn() }));
vi.mock("@/lib/copilot/source", () => ({ getCopilotSource: () => ({
  getQuestion: () => ({
    id: "ap-2023h-am-q1", exam: "ap", year: 2023, season: "spring", session: "am",
    qNumber: 1, type: "multiple-choice", question: "テスト問題", category: "テクノロジ系",
    topicTags: [], choices: { ア: "選択肢" }, answer: "ア", explanation: "解説",
  }),
}) }));
vi.mock("@/lib/billing/content-policy", () => ({ strictContentGateEnabled: () => false }));
vi.mock("@/lib/exam-library-catalog", () => ({ findExamEntry: () => ({
  label: "試験", subject: "科目", pdfUrl: "https://example.test/test.pdf",
}) }));
vi.mock("@/lib/exam-library-papers", () => ({ loadExamPaper: () => [{
  id: "test-q1", number: 1, text: "テスト問題", images: [], choiceCount: 4, sourcePages: [1],
}] }));

const freeQuestionsRemaining = 2;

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
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Unexpected network request")));
  vi.stubEnv("AI_QUOTA_ROLLOUT", "true");
  vi.stubEnv("GEMINI_API_KEY", "");
  vi.stubEnv("COPILOT_RAG_ENABLED", "false");
  vi.stubEnv("KV_REST_API_URL", "");
  vi.stubEnv("KV_REST_API_TOKEN", "");
  const resetAt = Date.now() + 60_000;
  io.access.mockResolvedValue({ kind: "free", subject: "test-subject" });
  io.limit.mockResolvedValue({ ok: true });
  io.service.mockResolvedValue({ ok: true });
  io.cap.mockResolvedValue({ allowed: true, reservation: { id: "budget" } });
  io.reserve.mockResolvedValue({ status: "reserved", remaining: freeQuestionsRemaining, resetAt, lease: { expiresAt: resetAt } });
  io.settle.mockImplementation(async (_lease, completed: boolean) => ({
    status: completed ? "completed" : "released",
    remaining: completed ? freeQuestionsRemaining - 1 : freeQuestionsRemaining,
    resetAt,
  }));
  io.generate.mockImplementation(async function* (input) {
    yield "テストの回答";
    input.onComplete?.({ finishReason: "STOP", truncated: false, promptTokens: 18, totalTokens: 25 });
  });
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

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

describe.each(["copilot", "exam-library"])("%s admission", endpoint => {
  it.each(["free", "paid", "legacy"])("stops a %s request when the monthly cost cap is reached", async kind => {
    vi.stubEnv("AI_QUOTA_ROLLOUT", kind === "legacy" ? "false" : "true");
    io.access.mockResolvedValue({ kind, subject: "test-subject" });
    io.cap.mockResolvedValue({ allowed: false, reason: "cost_capped" });
    const reply = await send(endpoint);
    expect(reply.status).toBe(503);
    expect(await reply.json()).toMatchObject({ error: "cost_capped" });
    expect(reply.headers.get("X-AI-RateLimit-Scope")).toBe(kind === "legacy" ? null : "service-cost");
    expect(io.limit).toHaveBeenCalledOnce();
    expect(io.limit).toHaveBeenCalledBefore(io.cap);
    if (kind === "free") {
      expect(io.reserve).toHaveBeenCalledBefore(io.cap);
      expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), false);
      expect(reply.headers.get("X-AI-Quota-Consumed")).toBe("0");
      expect(reply.headers.get("X-RateLimit-Remaining")).toBe(String(freeQuestionsRemaining));
    } else {
      expect(io.reserve).not.toHaveBeenCalled();
      expect(io.settle).not.toHaveBeenCalled();
    }
    expect(io.service).not.toHaveBeenCalled();
    expect(io.generate).not.toHaveBeenCalled();
    expect(io.cost).not.toHaveBeenCalled();
  });

  it("releases the free slot when the budget reservation cannot reach shared KV", async () => {
    const { checkMonthlyCostCap } = await vi.importActual<typeof import("@/lib/ai/cost-guard")>("@/lib/ai/cost-guard");
    io.cap.mockImplementation(checkMonthlyCostCap);
    const reply = await send(endpoint);
    expect(reply.status).toBe(503);
    expect(await reply.json()).toMatchObject({ error: "budget_unavailable" });
    expect(reply.headers.get("X-AI-RateLimit-Scope")).toBe("service-cost");
    expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), false);
    expect(reply.headers.get("X-AI-Quota-Consumed")).toBe("0");
    expect(reply.headers.get("X-RateLimit-Remaining")).toBe(String(freeQuestionsRemaining));
    expect(io.service).not.toHaveBeenCalled();
    expect(io.generate).not.toHaveBeenCalled();
    expect(io.cost).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each(["unavailable", "subject-burst"])("rejects a paid request on %s from the shared rate limit", async scope => {
    const now = Date.parse("2026-12-01T00:00:00Z");
    vi.spyOn(Date, "now").mockReturnValue(now);
    const { checkAiNormalUse } = await vi.importActual<typeof import("@/lib/ai/normal-use-server")>("@/lib/ai/normal-use-server");
    io.limit.mockImplementation(checkAiNormalUse);
    io.access.mockResolvedValue({ kind: "paid", subject: "user:test-subject" });
    if (scope === "subject-burst") {
      vi.stubEnv("KV_REST_API_URL", "https://fixture.invalid/kv");
      vi.stubEnv("KV_REST_API_TOKEN", "fixture");
      vi.mocked(fetch).mockResolvedValueOnce(Response.json({ result: [0, 1] }));
    }
    const reply = await send(endpoint);
    expect(reply.headers.get("X-AI-RateLimit-Scope")).toBe(scope);
    if (scope === "unavailable") {
      expect(reply.status).toBe(503);
      expect(reply.headers.get("Retry-After")).toBe("60");
      expect(await reply.json()).toMatchObject({ error: "rate_limit_unavailable" });
      expect(fetch).not.toHaveBeenCalled();
    } else {
      expect(reply.status).toBe(429);
      expect(await reply.json()).toMatchObject({ error: "rate_limited", scope, reason: "minute", resetAt: now + 60_000 });
      expect(fetch).toHaveBeenCalledOnce();
    }
    expect(io.reserve).not.toHaveBeenCalled();
    expect(io.cap).not.toHaveBeenCalled();
    expect(io.generate).not.toHaveBeenCalled();
  });
});

describe("retained essay grading handler", () => {
  function grade() {
    return legacyEssayGrading(new Request("https://example.test/api/essay-grade", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({
        questionId: "au-2024a-pm2-q1", industry: "it",
        answers: { ア: "回答".repeat(50), イ: "回答", ウ: "回答" },
      }),
    }));
  }

  it("releases the budget reservation when the shared free AI quota is exhausted", async () => {
    const resetAt = Date.now() + 60_000;
    const reservation = { key: "ai_cost:2026-12", receipt: "fixture-receipt", amount: 1 };
    io.cap.mockResolvedValue({ allowed: true, reservation });
    io.reserve.mockResolvedValue({ status: "exhausted", remaining: 0, resetAt });
    const reply = await grade();
    expect(reply.status).toBe(429);
    expect(reply.headers.get("X-RateLimit-Limit")).toBe("3");
    expect(reply.headers.get("X-RateLimit-Remaining")).toBe("0");
    expect(await reply.json()).toMatchObject({ error: "ai_daily_quota_exhausted", resetAt });
    expect(io.cost).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ inputTokens: 0, outputTokens: 0, reservation }));
    expect(io.settle).not.toHaveBeenCalled();
    expect(io.generate).not.toHaveBeenCalled();
  });

  it.each(["cost_capped", "budget_unavailable"])("stops before reserving a free generation on %s", async reason => {
    io.cap.mockResolvedValue({ allowed: false, reason });
    const reply = await grade();
    expect(reply.status).toBe(503);
    expect(reply.headers.get("X-AI-RateLimit-Scope")).toBe("service-cost");
    expect(await reply.json()).toMatchObject({ error: reason });
    expect(io.reserve).not.toHaveBeenCalled();
    expect(io.cost).not.toHaveBeenCalled();
    expect(io.generate).not.toHaveBeenCalled();
  });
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
  const response = await send(endpoint);
  expect(response.status).toBe(429);
  expect(await response.json()).toMatchObject({ error: "rate_limited", scope: "service-global" });
  expect(io.reserve).toHaveBeenCalledBefore(io.service);
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), false);
  expect(io.cost).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ inputTokens: 0, outputTokens: 0 }));
  expect(io.generate).not.toHaveBeenCalled();
});
