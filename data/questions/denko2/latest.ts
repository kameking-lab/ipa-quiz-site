import type { ChoiceKey, Question } from "@/lib/questions/types";
import candidate from "./drafts/20260524.json";

type OfficialChoice = "イ" | "ロ" | "ハ" | "ニ";
type Candidate = {
  number: number;
  question: string;
  choices: Record<OfficialChoice, string>;
  officialAnswer: OfficialChoice;
  explanation: string;
  choiceExplanations: Record<OfficialChoice, string>;
  nativeExplanation: string;
  nativeChoiceExplanations: Record<OfficialChoice, string>;
  imageUrls?: string[];
  choiceImageUrls?: Partial<Record<OfficialChoice, string>>;
  draftFigurePaths?: string[];
  draftChoiceFigurePaths?: Partial<Record<OfficialChoice, string>>;
  officialReferenceUrls?: string[];
  isCalculation?: boolean;
  needsReview: boolean;
  diagramDescription?: string;
};
const choiceMap: Record<OfficialChoice, ChoiceKey> = { イ: "ア", ロ: "イ", ハ: "ウ", ニ: "エ" };
function mapped<T>(values: Partial<Record<OfficialChoice, T>>): Partial<Record<ChoiceKey, T>> {
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [choiceMap[key as OfficialChoice], value]));
}
const imagePath = (path: string): string => path.startsWith("docs/evidence/denko2-20260524/figures/")
  ? `/images/denko2/2026-first/${path.split("/").at(-1)}` : path;

// 原稿はハッシュで検証するため、公開用の補足だけを問番号ごとに加える。
const explanationNotes: Partial<Record<number, string>> = {
  1: "導線だけでたどれる点を同じ色で塗る。両端が同色の抵抗には電圧がかからず、残る同じ抵抗二本の並列は一本の半分になる。",
  3: "「Wに秒を掛けてJ、千で割ってkJ」と単位を追う。時間をそのまま掛けたときの単位はW・hなので数値を混同しない。",
  4: "電源電流を有効分と無効分に分ける。コンデンサが負担するのは無効分で、負荷の有効電力は変わらないため、電源側では電流だけが減る。",
  5: "断線した枝を消し、電源の一端からもう一端まで指でたどる。二本の抵抗の中点が残っても、三相平衡時の√3を使う条件は失われている。",
  9: "「まず電動機とその他を別々に合計し、大きい方を確認」と覚える。電動機が含まれるだけで一律に割増しするわけではない。",
  35: "天井からつるした傘の縁を、円の中の横線に見立てる。文字入りの器具や曲線入りの器具を先に除くと、直線だけの記号が残る。",
};

/** Native schema adapter for the complete source-checked 2026 sitting. */
export function createDenko22026Questions(pilot: Question[]): Question[] {
  return (candidate as Candidate[]).map((q): Question => {
    const previous = pilot.find((p) => p.qNumber === q.number);
    const imageUrls = (q.draftFigurePaths ?? q.imageUrls ?? []).map(imagePath);
    const choiceImageUrls = mapped<string>(Object.fromEntries(Object.entries(q.draftChoiceFigurePaths ?? q.choiceImageUrls ?? {}).map(([key, value]) => [key, imagePath(value)])));
    const category = previous?.category ?? (q.number <= 20 ? "電気機器・材料・工具" : q.number <= 30 ? "施工・法規・検査" : "配線図");
    return {
      id: `denko2-2026-first-gakka-q${q.number}`,
      exam: "denko2", session: "gakka", year: 2026, season: "first", qNumber: q.number,
      examDate: "2026-05-24", type: "multiple-choice", category,
      topicTags: previous?.topicTags ?? [category], difficulty: previous?.difficulty ?? 2,
      question: q.question, choices: mapped(q.choices), answer: choiceMap[q.officialAnswer],
      explanation: q.nativeExplanation + (explanationNotes[q.number] ?? ""), choiceExplanations: mapped(q.nativeChoiceExplanations), explanationCoverage: "full",
      imageUrls, choiceImageUrls,
      imageAltTexts: imageUrls.map((_, i) => q.number >= 31 ? (i === 0 ? "設問31〜50共通の建物平面図。番号①〜⑲と配線経路を示す。" : i === 1 ? "共通配線図の分電盤結線図。回路記号と電圧・遮断器・負荷を示す。" : "配線図の共通施工条件1〜7。VVF工事、漏電遮断器、図記号、全接続、3路0端子の条件を示す。") : (q.diagramDescription ?? `公式問${q.number}の図または写真`)),
      hasImage: Boolean(imageUrls.length || Object.keys(choiceImageUrls).length),
      sourcePdfUrl: "https://www.shiken.or.jp/construction/upload/20260524_co_second_q01.pdf",
      sourceAnswerUrl: "https://www.shiken.or.jp/construction/upload/20260524_co_second_a01.pdf",
      sourceAttribution: `出典：令和8年度上期第二種電気工事士学科試験 問${q.number}（電気技術者試験センター）。原本のイ・ロ・ハ・ニをア・イ・ウ・エに順序どおり置換。写真・図の肢は原本画像と識別用説明を併記。`,
      // Existing ECEE schema category; this change asserts no new permission receipt.
      license: "ECEE-educational-reuse", needsReview: q.needsReview,
      officialReferenceUrls: q.officialReferenceUrls,
      isCalculation: q.isCalculation, lastUpdated: "2026-10-11",
    };
  });
}
