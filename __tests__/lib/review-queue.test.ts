import { beforeEach, describe, expect, it, vi, afterEach } from "vitest";
import { advanceAppointment, buildReviewRequest, readLegacyAppointments } from "@/lib/learning/review-queue";
import { recordReview } from "@/lib/learning/spaced-repetition";
import { createHistoryStore } from "@/lib/storage/history";
import { LS_KEYS } from "@/lib/storage/keys";
import { deriveSavedReviewPool } from "@/lib/questions/session-pool";
import { recordLearningAction } from "@/lib/study-plan/pace-storage";
import { POST } from "@/app/api/review/due/route";
import { nurseNumericQuestion } from "@/__tests__/fixtures/nurse-numeric-question";

vi.mock("@/lib/questions/pool-server", () => ({
  findQuestionById: async (id: string) => catalog.find(q => q.id === id),
}));
const catalog = Array.from({ length: 81 }, (_, i) => ({ ...nurseNumericQuestion, id: "review-" + i }));
const questions = catalog.slice(0, 10);
const id = questions[9].id;

async function expectDue(expected: string[], saved = questions) {
  const { historyIds, reviewStore, today } = buildReviewRequest();
  const res = await POST(new Request("http://localhost/api/review/due", {
    method: "POST", headers: { "X-Kakomon-Native": "ios" },
    body: JSON.stringify({ historyIds, reviewStore, today, view: "queue" }),
  }));
  expect(res.status).toBe(200);
  expect((await res.json()).questions.map((q: { id: string }) => q.id).sort()).toEqual([...expected].sort());
  expect(deriveSavedReviewPool(saved).map(q => q.id)).toEqual(expected);
}

beforeEach(() => { localStorage.clear(); vi.useFakeTimers(); vi.setSystemTime(new Date("2026-11-04T14:00:00Z")); });
afterEach(() => { vi.useRealTimers(); });
describe("shared review queue", () => {
  it.each([true, false])("backs up broken JSON only when saving a grade (correct=%s)", correct => {
    const raw = '{"old":';
    localStorage.setItem(LS_KEYS.reviewSchedule, raw);
    expect(readLegacyAppointments()).toEqual({});
    expect(localStorage.getItem(LS_KEYS.reviewSchedule)).toBe(raw);
    expect(localStorage.getItem(LS_KEYS.reviewScheduleBackup)).toBeNull();
    advanceAppointment(id, correct);
    expect(localStorage.getItem(LS_KEYS.reviewScheduleBackup)).toBe(raw);
    expect(readLegacyAppointments()[id]).toMatchObject({
      nextReviewAt: correct ? "2026-11-07" : "2026-11-05", lastReviewedAt: Date.now(),
    });
    advanceAppointment("other", true);
    expect(Object.keys(readLegacyAppointments())).toEqual([id, "other"]);
    expect(localStorage.getItem(LS_KEYS.reviewScheduleBackup)).toBe(raw);
  });
  it("leaves the original intact when the device cannot store the backup", () => {
    localStorage.setItem(LS_KEYS.reviewSchedule, "broken");
    const write = vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
      throw new DOMException("storage full", "QuotaExceededError");
    });
    try {
      advanceAppointment(id, true);
      expect(write).toHaveBeenCalledExactlyOnceWith(LS_KEYS.reviewScheduleBackup, "broken");
      expect(localStorage.getItem(LS_KEYS.reviewSchedule)).toBe("broken");
    } finally {
      write.mockRestore();
    }
  });
  it("preserves undated legacy appointments over an older SRS card", () => {
    recordReview("ap-legacy", false);
    const request = buildReviewRequest({ "ap-legacy": { nextReviewAt: "2099-01-01" } });
    expect(request.reviewStore["ap-legacy"].nextReviewAt).toBe("2099-01-01");
  });
  it("updates one ID without deleting unrelated legacy records", () => {
    const legacy = { old: { nextReviewAt: "2026-11-06" }, other: { extra: "retain" } };
    localStorage.setItem(LS_KEYS.reviewSchedule, JSON.stringify(legacy));
    expect(readLegacyAppointments()).toEqual({ old: legacy.old });
    advanceAppointment(id, true);
    expect(JSON.parse(localStorage.getItem(LS_KEYS.reviewSchedule)!)).toEqual({
      ...legacy, [id]: { questionId: id, level: 1, correctStreak: 1, nextReviewAt: "2026-11-07", lastReviewedAt: Date.now() },
    });
  });
  it("keeps a successful saved-question review scheduled in the future", () => {
    createHistoryStore().toggleStar("ap-star");
    recordReview("ap-star", true);
    expect(buildReviewRequest({}).reviewStore["ap-star"].nextReviewAt).toBe("2026-11-05");
  });
  it("includes starred-only and SRS-only questions without altering legacy saved data", () => {
    createHistoryStore().toggleStar("ap-star-only");
    recordReview("ap-srs-only", true);
    const before = localStorage.getItem(LS_KEYS.spacedRepetition);
    const request = buildReviewRequest({ "ip-legacy": { nextReviewAt: "2099-01-01" } });
    expect(request.historyIds).toEqual(["ap-star-only", "ap-srs-only", "ip-legacy"]);
    expect(request.reviewStore["ap-star-only"].nextReviewAt).toBe("2026-11-04");
    expect(request.reviewStore["ap-srs-only"].nextReviewAt).toBe("2026-11-05");
    expect(request.reviewStore["ip-legacy"].nextReviewAt).toBe("2099-01-01");
    expect(localStorage.getItem(LS_KEYS.spacedRepetition)).toBe(before);
  });
  it("offers a fresh miss immediately and defers it after a successful review", () => {
    createHistoryStore().record({ id: "ap-wrong", selected: "ア", correct: false, at: Date.now() });
    recordReview("ap-wrong", false);
    expect(buildReviewRequest({}).reviewStore["ap-wrong"].nextReviewAt).toBe("2026-11-04");
    vi.advanceTimersByTime(1000);
    recordReview("ap-wrong", true);
    expect(buildReviewRequest({}).reviewStore["ap-wrong"].nextReviewAt).toBe("2026-11-05");
  });
});

