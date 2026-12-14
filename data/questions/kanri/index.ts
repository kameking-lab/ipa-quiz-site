import type { Question } from "@/lib/questions/types";
import kanri2019 from "./2019-annual.json";


import raw2023 from "./2023-annual.json";


import kanri2022 from "./2022-annual.json";

import { KANRI_2021_QUESTIONS } from "./2021-annual";


import { KANRI_2024_QUESTIONS } from "./2024-annual";


import { KANRI_BATCH_02 } from "./2025-batch-02";


import { KANRI_BATCH_03 } from "./2025-batch-03";


import { KANRI_BATCH_04 } from "./2025-batch-04";


import { KANRI_BATCH_05 } from "./2025-batch-05";


import { KANRI_BATCH_06 } from "./2025-batch-06";


import { KANRI_BATCH_07 } from "./2025-batch-07";


import { KANRI_BATCH_08 } from "./2025-batch-08";


import { KANRI_BATCH_09 } from "./2025-batch-09";


import { KANRI_BATCH_10 } from "./2025-batch-10";


import { KANRI_COMMON_PROPERTY_QUESTIONS } from "./2025-common-property";


import { KANRI_CONDOMINIUM_CASE_QUESTIONS } from "./2025-condominium-cases";


import { KANRI_CONCRETE_MAINTENANCE_QUESTIONS } from "./2025-concrete-maintenance";


import { KANRI_POLICY_GUIDELINE_QUESTIONS } from "./2025-policy-guideline";


import { KANRI_REPAIR_GUIDELINE_QUESTIONS } from "./2025-repair-guideline";

const sourcePdfUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";


const civilCodeUrl = "https://laws.e-gov.go.jp/law/129AC0000000089?occasion_date=20250401";


const standardContractUrl = "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001630188.pdf";


const unfinishedBuildingPrecedentUrl = "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6997.pdf";

