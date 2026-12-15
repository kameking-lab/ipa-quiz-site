import { expect, it } from "vitest";
import { DB_QUESTIONS } from "@/data/questions/db";

function normalize(text: string) {
  return text.normalize("NFKC").replace(/\s+/gu, "").toLowerCase();
}

it("keeps correct choices out of the tags shown before answering historical DB questions", () => {
  const questions = DB_QUESTIONS.filter(({ id }) => /^db-(?:201[1-4]h-am1|2015h-am2)-q\d+$/u.test(id));
  expect(questions).toHaveLength(143);

  for (const question of questions) {
    const correctChoice = Object.entries(question.choices ?? {}).find(([key]) => key === question.answer)?.[1];
    expect(correctChoice, question.id).toBeTruthy();
    expect(question.topicTags.slice(0, 3).map(normalize), question.id).not.toContain(normalize(correctChoice ?? ""));
  }
});
