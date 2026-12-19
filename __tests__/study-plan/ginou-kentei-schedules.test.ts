import { describe, expect, it } from "vitest";
import { getAvailableExams } from "@/lib/seo/exam-meta";
import { ginouKenteiSchedules } from "@/lib/study-plan/ginou-kentei-schedules";
import { officialExamSchedules } from "@/lib/study-plan/official-exam-schedules";

describe("技能検定の学科試験日", () => {
  it.each([
    ["kikai-kensa2", "2027-01-24"],
    ["kikai-kensa3", "2027-02-07"],
    ["sequence3", "2027-01-24"],
    ["reito-seko2", "2027-01-31"],
    ["kenchiku-daiku2", "2027-02-07"],
    ["kikai-hozen3", "2027-01-10"],
    ["kikai-hozen", "2026-12-13"],
    ["sakui-rotary1", "2027-01-31"],
  ])("%s", (exam, start) => {
    expect(officialExamSchedules[exam]?.exams).toEqual([{ label: "学科試験", start }]);
    expect(officialExamSchedules[exam]?.application).toBeUndefined();
  });

  it("前期のみの職種・級には割り当てない", () => {
    expect(officialExamSchedules["kagaku-bunseki1"]).toBeUndefined();
    expect(officialExamSchedules.shashin1).toBeUndefined();
  });

  it("割り当て先はすべて公開中", () => {
    expect(getAvailableExams()).toEqual(expect.arrayContaining(Object.keys(ginouKenteiSchedules)));
  });
});