/** 2025年の公式50問から、原文・正答・全肢の根拠を確認した設問のみ公開。 */
const KANRI_PILOT_QUESTIONS: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q1", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 1, officialAnswerNumber: "4", type: "multiple-choice",
    category: "民法", topicTags: ["注意義務", "事務管理", "相続放棄"], difficulty: 3,
    question: "次の事例のうち、民法の規定によれば、善良な管理者としての注意義務まで求められないものはどれか。",
    choices: {
      ア: "Ａは、隣人Ｂが一週間ほど留守宅にしていることを知っていたので、Ｂ宅に届いた宅配品甲を、Ｂに無断で宅配業者から預かった。この場合におけるＡの甲についての注意義務。",
      イ: "Ａは、Ａが修理したＢ所有の自動車甲の修理代金をＢが支払わないので、支払がされるまで、甲の引渡しを拒絶した。この場合におけるＡの甲についての注意義務。",
      ウ: "Ａは、友人Ｂ所有の自動車甲を無償で移転登録手続することを約し、Ｂから甲の引渡しを受けた。この場合におけるＡの甲についての注意義務。",
      エ: "Ａが、同居していたＡの父Ｂが生前所有していた家屋甲にＢの死亡後も継続居住しているが相続は放棄している。この場合における、相続人又は相続財産の清算人に引き渡すまでのＡの甲についての注意義務。",
    },
    answer: "エ", explanation: "善良な管理者の注意とは、その立場の人に普通に求められる注意深さです。相続を放棄しても、家などを現に使っている人には引渡しまで保存する義務があります。ただし民法940条では、自分の財産を扱うのと同じ注意で足ります。",
    choiceExplanations: {
      ア: "「留守の隣人に届いた品を頼まれずに預かる」とあります。他人のために自ら事務を行う事務管理です。本人の利益に合うよう、適切に預かる義務があります。",
      イ: "「修理代を払ってもらうまで客の車を返さない」とあります。返済を受けるまで物を持ち続ける留置権を使う人には、善良な管理者として車を管理する義務があります。",
      ウ: "「無料で車の名義変更を頼まれ、車を預かる」とあります。手続きを任される委任では、報酬がなくても善良な管理者として取り扱います。",
      エ: "「相続を放棄した後も父の家に住み続ける」とあります。相続人などに引き渡すまでは保存しますが、自分の財産と同じ程度の注意が基準です。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl, sourceAnswerUrl: sourcePdfUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問1（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [civilCodeUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q2", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 2, officialAnswerNumber: "2", type: "multiple-choice",
    category: "民法", topicTags: ["委任", "寄託", "復受任者"], difficulty: 3,
    question: "委任契約と寄託契約との異同に関する次の記述のうち、民法の規定によれば、最も適切なものはどれか。",
    choices: {
      ア: "委任契約は当事者間の合意のみで成立する諾成契約であるが、寄託契約は寄託物の引渡しを伴う要物契約である。",
      イ: "受任者も受寄者も、契約の相手方の許諾（承諾）を得たとき、又はやむを得ない事由があるときでなければ、第三者に当該契約を履行させることはできない。",
      ウ: "委任契約も寄託契約も、当該契約が有償か否かによって、受任者や受寄者の注意義務の程度が異なる。",
      エ: "委任者も寄託者も、やむを得ない事情の有無や書面による契約か否かにかかわらず、相手方の損害を賠償すれば当該契約をいつでも解除することができる。",
    },
    answer: "イ", explanation: "委任は仕事などを任せる契約、寄託は物を預かってもらう契約です。どちらも、引き受けた人が勝手に他人へ任せることはできません。相手の許しを得るか、やむを得ない事情が必要です。",
    choiceExplanations: {
      ア: "「委任は合意で成立するが、寄託には物の引渡しが必要」とあります。寄託も、保管を頼み、相手が引き受ければ成立します。",
      イ: "「第三者に任せるには相手の許しややむを得ない事情が必要」とあります。仕事を引き受けた人にも、物の保管を引き受けた人にも、このルールが当てはまります。",
      ウ: "「どちらも報酬の有無で注意義務が変わる」とあります。寄託は変わりますが、委任では無料でも、その仕事を扱う人に通常求められる注意を払います。",
      エ: "「どちらも賠償すればいつでも解除できる」とあります。委任は原則いつでも解除できますが、賠償が必要なのは一定の場合です。寄託には、預けた人が返還を求められる別の決まりがあります。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl, sourceAnswerUrl: sourcePdfUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問2（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [civilCodeUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q3", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 3, officialAnswerNumber: "3", type: "multiple-choice",
    category: "民法", topicTags: ["請負", "危険負担", "未完成建物"], difficulty: 4,
    question: "1から4までのうち、Ａと建設会社Ｂとの間で建物甲の建築工事の請負契約が締結された場合に関し、民法の規定によれば、適切な記述のみを全て含むものはどれか。\nア　Ｂは、甲が完成しない間は、Ａに損害を賠償して当該契約を解除することができる。\nイ　建築中の甲の所有権の帰属は、原則として、材料の所有者によって定まる。\nウ　落雷による森林火災が原因で建築中の甲が焼失し、完成が不能となってしまった場合には、Ａは、Ｂの報酬請求を拒むことができる。",
    choices: { ア: "ア", イ: "ア・イ", ウ: "イ・ウ", エ: "ア・イ・ウ" },
    answer: "ウ", explanation: "請負は、仕事を完成させて報酬をもらう契約です。完成前に相手の損害を補って契約を解除できるのは、この規定では注文者Ａです。建築中の建物は原則として材料を出した側に帰属します。双方に落ち度のない火災で完成不能なら、注文者は原則として報酬の支払いを拒めます。",
    choiceExplanations: {
      ア: "「アの請負人Ｂが賠償して完成前に解除できる」です。民法641条がこの権利を与えるのは、建築を頼んだＡです。",
      イ: "「アのＢによる解除とイの材料による所有権」です。イは適切です。完成前の任意解除の権利をＢに与えたアは誤りです。",
      ウ: "「イの建物の所有とウの支払拒否」です。建築中の建物は原則として材料の所有者に属します。落雷で双方の責任なく完成できなくなったので、Ａは報酬の支払いを拒めます。",
      エ: "「アの解除、イの所有権、ウの支払拒否」です。イとウは適切ですが、完成前に任意解除できる者を請負人Ｂとするアは含めません。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl, sourceAnswerUrl: sourcePdfUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問3（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [civilCodeUrl, unfinishedBuildingPrecedentUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q6", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 6, officialAnswerNumber: "4", type: "multiple-choice",
    category: "標準管理委託契約書", topicTags: ["管理委託契約", "契約更新", "免責"], difficulty: 3,
    question: "次の記述のうち、標準管理委託契約書によれば、最も適切なものはどれか。",
    choices: {
      ア: "マンション管理業者及びその従業員は、正当な理由なく、管理事務に関して知り得た管理組合及び当該管理組合の組合員等の秘密を漏らしてはならないが、管理委託契約が終了した後はこの限りではない。",
      イ: "マンション管理業者は、管理事務を受託しているマンションにおける滅失、き損、瑕疵等の事実を知った場合は、速やかにその状況を管理組合に通知しなければならないが、管理組合は、これらの事実を知った場合は、マンション管理業者にその状況を速やかに通知する必要はない。",
      ウ: "管理組合又はマンション管理業者は、管理委託契約を更新しようとする場合、同契約の有効期間が満了する日の三月前までに、その相手方に対し、その旨を書面又は口頭で申し出る必要がある。",
      エ: "マンション管理業者は、自己の責めによらない火災の発生により、管理組合又は管理組合の組合員等が損害を受けたときは、その損害を賠償する責任を負わない。",
    },
    answer: "エ", explanation: "管理委託契約では、業者に責任のない事故で損害が生じた場合の扱いも決めています。業者が原因となっていない火災で組合などが損害を受けたときは、標準契約書では業者がその損害を賠償する責任を負いません。",
    choiceExplanations: {
      ア: "「管理委託が終わった後は、業務で知った秘密を守らなくてよい」とあります。契約が終わっても、業者と従業員の秘密保持義務は続きます。",
      イ: "「建物の破損などを知ったら業者だけが通知し、組合は不要」とあります。早く対応できるよう、組合と業者の双方が知った状況を知らせます。",
      ウ: "「契約を更新するなら、満了の3カ月前までに口頭でも申し出られる」とあります。標準契約書では、更新の申出を書面で行います。",
      エ: "「業者の責任によらない火災の損害は、業者に賠償義務がない」とあります。その火災で組合などに生じた損害について、業者は責任を負わないと定めています。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl, sourceAnswerUrl: sourcePdfUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問6（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [standardContractUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q8", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 8, officialAnswerNumber: "3", type: "multiple-choice",
    category: "標準管理委託契約書", topicTags: ["管理員業務", "滞納報告", "点検"], difficulty: 3,
    question: "次の記述のうち、標準管理委託契約書によれば、最も不適切なものはどれか。",
    choices: {
      ア: "マンション管理業者は、管理組合に対し、管理事務の処理状況及び管理組合の会計の収支状況について報告を行う場合に、管理組合は、マンション管理業者に対し、それらに係る関係書類の提示を求めることができる。",
      イ: "管理員業務のうちの点検業務には、建物の外観目視点検、無断駐車等の確認が含まれる。",
      ウ: "マンション管理業者は、年に一度、管理組合の組合員の管理費等の滞納状況を、当該管理組合に報告する。",
      エ: "マンション管理業者は、管理対象部分に係る各種の点検、検査等の結果を管理組合に報告するとともに、改善等の必要がある事項については、具体的な方策を当該管理組合に助言するが、この報告及び助言は、書面をもって行う。",
    },
    answer: "ウ", explanation: "標準管理委託契約書は、マンションの管理を業者に任せる契約のひな型です。お金の出入りを扱う業務では、管理費などの滞納、つまり支払期限を過ぎて未納の状況を、毎月管理組合に報告します。",
    choiceExplanations: {
      ア: "「管理状況や会計の報告時に、管理組合が資料を見せるよう求められる」とあります。組合が報告の根拠を確かめられるよう、関係書類の提示を求められます。",
      イ: "「管理員の点検は外観を目で見たり無断駐車を確認したりする」とあります。現場の巡回や確認は、標準契約書が挙げる管理員業務です。",
      ウ: "「管理費の滞納状況を年に1回報告する」とあります。支払いの遅れを早く把握できるよう、決まりでは年1回ではなく毎月報告します。",
      エ: "「点検結果と、改善に必要な具体策を書面で報告・助言する」とあります。何が見つかり、どう対応できるかを後で確認できるように書面で伝えます。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl, sourceAnswerUrl: sourcePdfUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問8（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [standardContractUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];

const KANRI_2023_QUESTIONS = raw2023 as Question[];

export const KANRI_QUESTIONS: Question[] = [...kanri2019 as Question[], ...KANRI_2023_QUESTIONS, ...kanri2022 as Question[], ...KANRI_2021_QUESTIONS, ...KANRI_2024_QUESTIONS, ...KANRI_PILOT_QUESTIONS, ...KANRI_BATCH_02, ...KANRI_BATCH_03, ...KANRI_BATCH_04, ...KANRI_BATCH_05, ...KANRI_BATCH_06, ...KANRI_BATCH_07, ...KANRI_BATCH_08, ...KANRI_BATCH_09, ...KANRI_BATCH_10, ...KANRI_REPAIR_GUIDELINE_QUESTIONS, ...KANRI_POLICY_GUIDELINE_QUESTIONS, ...KANRI_COMMON_PROPERTY_QUESTIONS, ...KANRI_CONDOMINIUM_CASE_QUESTIONS, ...KANRI_CONCRETE_MAINTENANCE_QUESTIONS]
  .sort((a, b) => a.year - b.year || a.qNumber - b.qNumber);
