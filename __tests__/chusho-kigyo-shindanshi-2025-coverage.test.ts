import { expect, it } from "vitest";
import { CHUSHO_KIGYO_SHINDANSHI_QUESTIONS } from "@/data/questions/chusho-kigyo-shindanshi";

// 公式正解表の大問順。設問が複数ある場合は設問順に連結する。
it.each([
  {
    session: "chusho-seisaku",
    // https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/2025g.pdf
    answers: [
      "オ", "イ", "ア", "ウア", "ウ", "オ", "ア", "ア", "ア", "エ",
      "ウ", "エ", "ウ", "ア", "エ", "イア", "ウ", "エ", "ウ", "ウイ",
      "アアエ", "エエ", "アウ", "ウエ", "イウ", "ウイ", "イ", "ウ", "アエ", "ウイ",
    ],
  },
  {
    session: "unei",
    // https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf
    // 第33問は2025年9月2日の訂正で全員正解。
    answers: [
      "イ", "ア", "イ", "ウ", "イ", "エ", "ウ", "オ", "ア", "エ",
      "エ", "アオ", "ウ", "イ", "イ", "エ", "ア", "ウ", "エ", "イ",
      "ウ", "ウ", "ウ", "イ", "ア", "イ", "エ", "ウア", "エ", "ウ",
      "オ", "ウ", ["ア", "イ", "ウ", "エ", "オ"], "ア", "エ", "オ", "イ", "オ", "ウ", "オオ",
      "イ",
    ],
  },
])("令和7年度 $session の全設問と正解が公式表に一致する", ({ session, answers }) => {
  const questions = CHUSHO_KIGYO_SHINDANSHI_QUESTIONS.filter(
    (q) => q.year === 2025 && q.session === session,
  );
  const expected = answers.flatMap((entry, index) => {
    const parts = Array.isArray(entry) ? [entry] : [...entry];
    const qNumber = index + 1;
    return parts.map((answer, part) => ({
      id: `chusho-kigyo-shindanshi-2025-annual-${session}-q${qNumber}${parts.length > 1 ? `-p${part + 1}` : ""}`,
      qNumber,
      answer,
    }));
  });
  expect(questions.map(({ id, qNumber, answer }) => ({ id, qNumber, answer }))).toEqual(expected);
});
