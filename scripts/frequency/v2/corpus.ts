import { EXAM_CATALOG } from "@/lib/exam-library-catalog";
import { extractExamChoices } from "@/lib/exam-library-choices";
import { isScorableQuestion } from "@/lib/exam-library-model";
import { listAvailableExamIds, loadExamPaper } from "@/lib/exam-library-papers";
import { isOriginalChoicePlaceholder } from "@/lib/questions/content-quality";
import { questionPagePath } from "@/lib/seo/question-url";
import { libraryQuestionSharePath } from "@/lib/sharing/links";
import type { Question } from "@/lib/questions/types";
import { batchDigest, prepareCandidate } from "../candidates";
import { questionImageReferences } from "../image-candidates";
import { assignSittings, loadPublicCorpus, type Sitting } from "../corpus";

export const safetyExam = "rodo-anzen-consultant";
export const pilotExams = [
  safetyExam, "kenchikushi1", "kenchikushi2", "mokuzo-kenchikushi",
  "jidosha-2-chassis", "jidosha-2-diesel", "jidosha-2-gasoline", "jidosha-2-motorcycle",
  "jidosha-3-chassis", "jidosha-3-diesel", "jidosha-3-gasoline", "jidosha-3-motorcycle",
  "jidosha-body", "jidosha-electrical",
] as const;
export type PilotExam = typeof pilotExams[number];

export interface PilotQuestion {
  id: string;
  sitting: Sitting;
  date: string;
  subject: string;
  domain: string;
  number: number;
  prompt: string;
  original: string;
  conditions: string[];
  choices: Record<string, string>;
  choiceLabels: Record<string, string>;
  answers: string[];
  ambiguousAnswers: boolean;
  explanation: string;
  choiceExplanations: Record<string, string>;
  truth: Record<string, boolean | null>;
  figures: string[];
  figureRequired: boolean;
  href: string;
  source: string;
  answerSource?: string;
  page?: number[];
  tags: string[];
  hash: string;
}

interface Excluded { id: string; reason: string; questions?: number }

function versioned(question: Omit<PilotQuestion, "hash">): PilotQuestion {
  return { ...question, hash: batchDigest(JSON.stringify(question)) };
}

// Use the official subject for D. These broader automotive fields only bound
// topic/statement comparisons. Prefer the lead and primary tag to distractors.
function automotiveDomain(q: Question) {
  const feature = (q.topicTags[0] ?? "") + " " + q.question.split(/[。\n]/u)[0].slice(0, 90);
  if (/道路運送|道路交通|保安基準|施行規則|自動車検査|指定自動車整備|自動車特定整備|法令|検査標章/u.test(feature)) return "法令";
  if (/バッテリ|蓄電池|オルタネータ|スタータ|電気回路|半導体|ダイオード|トランジスタ|配線|端子電圧|ワイヤ.*ハーネス|電圧計|交流|テスタ|CAN通信/u.test(feature)) return "電気・制御";
  if (/車体|ボデー|ボディ|溶接|塗料|塗装|板金|フレーム|樹脂|材料|鋼材|合金/u.test(feature)) return "車体・材料";
  if (/ブレーキ|クラッチ|変速|トランスミッション|ステアリング|タイヤ|ホイール|アライメント|懸架|サスペンション|ディファレンシャル|駆動軸|トルクコンバータ/u.test(feature)) return "車両機構";
  if (/エンジン|ジーゼル|ディーゼル|ガソリン|過給|ターボ|吸排気|インジェクタ|着火|噴射|シリンダ|ピストン|バルブ|点火|潤滑|排出ガス|燃料|分配型.*ポンプ/u.test(feature)) return "原動機";
  if (/工具|測定器|計測器|ゲージ|整備用機器/u.test(feature)) return "計測・工具";
  return "分野未確定";
}

