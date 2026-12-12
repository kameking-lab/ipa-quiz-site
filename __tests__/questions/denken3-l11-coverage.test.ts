import { describe, expect, it } from "vitest";

import { DENKEN3_YEAR_PAPERS } from "@/data/questions/denken3";

describe("電験三種の年度別問題", () => {
  it.each([
    { year: 2018, session: "kikai" },
    { year: 2020, session: "riron" },
    { year: 2020, session: "houki" },
  ])("肢別解説が未検収の $year 年度 $session を年度別演習に掲載しない", ({ year, session }) => {
    expect(DENKEN3_YEAR_PAPERS.some(
      (question) => question.year === year && question.season === "annual" && question.session === session,
    )).toBe(false);
  });
});
