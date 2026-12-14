import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FE_QUESTIONS_2024_CBT_KAMOKU_A } from "@/data/questions/fe/by-year/2024-cbt-kamoku-a";
import type { LLMProvider } from "@/lib/ai/provider";
import type { Question } from "@/lib/questions/types";
import { buildQuestionDoc } from "@/lib/copilot/corpus-docs";
import { buildIndex, retrieve } from "@/lib/copilot/retriever";
import { relatedQuestionAccess } from "@/lib/copilot/question-access";
import { BILLING_SAMPLE_ID } from "@/lib/billing/sample";
import { guestClaim, guestCookie, guestGrant, guestRealm, readGuestCookie } from "@/lib/billing/guest-practice";
import { LuaKv } from "../billing/guest-lua-kv";
import { decodeCitationsHeader, decodeRelatedHeader } from "@/lib/copilot/header-codec";
import { jstDay } from "@/lib/billing/domain";
import { POST } from "@/app/api/copilot/exam-library/route";
import { POST as postCopilot } from "@/app/api/copilot/route";
import { POST as legacyEssayGrading } from "@/lib/essay/legacy-grade";

const comparisonQuestion = FE_QUESTIONS_2024_CBT_KAMOKU_A.find(q => q.qNumber === 4)!;
const io = vi.hoisted(() => ({
  access: vi.fn(), limit: vi.fn(), service: vi.fn(), cap: vi.fn(), cost: vi.fn(),
  reserve: vi.fn(), settle: vi.fn(), countPaid: vi.fn(),
  generate: vi.fn<LLMProvider["streamChat"]>(),
  grant: vi.fn(), requiresGrant: vi.fn(), transaction: vi.fn(), index: vi.fn(), monthly: vi.fn(),
  feedbackIds: vi.fn(), strict: vi.fn(), identity: vi.fn(),
}));
vi.mock("@/lib/billing/practice-access", () => ({ requiresPracticeContentGrant: io.requiresGrant }));
vi.mock("@/lib/billing/content-grant", () => ({ contentGrant: io.grant }));
vi.mock("@/lib/billing/runtime", () => ({
  optionalBillingIdentity: io.identity,
  billingRuntime: () => ({ config: { mode: "mock" }, store: { transaction: io.transaction } }),
}));
vi.mock("@/lib/billing/subscription/config", () => ({
  monthlySelected: () => io.monthly(),
  monthlyConfig: () => ({ mode: "stripe-test", sourceInstance: "test" }),
}));
vi.mock("@/lib/feedback/unlock-runtime", () => ({ feedbackStore: () => ({ grantedIds: io.feedbackIds }) }));
vi.mock("@/lib/billing/subscription/runtime", () => ({ monthlyRuntime: () => ({
  config: { mode: "stripe-test", sourceInstance: "test" }, store: { transaction: io.transaction },
}) }));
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
const questions: Question[] = ["現在", "許可甲", "許可乙", "対象外", "要確認"].map((label, i) => ({
  id: `ap-2023h-am-q${i + 1}`, exam: "ap", year: 2023, season: "spring", session: "am",
  qNumber: i + 1, type: "multiple-choice", question: `${label}の本文`, category: "データベース",
  topicTags: ["SQL"], choices: { ア: "選択肢" }, answer: "ア", difficulty: 3,
  explanation: `${label}の解説。${"検索条件と結果について説明します。".repeat(3)}`,
  hasImage: false, sourcePdfUrl: "https://example.test/test.pdf", license: "IPA-public",
  needsReview: label === "要確認",
}));
vi.mock("@/lib/copilot/source", () => ({ getCopilotSource: () => ({
  getQuestion: (id: string) => id === comparisonQuestion.id ? comparisonQuestion : questions.find(q => q.id === id),
  getCategories: () => ["データベース"],
  index: io.index,
}) }));
vi.mock("@/lib/billing/content-policy", () => ({ strictContentGateEnabled: io.strict }));
vi.mock("@/lib/copilot/rag-pipeline", async importOriginal => {
  const actual = await importOriginal<typeof import("@/lib/copilot/rag-pipeline")>();
  return {
    ...actual,
    runCopilotRAGPipeline: (input: Parameters<typeof actual.runCopilotRAGPipeline>[0]) =>
      input.question.id === comparisonQuestion.id ? {
        hasGrounding: true,
        ragResult: { passages: [{ doc: { id: "q:" + input.question.id } }], topScore: 30, rerankerUsed: "none" },
        ragDirective: null, ragContextBlock: "", citationFooter: "\n- [1] [問題](/q/fe)",
      } : actual.runCopilotRAGPipeline(input),
  };
});
vi.mock("@/lib/exam-library-catalog", () => ({ findExamEntry: () => ({
  label: "試験", subject: "科目", pdfUrl: "https://example.test/test.pdf",
}) }));
vi.mock("@/lib/exam-library-papers", () => ({ loadExamPaper: () => [{
  id: "test-q1", number: 1, text: "テスト問題", images: [], choiceCount: 4, sourcePages: [1],
}] }));

