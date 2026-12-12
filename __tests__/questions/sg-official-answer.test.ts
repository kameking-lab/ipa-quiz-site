import { expect, it } from "vitest";
import { SG_QUESTIONS } from "@/data/questions/sg";
import { SG_QUESTIONS_2018_SPRING_AM } from "@/data/questions/sg/by-year/2018-spring-am";

// IPA 平成30年度春期 午前 解答例 p.1
// https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_sg_am_ans.pdf#page=1
it("SG 平成30年度春期 午前問21の正答が補正前後ともエである", () => {
  for (const questions of [SG_QUESTIONS_2018_SPRING_AM, SG_QUESTIONS]) {
    const question = questions.find((q) => q.id === "sg-2018h-am-q21");
    expect(question?.answer).toBe("エ");
    expect(question?.explanation).not.toContain("正解はイ");
  }
});