describe("web and saved reviews", () => {
  it("still rejects an unsplit request above the API limit", async () => {
    const historyIds = Array.from({ length: 5001 }, (_, i) => "review-" + i);
    const response = await POST(new Request("http://localhost/api/review/due", {
      method: "POST", headers: { "X-Kakomon-Native": "ios" },
      body: JSON.stringify({ historyIds, reviewStore: {}, today: "2026-11-04", view: "queue" }),
    }));
    expect(response.status).toBe(400);
  });

  it.each([80, 81])("keeps all %i misses once in both queues", async count => {
    const saved = catalog.slice(0, count);
    const history = createHistoryStore();
    for (const q of saved) history.record({ id: q.id, selected: "43", correct: false, at: Date.now() });
    await expectDue(saved.map(q => q.id), [...saved, saved[0]]);
  });

  it("also keeps the 81st unscheduled correct answer", () => {
    const history = createHistoryStore();
    for (const q of catalog) history.record({ id: q.id, selected: "42", correct: true, at: Date.now() });
    expect(deriveSavedReviewPool(catalog, true)).toEqual(catalog);
  });

  it.each([10, 9, 0])("separates unscheduled correct answers (%i out of 10)", async count => {
    const history = createHistoryStore();
    questions.forEach((q, i) => history.record({ id: q.id, selected: "42", correct: i < count, at: Date.now() }));
    await expectDue(questions.slice(count).map(q => q.id));
    expect(deriveSavedReviewPool(questions, true)).toEqual(questions.slice(0, count));
    expect(localStorage.getItem(LS_KEYS.reviewSchedule)).toBeNull();
  });

  it("keeps a mark but respects a new appointment until midnight JST on its due date", async () => {
    const history = createHistoryStore();
    history.toggleStar(id);
    history.record({ id, selected: "42", correct: true, at: Date.now() });
    await expectDue([id]);
    advanceAppointment(id, true);
    advanceAppointment(id, true);
    expect(readLegacyAppointments()[id]).toMatchObject({ level: 1, correctStreak: 1, nextReviewAt: "2026-11-07" });
    expect(history.getStarredIds()).toEqual([id]);
    expect(deriveSavedReviewPool(questions, true)).toEqual([]);
    await expectDue([]);
    vi.setSystemTime(new Date("2026-11-06T14:59:59.999Z"));
    await expectDue([]);
    vi.advanceTimersByTime(1);
    await expectDue([id]);
  });

  it.each([true, false])("prioritizes a new miss, then a newer successful card (dated=%s)", async dated => {
    const legacy = JSON.stringify({ [id]: { nextReviewAt: "2026-11-19", lastReviewedAt: dated ? Date.now() : undefined } });
    localStorage.setItem(LS_KEYS.reviewSchedule, legacy);
    recordReview(id, true);
    vi.setSystemTime(new Date("2026-11-05T12:00:00Z"));
    createHistoryStore().record({ id, selected: "43", correct: false, at: Date.now() });
    await expectDue([id]);
    vi.advanceTimersByTime(1000);
    const card = recordReview(id, true);
    await expectDue([]);
    expect(buildReviewRequest().reviewStore[id].nextReviewAt).toBe("2026-11-11");
    expect(localStorage.getItem(LS_KEYS.reviewSchedule)).toBe(legacy);
    vi.setSystemTime(card.dueAt);
    await expectDue([id]);
  });

  it("uses the newest activity miss and keeps its own review retry scheduled for tomorrow", async () => {
    advanceAppointment(id, true);
    vi.setSystemTime(new Date("2026-11-05T12:00:00Z"));
    recordLearningAction({ id: "miss", questionId: id, exam: "kangoshi", kind: "answer", correct: false, at: Date.now() });
    await expectDue([id]);
    vi.advanceTimersByTime(1000);
    createHistoryStore().record({ id, selected: "43", correct: false, at: Date.now() });
    advanceAppointment(id, false);
    expect(readLegacyAppointments()[id]).toMatchObject({ level: 0, correctStreak: 0, nextReviewAt: "2026-11-06" });
    await expectDue([]);
    vi.setSystemTime(new Date("2026-11-05T15:00:00Z"));
    await expectDue([id]);
  });
});
