import { describe, expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { choiceExplanationIssue } from "@/scripts/audit-electric-choice-explanations";

const overview = "各変圧器が定格容量に比例して負荷を受け持つと、一部の変圧器に負荷が集中しません。";
const question: Question = {
  id: "denken2-test", exam: "denken2", year: 2018, season: "primary", session: "denryoku",
  qNumber: 6, type: "multiple-choice", category: "電力", topicTags: [], difficulty: 3,
  question: "変圧器を並行運転するとき、負荷の分担の目安はどれか。",
  choices: { ア: "容量", イ: "静電容量", ウ: "損失" },
  answer: "ア", explanation: overview, hasImage: false,
  sourcePdfUrl: "https://www.shiken.or.jp/chief/upload/20180901_ch_second_q02.pdf#page=11",
  license: "ECEE-educational-reuse",
};
const lossReason = "負荷損は分担した電流によって生じる結果であり、負荷を分ける基準は機器の定格容量です。";

describe("電験・電工の肢別解説監査", () => {
  it.each([
    "公式採点では、原本のロはこの設問の正答に含まれない。",
    "原本の選択肢ロは公式正答の「イ」と照合する。",
    "原本の解答群の「ロ」を空欄（１）に当てたときは、次の条件を満たしません。",
    "「静電容量」は空欄(1)に入る「容量」の条件に合いません。",
  ])("採点の定型句と全体解説だけを並べた肢を検出する", (prefix) => {
    expect(choiceExplanationIssue({
      ...question,
      choiceExplanations: { ア: overview, イ: `${prefix}\n ${overview}`, ウ: lossReason },
    })).toBe("template");
  });

  it("採点の定型句を除いても肢固有の根拠がある場合は通す", () => {
    expect(choiceExplanationIssue({
      ...question,
      choiceExplanations: {
        ア: overview,
        イ: `公式採点では、原本のロはこの設問の正答に含まれない。${overview}静電容量は電荷を蓄える性質で、変圧器が連続して供給できる見掛けの電力とは別の量です。`,
        ウ: lossReason,
      },
    })).toBeUndefined();
  });

  it("肢別解説がない場合と空の肢がある場合を欠落として数える", () => {
    expect(choiceExplanationIssue(question)).toBe("missing");
    expect(choiceExplanationIssue({
      ...question, choiceExplanations: { ア: overview, イ: "　", ウ: lossReason },
    })).toBe("missing");
  });
});
