import { expect, it } from "vitest";
import papers from "@/data/questions/kyoin-kobe/release-papers.json";
import { configuredPracticeSessionLabel } from "@/lib/questions/practice-session";

it("神戸市特別支援の全45解答欄を照合し、⓪を最後の選択肢に対応させる", () => {
  expect(configuredPracticeSessionLabel("senmon-tokushi", "kyoin-kobe")).toBe("専門教科（特別支援学校）");
  const rows = papers.filter((q) => q.year === 2026 && q.session === "senmon-tokushi");
  const key = "15533941" + "560153136985" + "52153" + "8672414" + "4072351738420";
  expect(rows.map((q) => q.officialAnswerNumber).join("")).toBe(key);
  rows.forEach((q, i) => {
    expect(q.qNumber).toBe(i + 1);
    expect(q.answer).toBe("アイウエオカキクケコ"[(Number(key[i]) || 10) - 1]);
    expect(Object.keys(q.choices ?? {})).toContain(q.answer);
    expect(Object.keys(q.choiceExplanations ?? {})).toEqual(Object.keys(q.choices ?? {}));
  });
});
