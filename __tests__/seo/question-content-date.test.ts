import { expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { paperHash, questionContentDates, questionContentHash, questionPapers } from "@/lib/seo/question-content-date";
import { refreshPaperDates } from "@/scripts/build-question-content-dates";

it("ties individual dates to the complete paper content, independent of import order", () => {
  const q = { exam: "ip", year: 2025, season: "cbt", session: "am", qNumber: 1, id: "ip1", question: "A" } as Question;
  const second = { ...q, id: "ip2", qNumber: 2 };
  const [key, paper] = [...questionPapers([q, second])][0];
  const manifest = { [key]: { hash: paperHash(paper), dates: ["2026-05-01", "2026-06-12"], added: "2026-04-30" } };
  const enriched = { ...q, figureDimensions: { "/diagram.png": { width: 640, height: 320 } } };
  const dates = questionContentDates([second, enriched], manifest);
  expect([...dates.values()].map(value => value.modified)).toEqual(manifest[key].dates);
  expect(dates.get(second.id)?.added).toBe("2026-04-30");
  expect(questionContentDates([{ ...q, question: "B" }, second], manifest).get(q.id)?.modified).toBeUndefined();
  expect(questionContentDates([q, { ...second, lastUpdated: "2026-09-01" }], manifest).get(second.id)?.modified).toBe("2026-09-01");
});

it("keeps known dates by question ID when a question changes and a new one is inserted", () => {
  const first = { id: "es1", qNumber: 1, question: "A" } as Question;
  const third = { ...first, id: "es3", qNumber: 3 };
  const prior = [first, third];
  const added = { ...first, id: "es2", qNumber: 2 };
  const changed = { ...first, question: "B", lastUpdated: "2026-12-11" };
  const paper = [changed, added, third];
  const stored = { hash: paperHash(prior), dates: ["2026-09-13", "2026-04-19"], added: "2026-04-19" };
  const history = { modified: new Map([["es2", "2026-12-11"]]), added: new Map([["es2", "2026-12-11"]]) };
  const restored = [first, { ...third, figureDimensions: { "/diagram.png": { width: 640, height: 320 } } }];
  history.modified.set(third.id, "2026-12-11");
  expect(refreshPaperDates(paper, restored, stored, history)).toEqual({
    hash: paperHash(paper),
    dates: ["2026-12-11", "2026-12-11", "2026-04-19"],
    added: ["2026-04-19", "2026-12-11", "2026-04-19"],
  });
});

it("preserves the dates of unchanged questions when a paper is regenerated with an undated edit", () => {
  const first = { exam: "ip", year: 2025, season: "cbt", session: "am", id: "ip1", qNumber: 1, question: "A" } as Question;
  const second = { ...first, id: "ip2", qNumber: 2, lastUpdated: "2026-05-03" };
  const edited = { ...first, question: "B", lastUpdated: "2026-04-10" };
  const third = { ...first, id: "ip3", qNumber: 3 };
  const [key, paper] = [...questionPapers([first, second, third])][0];
  const before = questionContentDates(paper, {
    [key]: { hash: paperHash(paper), dates: ["2026-04-10", null, "2026-05-04"], added: "2026-04-01" },
  });
  const after = questionContentDates([edited, second, third], {
    [key]: {
      dates: [null, null, "2026-05-04"],
      added: "2026-04-01",
      recordHashes: [null, questionContentHash(second), questionContentHash(third)],
      pending: [edited.id],
    },
  });

  expect(after.get(second.id)).toEqual(before.get(second.id));
  expect(after.get(second.id)?.modified).toBe("2026-05-03");
  expect(after.get(third.id)).toEqual(before.get(third.id));
  expect(after.get(edited.id)?.modified).toBeUndefined();
});

it("uses the saved record fingerprints when a published paper gains an earlier question", () => {
  const first = { exam: "ip", year: 2025, season: "cbt", session: "am", id: "ip1", qNumber: 1, question: "A" } as Question;
  const second = { ...first, id: "ip2", qNumber: 2 };
  const [key, paper] = [...questionPapers([first, second])][0];
  const manifest = {
    [key]: {
      hash: paperHash(paper),
      dates: ["2026-05-01", "2026-06-12"],
      added: ["2026-04-30", "2026-05-20"],
      recordHashes: paper.map(questionContentHash),
    },
  };
  const inserted = { ...first, id: "ip0", qNumber: 0 };
  const dates = questionContentDates([inserted, first, second], manifest);
  expect(dates.get(inserted.id)).toEqual({});
  expect(dates.get(first.id)).toEqual({ modified: "2026-05-01", added: "2026-04-30" });
  expect(dates.get(second.id)).toEqual({ modified: "2026-06-12", added: "2026-05-20" });
});
