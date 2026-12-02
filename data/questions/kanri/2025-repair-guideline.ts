import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";
const guidelineUrl = "https://www.mlit.go.jp/jutakukentiku/house/content/001747006.pdf";

/** 国土交通省の令和6年6月改定ガイドラインと照合した公式過去問。 */
export const KANRI_REPAIR_GUIDELINE_QUESTIONS: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q20", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 20, officialAnswerNumber: "4", type: "multiple-choice",
    category: "長期修繕計画", topicTags: ["調査診断", "計画見直し", "推定修繕工事"], difficulty: 3,
    question: "次の記述のうち、長期修繕計画作成ガイドラインによれば、不適切なものはいくつあるか。\nア　計画修繕工事の実施の要否、内容等は、事前に調査・診断を行い、その結果に基づいて判断する。\nイ　長期修繕計画は、将来実施する計画修繕工事の内容、時期、費用等を確定するものではなく、一定期間（5 年程度）ごとに見直すことを前提としている。\nウ　推定修繕工事は、建物及び設備の性能・機能を新築時と同等水準に維持、回復させる修繕工事を基本とする。\nエ　推定修繕工事の内容の設定、概算の費用の算出は、新築マンションの場合、設計図書、工事請負契約書による請負代金内訳書及び数量計算書等を参考にして行う。",
    choices: { "ア": "一つ", "イ": "二つ", "ウ": "三つ", "エ": "なし" },
    answer: "エ", explanation: "長期修繕計画は、将来の修繕に備える見通しです。工事を実施するかは事前に調査し、おおむね5年ごとに計画を見直します。新築時の性能に戻す修繕を基本に、建てたときの資料も参考に費用を見積もります。4つとも適切です。",
    choiceExplanations: {
      "ア": "「不適切な記述は1つ」とあります。例えば、工事が必要かを点検や診断の結果で決めるアは適切です。ほかの3つも指針に沿います。",
      "イ": "「不適切な記述は2つ」とあります。イの5年程度ごとの見直しは適切です。建物の状態や費用は変わるため、計画で将来の工事を確定しません。",
      "ウ": "「不適切な記述は3つ」とあります。ウの新築時の水準を維持・回復する考え方も、エの設計図書などを見て費用を見積もる考え方も適切です。",
      "エ": "「不適切な記述はなし」です。事前の調査、5年程度ごとの見直し、新築水準への回復、新築時資料の参照はすべて指針に合います。",
    },
    explanationCoverage: "full", hasImage: false,
    sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問20（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [guidelineUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q21", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 21, officialAnswerNumber: "2", type: "multiple-choice",
    category: "長期修繕計画", topicTags: ["推定修繕工事費", "単価", "地域差"], difficulty: 3,
    question: "次の記述のうち、長期修繕計画作成ガイドラインによれば、適切なものはいくつあるか。\nア　既存マンションにおける推定修繕工事費の単価の設定に当たっては、過去の計画修繕工事の契約実績を参考にする。\nイ　単価の設定に当たっては、労務費の地域差を考慮する必要はない。\nウ　推定修繕工事費を算出するための部位別の項目ごとの具体的な単価の設定については、作成者に委ねられており、何に基づき、どのような構成の単価を設定したかを明示する。\nエ　現場管理費について、見込まれる推定修繕工事ごとの総額に応じた比率の額を単価に含めて設定してはならない。",
    choices: { "ア": "一つ", "イ": "二つ", "ウ": "三つ", "エ": "なし" },
    answer: "イ", explanation: "工事の単価は、例えば外壁1㎡を直すのにいくらかかるかという金額です。既存建物では過去に契約した修繕の金額が参考になります。作成者は、どんな資料を使い、何の費用を含めたかを示します。適切なのはアとウです。",
    choiceExplanations: {
      "ア": "「適切なのは1つ」とあります。アの過去の契約実績に加え、ウで単価の根拠と内訳を明らかにすることも適切です。",
      "イ": "「適切なのは2つ」です。アとウが適切です。労務費の地域差は考慮し、現場管理費を一定の割合で単価に含める方法も選べます。",
      "ウ": "「適切なのは3つ」とあります。イは地域による人件費の違いを無視し、エは現場管理費の含め方を一律に禁じているため、2つが不適切です。",
      "エ": "「適切なものはなし」とあります。過去の契約を参考にするアも、単価の決め方を示すウも指針に沿います。",
    },
    explanationCoverage: "full", hasImage: false,
    sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問21（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [guidelineUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q22", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 22, officialAnswerNumber: "2", type: "multiple-choice",
    category: "長期修繕計画", topicTags: ["専有部分", "改良工事", "修繕積立金"], difficulty: 3,
    question: "次の記述のうち、長期修繕計画作成ガイドラインによれば、最も不適切なものはどれか。",
    choices: {
      "ア": "長期修繕計画の見直し等の業務を受託した専門家は、その成果物に関して管理組合に説明を行うことが必要である。",
      "イ": "共用部分の修繕工事及び改修工事に伴う専有部分の修繕工事は、長期修繕計画の対象には含まれないため、管理組合がその費用を負担することはない。",
      "ウ": "長期修繕計画には、区分所有者が負担する修繕積立金の額の根拠として、その使途となる将来の修繕工事及び改修工事の内容等を明示する。",
      "エ": "長期修繕計画の作成に当たっては、区分所有者の要望など、必要に応じて、建物及び設備の耐震性や断熱性などの性能を新築時の水準から向上させる改良工事を設定することが望ましい。",
    },
    answer: "イ", explanation: "長期修繕計画では、共用設備を直すために住戸内部の工事が必要になる場合も考えます。例えば共用の排水管を取り替えるため、部屋の壁を一時的に外して戻す場合です。この費用は管理組合が負担し、計画にも入れます。",
    choiceExplanations: {
      "ア": "「見直しを引き受けた専門家は、でき上がった内容を組合に説明する」とあります。組合が工事や資金の見通しを理解できるよう、説明が必要です。",
      "イ": "「共用部分の工事に伴う室内の修繕は計画に入らず、組合も負担しない」とあります。共用部分を直すために必要な室内工事は、組合が費用を負担し、修繕計画の対象になります。",
      "ウ": "「積立金の額を決める根拠として、将来のどの工事に使うか示す」とあります。修繕や改修の内容を示すと、そのために積み立てる額の理由が分かります。",
      "エ": "「必要なら耐震や断熱の性能を新築時より上げる工事を計画するのが望ましい」とあります。修理と一緒に性能を高める改良も、必要に応じて計画できます。",
    },
    explanationCoverage: "full", hasImage: false,
    sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問22（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [guidelineUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q23", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 23, officialAnswerNumber: "1", type: "multiple-choice",
    category: "長期修繕計画", topicTags: ["計画期間", "修繕周期", "費用"], difficulty: 3,
    question: "次の記述のうち、長期修繕計画作成ガイドラインによれば、最も不適切なものはどれか。",
    choices: {
      "ア": "計画期間を25年以上かつ大規模修繕工事が2 回含まれる期間以上としている。",
      "イ": "推定修繕工事項目の設定に当たって、修繕周期が計画期間に含まれないために推定修繕工事費を計上していない項目がある場合は、その旨を明示する。",
      "ウ": "修繕周期は、劣化する建物の部位や設備の性能・機能を実用上支障がない水準まで経済的に回復させることができなくなるまでの期間をいう。",
      "エ": "修繕周期の設定に当たっては、経済性等を考慮し、推定修繕工事の集約等を検討する。",
    },
    answer: "ア", explanation: "長期修繕計画は、大きな工事の費用が積立金で足りるか、長い期間で考えるものです。指針は、計画を30年以上にすることと、大規模修繕工事が2回入る期間を確保することの両方を求めます。",
    choiceExplanations: {
      "ア": "「25年以上で大規模修繕が2回入る計画とする」とあります。回数の条件に加え、年数は30年以上です。",
      "イ": "「工事の時期が期間外で費用を入れなかった項目は、その理由を示す」とあります。費用を入れ忘れたのか、期間外なのか区別できるようにします。",
      "ウ": "「修繕周期は、使える水準へ無理のない費用で回復できなくなるまでの期間」とあります。そのような状態になる前に修繕する時期を考えます。",
      "エ": "「費用を考え、工事をまとめることも検討する」とあります。例えば同じ足場を使える工事を合わせると、費用を抑えられる場合があります。",
    },
    explanationCoverage: "full", hasImage: false,
    sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問23（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [guidelineUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