const freeQuestionsRemaining = 2;

function send(endpoint = "exam-library", extra = {}, headers = {}) {
  const library = endpoint === "exam-library";
  const question = library ? { examId: "lckohyo-TEST01", questionId: "test-q1" } : { question: { id: "ap-2023h-am-q1" } };
  return (library ? POST : postCopilot)(new Request("https://example.test/api/copilot" + (library ? "/exam-library" : ""), {
    method: "POST", headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify({ ...question, messages: [{ role: "user", content: "考え方を教えて" }], ...extra }),
  }));
}

beforeEach(() => {
  vi.resetAllMocks();
  io.identity.mockResolvedValue("learner");
  io.strict.mockReturnValue(false);
  vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", "false");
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

function setupRetrieval(kind: string) {
  vi.stubEnv("COPILOT_RAG_ENABLED", "true");
  vi.stubEnv("COPILOT_RAG_MIN_MAX_IDF", "0");
  vi.stubEnv("COPILOT_RAG_MIN_SCORE", "0");
  vi.stubEnv("COPILOT_RAG_TOP_N", "1");
  io.requiresGrant.mockReturnValue(true);
  io.monthly.mockReturnValue(true);
  io.grant.mockResolvedValue(Response.json({ access: { kind } }));
  const docs = questions.slice(1).map(buildQuestionDoc);
  docs[2].text += " SQL".repeat(30);
  io.index.mockReturnValue(buildIndex(docs));
  io.generate.mockImplementation(async function* (input) {
    yield "テスト回答 [1] [2] [3]";
    input.onComplete?.({ finishReason: "STOP", truncated: false });
  });
}

it("uses only existing grants across the prompt, citations and related previews, without extra quota", async () => {
  setupRetrieval("trial");
  const ids = [questions[0].id, questions[1].id, questions[2].id, questions[4].id];
  const grants = { [jstDay(new Date())]: Object.freeze(ids), "2020-01-01": [questions[3].id] };
  io.transaction.mockImplementation((_user, _mode, _source, read) => read({ grants }));
  const reply = await send("copilot", {
    tier: "premium",
    learnerProfile: { totalAnswered: 7, uniqueAnswered: 5, accuracy: 0.6,
      weakCategories: ["法務・規程", "自由記入", "ﾈｯﾄﾜｰｸ"] },
  });
  expect(reply.status).toBe(200);
  const body = await reply.text();
  const input = io.generate.mock.calls[0][0];
  expect(input.messages).toEqual([{ role: "user", content: "考え方を教えて" }]);
  expect(input.system).toContain("- 弱点分野: ネットワーク\n");
  expect(input.system).toContain("許可甲の本文");
  expect(input.system).toContain("許可甲の解説");
  const citations = decodeCitationsHeader(reply.headers.get("X-RAG-Citation-Candidates"));
  const related = decodeRelatedHeader(reply.headers.get("X-Related-Questions"));
  expect(citations.map(c => c.question?.questionId)).toEqual([questions[0].id, questions[1].id]);
  expect(related.map(q => q.questionId)).toEqual([questions[2].id]);
  expect(reply.headers.get("X-RAG-Passages")).toBe("2");
  expect(body).toContain("問2 / データベース");
  expect(body).not.toMatch(/問[45] \/ データベース/);
  expect(JSON.stringify([input, citations, related, body])).not.toMatch(/対象外の|要確認の|法務・規程|自由記入/);
  expect(io.grant).toHaveBeenCalledExactlyOnceWith(expect.any(Request), questions[0].id, { app: true });
  expect(io.transaction).toHaveBeenCalledExactlyOnceWith("learner", "stripe-test", "test", expect.any(Function), true);
  expect(io.reserve).toHaveBeenCalledOnce();
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), true);
});

