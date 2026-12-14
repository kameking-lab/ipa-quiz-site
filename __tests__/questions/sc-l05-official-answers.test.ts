import { describe, expect, it } from "vitest";
import { SC_QUESTIONS } from "@/data/questions/sc";
import spring2010 from "@/data/questions/sc/official-2010-spring-pm1.json";
import spring2013 from "@/data/questions/sc/official-2013-spring-pm2.json";

describe("SC L05 official answers", () => {
  it.each([
    { question: spring2010[0], section: "設問2", line: /^\(2\) (.+)$/m, limit: 30, label: "設問2(2)", published: true },
    { question: spring2013[0], section: "設問3", line: /^(.+)$/m, limit: 55, label: "設問3", published: false },
  ])("$question.id $label uses one answer within the official limit", ({ question, section, line, limit, label, published }) => {
    const sectionMarker = `**${section}**\n`;
    const sectionAnswer = question.modelAnswer.split(sectionMarker)[1]?.split("\n\n")[0]?.trim();
    const response = sectionAnswer?.match(line)?.[1] ?? "";

    expect(question.answer).toBe(question.modelAnswer);
    expect(Array.from(response).length).toBeGreaterThan(0);
    expect(Array.from(response).length).toBeLessThanOrEqual(limit);
    expect(response).not.toMatch(/又は|別解/);
    expect(question.explanation).toContain(`**${label}の別解**`);
    expect(SC_QUESTIONS.some(({ id }) => id === question.id)).toBe(published);
  });

  it.each(["sc-2011h-am1-q14", "sc-2012a-am2-q13"])(
    "%s explains why simultaneity does not establish a zero-day attack",
    (id) => {
      const question = SC_QUESTIONS.find((item) => item.id === id);
      const reason = question?.choiceExplanations?.["イ"];

      expect(question?.answer).toBe("ア");
      expect(reason).toContain("修正パッチが提供される前");
      expect(reason).not.toMatch(/DoS|サービス妨害|負荷/);
    },
  );
});
