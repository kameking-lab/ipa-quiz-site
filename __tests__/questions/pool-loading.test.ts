// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Question } from "@/lib/questions/types";
import { selectExplicitPoolIds } from "@/lib/questions/explicit-pool";

const m = vi.hoisted(() => ({ exam: vi.fn(), all: vi.fn() }));
vi.mock("@/lib/questions/get-questions", () => ({ getQuestionsForExam: m.exam, getAllQuestionsLazy: m.all }));
vi.mock("@/lib/questions/filter", () => ({ isPracticeReadyQuestion: (q: Question) => !q.needsReview }));
vi.mock("@/lib/questions/answer-input", () => ({ answerInputIssue: () => null }));
import { findQuestionById, getExplicitPoolIds } from "@/lib/questions/pool-server";

const question = (id: string, exam: string, needsReview = false) => ({ id, exam, needsReview }) as Question;
const rows = [
  question("ap-2026h-am-q1", "ap"), question("khk-kagaku-2026-q1", "khk-kagaku"),
  question("khk-kagaku-2026-q2", "khk-kagaku"), question("khk-kagaku-2026-q3", "khk-kagaku", true),
  question("jidosha-2025-first-2-gasoline-q1", "jidosha-2-gasoline"),
  question("legacy-special-q1", "ip"),
];
beforeEach(() => {
  vi.clearAllMocks();
  m.exam.mockImplementation(async (exam: string) => rows.filter(q => q.exam === exam));
  m.all.mockResolvedValue(rows);
});
describe("bounded question loading", () => {
  it.each([rows[0], rows[1], rows[4]])("looks up $id without loading the corpus", async row => {
    expect(await findQuestionById(row.id)).toEqual(row);
    expect(m.all).not.toHaveBeenCalled();
    expect(m.exam.mock.calls.filter(([code]) => rows.some(q => q.exam === code))).toHaveLength(1);
  });
  it("retains the legacy ID fallback", async () => {
    expect(await findQuestionById(rows[5].id)).toEqual(rows[5]);
    expect(m.all).toHaveBeenCalledTimes(1);
    expect(await findQuestionById("unknown-q1")).toBeUndefined();
  });
  it("loads each selected exam once for an explicit pool", async () => {
    const raw = [rows[1].id, rows[0].id, rows[2].id, rows[3].id].join(",");
    const oldResult = selectExplicitPoolIds(raw, rows.filter(q => !q.needsReview).map(q => q.id));
    expect(await getExplicitPoolIds(raw)).toEqual(oldResult);
    expect(m.all).not.toHaveBeenCalled();
    expect(m.exam.mock.calls.filter(([code]) => code === "khk-kagaku")).toHaveLength(1);
    expect(m.exam.mock.calls.filter(([code]) => code === "ap")).toHaveLength(1);
  });
  it.each(["", "bad!", [rows[0].id], `${rows[0].id},${rows[0].id}`, ",", null])("rejects invalid/empty pools before loading (%j)", async raw => {
    expect(await getExplicitPoolIds(raw)).toEqual([]);
    expect(m.exam).not.toHaveBeenCalled(); expect(m.all).not.toHaveBeenCalled();
  });
  it("preserves order, review exclusions, missing IDs and exam restrictions", async () => {
    const raw = [rows[2].id, "missing-q1", rows[3].id, rows[0].id, rows[1].id, rows[5].id].join(",");
    const available = rows.filter(q => !q.needsReview);
    expect(await getExplicitPoolIds(raw)).toEqual(selectExplicitPoolIds(raw, available.map(q => q.id)));
    expect(await getExplicitPoolIds(raw, "ap")).toEqual(selectExplicitPoolIds(raw, available.filter(q => q.exam === "ap").map(q => q.id)));
  });
});
