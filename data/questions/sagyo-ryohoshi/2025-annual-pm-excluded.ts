import type { ChoiceKey, Question } from "@/lib/questions/types";

export interface Ot61PmScoringExclusion extends Omit<Question, "type" | "answer" | "officialAnswerNumber" | "requiredSelections" | "needsReview"> {
  type: "official-scoring-exclusion";
  gradable: false;
  answer: ChoiceKey[];
  officialAnswer: null;
  officialAnswerNumber: null;
  requiredSelectionsInOriginal: 1;
  officialScoringTreatment: { url: string; sha256: string; text: string; treatmentLiteral: string; reasonLiteral: string };
}

/** 第61回の採点対象外原問を保存する参考資料。 */
export const OT61_PM34_SCORING_EXCLUSIONS: Ot61PmScoringExclusion[] = [
  {
    "id": "sagyo-ryohoshi-2025-annual-pm-q34",
    "exam": "sagyo-ryohoshi",
    "session": "pm",
    "year": 2025,
    "season": "annual",
    "qNumber": 34,
    "examDate": "2026-02-23",
    "type": "official-scoring-exclusion",
    "category": "臨床医学",
    "topicTags": [
      "Down症候群",
      "公式採点除外",
      "合併症"
    ],
    "difficulty": 3,
    "question": "Down 症候群の特徴的な合併症でないのはどれか。",
    "choices": {
      "ア": "近　視",
      "イ": "てんかん",
      "ウ": "外反扁平足",
      "エ": "環軸椎亜脱臼",
      "オ": "先天性心疾患"
    },
    "answer": [],
    "officialAnswerNumber": null,
    "explanation": "厚生労働省は、設問と選択肢が不十分として、午後34問を採点対象から外しました。公式正答表のB034は空欄です。合併症とは、もとの病気や体の特徴に伴って起こる別の病気や症状のことです。Down症候群に伴うことがある症状を、各選択肢の参考説明で確認できます。",
    "choiceExplanations": {
      "ア": "参考説明。近視では、遠くの物に目のピントが合いにくくなります。Down症候群では、近視などの視力の問題が起こることがあります。",
      "イ": "参考説明。てんかんは、脳の神経細胞の活動が一時的に乱れ、発作を繰り返す病気です。Down症候群の人に見られることがあります。",
      "ウ": "参考説明。外反扁平足では、足の内側にある土踏まずが低くなり、かかとが外側に傾きます。Down症候群では、関節がゆるく筋肉の張りが弱いことが、足の形に影響します。",
      "エ": "参考説明。環軸椎は、首の一番上と二番目の骨です。Down症候群ではこの関節が不安定になり、骨が部分的にずれる亜脱臼が起こることがあります。",
      "オ": "参考説明。先天性心疾患は、生まれつき心臓の構造に異常がある病気です。Down症候群では、心臓の左右を分ける壁の一部が十分にできていない房室中隔欠損などが見られます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-09b_01.pdf#page=23",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-09seitou.pdf",
    "sourceAttribution": "出典：厚生労働省 第61回作業療法士国家試験（2026年実施・午後）。正答・採点上の取扱いは公式発表に照合。",
    "license": "MHLW-attributed",
    "lastUpdated": "2026-12-02",
    "officialReferenceUrls": [
      "https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken08_09/dl/OT_PM34.pdf",
      "https://www.nichd.nih.gov/health/topics/down/conditioninfo/associated",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6005220/"
    ],
    "gradable": false,
    "officialAnswer": null,
    "requiredSelectionsInOriginal": 1,
    "officialScoringTreatment": {
      "url": "https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken08_09/dl/OT_PM34.pdf",
      "sha256": "dda2e19f4e2518bff910696ff8d211efc8b97757521eca4bffe12ea64073fc1d",
      "text": "第\n（　採点上の取り扱い　）\n採点対象から除外する。\n（　理　由　）\n設問および選択肢が不十分なため。\n（別　紙）\n午後\n34 問\n第61回作業療法士国家試験における採点除外等の取扱いをした問題について\n",
      "treatmentLiteral": "採点対象から除外する。",
      "reasonLiteral": "設問および選択肢が不十分なため。"
    }
  }
];
