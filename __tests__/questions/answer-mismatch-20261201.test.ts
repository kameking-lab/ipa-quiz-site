import { describe, expect, it } from "vitest";
import { SA_QUESTIONS_2025_SPRING_AM2 } from "@/data/questions/sa/by-year/2025-spring-am2";
import { SM_QUESTIONS_2025_SPRING_AM2 } from "@/data/questions/sm/by-year/2025-spring-am2";
import { NW_QUESTIONS_2025_SPRING_AM2 } from "@/data/questions/nw/by-year/2025-spring-am2";
import { AU_QUESTIONS_2025_AUTUMN_AM2 } from "@/data/questions/au/by-year/2025-autumn-am2";
import nursePaper from "@/data/questions/kangoshi/2025-annual.json";
import kaigoPaper from "@/data/questions/kaigo/2025-annual.json";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import type { ExamCode } from "@/lib/questions/types";

// 2026-12-01に公式の正答PDFと問題冊子（選択肢順を含む）を再照合。
// IPA: https://www.ipa.go.jp/shiken/mondai-kaiotu/2025r07.html
// 2025r07h_{sa,sm,nw}_am2_ans.pdf / 2025r07a_au_am2_ans.pdf 各1ページ。
const ipaCases = [
  { exam: "sa", id: "sa-2025h-am2-q1", answer: "エ", paper: SA_QUESTIONS_2025_SPRING_AM2 },
  { exam: "sa", id: "sa-2025h-am2-q2", answer: "エ", paper: SA_QUESTIONS_2025_SPRING_AM2 },
  { exam: "sa", id: "sa-2025h-am2-q21", answer: "エ", paper: SA_QUESTIONS_2025_SPRING_AM2 },
  { exam: "sm", id: "sm-2025h-am2-q7", answer: "ウ", paper: SM_QUESTIONS_2025_SPRING_AM2 },
  { exam: "nw", id: "nw-2025h-am2-q1", answer: "エ", paper: NW_QUESTIONS_2025_SPRING_AM2 },
  { exam: "nw", id: "nw-2025h-am2-q11", answer: "ア", paper: NW_QUESTIONS_2025_SPRING_AM2 },
  { exam: "au", id: "au-2025a-am2-q1", answer: "エ", paper: AU_QUESTIONS_2025_AUTUMN_AM2 },
] as const;

const cases: { exam: ExamCode; id: string; answer: string }[] = [
  ...ipaCases,
  { exam: "kangoshi", id: "kangoshi-2025-annual-pm-q28", answer: "エ" },
  { exam: "kaigo", id: "kaigo-2025-annual-gakka-q49", answer: "イ" },
];

describe("独立レビューで指摘された9問の公式正答", () => {
  // 補正オーバーレイだけで元データの誤答を隠さない。台本等の直接読込も守る。
  it.each(ipaCases)("$id の元データが公式正答と一致する", ({ id, answer, paper }) => {
    const question = paper.find((q) => q.id === id);
    expect(question, id).toBeDefined();
    expect(question?.answer, id).toBe(answer);
  });

  it("看護師午後問28は公式B028の4、選択肢④を保持する", () => {
    // https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-05seitou.pdf#page=1
    const question = nursePaper.find((q) => q.id === "kangoshi-2025-annual-pm-q28");
    expect(question?.officialAnswerNumber).toBe("4");
    expect(question?.answer).toBe("エ");
    expect(question?.choices).toEqual({ ア: "①", イ: "②", ウ: "③", エ: "④" });
  });

  it("介護福祉士問49は第38回の公式正答2を保持する", () => {
    // https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_kijun_seitou.pdf#page=2
    const question = kaigoPaper.questions.find((q) => q.number === 49);
    expect(question?.officialAnswer).toEqual([2]);
    expect(question?.choices[1]).toContain("時計回り");
    expect(question?.choiceImages?.[1]?.publicPath).toBe("/questions/kaigo/2025-annual/q49-choice2.png");
  });

  it.each(cases)("$id の演習読込でも公式正答と一致する", async ({ exam, id, answer }) => {
    const questions = await getQuestionsForExam(exam);
    const matches = questions.filter((q) => q.id === id);
    expect(matches, id).toHaveLength(1);
    expect(matches[0].answer, id).toBe(answer);
  });
});

it("ネットワークスペシャリスト令和6年春午前Iの問7は公式図・選択肢とウのNANDがそろう", async () => {
  const questions = await getQuestionsForExam("nw");
  const question = questions.find((q) => q.id === "nw-2024h-am1-q7");
  expect(question?.choices).toEqual({ ア: "XORゲート", イ: "XNORゲート", ウ: "NANDゲート", エ: "NORゲート" });
  expect(question?.answer).toBe("ウ");
  expect(question?.imageUrls).toContain("/questions/ipa-audit-20260924/st-2024h-am1-q7.png");
  expect(question?.choiceExplanations?.ウ).toContain("NAND");
});
