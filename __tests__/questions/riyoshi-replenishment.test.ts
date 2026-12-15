import { describe, expect, it } from "vitest";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";
import { isCompleteSelectionCorrect } from "@/lib/questions/answers";
import { getQuestionsForExam } from "@/lib/questions/get-questions";

const papers = [
  { year: 2022, season: "first", round: 45, held: [43, 53] },
  { year: 2023, season: "first", round: 47, held: [44] },
  { year: 2023, season: "second", round: 48, held: [6, 7] },
] as const;

const sharedAnswers = [
  { season: "first", number: 38, officialNumber: "3", label: "ウ", source: "2023/03/47bhikki.pdf#page=18" },
  { season: "first", number: 39, officialNumber: "1", label: "ア", source: "2023/03/47bhikki.pdf#page=18" },
  { season: "first", number: 40, officialNumber: "3", label: "ウ", source: "2023/03/47bhikki.pdf#page=18" },
  { season: "second", number: 8, officialNumber: "3", label: "ウ", source: "2023/09/48bhikki.pdf#page=5" },
] as const;

describe("理容師第45・47・48回の補充", () => {
  it.each(papers)("第$round回の公開済み問題と確認待ちの原稿を維持する", async ({ year, season, held }) => {
    const saved = loadAdditionalPapers("riyoshi")?.filter(q => q.year === year && q.season === season);
    const released = (await getQuestionsForExam("riyoshi")).filter(q => q.year === year && q.season === season);
    const numbers = Array.from({ length: 55 }, (_, i) => i + 1);
    const heldNumbers = new Set<number>(held);

    expect(saved?.map(q => q.qNumber)).toEqual(numbers);
    expect(saved?.filter(q => q.needsReview && q.publicAllowed === false).map(q => q.qNumber)).toEqual(held);
    expect(released.map(q => q.qNumber)).toEqual(numbers.filter(n => !heldNumbers.has(n)));
    for (const q of released) {
      const shared = sharedAnswers.find(answer => year === 2023 && answer.season === season && answer.number === q.qNumber);
      expect(q.sourceAnswerUrl).toBe(shared ? `https://www.rbc.or.jp/wp-content/uploads/${shared.source}` : q.sourcePdfUrl);
      expect(q.sourcePdfUrl).toMatch(/rhikki\.pdf#page=\d+$/);
      expect(Object.keys(q.choiceExplanations ?? {})).toEqual(["ア", "イ", "ウ", "エ"]);
    }
  });

  it.each(sharedAnswers)("2023年 $season の問$numberは同一出題の公式正答を受理する", async ({ season, number, officialNumber, label }) => {
    const questions = await getQuestionsForExam("riyoshi");
    const q = questions.find(question => question.id === `riyoshi-2023-${season}-gakka-q${number}`);
    if (!q) throw new Error(`2023年 ${season} の問${number}が読み込まれていません`);

    expect(q.officialAnswerNumber).toBe(officialNumber);
    expect(isCompleteSelectionCorrect(q.answer, [label], q.requiredSelections)).toBe(true);
  });

  it("第48回問43は公式と同じ並びで礼装の図を表示する", async () => {
    const questions = await getQuestionsForExam("riyoshi");
    const q = questions.find(question => question.id === "riyoshi-2023-second-gakka-q43");

    expect(q?.hasImage).toBe(true);
    expect(q?.officialAnswerNumber).toBe("1");
    expect(q?.choiceImageUrls).toEqual({
      ア: "/images/questions/biyoshi/biyoshi-48-q43-1.png",
      イ: "/images/questions/biyoshi/biyoshi-48-q43-2.png",
      ウ: "/images/questions/biyoshi/biyoshi-48-q43-3.png",
      エ: "/images/questions/biyoshi/biyoshi-48-q43-4.png",
    });
  });

  it("第47回問17は公式の丸印どおりに1番または2番の一肢を受理する", async () => {
    const questions = await getQuestionsForExam("riyoshi");
    const q = questions.find(question => question.id === "riyoshi-2023-first-gakka-q17");
    if (!q) throw new Error("第47回問17が読み込まれていません");

    expect(q.officialAnswerNumber).toBe("1,2");
    expect(q.requiredSelections).toBe(1);
    expect(isCompleteSelectionCorrect(q.answer, ["ア"], q.requiredSelections)).toBe(true);
    expect(isCompleteSelectionCorrect(q.answer, ["イ"], q.requiredSelections)).toBe(true);
    expect(isCompleteSelectionCorrect(q.answer, ["ア", "イ"], q.requiredSelections)).toBe(false);
  });

  it("第47回の正答訂正8問を公式の丸印どおりに採点する", async () => {
    const correctedAnswers = [
      [41, "2", "イ"],
      [42, "4", "エ"],
      [43, "1", "ア"],
      [45, "3", "ウ"],
      [46, "4", "エ"],
      [47, "2", "イ"],
      [48, "3", "ウ"],
      [49, "2", "イ"],
    ] as const;
    const questions = await getQuestionsForExam("riyoshi");

    for (const [number, officialNumber, label] of correctedAnswers) {
      const q = questions.find(question => question.id === `riyoshi-2023-first-gakka-q${number}`);
      if (!q) throw new Error(`第47回問${number}が読み込まれていません`);

      expect(q.officialAnswerNumber).toBe(officialNumber);
      for (const choice of ["ア", "イ", "ウ", "エ"] as const) {
        expect(isCompleteSelectionCorrect(q.answer, [choice], q.requiredSelections)).toBe(choice === label);
      }
    }
  });

  it("第48回問52の公式訂正表記と正答を保存する", async () => {
    const questions = await getQuestionsForExam("riyoshi");
    const q = questions.find(question => question.id === "riyoshi-2023-second-gakka-q52");

    expect(q?.choices?.イ).toContain("前額髪際隅部");
    expect(q?.officialAnswerNumber).toBe("4");
  });

  it("第47回問11は各選択肢に公式の表の列見出しを表示する", async () => {
    const questions = await getQuestionsForExam("riyoshi");
    const q = questions.find(question => question.id === "riyoshi-2023-first-gakka-q11");

    expect(q?.choices).toEqual({
      ア: "A：肺炎死亡者数 ／ B：心疾患死亡者数",
      イ: "A：男性の平均寿命 ／ B：女性の平均寿命",
      ウ: "A：女性の粗死亡率 ／ B：男性の粗死亡率",
      エ: "A：死亡数 ／ B：出生数",
    });
  });

  it.each([
    "riyoshi-2022-first-gakka-q12",
    "riyoshi-2023-first-gakka-q11",
    "riyoshi-2023-second-gakka-q12",
  ])("%sの平均寿命の出典として平成27年簡易生命表を保持する", async id => {
    const questions = await getQuestionsForExam("riyoshi");
    const q = questions.find(question => question.id === id);

    expect(q?.officialReferenceUrls).toContain("https://www.mhlw.go.jp/toukei/saikin/hw/life/life15/dl/life15-02.pdf");
  });
});
