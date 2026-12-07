import { expect, it } from "vitest";
import { createPacePlan } from "@/lib/study-plan/pace";
import { studyWidgetPath, studyWidgetSnapshot } from "../shared/study-widget";

const day = "2026-12-07";
const start = Date.parse(day + "T00:00:00+09:00");
const plan = createPacePlan({ id: "fe-plan", exam: "fe", examDate: "2026-12-14", startDate: day, sessionId: null, studyWeekdays: [1, 3, 5] },
  ["a", "b", "c"].map(id => ({ id, exam: "fe", year: 2026 })), new Date(start).toISOString());

it("uses the saved range, JST day and distinct correct answers without exposing question IDs", () => {
  const attempts = [
    { id: "a", at: start - 1, correct: true }, { id: "b", at: start, correct: true },
    { id: "b", at: start + 20, correct: true }, { id: "c", at: start + 999, correct: true },
    { id: "another-qualification", at: start + 1, correct: true },
  ];
  expect(studyWidgetSnapshot([plan], attempts, day, start + 100)).toEqual({
    examDate: "2026-12-14", startDate: day, day, weekdays: [1, 3, 5], remainingAtStart: 2, remaining: 1, done: 1,
  });
});

it("chooses the first active plan with a date and a range, and clears an empty widget", () => {
  const unavailable = [{ ...plan, result: "passed" as const }, { ...plan, examDate: null }, { ...plan, examDate: "2026-12-06" }];
  expect(studyWidgetSnapshot(unavailable, [], day, start)).toBeNull();
  expect(studyWidgetSnapshot([...unavailable, { ...plan, studyWeekdays: undefined }], [], day, start)?.weekdays).toEqual([0, 1, 2, 3, 4, 5, 6]);
});

it("accepts only the two widget links", () => {
  expect(studyWidgetPath("kakomonai://study-widget/choose")).toBe("/study-plan");
  expect(studyWidgetPath("kakomonai://study-widget/plan")).toBe("/");
  expect(studyWidgetPath("kakomonai://study-widget/choose?extra=1")).toBeNull();
  expect(studyWidgetPath("kakomonai://auth")).toBeNull();
});
