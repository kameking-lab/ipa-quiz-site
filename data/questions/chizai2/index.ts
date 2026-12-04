import originals from "@/data/prepared-chizai2/questions.json";
import type { PreparedChizai2Question } from "@/data/prepared-chizai2/types";
import type { Question } from "@/lib/questions/types";

const explanationUpdates: Record<string, Pick<Question, "explanation" | "choiceExplanations">> = {
  "chizai2-2026-07-12-practical-q2": {
    "explanation": "問1の理由は発言に書かれた単一性の条件そのもの。物と使用方法でも一出願に含められるためウを選ぶ。\n\n特許法第37条と特許法施行規則第25条の8では、同一または対応する特別な技術的特徴により、発明同士が単一の一般的発明概念を形成するかを見ます。新素材とその使用方法でも、その特徴を共通にできる場合があります。",
    "choiceExplanations": {
      "ア": "物の発明と使用方法の発明でも、特別な技術的特徴が共通または対応していれば、単一性を満たし得ます。",
      "イ": "発明のカテゴリーが異なっていても、単一性の要件を満たせば同じ出願に含められます。",
      "ウ": "発言は、物と方法を無条件でまとめられるとはせず、特許法第37条の単一性を条件にしています。"
    }
  },
  "chizai2-2026-07-12-practical-q5": {
    "explanation": "一商標一出願であるが、一つの出願に複数区分の商品・役務を指定できる。第29類と第30類を分けることは必須ではないので発言1は×。\n\n商標法第6条の「商標ごと」とは、一つの出願に一つの商標を記載するという意味です。指定商品・指定役務は、その商標を使う対象として複数の区分にわたって指定できます。",
    "choiceExplanations": {
      "ア": "商品区分が異なることを理由に出願を分ける必要はありません。同じ商標なら複数区分を指定できます。",
      "イ": "第29類のマーガリンと第30類のチョコレートスプレッドを、商標ABCの一願に併記できます。"
    }
  },
  "chizai2-2026-07-12-practical-q7": {
    "explanation": "特殊な書体の商標を出願後に標準文字へ変更することは、商標の要旨を変更する補正となる。単なる書式の修正ではないので発言2は×。\n\n標準文字は、特許庁長官の定める文字で商標を表す制度です（商標法第5条第3項）。特殊書体で示した商標を標準文字に変えると、当初審査を求めた表示自体が変わります。",
    "choiceExplanations": {
      "ア": "文字のつづりが同じでも、出願書類に記載した特殊書体の表示を標準文字の表示に変える補正は要旨を変更します。",
      "イ": "出願後に標準文字の欄を加える行為は、用紙の形式を整えるだけでなく、商標の表示を変更するため不適切です。"
    }
  },
  "chizai2-2026-07-12-practical-q8": {
    "explanation": "問7で不適切と判断する理由は要旨変更補正に当たるため。アを選ぶ。\n\n商標法第16条の2では、指定商品・指定役務または商標の要旨を変更する補正は却下されます。今回の変更は、特殊書体で提出した商標の表示に及びます。",
    "choiceExplanations": {
      "ア": "同じ文字列でも、特殊書体の表示から標準文字による表示へ変えると、出願した商標の要旨が変わります。",
      "イ": "出願時の表示には特殊書体が用いられているため、つづりが同じことだけでは要旨を維持したことになりません。",
      "ウ": "補正命令は所定の手続上の不備を正すためのものです。ここで問題なのは、補正の内容が商標の要旨を変更することです。"
    }
  }
};

/**
 * The source snapshots retain their original text, answers and byte hashes.
 * Only the explanations listed above are updated in the public registry. Adoption is bound to the independent content review
 * and owner rights instruction in reports/qchizai2-20261103/application-receipt.json.
 * This local registry does not deploy or publish the branch.
 */
export const CHIZAI2_QUESTIONS: Question[] = (originals as PreparedChizai2Question[]).map((source) => {
  const question: Question = {
    id: source.id, exam: "chizai2", session: source.session,
    year: source.year, season: source.season, qNumber: source.qNumber,
    examDate: source.examDate, type: source.type, category: source.category,
    topicTags: source.topicTags, difficulty: source.difficulty,
    question: source.question, answer: source.answer,
    officialAnswerNumber: source.officialAnswerNumber,
    explanation: source.explanation, explanationCoverage: "full",
    hasImage: source.hasImage, imageUrls: source.imageUrls,
    sourcePdfUrl: source.sourcePdfUrl, sourceAnswerUrl: source.sourceAnswerUrl,
    sourceAttribution: source.sourceAttribution,
    officialReferenceUrls: source.officialReferenceUrls,
    lawReferenceDate: source.lawReferenceDate, lastUpdated: source.lastUpdated,
    license: "IP-EDU-authorized-reuse", needsReview: false,
    isCalculation: source.isCalculation,
  };
  // Numeric originals have no invented options. Empty legacy maps are omitted
  // to meet the current numeric player and validation contract.
  if (source.type === "numeric") question.numericAnswer = source.numericAnswer;
  else {
    question.choices = source.choices;
    question.choiceExplanations = source.choiceExplanations;
  }
  return { ...question, ...explanationUpdates[source.id] };
});