it.each(["guest", "sample", "unavailable", "trial"])("omits unconfirmed candidates for %s", async kind => {
  setupRetrieval(kind);
  vi.stubEnv("COPILOT_RAG_MIN_SCORE", "18");
  io.transaction.mockRejectedValue(new Error("unavailable"));
  const reply = await send("copilot");
  expect(reply.status).toBe(200);
  const body = await reply.text();
  expect(io.generate.mock.calls[0][0].system).toContain("現在の本文");
  expect(io.generate.mock.calls[0][0].system).not.toMatch(/許可[甲乙]の|対象外の|要確認の/);
  expect(body).not.toContain("参照資料（引用番号に対応）");
  expect(reply.headers.get("X-RAG-Passages")).toBe("0");
  expect(reply.headers.get("X-RAG-Top-Score")).toBe("0.000");
  expect(reply.headers.get("X-RAG-Grounded")).toBe("0");
  expect(reply.headers.has("X-RAG-Citation-Candidates")).toBe(false);
  expect(reply.headers.has("X-Related-Questions")).toBe(false);
  expect(io.grant).toHaveBeenCalledOnce();
  expect(io.transaction).toHaveBeenCalledTimes(kind === "trial" ? 1 : 0);
  expect(io.reserve).toHaveBeenCalledOnce();
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), true);
});

it("keeps only the current citation when zero scores qualify and no additional grants are confirmed", async () => {
  setupRetrieval("trial");
  io.transaction.mockRejectedValue(new Error("unavailable"));
  const reply = await send("copilot");
  const body = await reply.text();
  const citations = decodeCitationsHeader(reply.headers.get("X-RAG-Citation-Candidates"));
  expect(citations.map(c => c.question?.questionId)).toEqual([questions[0].id]);
  expect(reply.headers.get("X-RAG-Top-Score")).toBe("0.000");
  expect(reply.headers.get("X-RAG-Passages")).toBe("1");
  expect(reply.headers.has("X-Related-Questions")).toBe(false);
  expect(body).toContain("問1 / データベース");
  expect(body).not.toMatch(/問[2345] \/ データベース/);
  expect(io.generate.mock.calls[0][0].system).not.toMatch(/許可[甲乙]の|対象外の|要確認の/);
});

it.each(["pass", "open"])("keeps practice-ready candidates with confirmed %s access", async kind => {
  setupRetrieval(kind);
  io.requiresGrant.mockReturnValue(kind === "pass");
  const reply = await send("copilot");
  expect(reply.status).toBe(200);
  await reply.text();
  const citations = decodeCitationsHeader(reply.headers.get("X-RAG-Citation-Candidates"));
  const related = decodeRelatedHeader(reply.headers.get("X-Related-Questions"));
  const ids = [...citations.map(c => c.question?.questionId), ...related.map(q => q.questionId)];
  expect(ids.sort()).toEqual(questions.slice(0, 4).map(q => q.id));
  expect(io.grant).toHaveBeenCalledTimes(kind === "pass" ? 1 : 0);
  expect(io.transaction).not.toHaveBeenCalled();
});

