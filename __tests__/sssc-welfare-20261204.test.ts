import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { ALL_QUESTIONS } from "@/data/questions";
import { SEISHIN_QUESTIONS } from "@/data/questions/seishin";
import { SHAKAI_QUESTIONS } from "@/data/questions/shakai";
import { isCompleteSelectionCorrect, requiredSelectionCount } from "@/lib/questions/answers";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { ChoiceKey, Question } from "@/lib/questions/types";

type Keys = Record<string, Record<"kyotsu" | "senmon", Record<string, number[]>>>;
const keys = JSON.parse(readFileSync(path.join(process.cwd(), "reports/sssc-welfare-20261204/answer-keys.json"), "utf8")) as Keys;
const K: readonly ChoiceKey[] = ["ア", "イ", "ウ", "エ", "オ"];
const nums = (qs: Question[], year: number, session: string) =>
  qs.filter((q) => q.year === year && q.session === session).map((q) => q.qNumber);
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

function expectOfficialAnswers(qs: Question[], table: Record<string, number[]>) {
  for (const q of qs) {
    const answer = table[String(q.qNumber)]!;
    expect(answer.length, q.id).toBeGreaterThan(0);
    expect(q.officialAnswerNumber, q.id).toBe(answer.join(","));
    expect(requiredSelectionCount(q), q.id).toBe(answer.length);
    expect(isCompleteSelectionCorrect(q.answer, answer.map((n) => K[n - 1]!)), q.id).toBe(true);
    expect(Object.keys(q.choiceExplanations ?? {}), q.id).toEqual([...K]);
    Object.values(q.choiceExplanations ?? {}).forEach((text, i) => {
      expect(text.startsWith(answer.includes(i + 1) ? "正しい" : "誤り"), `${q.id}/${i + 1}`).toBe(true);
    });
  }
}

describe("社会福祉士・精神保健福祉士の過去問追加", () => {
  it("社会福祉士: 第35回は共通82問（問76は公式が全員に得点）＋専門67問、第34回は共通83＋専門67", () => {
    expect(nums(SHAKAI_QUESTIONS, 2022, "kyotsu")).toEqual(range(1, 83).filter((n) => n !== 76));
    expect(nums(SHAKAI_QUESTIONS, 2022, "senmon")).toEqual(range(84, 150));
    expect(nums(SHAKAI_QUESTIONS, 2021, "kyotsu")).toEqual(range(1, 83));
    expect(nums(SHAKAI_QUESTIONS, 2021, "senmon")).toEqual(range(84, 150));
    expect(nums(SHAKAI_QUESTIONS, 2024, "kyotsu")).toEqual(range(1, 84));
  });

  it("精神保健福祉士: 第25回・第24回は専門80問＋社会福祉士と同一の共通科目", () => {
    expect(nums(SEISHIN_QUESTIONS, 2022, "senmon")).toEqual(range(1, 80));
    expect(nums(SEISHIN_QUESTIONS, 2022, "kyotsu")).toEqual(range(1, 83).filter((n) => n !== 76));
    expect(nums(SEISHIN_QUESTIONS, 2021, "senmon")).toEqual(range(1, 80));
    expect(nums(SEISHIN_QUESTIONS, 2021, "kyotsu")).toEqual(range(1, 83));
    // 共通科目は同じ問題文・選択肢・正答（解説も共有）
    for (const [sy, ey] of [[2022, 2022], [2021, 2021]] as const) {
      for (const s of SHAKAI_QUESTIONS.filter((q) => q.year === sy && q.session === "kyotsu")) {
        const e = SEISHIN_QUESTIONS.find((q) => q.year === ey && q.session === "kyotsu" && q.qNumber === s.qNumber)!;
        expect(e.question, e.id).toBe(s.question);
        expect(e.choices, e.id).toEqual(s.choices);
        expect(e.officialAnswerNumber, e.id).toBe(s.officialAnswerNumber);
        expect(e.choiceExplanations, e.id).toEqual(s.choiceExplanations);
      }
    }
  });

  it("全問の正答が公式正答表と一致し、全肢に解説がある", () => {
    expectOfficialAnswers(SHAKAI_QUESTIONS.filter((q) => q.year === 2022), { ...keys.shakai35.kyotsu, ...keys.shakai35.senmon });
    expectOfficialAnswers(SHAKAI_QUESTIONS.filter((q) => q.year === 2021), { ...keys.shakai34.kyotsu, ...keys.shakai34.senmon });
    expectOfficialAnswers(SEISHIN_QUESTIONS.filter((q) => q.year === 2022 && q.session === "senmon"), keys.seishin25.senmon);
    expectOfficialAnswers(SEISHIN_QUESTIONS.filter((q) => q.year === 2021 && q.session === "senmon"), keys.seishin24.senmon);
    expectOfficialAnswers(SHAKAI_QUESTIONS.filter((q) => q.year === 2024 && q.session === "kyotsu" && [4, 69, 76].includes(q.qNumber)), keys.shakai37.kyotsu);
  });

  it("精神保健福祉士第26回に共通科目83問を同回の出典で登録する", () => {
    const round = ALL_QUESTIONS.filter((q) => q.exam === "seishin" && q.year === 2023);
    const common = round.filter((q) => q.session === "kyotsu");
    expect(round.filter((q) => q.session === "senmon")).toHaveLength(80);
    expect(common.map((q) => q.qNumber).sort((a, b) => a - b)).toEqual(range(1, 83));
    // 第26回公式正答表の2ページ目から転記した共通科目の正答。
    expectOfficialAnswers(common, keys.seishin26.kyotsu);
    const original = new Map(SHAKAI_QUESTIONS.filter((q) => q.year === 2023 && q.session === "kyotsu").map((q) => [q.qNumber, q]));
    const answerUrl = "https://www.sssc.or.jp/seishin/past_exam/pdf/no26/se_kijun_seitou.pdf";
    for (const q of common) {
      expect(isPracticeReadyQuestion(q), q.id).toBe(true);
      expect(q, q.id).toMatchObject({
        id: `seishin-2023-annual-kyotsu-q${q.qNumber}`,
        examDate: "2024-02-04",
        sourceAnswerUrl: answerUrl,
        sourcePdfUrl: original.get(q.qNumber)?.sourcePdfUrl,
        choiceExplanations: original.get(q.qNumber)?.choiceExplanations,
      });
    }
  });

  it("IDは一意で、追加分はすべて全問題プールに載る", () => {
    expect(new Set(ALL_QUESTIONS.map((q) => q.id)).size).toBe(ALL_QUESTIONS.length);
    for (const q of [...SHAKAI_QUESTIONS, ...SEISHIN_QUESTIONS].filter((x) => x.year === 2021 || x.year === 2022)) {
      expect(ALL_QUESTIONS.some((a) => a.id === q.id), q.id).toBe(true);
      expect(q.sourcePdfUrl, q.id).toMatch(/^https:\/\//);
      expect(q.explanationCoverage, q.id).toBe("full");
    }
  });
});
