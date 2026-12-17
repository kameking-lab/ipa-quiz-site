import { describe, it, expect } from "vitest";
import { auditBatch1 } from "@/scripts/audit-batch1";
import scope from "@/reports/int1b-20261104/release-scope.json";
import baseline from "@/reports/int1b-20261104/count-audit.json";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import { getChoiceKeys } from "@/lib/questions/answers";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { shuffleChoices } from "@/lib/questions/filter";
import type { ExamCode } from "@/lib/questions/types";

describe("batch 1 complete public registry", () => {
  it("matches sync, lazy, practice, URL and native paper coverage", async () => {
    const report = await auditBatch1({ writeReports: false });
    expect(report.failures).toEqual([]);
    expect(scope.rows).toHaveLength(71);
    for (const row of scope.rows) {
      const actual = row.nativePapers.length
        ? report.pe.filter(paper => new Set<string>(row.nativePapers).has(paper.id)).reduce((sum, paper) => sum + paper.scored, 0)
        : row.codes.reduce((sum, code) => sum + Object.entries(report.rows.find(entry => entry.code === code)!.periodCounts)
          // This release includes R06 in addition to the original R08/R07 receipt.
          .filter(([period]) => code !== "yamaguchi-seika" || /^(2024|2025|2026)-/.test(period))
          .filter(([period]) => !row.session || period.endsWith(`/${row.session}`)).reduce((count, [, value]) => count + value, 0), 0);
      // 初回出荷の記録は保持し、今回の公開補充分を加算する。
      const additions: Record<string, number> = { "biru-kan": 180, "yamaguchi-seika": 66 };
      const replenished = row.codes.reduce((sum, code) => sum + (additions[code] ?? 0), 0);
      if (row.nativePapers.length) {
        // 情報工学2025問25は原図の復元により採点対象に戻った。
        const restored = row.nativePapers.some(id => id === "pe-first-information-2025") ? 1 : 0;
        expect(actual, row.name).toBe(row.expected + restored);
      } else {
        expect(actual, row.name).toBeGreaterThanOrEqual(row.expected + replenished);
      }
      for (const code of row.codes) {
        const earlier = baseline.rows.find(entry => entry.code === code);
        const current = report.rows.find(entry => entry.code === code);
        for (const [period, count] of Object.entries(earlier?.periodCounts ?? {})) {
          if (count === undefined || (row.session && !period.endsWith(`/${row.session}`))) continue;
          expect(current?.periodCounts[period] ?? 0, `${code} ${period}`).toBeGreaterThanOrEqual(count);
        }
        for (const question of (QUESTIONS_BY_EXAM[code as ExamCode] ?? []).filter(isPracticeReadyQuestion)) {
          if (question.type === "multiple-choice") expect(getChoiceKeys(question.choices).length, question.id).toBe(Object.keys(question.choices ?? {}).length);
          if (question.officialAnswerNumber !== undefined) expect(shuffleChoices(question), question.id).toBe(question);
          // 年度の補充で2021〜2023年度の公表問題を追加した。
          if (code.startsWith("keiryoshi")) expect([2021, 2022, 2023, 2024, 2025]).toContain(question.year);
        }
      }
    }
    const energy = report.rows.find(row => row.code === "energy-kanri")!;
    const originalEnergyCount = Object.entries(energy.periodCounts)
      .filter(([period]) => /^(2025|2026)-/.test(period))
      .reduce((sum, [, count]) => sum + count, 0);
    expect(originalEnergyCount).toBe(837);
    // 年度の補充で2024年度の共通問題を1欄追加した。
    expect(energy.periodCounts["2024-annual/kyotsu"]).toBe(41);
  });
});
