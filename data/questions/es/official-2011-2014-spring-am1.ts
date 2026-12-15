import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { Question } from "@/lib/questions/types";
import { NW_QUESTIONS } from "../nw";
import { publishedQuestions } from "../published";
import { SC_QUESTIONS } from "../sc";
import { ST_QUESTIONS } from "../st";

const ipaArchive = "https://www.ipa.go.jp/shiken/mondai-kaiotu";

const sharedPapers = [
  { year: 2011, era: "h23", booklet: "ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1" },
  { year: 2012, era: "h24", booklet: "ug65p900000038er-att/2012h24h_koudo_am1" },
  { year: 2013, era: "h25", booklet: "ug65p90000002e6g-att/2013h25h_koudo_am1" },
  { year: 2014, era: "h26", booklet: "ug65p90000001dzu-att/2014h26h_koudo_am1" },
];

const topics2011: Partial<Record<number, string[]>> = {
  7: ["言語処理系", "開発環境"],
  10: ["マルチメディア", "Web標準"],
  11: ["関係代数", "データ操作"],
  13: ["情報セキュリティ", "情報管理"],
  17: ["ソフトウェアライフサイクル", "共通フレーム"],
  21: ["データベース管理", "役割分担"],
  22: ["システム監査基準", "監査の目的"],
  24: ["システム管理基準", "情報システム計画"],
  25: ["要件定義", "要求分析"],
  26: ["企業戦略"],
  27: ["技術経営", "技術進化"],
  28: ["生産管理", "生産方式"],
  29: ["財務会計", "キャッシュフロー計算書"],
};

const calculationQuestions: Partial<Record<number, ReadonlySet<number>>> = {
  2011: new Set([3, 5, 8, 18]),
  2012: new Set([1, 3, 6, 7, 29]),
  2013: new Set([1, 7, 13, 28, 29]),
  2014: new Set([1, 4, 5, 7, 20]),
};

const corrections: Partial<Record<string, Partial<Question>>> = {
  "es-2012h-am1-q2": {
    imageUrls: ["/questions/ipa/es/2012-spring-am1/q02.webp"],
    imageAltTexts: ["4行4列のデータに行方向・列方向のパリティビットを加えた図。網掛けはパリティビット。"],
    sharedFigureSourceId: undefined,
  },
  "es-2012h-am1-q16": {
    choices: { ア: "フールプルーフ", イ: "フェールセーフ", ウ: "フェールソフト", エ: "フォールトトレラント" },
    explanation: "フールプルーフは、人の誤操作を想定し、誤操作が事故や障害につながらないようにする設計です。この設問では、入力が処理の前提を満たすかプログラムで検査し、不適切な値なら処理を進めず、エラーメッセージを出して再入力を促します。",
    choiceExplanations: {
      ア: "誤入力を想定して検査を組み込み、不適切な入力を訂正できるようにしています。人の操作ミスによる影響を防ぐフールプルーフの例です。",
      イ: "フェールセーフは、機器などが故障したときに安全側へ移行する考え方です。例えば信号機の異常時に停止を指示します。",
      ウ: "フェールソフトは、障害が起きても機能や性能を縮小してサービスを続ける考え方です。例えば一部機能を停止して主要機能を提供し続けます。",
      エ: "フォールトトレラントは、構成要素の故障があっても機能を維持する考え方です。例えば現用の装置が故障しても予備の装置で処理を継続します。",
    },
  },
  "es-2012h-am1-q23": {
    explanation: "ROI（投資収益率）は、投資による利益を投資額で割って投資効率を評価する指標です。百分率では「投資による利益 ÷ 投資額 × 100」で求めます。EVA（経済的付加価値）は税引後営業利益から資本コストを差し引いた額です。NPV（正味現在価値）は将来のキャッシュフローの現在価値の合計から初期投資額を差し引いた額で、IRR（内部収益率）は初期投資を含むNPVがゼロになる割引率です。",
  },
  "es-2013h-am1-q11": {
    explanation: "社員表は社員番号を主キーとし、氏名を社員ごとに1行で管理します。プログラマ表の主キーが社員番号だけなら、同じ社員番号を2行に登録できません。エでは社員番号とプログラム言語の組を複合主キーにするので、例えば同じ社員のCとJavaを別々の行に記録できます。社員番号は社員表を参照する外部キーでもあり、社員表に存在する社員だけを登録できます。アとイは社員表の主キーが社員番号だけで、言語ごとの行を追加できません。",
  },
  "es-2013h-am1-q16": {
    imageUrls: ["/questions/ipa/es/2013-spring-am1/q16.webp"],
    imageAltTexts: ["顧客・注文・商品の関連を示すクラス図と、コンポジションおよび多重度の凡例。"],
    sharedFigureSourceId: undefined,
  },
  "es-2014h-am1-q12": {
    explanation: "認証局が侵害され、どの証明書が不正に発行されたか分からない場合は、ブラウザでその認証局を信頼対象から外します。その認証局に依存する証明書は、正規に発行されたものも含めて信頼されなくなります。証明書エラーが出た接続を中止することで、不正発行された証明書を使う接続も拒否できます。",
  },
  "es-2014h-am1-q19": {
    explanation: "クラッシングでは、資源を追加して作業時間を短縮します。プロジェクトの完了日は、所要期間の合計が最も長い経路（クリティカルパス）で決まるため、その経路上で短縮できる作業に優先して資源を投入します。同じ長さのクリティカルパスが複数ある場合は、すべてを短縮して初めて完了日が早まります。各経路に共通する作業を短縮すれば、一度にすべてのクリティカルパスを短縮できます。",
  },
  "es-2014h-am1-q24": {
    explanation: "ROI（投資収益率）は、投資額に対してどれだけの利益が得られたかを示す指標です。百分率では「投資による利益 ÷ 投資額 × 100」で求めます。例えば、投資額が100万円、投資による利益が20万円なら、ROIは20％です。この比率で投資額の異なる案件の効率を比較できます。",
  },
  "es-2014h-am1-q25": {
    explanation: "BABOK（Business Analysis Body of Knowledge）は、事業上のニーズを明らかにし、要求を整理して解決策を評価するための知識体系です。出題当時のv2.0には、計画とモニタリング、引き出し、要求の管理とコミュニケーション、エンタープライズアナリシス、要求アナリシス、ソリューションの評価と妥当性確認の六つの知識エリアがあります。基礎コンピテンシーは、それらを支える能力を扱う別の章です。公式正答のウは基礎コンピテンシーも含めて七つと数えていますが、計画や要求の引き出し・分析を扱う点でBABOKを指しています。",
    choiceExplanations: {
      ア: "SQuBOKの説明です。ソフトウェア品質の考え方、管理、技術を体系化しています。",
      イ: "SWEBOKの説明です。要求から設計、構築、テスト、保守までのソフトウェアエンジニアリングを扱います。",
      ウ: "計画とモニタリング、要求の引き出しや分析は、出題当時のBABOK v2.0の知識エリアです。選択肢が七つに含めた基礎コンピテンシーは、v2.0では六つの知識エリアを支える別章に当たります。",
      エ: "PMBOKの説明です。プロジェクトの対象範囲、日程、コスト、リスクなどの管理を扱います。",
    },
  },
};

