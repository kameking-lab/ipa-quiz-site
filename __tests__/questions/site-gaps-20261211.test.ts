import { describe, expect, it } from "vitest";
import { PM_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/pm/by-year/2024-autumn-am1";
import { PM_QUESTIONS_2024_AUTUMN_AM2 } from "@/data/questions/pm/by-year/2024-autumn-am2";
import { DB_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/db/by-year/2024-autumn-am1";
import { ES_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/es/by-year/2024-autumn-am1";
import { AU_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/au/by-year/2024-autumn-am1";
import { SC_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/sc/by-year/2024-autumn-am1";
import { HAPPA_QUESTIONS } from "@/data/questions/happa";
import { isPracticeReadyQuestion, shuffleChoices } from "@/lib/questions/filter";
import { officialChoiceStyle } from "@/lib/questions/display";
import { detectAnswerDispute, detectStatedAnswerMismatch } from "@/lib/questions/explanation-consistency";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";

// Only the corrected questions and new six-question paper are inspected here.
// Official keys: 2024r06a_koudo_am1_ans.pdf Q1, 2024r06a_pm_am2_ans.pdf Q17,
// and the answer circles in LC20262111.pdf (physical pages 5, 7, 8, 9, 10, 11).
describe("2026-12-11 site gaps", () => {
  const shared = [PM_QUESTIONS_2024_AUTUMN_AM1, DB_QUESTIONS_2024_AUTUMN_AM1,
    ES_QUESTIONS_2024_AUTUMN_AM1, AU_QUESTIONS_2024_AUTUMN_AM1, SC_QUESTIONS_2024_AUTUMN_AM1]
    .map(pool => pool.find(q => q.qNumber === 1)!);

  it("uses the official cross-validation answer in every shared morning-I copy", () => {
    expect(shared).toHaveLength(5);
    for (const q of shared) {
      expect(q.answer, q.id).toBe("エ");
      expect(q.choices).toEqual(shared[0].choices);
      expect(q.explanation).toContain("エが適切");
      expect(q.choiceExplanations?.イ).toContain("アンサンブル");
    }
  });

  it("corrects the Agile Manifesto answer and its reasoning together", () => {
    const q = PM_QUESTIONS_2024_AUTUMN_AM2.find(q => q.qNumber === 17)!;
    expect(q.answer).toBe("エ");
    expect(q.explanation).toContain("動くソフトウェア");
    expect(q.explanation).toContain("エが適切");
    expect(q.choiceExplanations?.イ).toContain("同じ意味ではありません");
  });

  it("retains official question numbers, answer numbers and choice order in the partial paper", () => {
    expect(HAPPA_QUESTIONS.map(q => [q.qNumber, q.officialAnswerNumber])).toEqual([
      [8, "1"], [12, "4"], [14, "5"], [16, "3"], [18, "5"], [19, "2"],
    ]);
    for (const q of HAPPA_QUESTIONS) {
      expect(q.answer).toBe("アイウエオ"[Number(q.officialAnswerNumber) - 1]);
      expect(officialChoiceStyle(q)).toBe("parenthesized-number");
      expect(shuffleChoices(q)).toBe(q);
      expect(q.questionNotice).toContain("全20問中6問");
      expect(q.questionNotice).toContain("部分収録");
    }
  });

  it("passes the existing publication and explanation quality rules for the 12 changed records", () => {
    const corrected = [...shared, PM_QUESTIONS_2024_AUTUMN_AM2.find(q => q.qNumber === 17)!];
    for (const q of [...corrected, ...HAPPA_QUESTIONS]) {
      expect(isPracticeReadyQuestion(q), q.id).toBe(true);
      expect(checkQuestionQuality(q, () => false), q.id).toEqual([]);
      expect(detectAnswerDispute(q), q.id).toBeNull();
      expect(detectStatedAnswerMismatch(q), q.id).toBeNull();
    }
  });
});
