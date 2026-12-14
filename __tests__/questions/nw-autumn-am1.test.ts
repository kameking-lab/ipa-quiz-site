import { describe, expect, it } from "vitest";
import { NW_QUESTIONS } from "@/data/questions/nw";
import { filterQuestions } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { questionSourceLinks } from "@/lib/questions/source-link";

// IPAの各年度秋期「高度試験共通 午前I」解答例の問1〜30。
const officialAnswers = [
  [2015, "エアエウウアエウウウエウアイエエエアエイエウウアウウエイエエ"],
  [2016, "アウエエエイエウイアアイエイイウアイエイウイウイアウイイイア"],
  [2017, "アエウイアイウイイエアエイエアアアアイウウエイアエウアアエア"],
  [2018, "アイイイエエアイウエイエウウイアアウイイアアウエアアウイウイ"],
  [2019, "アイウエイウイウエアウエエウウアエウウエウアエイエアウアアエ"],
] as const;

function normalizeForTagComparison(text: string): string {
  return text.normalize("NFKC").toLowerCase().replace(/\s/gu, "");
}

describe("NW 2015〜2019年度秋期 午前I", () => {
  it.each(officialAnswers)("%i年度の公式30問を年度別演習で出題する", async (year, answerKey) => {
    const filter = { mode: "year", exam: "nw", year, season: "autumn", session: "am1" } as const;
    const registered = filterQuestions(NW_QUESTIONS, filter);
    const practice = filterQuestions(await getQuestionsForExam("nw"), filter)
      .sort((left, right) => left.qNumber - right.qNumber);

    expect(practice).toHaveLength(30);
    expect(practice.map(q => q.id)).toEqual(
      Array.from({ length: 30 }, (_, index) => `nw-${year}a-am1-q${index + 1}`),
    );
    expect(practice.map(q => q.answer).join("")).toBe(answerKey);
    expect(new Set(registered.map(q => q.id))).toEqual(new Set(practice.map(q => q.id)));

    for (const question of practice) {
      expect(Object.keys(question.choiceExplanations ?? {}), question.id).toEqual(["ア", "イ", "ウ", "エ"]);
      const sources = questionSourceLinks(question);
      expect(sources.question?.href, question.id).toMatch(/_koudo_am1_qs\.pdf$/);
      expect(sources.answer?.href, question.id).toBe(sources.question?.href?.replace("_qs.pdf", "_ans.pdf"));

      const stem = normalizeForTagComparison(question.question);
      const choices = Object.entries(question.choices ?? {});
      for (const tag of question.topicTags.slice(0, 3)) {
        const term = normalizeForTagComparison(tag);
        const matchingChoices = choices.filter(([, choice]) => normalizeForTagComparison(choice).includes(term));
        if (stem.includes(term) || matchingChoices.length !== 1) continue;
        expect(matchingChoices[0][0], `${question.id} #${tag}`).not.toBe(question.answer);
      }
    }
  });
});
