import { expect, it } from "vitest";
import { KYOIN_OSAKA_QUESTIONS } from "@/data/questions/kyoin-osaka";
import { KYOIN_TOKYO_QUESTIONS } from "@/data/questions/kyoin-tokyo";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

// 令和9年度採用の公式正答表。本文・楽譜が非公開の番号も含め、原本の順序を保つ。
const papers = [
  { exam: "大阪", questions: KYOIN_OSAKA_QUESTIONS, session: "kyotsu",
    answers: "2433221214" + "1232514234" + "4531551551", omitted: [16, 21, 26] },
  { exam: "大阪", questions: KYOIN_OSAKA_QUESTIONS, session: "senmon",
    answers: "3214541424" + "3554332514" + "5331255354", omitted: [3, 4, 5, 6, 29, 30] },
  { exam: "東京", questions: KYOIN_TOKYO_QUESTIONS, session: "kyotsu",
    answers: "5341455115" + "3135445432" + "21232", omitted: [] },
  { exam: "東京", questions: KYOIN_TOKYO_QUESTIONS, session: "senmon",
    answers: "1432132313" + "3233412134", omitted: [1, 15, 16] },
];

it.each(papers)("$exam 2026 $session の公開問と正答番号が一致する", ({ questions, session, answers, omitted }) => {
  const paper = questions.filter(q => q.year === 2026 && q.session === session);
  const numbers = Array.from(answers, (_, i) => i + 1).filter(n => !omitted.includes(n));
  expect(paper.map(q => q.qNumber)).toEqual(numbers);
  for (const q of paper) {
    const number = Number(answers[q.qNumber - 1]);
    expect(q.officialAnswerNumber, q.id).toBe(number);
    expect(q.answer, q.id).toBe("アイウエオ"[number - 1]);
    expect(isPracticeReadyQuestion(q), q.id).toBe(true);
  }
});
