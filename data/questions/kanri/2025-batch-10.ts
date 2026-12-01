import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";

/** 公式問題・正答と国交省告示、公共建築仕様書、内閣府・電気協会資料を全肢照合。 */
export const KANRI_BATCH_10: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q19", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 19, officialAnswerNumber: "3", type: "multiple-choice",
    category: "建築設備", topicTags: ["換気設備", "排水トラップ", "直結増圧給水"], difficulty: 3,
    question: "建築設備について、最も不適切なものはどれか。",
    choices: {
      ア: "住宅の居室のホルムアルデヒド対策では、原則として居室容積の0.5倍以上の有効換気量を1時間当たりに確保する。",
      イ: "阻集器を兼ねない排水トラップの封水深さは、5cm以上10cm以下とする。",
      ウ: "直結増圧給水方式の給水立て管頂部には、排気弁だけを設置すればよい。",
      エ: "内線規程では、地震時の電気火災リスク解消に取り組むべき地域の住宅等に、感震遮断機能付き住宅用分電盤の設置を勧告している。",
    },
    answer: "ウ", explanation: "直結増圧給水は、水道管から来る水をポンプで加圧し、建物の上まで送る方式です。立て管の上端では、たまった空気を出すだけでなく、管内の水が落ちたときに空気を取り込む働きも必要になるため、排気だけとは限りません。",
    choiceExplanations: {
      ア: "「住戸の部屋の体積の0.5倍以上を1時間当たり換気する」とあります。建材などから出るホルムアルデヒドを室内にためにくくする基準です。",
      イ: "「阻集器を兼ねないトラップに、水を5～10cmの深さでためる」とあります。トラップに残る水を封水といい、排水管から臭いやガスが上がるのを防ぎます。",
      ウ: "「給水立て管の上端は排気弁だけでよい」とあります。水が抜けると空気を吸い込む必要もあり、給水方式に応じて吸排気弁などを設けます。",
      エ: "「地震による電気火災を防ぐ必要のある地域で、感震遮断付きの分電盤を勧める」とあります。強い揺れを検知して電気を止める、火災防止の設備です。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問19を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: ["https://www.mlit.go.jp/jutakukentiku/build/sickhouse.files/sickhouse_2.pdf", "https://www.mlit.go.jp/notice/noticedata/pdf/201703/00006620.pdf", "https://www.mlit.go.jp/common/001108577.pdf", "https://www.bousai.go.jp/jishin/syuto/denkikasaitaisaku/missyuu/index.html", "https://www.denki.or.jp/wp-content/uploads/2025/05/%E5%86%85%E7%B7%9A%E8%A6%8F%E7%A8%8B%EF%BC%88%E6%94%B9%E5%AE%9A%E6%A6%82%E8%A6%81%EF%BC%89.pdf"],
    license: "KANRIKYO-educational-reuse", needsReview: false, lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
