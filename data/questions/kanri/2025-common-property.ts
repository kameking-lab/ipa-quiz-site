import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";
const unitOwnershipActUrl = "https://laws.e-gov.go.jp/law/337AC0000000069?occasion_date=20250401";
const supremeCourtUrl = "https://www.courts.go.jp/app/files/hanrei_jp/849/055849_hanrei.pdf";
const mlitBoundaryUrl = "https://www.mlit.go.jp/jutakukentiku/house/content/001747006.pdf";

/** 法定共用部分と規約共用部分の区別を法令・判例・国交省資料で照合。 */
export const KANRI_COMMON_PROPERTY_QUESTIONS: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q26", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 26, officialAnswerNumber: "2", type: "multiple-choice",
    category: "区分所有法", topicTags: ["法定共用部分", "規約共用部分", "管理人室", "給水管"], difficulty: 4,
    question: "次に掲げるもののうち、区分所有法及び判例によれば、法定共用部分はいくつあるか。\nア　区分所有建物の一住戸を区分所有者全員で使用する集会室\nイ　区分所有建物の管理員が共用部分である管理事務室と一体として利用するための管理員休憩室\nウ　区分所有建物が建っている敷地\nエ　水道本管から専有部分のメーターまでの水道管",
    choices: { ア: "一つ", イ: "二つ", ウ: "三つ", エ: "四つ" },
    answer: "イ", explanation: "法定共用部分は、建物の造りや役割から、法律上みんなで使う部分です。管理事務室と一体で使う休憩室と、各住戸のメーターまでの共用の水道管が当たります。独立した部屋を規約で共用にする場合とは区別します。",
    choiceExplanations: {
      ア: "「法定共用部分は1つ」とあります。管理事務室と一体の休憩室だけでなく、住戸の中の設備に属さない水道管も該当します。",
      イ: "「法定共用部分は2つ」です。イは管理事務室と一体の部分、エは各住戸のための共用の水道管です。",
      ウ: "「法定共用部分は3つ」とあります。元は独立した住戸の集会室は、規約で共用部分にする対象です。土地も建物の法定共用部分とは区別します。",
      エ: "「法定共用部分は4つ」とあります。アの元住戸とウの敷地は法定共用部分に当たらないため、残る2つです。",
    },
    explanationCoverage: "full", hasImage: false,
    sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問26（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [unitOwnershipActUrl, supremeCourtUrl, mlitBoundaryUrl],
    license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
