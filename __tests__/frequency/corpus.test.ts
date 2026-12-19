import { describe, expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { assignSittings } from "../../scripts/frequency/corpus";

describe("frequency sittings", () => {
  it("keeps winter sittings in separate fiscal years when the source convention is established", () => {
    const rows = [
      { year: 2026, fiscalYear: 2025, season: "annual", examDate: "2026-02-15" },
      { year: 2025, fiscalYear: 2024, season: "annual", examDate: "2025-02-16" },
      { year: 2024, season: "annual", examDate: "2024-02-18" },
    ].map(row => ({ ...row, exam: "aigan-kangoshi", sourcePdfUrl: "" }) as Question);
    expect(assignSittings("aigan-kangoshi", rows).map(q => q.sitting.year)).toEqual([2025, 2024, 2023]);
  });

  it("splits named CBT sittings and marks undated releases separately", () => {
    const rows = [
      { sourceExamSession: "2024年度 第４回" },
      { sourceExamSession: "第6回 問題例" },
      {},
    ].map(row => ({ ...row, exam: "g-kentei", year: 2024, season: "cbt", sourcePdfUrl: "" }) as Question);
    const sittings = assignSittings("g-kentei", rows).map(q => q.sitting);
    expect(sittings.map(s => s.kind)).toEqual(["sitting", "sitting", "cbt-release"]);
    expect(new Set(sittings.map(s => s.id)).size).toBe(3);
  });
});
