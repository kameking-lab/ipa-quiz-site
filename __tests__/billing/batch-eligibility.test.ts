import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET as mockExam } from "@/app/api/mock-exam/[exam]/route";
import { POST as reviewDue } from "@/app/api/review/due/route";
import { GET as listQuestions } from "@/app/api/v1/questions/route";
import { permittedBatch } from "@/lib/billing/content-grant";
import { BILLING_SAMPLE_ID } from "@/lib/billing/sample";
import { REFERENCE_ONLY_QUESTION_IDS } from "@/lib/questions/assessment";
import * as filter from "@/lib/questions/filter";
import type { Question } from "@/lib/questions/types";

const { requiresGrant, grant, pool } = vi.hoisted(() => ({
  requiresGrant: vi.fn<() => boolean>(),
  grant: vi.fn<(id: string, retryIds: Set<string>) => Response>(),
  pool: [] as Question[],
}));
vi.mock("@/lib/billing/practice-access", () => ({ requiresPracticeContentGrant: requiresGrant }));
vi.mock("@/lib/billing/practice-question", () => ({
  practiceQuestion: async (req: Request, retryIds: Set<string>) => grant((await req.json()).id, retryIds),
}));
vi.mock("@/lib/billing/runtime", () => ({ json: Response.json }));
vi.mock("@/lib/api/rate-limit", () => ({
  checkApiRateLimit: async () => ({ ok: true }), buildRateLimitHeaders: () => ({}),
}));
vi.mock("@/data/questions", () => ({ ALL_QUESTIONS: pool }));
vi.mock("@/lib/questions/get-questions", () => ({ getQuestionsForExam: async () => pool }));
vi.mock("@/lib/questions/pool-server", () => ({
  findQuestionById: async (id: string) => pool.find(q => q.id === id),
}));

function choice(id: string): Question {
  return {
    id, exam: "ap", session: "am", year: 2025, season: "spring", qNumber: 1,
    type: "multiple-choice", category: "テスト", topicTags: [], difficulty: 1,
    question: `本文-${id}`, choices: { ア: "A", イ: "B" }, answer: "ア",
    explanation: `解説-${id}`, hasImage: false,
    sourcePdfUrl: "https://example.test/source.pdf", license: "IPA-public",
  };
}

function numeric(id: string, answer: string): Question {
  return {
    ...choice(id), type: "numeric", choices: undefined, answer,
    numericAnswer: { format: "integer", unit: "個" },
  };
}

const normal = choice("normal");
const numericRow = numeric("numeric", "42");
const [referenceId] = REFERENCE_ONLY_QUESTION_IDS;
const excluded: Question[] = [
  { ...numeric("private", "10001"), publicAllowed: false },
  { ...numeric("pending", "10002"), needsReview: true },
  { ...choice("placeholder"), choices: { ア: "A", ウ: "C" }, answer: "ウ", explanation: "正解はウです。" },
  numeric(referenceId, "10003"),
];
const request = () => new Request("https://example.test/api/v1/questions?exam=ap");
const grantedIds = () => grant.mock.calls.map(([id]) => id);

beforeEach(() => {
  pool.length = 0;
  requiresGrant.mockReturnValue(true);
  grant.mockReset().mockImplementation(() => Response.json({ access: { kind: "trial" } }));
});
afterEach(() => vi.restoreAllMocks());

