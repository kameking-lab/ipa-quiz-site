import { expect, it } from "vitest";
import papers from "@/data/questions/dokugeki-kansai/release-papers.json";

it("令和7年度の特定品目全50問が関西広域連合の共通正答表と一致する", () => {
  // https://www.kouiki-kansai.jp/material/files/group/12/R7dokugeki_kaitou.pdf
  const key = ["5513231142", "5444213521", "2354335212", "4151455431", "3125424132"].join("");
  const questions = papers
    .filter((q) => q.year === 2025 && q.session === "dokugeki-tokutei")
    .sort((a, b) => a.qNumber - b.qNumber);

  expect(questions).toHaveLength(key.length);
  questions.forEach((q, index) => {
    const number = Number(key[index]);
    expect(q.qNumber).toBe(index + 1);
    expect(q.officialAnswerNumber, q.id).toBe(number);
    expect(q.answer, q.id).toBe("アイウエオ"[number - 1]);
  });
});