// Use ST and NW where they preserve the complete tables as text.
const alternatives: ReadonlySet<string> = new Set([
  "st-2012h-am1-q26",
  "nw-2013h-am1-q28",
]);
const sourceQuestions = publishedQuestions([
  ...SC_QUESTIONS.filter(({ year, season, session, id }) =>
    year >= 2011 && year <= 2014 && season === "spring" && session === "am1" &&
    id !== "sc-2012h-am1-q26" && id !== "sc-2013h-am1-q28"),
  ...ST_QUESTIONS.filter(({ id }) => alternatives.has(id)),
  ...NW_QUESTIONS.filter(({ id }) => alternatives.has(id)),
]).filter(isPracticeReadyQuestion);

export const ES_OFFICIAL_2011_2014_SPRING_AM1 = sharedPapers.flatMap(({ year, era, booklet }) =>
  sourceQuestions.filter((question) => question.year === year)
    .sort((a, b) => a.qNumber - b.qNumber)
    .map((question): Question => {
      const id = `es-${year}h-am1-q${question.qNumber}`;
      return {
        ...question,
        id,
        exam: "es",
        topicTags: (year === 2011 ? topics2011[question.qNumber] : undefined) ?? question.topicTags,
        isCalculation: calculationQuestions[year]?.has(question.qNumber) || question.isCalculation,
        // Preserve the source view for reused figures and tables.
        sharedFigureSourceId: question.hasImage || alternatives.has(question.id) ? question.id : undefined,
        sourcePdfUrl: `${ipaArchive}/${booklet}_qs.pdf`,
        sourceAnswerUrl: `${ipaArchive}/${booklet}_ans.pdf`,
        officialReferenceUrls: [`${ipaArchive}/${year}${era}.html`],
        sourceAttribution: `出典：IPA「${year}年度${year === 2011 ? "特別試験" : "春期"} 高度試験共通 午前I 問${question.qNumber}」。`,
        ...corrections[id],
      };
    }),
);
