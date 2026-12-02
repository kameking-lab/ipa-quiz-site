import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import { getAllQuestions, getQuestionById, getQuestionsByExam } from "@/lib/questions/load";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { EXAM_DESCRIPTIONS, examMetaDescription, examTopDescription } from "@/lib/seo/exam-meta";
import { PRACTICE_SESSIONS, practiceSessionLabel } from "@/lib/questions/practice-session";
import { questionSourceEdition } from "@/lib/questions/source-label";

type AuditRow = { id: string; status: "COMPLETE" | "OFFICIAL_EXCLUDED" };
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const audit = JSON.parse(readFileSync(path.join(repo, "data/questions/shika-ishi/official-audit.json"), "utf8")) as { records: AuditRow[] };
const latestTwoIds = audit.records.filter((r) => r.status === "COMPLETE").map((r) => r.id);
const historyDirectory = path.join(repo, "data/questions/shika-ishi");
const historyIds = readdirSync(historyDirectory).filter((f) => /^202[234]-annual-text-sources.json$/.test(f))
  .flatMap((f) => (JSON.parse(readFileSync(path.join(historyDirectory, f), "utf8")) as { receipts: AuditRow[] }).receipts.map((r) => r.id));
const expectedIds = [...latestTwoIds, ...historyIds].sort();
const excludedIds = audit.records.filter((r) => r.status === "OFFICIAL_EXCLUDED").map((r) => r.id);
const referenceIds = ["shika-ishi-2024-annual-mondai-c-q29", "shika-ishi-2024-annual-mondai-d-q54", "shika-ishi-2024-annual-mondai-d-q79"];

describe("dentist integration against the published registry", () => {
  it("connects every scored ID through eager and lazy loaders without duplicates", async () => {
    const lazy = await getQuestionsForExam("shika-ishi");
    const eager = getQuestionsByExam("shika-ishi");
    expect(getRegisteredExamCodes()).toContain("shika-ishi");
    expect(latestTwoIds).toHaveLength(696);
    const ids = new Set(expectedIds);
    expect(lazy.filter(q => ids.has(q.id)).map(q => q.id).sort()).toEqual(expectedIds);
    expect(new Set(lazy.map(q => q.id)).size).toBe(1757);
    expect(eager.map(q => q.id).sort()).toEqual(lazy.map(q => q.id).sort());
    expect(getAllQuestions().filter((q) => ids.has(q.id))).toHaveLength(expectedIds.length);
    for (const year of [2025, 2026]) {
      for (const paper of ["a", "b", "c", "d"]) {
        const q = lazy.find((r) => r.year === year && r.session === `mondai-${paper}`)!;
        expect(getQuestionById(q.id)?.id).toBe(q.id);
        expect(questionSourceEdition(q)).toBe(`第${year - 1907}回（${year}年実施）`);
      }
    }
  });

  it("passes the real practice acceptance predicate and leaves official exclusions unregistered", async () => {
    const loaded = await getQuestionsForExam("shika-ishi");
    expect(loaded.filter((q) => q.needsReview).map((q) => q.id)).toEqual([]);
    expect(loaded.filter((q) => !isPracticeReadyQuestion(q)).map((q) => q.id).sort()).toEqual(referenceIds);
    expect(excludedIds).toHaveLength(24);
    for (const id of excludedIds) expect(getQuestionById(id), id).toBeUndefined();
  });

  it("advertises the same complete count and retains both dentist and main's new paper sessions", async () => {
    const count = (await getQuestionsForExam("shika-ishi")).filter(isPracticeReadyQuestion).length;
    const card = getHomeDirectory().flatMap((d) => [...d.featured, ...d.compact]).find((c) => c.key === "shika-ishi");
    expect(card?.questionCount).toBe(count);
    expect(card?.href).toBe("/shika-ishi");
    const description = examMetaDescription("shika-ishi", count);
    expect(examTopDescription("shika-ishi", count)).toBe(description);
    expect(examTopDescription("shika-ishi", 1234)).toContain("1,234\u554f");
    expect(EXAM_DESCRIPTIONS["shika-ishi"]).toContain("\u7b2c119\u56de");
    expect(EXAM_DESCRIPTIONS["shika-ishi"]).toContain("\u7b2c118\u56de");
    expect(EXAM_DESCRIPTIONS["shika-ishi"]).toContain("採点除外");
    expect(EXAM_DESCRIPTIONS["shika-ishi"]).not.toContain("\u6574\u5099\u4e2d");
    expect(description).toContain(`${count.toLocaleString("ja-JP")}問`);
    expect(description).toContain("採点除外");
    expect(description).not.toMatch(/整備中|掲載範囲は確認/);
    expect(PRACTICE_SESSIONS).toEqual(expect.arrayContaining(["mondai-a", "mondai-b", "mondai-c", "mondai-d", "keizai", "zaimu", "kigyo", "unei", "keiei-houmu", "keiei-joho", "chusho-seisaku"]));
    expect(practiceSessionLabel("mondai-c")).toBe("問題C");
    expect(practiceSessionLabel("chusho-seisaku")).toBe("中小企業経営・中小企業政策");
  });
});
