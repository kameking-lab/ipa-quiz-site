import type { Metadata } from "next";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { KISHO_STUDY_QUESTIONS } from "@/lib/kisho-study";
import { KISHO_ACADEMIC_CANDIDATES } from "@/data/questions/kisho";
import type { Difficulty, Question } from "@/lib/questions/types";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { withCanonicalSocialMetadata } from "./page-metadata";
import { fiscalYearFromExamDate } from "./exam-year-coverage";
import { editionLinkLabel } from "./entry-edition";
import { editionSessionAnchor } from "./edition-practice";

// The recent study records predate the topicTags used in the historical papers.
const searchTopics: ReadonlyMap<string, string> = new Map([
  ["kisho-65-pm1-q01", "台風の雲域と上空の気温分布"],
  ["kisho-65-pm1-q02", "停滞前線の傾きと対流雲域の鉛直流"],
  ["kisho-65-pm1-q03", "北陸のフェーン現象と空気塊の断熱変化"],
  ["kisho-65-pm1-q04", "台風の進路予想と温帯低気圧への変化"],
  ["kisho-65-pm1-q05", "地上実況図を使った992・988hPaの等圧線作図"],
  ["kisho-65-pm1-q06", "潮岬の時系列観測から読む台風の眼と通過経路"],
  ["kisho-65-pm1-q07", "台風による鳥取県の大雨と気象災害"],
  ["kisho-65-pm2-q01", "地上天気図の海上警報と低気圧に伴う前線"],
  ["kisho-65-pm2-q02", "帯状の上昇流域と千島近海の低気圧の予想"],
  ["kisho-65-pm2-q03", "水戸の降水と前線面付近の温度移流"],
  ["kisho-66-pm1-q01", "北海道の低気圧に伴う地上前線の作図と状態曲線"],
  ["kisho-66-pm1-q02", "トラフの進行と日本海寒帯気団収束帯（JPCZ）の予想"],
  ["kisho-66-pm1-q03", "福井の高層風から読むJPCZの通過"],
  ["kisho-66-pm1-q04", "−2℃の等温線とシアーラインの作図"],
  ["kisho-66-pm1-q05", "高田と十日町の時系列観測とシアーラインの移動"],
  ["kisho-66-pm2-q01", "台風の衛星画像と福岡の状態曲線"],
  ["kisho-66-pm2-q02", "停滞前線の予想と山陰沖・四国の降水"],
  ["kisho-66-pm2-q03", "浜松付近の線状の降水帯とシアーライン"],
]);

type StudyQuestion = (typeof KISHO_STUDY_QUESTIONS)[number];

const academicEditions = new Map(KISHO_ACADEMIC_CANDIDATES.map(q => [Number(q.id.split("-")[1]), q]));
const byRound = Map.groupBy(KISHO_STUDY_QUESTIONS, ({ source }) => source.round);

export const KISHO_STUDY_ROUNDS = [...byRound].sort(([a], [b]) => b - a).map(([round, questions]) => {
  const edition = academicEditions.get(round) ?? questions.find(({ raw }) => typeof raw.examDate === "string")?.raw;
  const { year, season, examDate } = edition ?? {};
  const fiscalYear = typeof edition?.fiscalYear === "number" ? edition.fiscalYear
    : typeof examDate === "string" ? fiscalYearFromExamDate(examDate) : undefined;
  if (typeof year !== "number" || (season !== "first" && season !== "second") ||
      typeof fiscalYear !== "number" || typeof examDate !== "string") {
    throw new Error(`Missing edition information for Kisho round ${round}`);
  }
  return { round, questions, year, season, fiscalYear, examDate } as const;
});

export function kishoStudyPath(id: string): string {
  return `/kisho/study/${id}`;
}

export function isKishoPracticalQuestion({ raw }: StudyQuestion): boolean {
  return raw.type === "descriptive" && (raw.session === "pm1" || raw.session === "pm2") &&
    raw.publicAllowed !== false && raw.needsReview !== true;
}