it("only reads existing IDs from the legacy daily grant store", async () => {
  setupRetrieval("trial");
  io.monthly.mockReturnValue(false);
  const grants = vi.fn().mockResolvedValue([questions[2].id]);
  const grant = vi.fn();
  io.transaction.mockImplementation((_user, _mode, read) =>
    read({ user: async () => ({ id: "learner" }), grants, grant }));
  const reply = await send("copilot");
  await reply.text();
  expect(grants).toHaveBeenCalledExactlyOnceWith(jstDay(new Date()));
  expect(grant).not.toHaveBeenCalled();
  expect(io.grant).toHaveBeenCalledOnce();
  const citations = decodeCitationsHeader(reply.headers.get("X-RAG-Citation-Candidates"));
  expect(citations.map(c => c.question?.questionId)).toEqual([questions[0].id, questions[2].id]);
  expect(reply.headers.has("X-Related-Questions")).toBe(false);
});

it("reports only permitted retrieval scores and counts even below the grounding threshold", async () => {
  setupRetrieval("trial");
  vi.stubEnv("COPILOT_RAG_MIN_SCORE", "999999");
  io.transaction.mockImplementation((_user, _mode, _source, read) =>
    read({ grants: { [jstDay(new Date())]: [questions[1].id] } }));
  const reply = await send("copilot");
  await reply.text();
  expect(reply.headers.get("X-RAG-Grounded")).toBe("0");
  expect(reply.headers.get("X-RAG-Passages")).toBe("1");
  expect(Number(reply.headers.get("X-RAG-Top-Score"))).toBeGreaterThan(0);
  expect(reply.headers.has("X-RAG-Citation-Candidates")).toBe(false);
  expect(reply.headers.has("X-Related-Questions")).toBe(false);
  expect(io.generate.mock.calls[0][0].system).not.toMatch(/許可[甲乙]の|対象外の|要確認の/);
});

it("skips candidate checks with RAG disabled and preserves the current question gate", async () => {
  setupRetrieval("trial");
  vi.stubEnv("COPILOT_RAG_ENABLED", "false");
  const reply = await send("copilot");
  await reply.text();
  expect(reply.headers.get("X-RAG-Enabled")).toBe("0");
  expect(io.index).not.toHaveBeenCalled();
  expect(io.transaction).not.toHaveBeenCalled();
  expect(io.grant).toHaveBeenCalledOnce();
  io.grant.mockResolvedValueOnce(Response.json({ error: "daily_limit" }, { status: 429 }));
  expect((await send("copilot")).status).toBe(429);
  expect(io.generate).toHaveBeenCalledOnce();
  expect(io.reserve).toHaveBeenCalledOnce();
});

