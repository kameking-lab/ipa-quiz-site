import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";
const singleRulesUrl = "https://www.mansion-info.mlit.go.jp/wp-content/uploads/2025/03/01_%E7%AE%A1%E7%90%86%E8%A6%8F%E7%B4%84%EF%BC%88%E5%8D%98%E6%A3%9F%E5%9E%8B%EF%BC%89.pdf";
const districtRulesUrl = "https://www.mansion-info.mlit.go.jp/wp-content/uploads/2025/03/02_%E7%AE%A1%E7%90%86%E8%A6%8F%E7%B4%84%EF%BC%88%E5%9B%A3%E5%9C%B0%E5%9E%8B%EF%BC%89.pdf";
const civilCodeUrl = "https://laws.e-gov.go.jp/law/129AC0000000089?occasion_date=20250401";
const leaseLawUrl = "https://laws.e-gov.go.jp/law/403AC0000000090?occasion_date=20250401";

/** 公式問題・正答と試験時点の一次資料を全肢照合。 */
export const KANRI_BATCH_07: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q37", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 37, officialAnswerNumber: "3", type: "multiple-choice",
    category: "標準管理規約", topicTags: ["団地型", "総会決議", "専門委員会"], difficulty: 3,
    question: "標準管理規約（単棟型・団地型）における総会決議について、最も適切なものはどれか。",
    choices: {
      ア: "使用細則の制定・変更・廃止には総会の決議は要らない。",
      イ: "給水管やエレベーター設備の更新工事には総会の決議は要らない。",
      ウ: "理事会の責任と権限の範囲内で専門委員会を設置する場合、総会の決議は要らない。",
      エ: "団地で計画修繕のために各棟修繕積立金を取り崩す場合、団地総会と棟総会の両方の決議が要る。",
    },
    answer: "ウ", explanation: "総会は区分所有者全体で重要なことを決める場です。理事会は与えられた範囲で運営を担います。調査や検討をする専門委員会なら、理事会が自分の責任と権限で設置でき、総会決議は必要ありません。",
    choiceExplanations: {
      ア: "「使用細則を作ったり変えたりするのに総会の決議は不要」とあります。使い方の細かなルールにも、制定・変更・廃止には総会の決議が必要です。",
      イ: "「給水管やエレベーターの更新は総会で決めなくてよい」とあります。共用設備を更新する工事は、修繕計画などに関わるため総会の決議で扱います。",
      ウ: "「理事会の責任と権限の範囲なら専門委員会に総会決議は不要」とあります。専門的な課題を調べる組織は、理事会がその範囲で設けられます。",
      エ: "「団地で棟別の積立金を計画修繕に使うときは、団地と棟の両方の総会が必要」とあります。計画修繕の取崩しは団地総会が決めます。棟総会の別の決議事項と区別します。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問37を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [singleRulesUrl, districtRulesUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q39", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 39, officialAnswerNumber: "1", type: "multiple-choice",
    category: "民法", topicTags: ["相続", "管理費", "相続財産清算人"], difficulty: 3,
    question: "管理費を滞納した区分所有者が死亡した場合について、民法等によれば、最も適切なものはどれか。",
    choices: {
      ア: "相続人がいることが明らかでない場合、管理組合は家庭裁判所に相続財産清算人の選任を請求できる。",
      イ: "相続人は相続開始を知った時から10か月以内に、承認か放棄をしなければならない。",
      ウ: "遺産分割で住戸の取得者が決まるまで、管理組合は滞納管理費を請求できない。",
      エ: "相続人に滞納管理費は請求できるが、被相続人の支払遅延についての損害金は請求できない。",
    },
    answer: "ア", explanation: "滞納は、支払う日を過ぎても払っていない状態です。滞納した人が亡くなり、相続人がいるか分からない場合は、家庭裁判所が遺産を整理する人を選べます。管理費を受け取る権利がある組合も、相続財産清算人の選任を求められます。",
    choiceExplanations: {
      ア: "「相続人がいるか明らかでなければ、管理組合が清算人の選任を求められる」とあります。債権者である管理組合は、利害関係のある人として家庭裁判所に求められます。",
      イ: "「知ってから10カ月以内に相続を認めるか放棄する」とあります。相続するかを考える期間は、相続が始まったことを知ってから原則3カ月です。",
      ウ: "「住戸を受け取る人が遺産の分割で決まるまで、滞納額を請求できない」とあります。滞納した管理費の債務も相続され、住戸の取得者が決まるまで一律に請求できなくなるわけではありません。",
      エ: "「相続人には管理費を請求できるが、遅延損害金は請求できない」とあります。亡くなった人に生じた遅延損害金も、管理費に付随する債務として引き継がれます。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問39を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [civilCodeUrl, "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_06_15/"], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q40", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 40, officialAnswerNumber: "2", type: "multiple-choice",
    category: "民法", topicTags: ["管理費", "消滅時効", "催告"], difficulty: 3,
    question: "滞納管理費の消滅時効について、民法等によれば、最も適切なものはどれか。",
    choices: {
      ア: "管理費債権が確定判決で確定した場合でも、時効期間は5年である。",
      イ: "滞納者に普通郵便で支払を催告した場合も、催告が届けば時効の完成猶予が生じる。",
      ウ: "滞納者が死亡して相続が始まると、管理費債権の時効は当然に更新する。",
      エ: "滞納者が住戸を第三者に売ると、前所有者の滞納管理費債権の時効は当然に更新する。",
    },
    answer: "イ", explanation: "消滅時効は、一定期間の経過などにより請求できる権利が消える仕組みです。支払いを求める通知が相手に届くと、6カ月間は時効の完成が猶予されます。普通郵便でも、相手に届いたことが前提ならこの効果があります。",
    choiceExplanations: {
      ア: "「確定判決で認められた管理費も時効は5年」とあります。確定判決で確定した権利の時効は、短い期間が定められていた場合でも原則10年です。",
      イ: "「普通郵便で支払いを求め、届いた場合は時効の完成猶予がある」とあります。内容証明に限りません。普通郵便では届いたことを証明しにくい点に注意します。",
      ウ: "「滞納者が死亡し、相続が始まると時効を数え直す」とあります。死亡や相続開始だけでは、時効を更新する理由にはなりません。",
      エ: "「滞納者が住戸を売ると前の所有者への請求の時効は更新される」とあります。住戸の売買は、その滞納管理費の時効を数え直す理由ではありません。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問40を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [civilCodeUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q41", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 41, officialAnswerNumber: "2", type: "multiple-choice",
    category: "借地借家法", topicTags: ["建物賃貸借", "引渡し", "定期借家"], difficulty: 3,
    question: "住戸を賃貸する場合について、民法・借地借家法によれば、最も適切なものはどれか。",
    choices: {
      ア: "住戸部分を業務用に借りた場合、借地借家法の建物賃貸借規定は適用されない。",
      イ: "賃借権の登記がなくても、建物の引渡しを受ければ、その後の建物買主に賃借権を対抗できる。",
      ウ: "定期建物賃貸借契約は必ず公正証書によらなければならない。",
      エ: "期間を定めない賃貸借契約は期間1年の契約とみなされる。",
    },
    answer: "イ", explanation: "賃借権は、借りた建物を契約どおり使う権利です。既に建物を借りて引渡しを受けていれば、その後買った人にも借り続けられると主張できます。賃借権を登記していなくても、建物の引渡しがその条件になります。",
    choiceExplanations: {
      ア: "「業務用で借りたら借地借家法は適用されない」とあります。建物を借りる場合の規定は、住む目的にも、事務所などの目的にも適用されます。",
      イ: "「引渡しを受けていれば、登記なしで後の買主に賃借権を主張できる」とあります。建物の引渡しが、新しい所有者に借りる権利を主張する要件です。",
      ウ: "「定期の建物賃貸借は必ず公正証書で契約する」とあります。定期の契約は書面などで行いますが、公正証書だけに限られません。",
      エ: "「期間を決めない賃貸借は1年の契約とみなされる」とあります。期間を決めない契約を、自動的に1年とする決まりはありません。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問41を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [leaseLawUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q42", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 42, officialAnswerNumber: "3", type: "multiple-choice",
    category: "個人情報保護法", topicTags: ["個人情報", "防犯カメラ", "管理組合法人"], difficulty: 2,
    question: "個人情報保護法について、最も不適切なものはどれか。",
    choices: {
      ア: "死者に関する情報でも、生存する遺族に関する情報でもある場合は個人情報に該当し得る。",
      イ: "防犯カメラ映像で特定の個人を識別できる情報は個人情報に該当する。",
      ウ: "管理組合法人も『個人』に当たり、法人そのものに関する情報は個人情報に該当する。",
      エ: "日本の個人情報取扱事業者等が扱う情報は、本人の居住地・国籍によらず保護対象になり得る。",
    },
    answer: "ウ", explanation: "個人情報保護法の「個人」は、生きている人を指します。管理組合法人という団体自体の情報は個人情報に当たりません。その団体の資料に、理事の氏名など本人が分かる情報があれば、その人の個人情報になり得ます。",
    choiceExplanations: {
      ア: "「亡くなった人の情報でも、生きている遺族の情報にもなる場合は対象になり得る」とあります。その遺族についての情報として扱うことができるためです。",
      イ: "「防犯カメラで誰か分かる映像は個人情報」とあります。名前が映らなくても、顔などから特定の人を識別できれば対象です。",
      ウ: "「管理組合法人それ自体も個人であり、その団体の情報は個人情報」とあります。団体は生きている個人ではないので、それ自体の情報は当たりません。",
      エ: "「本人の住む場所や国籍だけでは保護対象から外れない」とあります。この法律で対象となる個人情報について、日本人か国内居住かは要件ではありません。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問42を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: ["https://www.ppc.go.jp/all_faq_index/faq1-q1-21/", "https://www.ppc.go.jp/all_faq_index/faq1-q1-41/", "https://www.ppc.go.jp/personalinfo/faq/kojin/"], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