const practicalQuestions = KISHO_STUDY_QUESTIONS.filter(isKishoPracticalQuestion);
const studyPracticalIds = new Set(practicalQuestions.map(({ raw }) => raw.id));
const studyPracticalRounds = KISHO_STUDY_ROUNDS.filter(({ questions }) => questions.some(isKishoPracticalQuestion));

function archivePracticalQuestions(questions: readonly Question[]): Question[] {
  return questions.filter(q => q.type === "descriptive" && (q.session === "pm1" || q.session === "pm2") && !studyPracticalIds.has(q.id));
}

export function kishoQuestionCounts(questions: readonly Question[]) {
  return {
    academic: questions.filter(q => q.type === "multiple-choice").length,
    practical: practicalQuestions.length + archivePracticalQuestions(questions).length,
  };
}

export function kishoPracticalRoundLinks(questions: readonly Question[]) {
  const archives = Map.groupBy(archivePracticalQuestions(questions), q => `${q.year}-${q.season}`);
  return [
    ...studyPracticalRounds.map(({ round, examDate }) => ({
      href: `/kisho#round-${round}`,
      label: editionLinkLabel(`第${round}回 実技`, examDate),
    })),
    ...[...archives].sort(([a], [b]) => b.localeCompare(a)).map(([key, items]) => {
      const question = items[0];
      const round = /^kisho-(\d+)-/.exec(question.id)?.[1];
      const label = round ? `第${round}回 実技` : `${questionSourceEdition(question)} 実技`;
      return { href: `/kisho/${key}#${editionSessionAnchor(question.session)}`, label: editionLinkLabel(label, question.examDate) };
    }),
  ];
}

function practicalSubject(session: StudyQuestion["raw"]["session"]): string {
  return session === "pm1" ? "実技1" : "実技2";
}

function practicalTopics({ raw }: StudyQuestion): string[] {
  const topic = searchTopics.get(raw.id);
  if (topic) return [topic];
  return Array.isArray(raw.topicTags) ? raw.topicTags.filter(tag => typeof tag === "string") : [];
}

export function kishoPracticalSearchMetadata(item: StudyQuestion): Metadata | undefined {
  if (!isKishoPracticalQuestion(item)) return;

  const { raw, source } = item;
  const topic = practicalTopics(item)[0];
  const question = `気象予報士 第${source.round}回 ${practicalSubject(raw.session)} 問${raw.qNumber}`;
  return withCanonicalSocialMetadata({
    title: `${question}｜${topic ?? "過去問・公式解答例"}`,
    description: `${question}の過去問。${topic ? `${topic}を扱う` : ""}設問を解き、公式解答例と見比べて自己採点できます。`,
    alternates: { canonical: kishoStudyPath(raw.id) },
  });
}

export function kishoPracticalSitemapPaths(): string[] {
  if (strictContentGateEnabled()) return [];
  return practicalQuestions.map(({ raw }) => kishoStudyPath(raw.id));
}

function toDifficulty(value: unknown): Difficulty | undefined {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5 ? value : undefined;
}

export function kishoPracticalSearchQuestions() {
  if (strictContentGateEnabled()) return [];
  return KISHO_STUDY_ROUNDS.flatMap(({ round, year, season, fiscalYear, examDate, questions }) =>
    questions.filter(isKishoPracticalQuestion).map(item => {
      const { raw, source } = item;
      const difficulty = toDifficulty(raw.difficulty);
      return {
        id: raw.id, exam: raw.exam, year, season, fiscalYear, examDate,
        session: raw.session, qNumber: raw.qNumber, type: raw.type,
        category: practicalSubject(raw.session), topicTags: practicalTopics(item),
        difficulty, question: raw.question, explanation: raw.explanation,
        hasImage: source.imageAssetIds.length > 0,
        sourcePdfUrl: typeof raw.sourcePdfUrl === "string" ? raw.sourcePdfUrl : "",
        sourceEdition: `第${round}回 ${practicalSubject(raw.session)}`,
        href: kishoStudyPath(raw.id),
      };
    }),
  );
}
