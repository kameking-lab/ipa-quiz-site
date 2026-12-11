import { describe, expect, it } from "vitest";
import { PM_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/pm/by-year/2024-autumn-am1";
import { PM_QUESTIONS_2024_AUTUMN_AM2 } from "@/data/questions/pm/by-year/2024-autumn-am2";
import { DB_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/db/by-year/2024-autumn-am1";
import { ES_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/es/by-year/2024-autumn-am1";
import { AU_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/au/by-year/2024-autumn-am1";
import { SC_QUESTIONS_2024_AUTUMN_AM1 } from "@/data/questions/sc/by-year/2024-autumn-am1";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { detectAnswerDispute, detectStatedAnswerMismatch } from "@/lib/questions/explanation-consistency";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";

// Official keys: 2024r06a_koudo_am1_ans.pdf Q1 and 2024r06a_pm_am2_ans.pdf Q17.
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

  it("passes the existing publication and explanation quality rules for the six corrected records", () => {
    const corrected = [...shared, PM_QUESTIONS_2024_AUTUMN_AM2.find(q => q.qNumber === 17)!];
    for (const q of corrected) {
      expect(isPracticeReadyQuestion(q), q.id).toBe(true);
      expect(checkQuestionQuality(q, () => false), q.id).toEqual([]);
      expect(detectAnswerDispute(q), q.id).toBeNull();
      expect(detectStatedAnswerMismatch(q), q.id).toBeNull();
    }
  });
});