export function regularQuestion(q: Question, sitting: Sitting): PilotQuestion {
  const { text, figure } = prepareCandidate(q);
  const choices = Object.fromEntries(Object.entries(q.choices ?? {})
    .filter(([, value]) => !isOriginalChoicePlaceholder(value)));
  const labeled = Object.entries(q.officialChoiceLabels ?? {}).filter((entry): entry is [string, string] => !!entry[1]);
  const figures = [...new Set([
    ...questionImageReferences(q), ...(q.answerImageUrls ?? []),
  ])].sort();
  const conditions = [
    ...(q.originalContent?.sharedPassages ?? []).map(p => p.text),
    ...(q.originalContent?.tables ?? []).map(t => [t.caption, ...t.rows.map(row => row.join(" | "))].join("\n")),
    q.originalContent?.postOptionNote ?? "",
  ].filter(Boolean);
  return versioned({
    id: q.id, sitting, date: q.examDate ?? "", subject: q.session,
    domain: q.session === "gakka" ? automotiveDomain(q) : q.session,
    number: q.qNumber, prompt: text, original: q.originalContent?.body || q.question, conditions, choices,
    choiceLabels: Object.fromEntries(labeled),
    answers: (q.acceptedAnswerCombinations?.flat() ?? [q.answer].flat()).map(String),
    ambiguousAnswers: Boolean(q.officialScoring || (q.acceptedAnswerCombinations?.length ?? 0) > 1),
    explanation: q.explanation, choiceExplanations: q.choiceExplanations ?? {},
    truth: q.choiceFactTruth ?? {}, figures, figureRequired: figure,
    href: questionPagePath(q), source: q.sourcePdfUrl, answerSource: q.sourceAnswerUrl,
    tags: q.topicTags,
  });
}

const safetySubjects = ["産業安全一般", "産業安全関係法令"];

function loadSafety() {
  const available = new Set(listAvailableExamIds());
  const all: PilotQuestion[] = [];
  const excluded: Excluded[] = [];
  for (const paper of EXAM_CATALOG) {
    if (paper.group !== "cskohyo") continue;
    if (!safetySubjects.includes(paper.subject) || paper.answerMode !== "official-choice" || paper.dateKind !== "exam") {
      excluded.push({ id: paper.id, reason: "産業安全一般・産業安全関係法令の公式択一以外", questions: paper.questionCount });
      continue;
    }
    if (!available.has(paper.id)) {
      excluded.push({ id: paper.id, reason: "ローダーで取得できない" });
      continue;
    }
    const year = Number(paper.date.slice(0, 4));
    for (const q of loadExamPaper(paper.id)!) {
      if (!isScorableQuestion(q)) {
        excluded.push({ id: q.id, reason: "参照専用または採点不可" });
        continue;
      }
      const display = q.presentation ?? extractExamChoices(q.text, q.choiceCount);
      const figures = [...new Set([...q.images, ...(q.presentation?.figures.map(f => f.src) ?? [])])].sort();
      all.push(versioned({
        id: q.id, sitting: { id: paper.date, year, kind: "sitting", label: paper.date },
        date: paper.date, subject: paper.subject, domain: paper.subject, number: q.number,
        prompt: display?.prompt ?? q.text, original: q.text, conditions: [],
        choices: Object.fromEntries((display?.choices ?? []).map(c => [String(c.number), c.text])),
        choiceLabels: {}, answers: [String(q.correctChoice)], ambiguousAnswers: false,
        explanation: q.choiceExplanation?.summary || q.explanation || "",
        choiceExplanations: Object.fromEntries((q.choiceExplanation?.choices ?? []).map(c => [String(c.number), c.reason])),
        truth: {}, figures, figureRequired: figures.length > 0,
        href: libraryQuestionSharePath(paper.id, q.id), source: q.originalPdf ?? paper.pdfUrl,
        answerSource: q.answerPdf, page: q.sourcePages, tags: [],
      }));
    }
  }
  return { all, excluded };
}

export async function loadPilot(exam: PilotExam, publicCorpus?: Awaited<ReturnType<typeof loadPublicCorpus>>) {
  const { all, excluded } = exam === safetyExam ? loadSafety() : (() => {
    if (!publicCorpus) throw new Error("公開コーパスが必要です");
    const all: PilotQuestion[] = [];
    const excluded: Excluded[] = [];
    for (const { question, sitting } of assignSittings(exam, publicCorpus.questionsFor(exam))) {
      const reason = sitting.kind !== "sitting" ? "実施回不明"
        : question.session === "practical" || question.type === "descriptive" || question.type === "essay" ? "設計製図・記述式"
        : null;
      if (reason) excluded.push({ id: question.id, reason });
      else all.push(regularQuestion(question, sitting));
    }
    return { all, excluded };
  })();
  if (!all.length) throw new Error(`対象問題がありません ${exam}`);
  const y = Math.max(...all.map(q => q.sitting.year));
  const questions = all.filter(q => {
    if (q.sitting.year >= y - 4) return true;
    excluded.push({ id: q.id, reason: "集計窓外" });
    return false;
  }).sort((a, b) => a.id.localeCompare(b.id));
  if (new Set(questions.map(q => q.id)).size !== questions.length) throw new Error(`問題ID重複 ${exam}`);
  return { questions, excluded, y, dAll: new Set(all.map(q => q.sitting.year)).size };
}
