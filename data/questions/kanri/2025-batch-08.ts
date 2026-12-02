import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";

/** 公式問題・正答と試験時点の国交省資料・法令を全肢照合。 */
export const KANRI_BATCH_08: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q43", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 43, officialAnswerNumber: "2", type: "multiple-choice",
    category: "マンション統計", topicTags: ["2023年末", "高経年", "長期修繕計画"], difficulty: 2,
    question: "国土交通省が公表した2023年末の分譲マンション統計と令和5年度マンション総合調査について、最も適切なものはどれか。",
    choices: {
      ア: "築40年以上のマンションは2023年末で約137万戸で、20年後に約274万戸へ増える見込みである。",
      イ: "2023年末のマンションストックは700万戸を超え、国民の1割超が居住している推計である。",
      ウ: "令和5年度調査で、70歳以上の世帯主は全体の4割を超えた。",
      エ: "令和5年度調査で、長期修繕計画を作成している管理組合は7割以下であった。",
    },
    answer: "イ", explanation: "マンションストックとは、ある時点で存在するマンションの住戸数です。2023年末は約704.3万戸で、700万戸を超えます。1世帯の平均人数などから見積もると、国民の1割を超える人が住んでいます。",
    choiceExplanations: {
      ア: "「築40年以上は約137万戸で、20年後に約274万戸」とあります。約274万戸は10年後の推計です。20年後は約464万戸と見込まれています。",
      イ: "「2023年末に700万戸を超え、国民の1割超が居住」とあります。約704.3万戸という戸数と、それを基にした居住人口の推計に合っています。",
      ウ: "「2023年度調査で70歳以上の世帯主が4割を超えた」とあります。一部の築年数の古い建物では割合が高いですが、全体で25.9％です。",
      エ: "「長期修繕計画を作った組合は7割以下」とあります。同じ調査の作成割合は88.4％です。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問43を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: ["https://www.mlit.go.jp/policy/shingikai/content/001860136.pdf", "https://www.mlit.go.jp/policy/shingikai/content/001842038.pdf", "https://www.mlit.go.jp/report/press/content/001750092.pdf"],
    license: "KANRIKYO-educational-reuse", needsReview: false, lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q44", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 44, officialAnswerNumber: "2", type: "multiple-choice",
    category: "賃貸住宅管理業法", topicTags: ["管理受託契約", "重要事項説明", "再委託"], difficulty: 3,
    question: "賃貸住宅管理業法に基づく業務について、最も不適切なものはどれか。",
    choices: {
      ア: "賃貸住宅の維持保全をせず、家賃・敷金など金銭の管理だけをする業務は、同法上の管理業務に当たらない。",
      イ: "管理受託契約の締結前に、相手の承諾を得て重要事項説明書を電子提供すれば、内容の説明も省略できる。",
      ウ: "賃貸住宅管理業者は、委託を受けた管理業務の全部を他者へ再委託してはならない。",
      エ: "賃貸住宅管理業者は従業者に従業者証明書を携帯させる必要があり、違反には罰則がある。",
    },
    answer: "イ", explanation: "管理受託契約は、賃貸住宅の維持などを管理業者に任せる契約です。契約前には、頼む人に重要な条件を説明します。承諾を得て説明書を電子データで渡せても、内容を説明する義務は残ります。",
    choiceExplanations: {
      ア: "「家賃や敷金などのお金だけを管理する仕事は、法律上の管理業務に当たらない」とあります。維持保全、つまり建物の状態を保つ仕事を伴うことが要件です。",
      イ: "「承諾を得て説明書を電子提供すれば、説明も省ける」とあります。電子データで代えられるのは書面を渡す手続きです。締結前の説明は行います。",
      ウ: "「引き受けた管理業務を全部ほかの業者に任せることはできない」とあります。管理を頼まれた業者が仕事を丸ごと別の業者に任せることは禁止されています。",
      エ: "「従業者に身分を示す証明書を持たせる義務があり、違反には罰則がある」とあります。訪問先などで、誰がどの業者の従業者かを確認できるようにするためです。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問44を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: ["https://laws.e-gov.go.jp/law/502AC0000000060?occasion_date=20250401", "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/pm_portal/administrator_duties.html"],
    license: "KANRIKYO-educational-reuse", needsReview: false, lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q45", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 45, officialAnswerNumber: "4", type: "multiple-choice",
    category: "宅建業法", topicTags: ["重要事項説明", "管理費用", "石綿"], difficulty: 3,
    question: "宅建業者が自ら売主となり、非宅建業者へマンションを販売するときの宅建業法35条の重要事項説明について、最も適切なものはどれか。",
    choices: {
      ア: "管理委託先の商号のほか、その主たる事務所にいる専任の管理業務主任者の氏名も説明する。",
      イ: "通常の管理費用の額は売買とは無関係なので説明しなくてよい。",
      ウ: "石綿の使用の有無を宅建業者自身が新たに調査し、その結果を説明しなければならない。",
      エ: "損害賠償額の予定又は違約金に関する事項があれば、その内容を説明しなければならない。",
    },
    answer: "エ", explanation: "重要事項説明では、買い手が契約するか決める前に、物件や契約の主な条件を伝えます。契約に違反した場合などに、いくら支払うと決めているかも判断に関わります。損害賠償の予定額や違約金の定めがあれば説明します。",
    choiceExplanations: {
      ア: "「委託先の名称に加え、専任の管理業務主任者の氏名も説明する」とあります。委託先の名称などは対象ですが、その主任者個人の氏名までは必要ありません。",
      イ: "「通常の管理費の金額は説明しなくてよい」とあります。買った後に所有者が負担する費用なので、通常の管理費の額も説明します。",
      ウ: "「宅建業者が石綿の有無を自分で新たに調査する」とあります。石綿の使用を調べた記録があれば、その内容を説明します。新たな調査をする義務とは別です。",
      エ: "「損害賠償額の予定や違約金の定めを説明する」とあります。契約違反などの際の金銭負担を、契約前に買い手が確認できるようにします。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問45を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: ["https://laws.e-gov.go.jp/law/327AC1000000176?occasion_date=20250401", "https://www.mlit.go.jp/totikensangyo/const/content/001855526.pdf"],
    license: "KANRIKYO-educational-reuse", needsReview: false, lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
