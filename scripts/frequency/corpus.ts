import { questionPracticeSessionLabel } from "@/lib/questions/practice-session";
import type { ExamCode, Question } from "@/lib/questions/types";
import { entryEditionLabel } from "@/lib/seo/entry-edition";

type EditionKind = "sitting" | "cbt-release" | "publication";

export interface Sitting {
  id: string;
  year: number;
  kind: EditionKind;
  label: string;
}

export interface FrequencyQuestion {
  question: Question;
  sitting: Sitting;
}

export const frequencyExams = [
  "ap", "kikai-hozen", "kikai-hozen1", "kikai-hozen3",
  "kikai-hozen-denki1", "kikai-hozen-denki3", "kikai-hozen-setsubi1",
] as const satisfies readonly ExamCode[];

export type FrequencyExam = typeof frequencyExams[number];

export function frequencyQuestions(exam: FrequencyExam, questions: readonly Question[]) {
  return assignSittings(exam, questions.filter(q => exam !== "ap" || q.session === "am"))
    .filter(q => q.sitting.kind === "sitting");
}

export function recentWindow(questions: readonly FrequencyQuestion[]) {
  const years = new Set(questions.map(q => q.sitting.year));
  if (!years.size) throw new Error("実施回を特定できる問題がありません。");
  const to = Math.max(...years);
  const from = to - 4;
  return { from, to, d5: [...years].filter(year => year >= from).length };
}

export async function loadPublicCorpus() {
  const { getAvailableExams, getQuestionsByExamStrict } = await import("@/lib/seo/exam-meta");
  return { exams: getAvailableExams().sort(), questionsFor: getQuestionsByExamStrict };
}

export async function loadRevisedLegacyCorpus() {
  const [
    { AP_QUESTIONS }, { KIKAI_HOZEN3_QUESTIONS }, { KIKAI_HOZEN_DENKI3_QUESTIONS },
    { loadAdditionalPapers }, { appendReplenishedQuestions, publishedQuestions }, { isPracticeReadyQuestion },
  ] = await Promise.all([
    import("@/data/questions/ap"), import("@/data/questions/kikai-hozen3"), import("@/data/questions/kikai-hozen-denki3"),
    import("@/data/questions/additional-papers"), import("@/data/questions/published"), import("@/lib/questions/filter"),
  ]);
  const sources = {
    ap: AP_QUESTIONS, "kikai-hozen3": KIKAI_HOZEN3_QUESTIONS, "kikai-hozen-denki3": KIKAI_HOZEN_DENKI3_QUESTIONS,
  };
  return {
    questionsFor(exam: keyof typeof sources) {
      const additional = loadAdditionalPapers(exam);
      const questions = additional ? appendReplenishedQuestions(sources[exam], [additional]) : sources[exam];
      return publishedQuestions(questions).filter(isPracticeReadyQuestion);
    },
  };
}

export function sessionLabel(questions: readonly Question[]): string {
  return [...new Set(questions.map(questionPracticeSessionLabel))].sort().join(" / ");
}

function recordEvidence<K, V>(index: Map<K, Set<V>>, key: K, value: V) {
  const values = index.get(key) ?? new Set<V>();
  values.add(value);
  index.set(key, values);
}

function soleValue<T>(values: Set<T> | undefined): T | undefined {
  return values?.size === 1 ? values.values().next().value : undefined;
}

const officialRound = /(?:^|\s|\()第\s*(\d+)\s*回/u;

/** Resolve sittings across sections. Exam dates describe papers and can span multiple days per sitting. */
export function assignSittings(exam: ExamCode, questions: readonly Question[]): FrequencyQuestion[] {
  const fiscalYears = new Map<string, Set<number>>();
  const winterOffsets = new Map<string, Set<number>>();
  const winterEvidence = new Map<string, Set<number>>();
  for (const q of questions) {
    if (q.fiscalYear === undefined) continue;
    recordEvidence(fiscalYears, `${q.year}/${q.season}`, q.fiscalYear);
    if (q.examDate?.startsWith(`${q.year}-`) && /-0[1-3]-/u.test(q.examDate)) {
      recordEvidence(winterEvidence, q.season, q.year);
      recordEvidence(winterOffsets, q.season, q.fiscalYear - q.year);
    }
  }

  const roundBySeason = new Map<string, Set<string>>();
  const roundByDate = new Map<string, Set<string>>();
  const editions = questions.map(q => {
    const cbtMonth = /\/cbt_fp0[23]_[^/]+_(\d{4})(\d{2})\.pdf(?:#|$)/u.exec(q.sourcePdfUrl);
    const displayLabel = cbtMonth
      ? `${cbtMonth[1]}年${Number(cbtMonth[2])}月公表問題（きんざい）`
      : entryEditionLabel([q]);
    const round = [q.sourceExamSession, displayLabel]
      .map(label => officialRound.exec(label?.normalize("NFKC") ?? "")?.[1])
      .find(Boolean);
    const winterOffset = (winterEvidence.get(q.season)?.size ?? 0) >= 2 ? soleValue(winterOffsets.get(q.season)) : undefined;
    const inferredYear = winterOffset === -1 && (q.season === "january" ||
      (q.examDate?.startsWith(`${q.year}-`) && /-0[1-3]-/u.test(q.examDate))) ? q.year - 1 : q.year;
    // The site's medical licensing editions consistently use the implementation year for ishi.
    const recordedYear = exam === "ishi" ? q.year
      : q.fiscalYear ?? soleValue(fiscalYears.get(`${q.year}/${q.season}`)) ?? inferredYear;
    const year = q.season === "published" && round ? q.sourceExamYear ?? recordedYear : recordedYear;
    let season: string = q.season;
    // The 2023–2025 2級 papers are all 第2回; the public data stores them as annual.
    if (exam === "kikai-hozen" && season === "annual" && year >= 2023 && year <= 2025) season = "round2";
    if (displayLabel.includes("特別試験")) season = "special";

    let kind: EditionKind = "sitting";
    if (!round && !q.examDate && (season === "published" || displayLabel.includes("公表問題") ||
        displayLabel.includes("公開問題") || displayLabel.includes("公表版"))) kind = "publication";
    if (!round && (season === "cbt" || cbtMonth)) kind = "cbt-release";

    const seasonKey = `${year}/${kind}/${season}`;
    const dateKey = q.examDate ? `${year}/${kind}/${q.examDate}` : undefined;
    const explicitRound = round ? `第${Number(round)}回` : undefined;
    if (explicitRound) {
      recordEvidence(roundBySeason, seasonKey, explicitRound);
      if (dateKey) recordEvidence(roundByDate, dateKey, explicitRound);
    }
    return { q, year, kind, season, seasonKey, dateKey, explicitRound, displayLabel };
  });

  return editions.map(({ q, year, kind, season, seasonKey, dateKey, explicitRound, displayLabel }) => {
    const round = explicitRound ?? (dateKey ? soleValue(roundByDate.get(dateKey)) : undefined) ??
      soleValue(roundBySeason.get(seasonKey));
    // Keep distinct release versions. Their dates are available for coverage but
    // cannot establish when an individual question appeared.
    const publication = kind !== "sitting" ? q.publicationVersion || displayLabel : "";
    const id = round ? `${year}/${kind}/${round}` : [seasonKey, publication].filter(Boolean).join("/");
    const label = round ? `${year}年度 ${round}` : season === "round2" && season !== q.season
      ? `${year}年度 第2回` : displayLabel;
    return { question: q, sitting: { id, year, kind, label } };
  });
}
