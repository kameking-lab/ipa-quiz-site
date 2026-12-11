import { expect, it } from "vitest";
import { MENTAL_HEALTH_MANAGEMENT_QUESTIONS } from "@/data/questions/mental-health-management";

// https://www.mental-health.ne.jp/procedure/pdf/mentalhealth2026_A4.pdf#page=3
it("第35回の公式抜粋は各コース1問で、正答が掲載順に一致する", () => {
  const questions = MENTAL_HEALTH_MANAGEMENT_QUESTIONS
    .filter(q => q.year === 2023 && q.season === "autumn" && q.session === "gakka")
    .sort((a, b) => a.qNumber - b.qNumber);

  expect(questions.map(q => [q.qNumber, q.category, q.answer])).toEqual([
    [1, "I種（マスターコース）", "ア"],
    [2, "II種（ラインケアコース）", "エ"],
    [3, "III種（セルフケアコース）", "ア"],
  ]);
});
