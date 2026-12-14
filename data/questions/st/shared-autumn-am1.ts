import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { Question } from "@/lib/questions/types";
import { AU_QUESTIONS } from "../au";
import { publishedQuestions } from "../published";
import { SC_QUESTIONS } from "../sc";

const archive = "https://www.ipa.go.jp/shiken/mondai-kaiotu";
const booklets = [
  { year: 2012, era: 24, directory: "ug65p90000002h5m-att", calculationQuestions: [2, 6, 18] },
  { year: 2013, era: 25, directory: "ug65p900000027za-att", calculationQuestions: [2, 3, 4, 6, 11, 18, 29] },
  { year: 2014, era: 26, directory: "ug65p90000000ye5-att", calculationQuestions: [1, 2, 3, 5, 7, 8, 11] },
];

const explanationCorrections: Readonly<Record<string, Pick<Question, "explanation" | "choiceExplanations">>> = {
  "sc-2013a-am1-q13": {
    explanation: "発信者は、自分の秘密鍵とメッセージのハッシュ値を用いてディジタル署名を生成します。受信者は、受け取ったメッセージから求めたハッシュ値と、発信者の秘密鍵に対応する公開鍵を使って署名を検証します。メッセージが改ざんされると、元の署名は検証に通りません。",
    choiceExplanations: {
      ア: "受信者の公開鍵を使う暗号化では、対応する秘密鍵を持つ受信者だけが復号できます。発信者の署名を生成するには発信者自身の秘密鍵が必要です。",
      イ: "受信者の秘密鍵で署名を作ると、検証に使うのは受信者の公開鍵です。発信者の署名は発信者の鍵ペアで生成・検証します。",
      ウ: "発信者の公開鍵は署名を検証する側が使います。公開鍵は第三者も利用できるため、発信者本人の署名の生成には秘密鍵を使います。",
      エ: "発信者の秘密鍵とメッセージのハッシュ値で署名を生成します。受信者は、その秘密鍵に対応する発信者の公開鍵で署名を検証します。",
    },
  },
  "sc-2014a-am1-q1": {
    explanation: "カルノー図では左右端の列が隣接します。最上段のAB＝00、CD＝00と10の2セルは、Cだけが変化するので¬A・¬B・¬Dで表せます。中央の4セルはB＝1、D＝1が共通するのでB・Dです。この二つの項の論理和が、値が1のセル全体を表します。",
    choiceExplanations: {
      ア: "¬B・¬DはAB＝10、CD＝00と10のセルも1にします。これらのセルは図では0です。",
      イ: "B・Dは中央の4セルを表します。¬A・¬B・¬C・¬Dは最上段左端のCD＝00だけを表すので、同じ行の右端にあるCD＝10のセルが漏れます。",
      ウ: "A・B・Dで覆える中央のセルはAB＝11の行だけです。また、¬B・¬DによってAB＝10の行の左右端まで1になります。",
      エ: "AB＝00の行で左右端にあるCD＝00と10は隣接しており、Cだけが変わります。この2セルを¬A・¬B・¬Dで、中央の4セルをB・Dで表せます。",
    },
  },
};

// IPAが各試験区分に同じ冊子を案内しているため、照合済みの共通問題を参照する。
const commonQuestions = publishedQuestions(SC_QUESTIONS);
// 問15の攻撃と対策の表は、AU版に全選択肢が収録されている。
const auTableId = "au-2012a-am1-q15";
const auTable = publishedQuestions(AU_QUESTIONS).find(question => question.id === auTableId);

export const ST_SHARED_AUTUMN_AM1_QUESTIONS: Question[] = booklets.flatMap(({ year, era, directory, calculationQuestions }) => {
  const source = `${archive}/${directory}/${year}h${era}a_koudo_am1`;
  return commonQuestions
    .filter(question => question.year === year && question.season === "autumn" && question.session === "am1")
    .map(question => year === 2012 && question.qNumber === 15 ? auTable : question)
    .filter((question): question is Question => !!question && isPracticeReadyQuestion(question))
    .map((question): Question => ({
      ...question,
      ...explanationCorrections[question.id],
      id: `st-${year}a-am1-q${question.qNumber}`,
      exam: "st",
      ...(calculationQuestions.includes(question.qNumber) ? { isCalculation: true } : {}),
      sourcePdfUrl: `${source}_qs.pdf`,
      sourceAnswerUrl: `${source}_ans.pdf`,
      officialReferenceUrls: [`${archive}/${year}h${era}.html`],
      sourceAttribution: `出典：IPA ${year}年度秋期 高度試験共通 午前Ⅰ 問${question.qNumber}`,
      ...(question.hasImage ? { sharedFigureSourceId: question.id } : {}),
    }));
});
