import { expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { paperHash, questionContentDates, questionPapers } from "@/lib/seo/question-content-date";

it("ties individual dates to the complete paper content, independent of import order", () => {
  const q = { exam: "ip", year: 2025, season: "cbt", session: "am", qNumber: 1, id: "ip1", question: "A" } as Question;
  const second = { ...q, id: "ip2", qNumber: 2 };
  const [key, paper] = [...questionPapers([q, second])][0];
  const manifest = { [key]: { hash: paperHash(paper), dates: ["2026-05-01", "2026-06-12"], added: "2026-04-30" } };
  const dates = questionContentDates([second, q], manifest);
  expect([...dates.values()].map(value => value.modified)).toEqual(manifest[key].dates);
  expect(dates.get(second.id)?.added).toBe("2026-04-30");
  expect(questionContentDates([{ ...q, question: "B" }, second], manifest).get(q.id)?.modified).toBeUndefined();
  expect(questionContentDates([q, { ...second, lastUpdated: "2026-09-01" }], manifest).get(second.id)?.modified).toBe("2026-09-01");
});