it("reads only today's unclaimed guest history without changing the device, minute or daily counts", async () => {
  setupRetrieval("guest");
  const kv = new LuaKv();
  vi.stubGlobal("fetch", kv.fetch);
  vi.stubEnv("AUTH_SECRET", "test-secret");
  vi.stubEnv("KV_REST_API_URL", "https://test.invalid");
  vi.stubEnv("KV_REST_API_TOKEN", "test-token");
  const now = Date.now();
  const realm = guestRealm("stripe-test", "test");
  const headers = { cookie: `practice_guest=${guestCookie(realm, now)}` };
  const request = new Request("https://example.test", { headers });
  const guest = readGuestCookie(request, realm, now)!;
  await guestGrant(realm, guest, questions[1].id, 10, now, request);
  await guestGrant(realm, guest, questions[2].id, 10, now, request);
  await guestGrant(realm, "other", questions[3].id, 10, now, request);
  await guestGrant(realm, guest, questions[3].id, 10, now - 86400000, request);
  const before = structuredClone([kv.data, kv.ttl]);
  const reply = await send("copilot", {}, headers);
  await reply.text();
  expect(decodeCitationsHeader(reply.headers.get("X-RAG-Citation-Candidates")).map(c => c.question?.questionId))
    .toEqual([questions[0].id, questions[1].id]);
  expect(decodeRelatedHeader(reply.headers.get("X-Related-Questions")).map(q => q.questionId)).toEqual([questions[2].id]);
  expect(io.generate.mock.calls[0][0].system).not.toContain("対象外の");
  expect([kv.data, kv.ttl]).toEqual(before);
  expect(kv.evalCount).toBe(5);
  expect(io.grant).toHaveBeenCalledOnce();
  expect(io.transaction).not.toHaveBeenCalled();
  expect(io.reserve).toHaveBeenCalledOnce();
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), true);
  await guestClaim(realm, guest, "learner", 10, now);
  const check = await relatedQuestionAccess(request, Response.json({ access: { kind: "guest" } }));
  expect(check(questions[1].id)).toBe(false);
});

it.each(["enabled", "failed", "disabled", "strict"])("checks existing feedback grants with the feature %s", async mode => {
  setupRetrieval("trial");
  vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", String(mode !== "disabled"));
  io.strict.mockReturnValue(mode === "strict");
  io.grant.mockResolvedValue(Response.json({ access: { kind: "trial", remaining: 0 } }));
  io.transaction.mockImplementation((_user, _mode, _source, read) =>
    read({ grants: { [jstDay(new Date())]: [questions[1].id] } }));
  if (mode === "failed") io.feedbackIds.mockRejectedValue(new Error("unavailable"));
  else io.feedbackIds.mockResolvedValue([questions[2].id]);
  const reply = await send("copilot", {}, { "X-Kakomon-AI-Consent": "20261103" });
  expect(reply.status).toBe(200);
  await reply.text();
  expect(io.feedbackIds).toHaveBeenCalledTimes(mode === "enabled" || mode === "failed" ? 1 : 0);
  if (mode === "enabled") expect(io.feedbackIds).toHaveBeenCalledWith("learner", jstDay(new Date()));
  expect(io.generate.mock.calls[0][0].system).toContain("許可甲の本文");
  expect(decodeRelatedHeader(reply.headers.get("X-Related-Questions")).map(q => q.questionId))
    .toEqual(mode === "enabled" ? [questions[2].id] : []);
  expect(io.grant).toHaveBeenCalledOnce();
  expect(io.reserve).toHaveBeenCalledOnce();
  expect(io.settle).toHaveBeenCalledExactlyOnceWith(expect.anything(), true);
});

it("applies the ordinary web sample exception only outside strict and native practice", async () => {
  io.monthly.mockReturnValue(true);
  io.transaction.mockRejectedValue(new Error("unavailable"));
  for (const mode of ["web", "strict", "ios"]) {
    io.strict.mockReturnValue(mode === "strict");
    const req = new Request("https://example.test", { headers: { "X-Kakomon-Native": mode } });
    const check = await relatedQuestionAccess(req, Response.json({ access: { kind: "trial" } }));
    expect(check(BILLING_SAMPLE_ID)).toBe(mode === "web");
    expect(check(questions[1].id)).toBe(false);
  }
});

it("uses confirmed account history when the current question is the public sample", async () => {
  io.monthly.mockReturnValue(true);
  io.transaction.mockImplementation((_user, _mode, _source, read) =>
    read({ grants: { [jstDay(new Date())]: [questions[2].id] } }));
  const check = await relatedQuestionAccess(new Request("https://example.test"),
    Response.json({ access: { kind: "sample" }, question: { id: BILLING_SAMPLE_ID } }));
  expect(check(questions[1].id)).toBe(false);
  expect(check(questions[2].id)).toBe(true);
});

