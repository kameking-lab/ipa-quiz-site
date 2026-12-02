import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";
const mlitRepairUrl = "https://www.cgr.mlit.go.jp/cmc/common/img/training/repair2021/text_repair2021_07.pdf";
const mlitComparisonUrl = "https://www.qsr.mlit.go.jp/kyugi/site_files/file/08_m_hibiwarehoshukoho.pdf";
const ceriFreezeUrl = "https://zairyo.ceri.go.jp/ceri_zairyo/topics5/togaitebiki201705.pdf";
const niesConcreteUrl = "https://www-cycle.nies.go.jp/magazine/kenkyu/201212.html";

/** 公式試験の正答と国交省・寒地土木研究所・国立環境研究所の一次資料を照合。 */
export const KANRI_CONCRETE_MAINTENANCE_QUESTIONS: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q16", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 16, officialAnswerNumber: "2", type: "multiple-choice",
    category: "建築・維持保全", topicTags: ["ひび割れ", "シール工法", "防水性"], difficulty: 3,
    question: "『建築保全標準・同解説（JAMS）鉄筋コンクリート造建築物』によるシール工法の説明として、次の（A）（B）に入る語句の組合せはどれか。シール工法とは、（A）ひび割れの上に塗膜を構成させ、コンクリートの（B）や耐久性を向上させる工法である。",
    choices: {
      ア: "A：微細な／B：強度",
      イ: "A：微細な／B：防水性",
      ウ: "A：変動の大きい進行性の／B：強度",
      エ: "A：変動の大きい進行性の／B：防水性",
    },
    answer: "イ", explanation: "シール工法は、コンクリートの細かいひび割れを塗った膜で覆う補修です。ひびから水が入りにくくなり、防水性と耐久性を高めます。コンクリートそのものを強くする工法ではありません。",
    choiceExplanations: {
      ア: "「微細なひび割れ、強度」です。細いひびは対象です。膜を塗る目的は水の侵入を防ぐことで、材料の強さを上げることではありません。",
      イ: "「微細なひび割れ、防水性」です。塗膜が細い隙間を覆うので水が入りにくくなり、傷みも進みにくくなります。",
      ウ: "「大きく変動し進行するひび割れ、強度」です。ひびが動くと膜が付いていけないため、この工法の対象とは異なります。目的も強度の向上ではありません。",
      エ: "「大きく変動し進行するひび割れ、防水性」です。防水性は目的に合いますが、対象は動きの大きいひびではなく微細なひびです。",
    },
    explanationCoverage: "full", hasImage: false,
    sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問16を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [mlitRepairUrl, mlitComparisonUrl],
    license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q17", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 17, officialAnswerNumber: "2", type: "multiple-choice",
    category: "建築・維持保全", topicTags: ["コンクリート", "ポップアウト", "凍害"], difficulty: 3,
    question: "鉄筋コンクリート構造体の劣化現象と発生原因の組合せとして、『建築保全標準・同解説（JAMS）鉄筋コンクリート造建築物』によれば最も不適切なものはどれか。",
    choices: {
      ア: "乾燥収縮によるひび割れ",
      イ: "酸・塩類による骨材のポップアウト",
      ウ: "凍結融解作用によるスケーリング",
      エ: "中性化による鉄筋腐食",
    },
    answer: "イ", explanation: "骨材はコンクリートに混ぜる砂や砂利です。表面の近くにある骨材が、水を吸ったり凍ったりして膨らむと、表面が小さくはがれ落ちます。これがポップアウトです。酸や塩類と組み合わせる説明が不適切です。",
    choiceExplanations: {
      ア: "「乾燥収縮でひび割れる」とあります。乾燥して縮もうとする動きを周りが妨げると、引っ張られてひびが入ります。",
      イ: "「酸や塩類が原因で骨材がポップアウトする」とあります。代表的な原因は、骨材が吸水や凍結で膨らみ、表面を押し出すことです。",
      ウ: "「凍結と融解で表面がスケーリングする」とあります。水が凍って解ける動きを繰り返すと、表面が薄くはがれることがあります。",
      エ: "「中性化で鉄筋が腐食する」とあります。コンクリートがアルカリ性を失うと、中の鉄筋がさびにくい環境も失われます。",
    },
    explanationCoverage: "full", hasImage: false,
    sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問17を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [ceriFreezeUrl, niesConcreteUrl],
    license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
