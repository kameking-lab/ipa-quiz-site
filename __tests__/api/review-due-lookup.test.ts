import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nurseNumericQuestion as due } from "@/__tests__/fixtures/nurse-numeric-question";
import { POST } from "@/app/api/review/due/route";
import { permittedBatch } from "@/lib/billing/content-grant";
import { requiresPracticeContentGrant } from "@/lib/billing/practice-access";
import { findQuestionById } from "@/lib/questions/pool-server";
import type { Question } from "@/lib/questions/types";

vi.mock("@/lib/questions/pool-server", () => ({ findQuestionById: vi.fn() }));
vi.mock("@/lib/billing/practice-access", () => ({ requiresPracticeContentGrant: vi.fn() }));
vi.mock("@/lib/billing/content-grant", () => ({ permittedBatch: vi.fn() }));

const today = "2026-10-10";
const past = { ...due, id: "past" };
const future = { ...due, id: "future" };
const scheduledOnly = { ...due, id: "scheduled-only" };
const other: Question = { ...due, id: "other", exam: "ap" };
const unscorable = { ...due, id: "unscorable", numericAnswer: undefined };
const pool = [due, past, future, scheduledOnly, other, unscorable];

function request(body: object) {
  return new Request("http://localhost/api/review/due", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ today, reviewStore: {}, ...body }),
  });
}

function expectLookups(...ids: string[]) {
  const calls = vi.mocked(findQuestionById).mock.calls.map(([id]) => id);
  expect(calls.sort()).toEqual(ids.sort());
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(findQuestionById).mockImplementation(async (id) => pool.find((q) => q.id === id));
  vi.mocked(permittedBatch).mockImplementation(async (_, rows) => ({ rows, response: null }));
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("review due question lookups", () => {
  it("reuses exam lookups and keeps duplicate entries in the shuffled, gated queue", async () => {
    vi.mocked(requiresPracticeContentGrant).mockReturnValue(true);
    vi.spyOn(Math, "random").mockReturnValue(0);
    const req = request({
      exam: due.exam,
      view: "queue",
      historyIds: [due.id, past.id, due.id, "missing", "missing", other.id, unscorable.id, future.id],
      reviewStore: {
        [due.id]: { nextReviewAt: today },
        [past.id]: { nextReviewAt: "2026-10-09" },
        [future.id]: { nextReviewAt: "2026-10-20" },
        [scheduledOnly.id]: { nextReviewAt: "2026-10-15" },
        [other.id]: { nextReviewAt: "2026-10-11" },
        missing: { nextReviewAt: "2026-10-12" },
      },
    });
    const res = await POST(req);

    expectLookups(due.id, past.id, "missing", other.id, unscorable.id, future.id, scheduledOnly.id);
    expect(requiresPracticeContentGrant).toHaveBeenCalledExactlyOnceWith(req, true);
    expect(permittedBatch).not.toHaveBeenCalled();
    expect(res.headers.get("Cache-Control")).toBe("private, no-store");
    expect(await res.json()).toEqual({
      seenCount: 5, scheduledCount: 4, nextReviewDate: "2026-10-15",
      questions: [past, due, due].map(({ id, exam }) => ({ id, exam })),
    });
  });

  it("without an exam, looks up only due history IDs once, including misses", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    vi.mocked(permittedBatch).mockResolvedValue({ rows: [other], response: null });
    const req = request({
      historyIds: [due.id, other.id, due.id, "missing", "missing", unscorable.id, future.id],
      reviewStore: {
        [due.id]: { nextReviewAt: today },
        [future.id]: { nextReviewAt: "2026-10-12" },
        [scheduledOnly.id]: { nextReviewAt: "2026-10-11" },
        [past.id]: { nextReviewAt: "2026-10-09" },
      },
    });
    const res = await POST(req);

    expectLookups(due.id, other.id, "missing", unscorable.id);
    expect(permittedBatch).toHaveBeenCalledExactlyOnceWith(req, [other, due, due], { app: true });
    expect(res.headers.get("Cache-Control")).toBe("private, no-store");
    expect(await res.json()).toEqual({
      seenCount: 7, scheduledCount: 4, nextReviewDate: "2026-10-11", questions: [other],
    });
  });

  it("passes an ungated queue through the batch check and forwards its response", async () => {
    vi.mocked(requiresPracticeContentGrant).mockReturnValue(false);
    const denied = new Response(null, { status: 403 });
    vi.mocked(permittedBatch).mockResolvedValue({ rows: [], response: denied });
    const req = request({ view: "queue", historyIds: [due.id] });

    expect(await POST(req)).toBe(denied);
    expect(requiresPracticeContentGrant).toHaveBeenCalledExactlyOnceWith(req, true);
    expect(permittedBatch).toHaveBeenCalledExactlyOnceWith(req, [due], { app: true });
    expectLookups(due.id);
  });

  it.each([undefined, due.exam])("resolves both hits and misses anew for each request (exam %s)", async (exam) => {
    const body = { exam, historyIds: [due.id, past.id] };
    vi.mocked(findQuestionById).mockImplementation(async (id) => id === due.id ? due : undefined);
    const first = await POST(request(body));
    expect((await first.json()).questions).toEqual([due]);
    expectLookups(due.id, past.id);

    vi.mocked(findQuestionById).mockClear().mockImplementation(async (id) => id === past.id ? past : undefined);
    const second = await POST(request(body));
    expect((await second.json()).questions).toEqual([past]);
    expectLookups(due.id, past.id);
  });
});
