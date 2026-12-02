import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";
const policyUrl = "https://www.mlit.go.jp/jutakukentiku/house/content/001979635.pdf";

/** 公式試験の正答と国土交通省の基本方針本文を照合した設問。 */
export const KANRI_POLICY_GUIDELINE_QUESTIONS: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q46", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 46, officialAnswerNumber: "3", type: "multiple-choice",
    category: "マンション管理適正化法", topicTags: ["基本方針", "推進計画", "管理委託契約"], difficulty: 3,
    question: "次の記述のうち、『マンションの管理の適正化の推進を図るための基本的な方針』（令和3年9月28日国土交通省告示第1286号）によれば、最も不適切なものはどれか。",
    choices: {
      ア: "管理組合は、マンション管理適正化指針及び都道府県等マンション管理適正化指針の定めるところに留意して、マンションを適正に管理するよう自ら努めなければならない。",
      イ: "国は、マンションの管理水準の維持向上と管理状況が市場において評価される環境整備を図るためにマンションの管理の適正化の推進に関する施策を講じていくよう努める必要がある。",
      ウ: "地方公共団体は、マンション管理適正化推進計画を作成し、マンションの管理水準の維持向上と管理状況が市場において評価される環境整備を図っていくことが望ましいが、当該マンション管理適正化推進計画には、作成する都道府県等の区域内におけるマンションの管理の適正化に関する目標までは定める必要はなく、具体的な施策に関する事項を記載していれば足りる。",
      エ: "マンション管理業者が、管理委託契約を電磁的方法により締結する場合は、管理組合の管理者など契約の相手方の承諾を得る必要がある。",
    },
    answer: "ウ", explanation: "自治体のマンション管理適正化推進計画は、地域内のマンションの管理を良くする計画です。どんな取り組みをするかと併せて、その地域の実情から、何を達成するか明確な目標も示すことが望ましいとされています。",
    choiceExplanations: {
      ア: "「管理組合は国や自治体の指針に注意し、自ら適正な管理に努める」とあります。建物の管理を実際に行う組合の役割です。",
      イ: "「国は管理の水準を上げ、市場で管理が評価される環境を整えるよう努める」とあります。購入などの際にも管理の状況が評価されるよう、国が施策を進める考え方です。",
      ウ: "「自治体の計画は具体的な施策があれば、区域内の目標は不要」とあります。指針では、各区域の状況に応じて明確な達成目標を定めることが望ましいとします。",
      エ: "「電子的に管理委託契約を結ぶ場合、契約の相手方の承諾を得る」とあります。組合の管理者など、相手がその方法に同意する必要があります。",
    },
    explanationCoverage: "full", hasImage: false,
    sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問46（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [policyUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
