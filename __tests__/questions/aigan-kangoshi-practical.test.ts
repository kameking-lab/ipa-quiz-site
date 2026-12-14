import { expect, it } from "vitest";
import { AIGAN_KANGOSHI_QUESTIONS } from "@/data/questions/aigan-kangoshi";

it.each([
  [2025, 38, 5],
  [2026, 1, 5],
  [2026, 15, 1],
  [2026, 17, 5],
  [2026, 18, 1],
  [2026, 29, 4],
  [2026, 48, 2],
  [2026, 50, 3],
])("%i年実地問%iの正答と図の省略表示を確認する", (year, number, answer) => {
  const matches = AIGAN_KANGOSHI_QUESTIONS.filter(
    (q) => q.year === year && q.session === "practical" && q.qNumber === number,
  );
  expect(matches).toHaveLength(1);
  const [q] = matches;
  expect(q).toMatchObject({
    officialAnswerNumber: answer,
    answer: "アイウエオ"[answer - 1],
    hasImage: false,
    questionNotice: expect.stringContaining("省略"),
  });
  expect(q.sourcePdfUrl).toMatch(new RegExp(`#page=${number + 2}$`));
  expect(Object.keys(q.choices ?? {})).toEqual([..."アイウエオ"]);
  expect(Object.keys(q.choiceExplanations ?? {})).toEqual([..."アイウエオ"]);
});
