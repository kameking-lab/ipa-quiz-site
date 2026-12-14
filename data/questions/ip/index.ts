import { appendReplenishedQuestions } from "../published";
import { applyIpaCorrections } from "../corrections";


import type { Question } from "@/lib/questions/types";


import { BY_YEAR_QUESTIONS } from "./by-year";


import officialQc12 from "./official-2026-cbt-am-qc12.json";


import official2021 from "./2021-cbt-am-official-qc14.json";

import official2016SpringAm from "./official-2016-spring-am.json";

import official2011SpringAm from "./official-2011-spring-am.json";

const RAW_IP_QUESTIONS: Question[] = [...BY_YEAR_QUESTIONS, ...officialQc12 as Question[]];

// 年度別データの解説が共通補正で差し替わる2問は、補正後の解説を補足する。
const supplements: Partial<Record<string, string>> = {
  "ip-2017h-am-q76": "指紋や顔は身体的特徴、署名するときの筆圧は行動的特徴の例です。",
  "ip-2018a-am-q13": "例えば、部門ごとに同じ注文を入力しているなら、最初の入力を全部門で共有する仕組みに変え、引継ぎの待ち時間を減らします。",
};
const corrected = applyIpaCorrections("ip", RAW_IP_QUESTIONS).map(q => {
  const supplement = supplements[q.id];
  return supplement ? { ...q, explanation: q.explanation + supplement } : q;
});

export const IP_QUESTIONS: Question[] = appendReplenishedQuestions(corrected, [
  official2021,
  official2016SpringAm,
  official2011SpringAm,
]);