describe("permittedBatch", () => {
  it.each([
    { mode: "ungated", required: false, calls: [] },
    { mode: "free", required: true, calls: [normal.id, numericRow.id, normal.id] },
    { mode: "pass", required: true, calls: [normal.id] },
  ])("filters only the requested page once and preserves order and duplicates ($mode)", async ({ mode, required, calls }) => {
    requiresGrant.mockReturnValue(required);
    if (mode === "pass") grant.mockImplementation(() => Response.json({ access: { kind: "pass" } }));
    const ready = vi.spyOn(filter, "isPracticeReadyQuestion");
    const page = [excluded[0], normal, excluded[1], numericRow, excluded[2], normal, excluded[3]];
    pool.push(choice("before"), ...page, choice("after"));
    const response = await listQuestions(new Request(`${request().url}&offset=1&limit=${page.length}`));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ total: pool.length, offset: 1, limit: page.length });
    expect(body.questions.map((q: Question) => q.id)).toEqual([normal.id, numericRow.id, normal.id]);
    expect(body.questions[1]).toMatchObject({ answer: numericRow.answer, numericAnswer: numericRow.numericAnswer });
    for (const q of excluded) {
      for (const field of [q.question, q.answer, q.explanation]) {
        expect(JSON.stringify(body)).not.toContain(JSON.stringify(field));
      }
    }
    expect(ready.mock.calls.map(([q]) => q)).toEqual(page);
    expect(grantedIds()).toEqual(calls);
  });

  it.each([true, false])("skips grants for empty and fully excluded batches (required=%s)", async required => {
    requiresGrant.mockReturnValue(required);
    for (const rows of [[], excluded]) {
      expect(await permittedBatch(request(), rows)).toEqual({ rows: [], response: null });
    }
    expect(grant).not.toHaveBeenCalled();
  });

  it("keeps the tenth free question and rechecks only known IDs and the sample after the daily limit", async () => {
    const tenth = choice("tenth");
    const sample = choice(BILLING_SAMPLE_ID);
    grant.mockImplementationOnce(() => Response.json({ access: { kind: "trial", remaining: 0 } }))
      .mockImplementationOnce((_, retryIds) => {
        retryIds.add(normal.id);
        retryIds.add(excluded[0].id);
        return Response.json({ error: "daily_limit" }, { status: 429 });
      })
      .mockImplementationOnce(() => Response.json({ access: { kind: "trial", remaining: 0 } }))
      .mockImplementationOnce(() => Response.json({ access: { kind: "sample" } }));
    const rows = [tenth, choice("eleventh"), choice("unseen"), excluded[0], normal, sample];
    expect(await permittedBatch(request(), rows)).toEqual({
      rows: [tenth, normal, sample], response: null, access: { kind: "trial", remaining: 0 },
    });
    expect(grantedIds()).toEqual([tenth.id, "eleventh", normal.id, sample.id]);
  });

  it("returns the daily 429 when no row is granted and accepts a bonus on retry", async () => {
    grant.mockImplementationOnce(() => Response.json({ error: "daily_limit" }, { status: 429 }))
      .mockImplementationOnce(() => Response.json({ access: { kind: "trial", feedbackBonus: { remaining: 0, newlyUsed: true } } }));
    const denied = await permittedBatch(request(), [normal, numericRow]);
    expect(denied.rows).toEqual([]);
    expect(denied.response?.status).toBe(429);
    expect(await denied.response?.json()).toEqual({ error: "daily_limit" });
    expect(await permittedBatch(request(), [normal, numericRow])).toEqual({
      rows: [normal, numericRow], response: null, access: { kind: "trial" },
    });
    expect(grantedIds()).toEqual([normal.id, normal.id, numericRow.id]);
  });

  it("propagates a burst limit with Retry-After instead of returning partial results", async () => {
    grant.mockImplementationOnce(() => Response.json({ access: { kind: "guest" } }))
      .mockImplementationOnce(() => Response.json({ error: "guest_rate_limited" }, {
        status: 429, headers: { "Retry-After": "25" },
      }));
    const result = await permittedBatch(request(), [normal, numericRow, normal]);
    expect(result.rows).toEqual([]);
    expect(result.response?.status).toBe(429);
    expect(result.response?.headers.get("Retry-After")).toBe("25");
    expect(grantedIds()).toEqual([normal.id, numericRow.id]);
  });

  it("keeps the usual mock exam and due review selections without grants", async () => {
    requiresGrant.mockReturnValue(false);
    const ten = Array.from({ length: 10 }, (_, i) => choice(`mock-${i}`));
    pool.push(...ten, ...excluded);
    const exam = await mockExam(new Request("https://example.test/api/mock-exam/ap?count=10"), {
      params: Promise.resolve({ exam: "ap" }),
    });
    const body = await exam.json();
    expect(body.total).toBe(10);
    expect(body.questions.map((q: Question) => q.id).sort()).toEqual(ten.map(q => q.id));

    pool.push(numericRow);
    const review = await reviewDue(new Request("https://example.test/api/review/due", {
      method: "POST", body: JSON.stringify({
        today: "2026-01-01", historyIds: pool.map(q => q.id),
        reviewStore: { [ten[0].id]: { nextReviewAt: "2026-01-02" } },
      }),
    }));
    const due = await review.json();
    expect(due.questions.map((q: Question) => q.id).sort()).toEqual([...ten.slice(1), numericRow].map(q => q.id));
    expect(grant).not.toHaveBeenCalled();
  });
});
