import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";
const reserveGuideUrl = "https://www.mlit.go.jp/report/press/house03_hh_000204.html";
const condoLawUrl = "https://laws.e-gov.go.jp/law/337AC0000000069?occasion_date=20250401";
const lawHistoryUrl = "https://www.moj.go.jp/content/001386321.pdf";

/** 令和7年度公式正答と国交省・法務省・e-Gov の一次資料を照合した3問。 */
export const KANRI_BATCH_04: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q24", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 24, officialAnswerNumber: "2", type: "multiple-choice",
    category: "修繕積立金", topicTags: ["段階増額積立方式", "引上げ幅", "長期修繕計画"], difficulty: 3,
    question: "修繕積立金ガイドラインの『段階増額積立方式における適切な引上げの考え方』では、計画の初期額は均等積立方式の基準額の0.6倍以上、最終額は同1.1倍以内とする。Aを計画期間の月あたり最高額、Bを同平均額、Cを同最低額とした場合、適切な不等式はどれか。",
    choices: {
      ア: "0.6×B≦A、かつ、1.1×B≧C",
      イ: "0.6×B≦C、かつ、1.1×B≧A",
      ウ: "0.6×C≦B、かつ、1.1×B≧A",
      エ: "0.6×A≦B、かつ、1.1×B≧C",
    },
    answer: "イ", explanation: "段階増額積立方式では、修繕の積立額を次第に上げます。急な値上げで払えなくならないよう、初期の最低額Ｃは平均Ｂの0.6倍以上、最終の最高額ＡはＢの1.1倍以下にします。例えば平均が月1万円なら、最低6,000円以上、最高1万1,000円以下です。",
    choiceExplanations: {
      ア: "「ＡをＢの0.6倍以上、ＣをＢの1.1倍以下」とあります。これでは最高額が高すぎたり最低額が低すぎたりするのを防げません。ＡとＣを逆に当てています。",
      イ: "「ＣがＢの0.6倍以上、ＡがＢの1.1倍以下」です。Ｃに下限を、Ａに上限を置くので条件に合います。",
      ウ: "「ＢがＣの0.6倍以上、ＡがＢの1.1倍以下」とあります。Ａの上限は合っています。最低額ＣそのものをＢの0.6倍以上にする必要があります。",
      エ: "「ＢがＡの0.6倍以上、ＣがＢの1.1倍以下」とあります。求めるＢを基準にしたＡの上限と、Ｃの下限をどちらも表せていません。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問24を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [reserveGuideUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q25", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 25, officialAnswerNumber: "4", type: "multiple-choice",
    category: "区分所有法", topicTags: ["敷地利用権", "区分所有", "管理団体"], difficulty: 3,
    question: "区分所有法に関する次の記述のうち、最も適切なものはどれか。",
    choices: {
      ア: "数人によって、一棟の建物を区分し各その一部を所有する形態の建物は、区分所有法の制定によって初めて認められた。",
      イ: "一棟の建物に構造上区分された数個の部分で独立している部分を所有権の対象とするには、住居としての用途であれば区分所有権の対象となるが、駐車場としての用途に供する場合は区分所有権の対象にはならない。",
      ウ: "区分所有者は、全員で、建物並びにその敷地及び附属施設の管理を行うための団体を構成するが、借地上の区分所有建物については、このような団体は構成されない。",
      エ: "敷地利用権とは、専有部分を所有するための建物の敷地に関する権利のことを指し、所有権、地上権、賃借権のほか使用借権の場合も含まれる。",
    },
    answer: "エ", explanation: "区分所有では、建物の中で各自が自分の部屋などを所有します。この部分を専有部分と呼びます。部屋を所有するために建物の敷地を使う権利が敷地利用権です。土地を持つ場合や借りる場合のほか、無償で借りる権利も含まれます。",
    choiceExplanations: {
      ア: "「区分所有は区分所有法ができて初めて認められた」とあります。それ以前にも旧民法に、建物を区分して所有する場合の定めがありました。",
      イ: "「住戸は区分所有できるが、駐車場の用途ではできない」とあります。独立して使えるなどの条件を満たせば、駐車場も対象になり得ます。",
      ウ: "「借地に建つ場合は、区分所有者の管理団体がない」とあります。敷地を借りていても、所有者全員で建物や施設などを管理する団体を構成します。",
      エ: "「敷地利用権には使用借権も含む」とあります。使用借権は無償で借りる権利です。専有部分を所有するため敷地を使えることが、この権利に含まれる理由です。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問25（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [condoLawUrl, lawHistoryUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q27", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 27, officialAnswerNumber: "1", type: "multiple-choice",
    category: "区分所有法", topicTags: ["集会", "招集手続", "規約"], difficulty: 3,
    question: "集会に関する次の記述のうち、区分所有法によれば、最も適切なものはどれか。",
    choices: {
      ア: "区分所有者全員の同意があるときは、会議の目的たる事項や議案の要領を通知しなくても、集会を開くことができる。",
      イ: "一部の区分所有者による集会の招集権の濫用を防ぐため、『区分所有者の4分の1以上で議決権の4分の1以上を有するものは、管理者に対し、会議の目的たる事項を示して、集会の招集を請求することができる。』と、規約を変更することができる。",
      ウ: "専有部分の賃借人が規約に従ってペット飼育をしていた場合、ペット飼育禁止の規約変更がなされるときは、当該賃借人は、賃貸人である区分所有者の同意を得なければ、集会に出席して意見を述べることができない。",
      エ: "規約及び集会の決議は、専有部分を区分所有者からその内容を知らずに買い受けた者に対しては、当該部分についてはその効力が生じない。",
    },
    answer: "ア", explanation: "区分所有者の集会では、何を決めるかを前もって知らせるのが原則です。知らせずに開くと準備できない人が出るためです。ただし、区分所有者全員が同意したなら、事前の通知などを省いて集会を開けます。",
    choiceExplanations: {
      ア: "「全員の同意があれば、議題などを知らせず集会を開ける」とあります。全員が手続きの省略に同意しているので、区分所有法36条で認められます。",
      イ: "「招集を求めるための人数と議決権を1/4以上に引き上げられる」とあります。法律上は原則各1/5以上です。規約で少なくすることはできますが、求めにくくする引上げはできません。",
      ウ: "「ペット禁止に利害がある借り手も、貸主の同意がなければ集会で発言できない」とあります。本人に利害があるとき、借り手は貸主の同意なしで意見を述べられます。",
      エ: "「決議や規約を知らずに買った人には効かない」とあります。新しく部屋を買って所有者となった人にも、規約や過去の集会の決議は及びます。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問27（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [condoLawUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
