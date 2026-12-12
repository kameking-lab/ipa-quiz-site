import { expect, it } from "vitest";
import { CIVIL2_QUESTIONS } from "@/data/questions/civil2";

it("令和8年度後期の土木は選択問題を含む全66問が公式正答肢に一致する", () => {
  // https://www.jctc.jp/wjctcp/wp-content/uploads/2026/10/20261026d_seitou.pdf 1ページ、種別「土木」
  const answers = [
    "1342241422431432331222",
    "1231242444112242112432",
    "1433334231441311314334",
  ].join("");
  const questions = CIVIL2_QUESTIONS.filter((q) => q.year === 2026 && q.season === "late");
  expect(questions).toHaveLength(66);
  questions.forEach((q, index) => {
    expect(q.qNumber).toBe(index + 1);
    expect(q.officialAnswerNumber).toBe(answers[index]);
    expect(q.answer).toBe("アイウエ"[Number(answers[index]) - 1]);
  });
});