it("fills citation and related slots past sixteen higher-scoring ineligible questions", async () => {
  setupRetrieval("trial");
  vi.stubEnv("COPILOT_RAG_MIN_SCORE", "18");
  vi.stubEnv("COPILOT_RAG_MIN_MAX_IDF", "3");
  const query = "SQL transaction isolation atomicity rollback commit durability consistency";
  const blocked = Array.from({ length: 16 }, (_, i) => buildQuestionDoc({
    ...questions[3], id: `blocked-${i}`, question: (query + " ").repeat(5) + questions[3].question,
  }));
  const eligible = questions.slice(1, 3).map(q => buildQuestionDoc({ ...q, question: query + " " + q.question }));
  const padding = Array.from({ length: 512 }, (_, i) => ({
    ...blocked[0], id: `q:other-${i}`, text: "unrelated ".repeat(100),
  }));
  const index = buildIndex([...blocked, ...eligible, ...padding]);
  const ranked = retrieve(index, query + " データベース SQL", 18);
  expect(ranked.slice(16).map(c => c.doc.id)).toEqual(eligible.map(doc => doc.id));
  expect(ranked[16].score).toBeGreaterThan(18);
  io.index.mockReturnValue(index);
  io.transaction.mockImplementation((_user, _mode, _source, read) =>
    read({ grants: { [jstDay(new Date())]: questions.slice(1, 3).map(q => q.id) } }));
  const reply = await send("copilot", { messages: [{ role: "user", content: query }] });
  await reply.text();
  expect(reply.headers.get("X-RAG-Top-Score")).toBe(ranked[16].score.toFixed(3));
  expect(io.generate.mock.calls[0][0].system).toContain("許可甲の解説");
  expect(decodeCitationsHeader(reply.headers.get("X-RAG-Citation-Candidates")).map(c => c.question?.questionId))
    .toEqual([questions[0].id, questions[1].id]);
  expect(decodeRelatedHeader(reply.headers.get("X-Related-Questions")).map(q => q.questionId)).toEqual([questions[2].id]);
  expect(io.transaction).toHaveBeenCalledOnce();
});

it.each(["socratic", "symbols", "low-idf"])("does not read any candidate grants when skipping %s", async mode => {
  setupRetrieval("trial");
  if (mode === "low-idf") vi.stubEnv("COPILOT_RAG_MIN_MAX_IDF", "3");
  const reply = await send("copilot", {
    quickAction: mode === "socratic" ? mode : undefined,
    messages: [{ role: "user", content: mode === "symbols" ? "！？" : "SQL" }],
  });
  await reply.text();
  expect(reply.headers.get("X-RAG-Grounded")).toBe("0");
  expect(io.grant).toHaveBeenCalledOnce();
  expect(io.index).toHaveBeenCalledTimes(mode === "low-idf" ? 1 : 0);
  expect(io.identity).not.toHaveBeenCalled();
  expect(io.transaction).not.toHaveBeenCalled();
  expect(io.feedbackIds).not.toHaveBeenCalled();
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

it("古い選択肢、並べ替え後の正解、不正な記号や選択肢は演習枠の消費とAI枠の予約前に拒否する", async () => {
  io.requiresGrant.mockReturnValue(true);
  io.grant.mockResolvedValue(Response.json({ access: { kind: "trial" } }));
  const stale = await compare("ア", ["68", "73", "77", "80"]);
  expect(stale.status).toBe(400);
  expect(await stale.json()).toEqual({ error: "invalid_comparison" });
  const shuffled = ["77", "80", "69", "73"];
  expect((await compare("イ", shuffled)).status).toBe(400);
  expect((await compare("ア・イ", shuffled)).status).toBe(400);
  expect((await compare("ア", ["77", "77", "69", "73"])).status).toBe(400);
  expect(io.grant).not.toHaveBeenCalled();
  expect(io.reserve).not.toHaveBeenCalled();
  expect(io.generate).not.toHaveBeenCalled();
});
