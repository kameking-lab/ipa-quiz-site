import { describe, expect, it } from "vitest";
import { DENKO2_2026_SKILL_PROBLEMS, DENKO2_SKILL_PROBLEMS, getSkillDefectChecks, getSkillNeighbors, getSkillProblem } from "@/lib/denko2/skills";
import { examMetaDescription, getQuestionsByExamStrict, groupByYearSeason } from "@/lib/seo/exam-meta";
describe("denko2 metadata follows the published data", () => {
  it("describes the actual years, periods and count without downgrading the current coverage", () => {
    const pool = getQuestionsByExamStrict("denko2");
    const first = Math.min(...pool.map((q) => q.year));
    const last = Math.max(...pool.map((q) => q.year));
    const desc = examMetaDescription("denko2", pool.length);
    expect(desc).toContain(`${first}〜${last}年度`);
    expect(desc).toContain(`${pool.length.toLocaleString("ja-JP")}問・${groupByYearSeason(pool).length}期分`);
    expect(desc).toContain(`技能試験${DENKO2_SKILL_PROBLEMS.length}課題`);
    expect(desc).not.toContain("2024・2025年度上下期");
  });
});

it("reuses the 13 verified upper-term papers in candidate order without changing their URLs", () => {
  const problems = DENKO2_2026_SKILL_PROBLEMS;
  expect(problems.map(problem => problem.number)).toEqual(Array.from({ length: 13 }, (_, i) => i + 1));
  for (const [index, problem] of problems.entries()) {
    expect(getSkillProblem(problem.id)).toBe(problem);
    expect(getSkillNeighbors(problem)).toEqual({ previous: problems[index - 1], next: problems[index + 1] });
  }
  expect(problems.filter(problem => getSkillDefectChecks(problem).some(check => check.includes("ゴムブッシング")))
    .map(problem => problem.number)).toEqual([7, 8, 11, 12]);
  const metalConduitChecks = getSkillDefectChecks(problems[10]);
  expect(metalConduitChecks.some(check => check.includes("止めねじ"))).toBe(true);
  expect(metalConduitChecks.some(check => check.includes("ボンド"))).toBe(false);
});
