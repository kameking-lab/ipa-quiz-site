import { describe, expect, it, vi } from "vitest";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

vi.mock("server-only", () => ({}));

// 日本無線協会の令和8年6月期正答表と人事院の2026年度正答番号表。
// https://www.jinji.go.jp/saiyo/siken/mondairei/mondairei_24.html
const papers = [
  ["koku-toku", "june", "houki", 1, "211243213241"],
  ["koku-toku", "june", "kogaku", 13, "423214343142"],
  // 基礎能力の問1〜10と外国語の問1〜15は読解に必要な本文が非公開。
  ["kouku-kanseikan", "annual", "kiso", 11, "5434115424" + "3534215251"],
  ["kouku-kanseikan", "annual", "gaikokugo", 16, "22341" + "1251413215"],
  ["kouku-kanseikan", "annual", "tekisei", 1,
    "3514343242" + "1152545123" + "3125152341" + "4125254132" + "3334553241" + "2125431324"],
] as const;

describe("2026年度の公開問題と公式正答", () => {
  it.each(papers)("%s %s %s の公開範囲を各問1件ずつ読み込む", async (exam, season, session, first, key) => {
    const questions = (await getQuestionsForExam(exam)).filter(
      q => q.year === 2026 && q.season === season && q.session === session,
    );
    for (const [index, digit] of [...key].entries()) {
      const number = first + index;
      const matches = questions.filter(q => q.qNumber === number);
      expect(matches, `問${number}`).toHaveLength(1);
      const [question] = matches;
      expect(question.answer, question.id).toBe("アイウエオ"[Number(digit) - 1]);
      expect(isPracticeReadyQuestion(question), question.id).toBe(true);
    }
  });

  // https://www.mext.go.jp/content/20260828-mxt_syogai02-000051899.pdf
  it("高卒認定第1回の情報は解答番号17を除外し、18は⓪と③のどちらも正答とする", async () => {
    const info = (await getQuestionsForExam("kounin")).filter(
      q => q.year === 2026 && q.season === "round1" && q.session === "gakka" && q.subject === "情報",
    );
    expect(info.some(q => q.qNumber === 17)).toBe(false);
    const corrected = info.filter(q => q.qNumber === 18);
    expect(corrected).toHaveLength(1);
    expect(corrected[0]).toMatchObject({ answer: ["ア", "エ"], requiredSelections: 1 });
    expect(isPracticeReadyQuestion(corrected[0])).toBe(true);
  });
});
