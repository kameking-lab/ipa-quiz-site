import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

describe("群馬県 令和8年度採用 高等学校・化学", () => {
  const questions = getQuestionsForExam("kyoin-gunma");
  async function question(number: string) {
    const id = "kyoin-gunma-2025-annual-senmon-ko-kagaku-q" + number;
    const matches = (await questions).filter(q => q.id === id);
    expect(matches, id).toHaveLength(1);
    expect(isPracticeReadyQuestion(matches[0]), id).toBe(true);
    return matches[0];
  }

  it("大問3(3)のオは公式問題の硫酸に関する誤文を保つ", async () => {
    const q = await question("03-3");
    expect(q.choices?.オ).toBe("水は二酸化硫黄と反応して、硫酸を生成する。");
    expect(q.answer).toEqual(["ア", "エ"]);
  });

  it("図を参照する設問に実在する画像を添える", async () => {
    for (const number of ["03-2-1", "03-2-2", "06-2"]) {
      const q = await question(number);
      expect(q.hasImage).toBe(true);
      expect(q.imageUrls?.length).toBeGreaterThan(0);
      for (const url of q.imageUrls ?? []) {
        expect(existsSync(join(process.cwd(), "public", url)), url).toBe(true);
      }
    }
  });

  it("式や理由を求める設問は解答例にもその内容を含める", async () => {
    expect((await question("02-3")).modelAnswer).toMatch(/CH₄.*CO₂.*H₂O.*−891/);
    expect((await question("03-2-2")).modelAnswer).toContain("配位数");
    expect((await question("04-1-4")).modelAnswer).toContain("分圧");
    expect((await question("05-5")).modelAnswer).toMatch(/8\.75.*変色域/);
    expect((await question("07-4")).modelAnswer).toMatch(/10\.8.*13\.5.*32\.4.*24\.3/s);
  });
});
