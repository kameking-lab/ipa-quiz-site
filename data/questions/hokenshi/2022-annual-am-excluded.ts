import type { Question } from "@/lib/questions/types";

/** 第109回の採点対象外原問を保存する参考資料。 */
export const HOKENSHI_109_AM_SCORING_EXCLUSIONS: Question[] = [
  {
    id: "hokenshi-2022-annual-am-q20",
    exam: "hokenshi",
    year: 2022,
    sourceExamYear: 2023,
    season: "annual",
    session: "am",
    qNumber: 20,
    subject: "午前",
    type: "multiple-choice",
    category: "公衆衛生看護",
    topicTags: ["児童虐待", "児童相談所", "第109回"],
    difficulty: 3,
    question: "児童虐待について正しいのはどれか。",
    choices: {
      ア: "児童虐待を疑われて通告された者は通告した者を知ることができる。",
      イ: "令和 2 年度（2020 年度）福祉行政報告例における虐待相談の主な虐待者は実父が 1 番多い。",
      ウ: "令和 2 年（2020 年）の児童相談所における児童虐待の内容別相談件数は身体的虐待が最多である。",
      エ: "親権者が児童のしつけに際して体罰を加えてはならないことが、令和元年（2019 年）に改正された児童福祉法に定められている。",
    },
    answer: [],
    officialAnswerNumber: null,
    officialScoring: {
      kind: "excluded",
      reason: "選択肢に誤りがあり正解が得られないため。",
    },
    explanation:
      "厚生労働省は、選択肢に誤りがあり正解が得られないため、この問を採点対象から外しました。通告とは、虐待の疑いを児童相談所などに知らせることです。この問を振り返るときは、通告した人を守る法律と、相談所が対応した件数をまとめた統計を確認しましょう。",
    choiceExplanations: {
      ア: "通告した人を知ることができるという記述です。児童虐待の防止等に関する法律第7条では、通告を受けた職員などが、知らせた人を特定できる情報を漏らすことを禁じています。",
      イ: "実父が最も多いという記述です。2020年度に児童相談所が対応した虐待相談では、主な虐待者は実母が47.4％で最も多く、実父は41.3％でした。",
      ウ: "身体的虐待が最多という記述です。厚生労働省の2020年度の集計では、心理的虐待が121,334件で最多でした。身体的虐待は50,035件です。心理的虐待には、言葉で子どもを傷つけることなどが含まれます。",
      エ: "親権者の体罰禁止を児童福祉法の規定とする記述です。2019年の改正で親権者の体罰禁止が定められたのは、児童虐待の防止等に関する法律第14条です。児童福祉法にも体罰禁止の規定が設けられましたが、そちらは児童相談所長や里親などが対象です。",
    },
    explanationCoverage: "full",
    hasImage: false,
    sourcePdfUrl: "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp230524-03a_01.pdf#page=13",
    sourceAnswerUrl: "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp230524-03seitou.pdf",
    sourceAttribution: "出典：厚生労働省「第109回保健師国家試験」午前 問20。",
    officialReferenceUrls: [
      "https://www.mhlw.go.jp/general/sikaku/successlist/2023/siken03_04_05/dl/hokenshi_am20.pdf",
      "https://www.mhlw.go.jp/toukei/saikin/hw/gyousei/20/dl/gaikyo.pdf#page=9",
      "https://laws.e-gov.go.jp/document?lawid=412AC1000000082_20220615_504AC0000000066",
      "https://www.mhlw.go.jp/web/t_doc?dataId=00tc4360&dataType=1&pageNo=1",
    ],
    license: "MHLW-attributed",
    publicAllowed: false,
    lastUpdated: "2026-12-02",
  },
];
