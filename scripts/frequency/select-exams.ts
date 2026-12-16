import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { ALL_EXAM_CODES } from "@/lib/exam-config";
import type { ExamCode } from "@/lib/questions/types";
import { classifyCandidate, prepareCandidate } from "./candidates";
import { assignSittings, frequencyExams, loadPublicCorpus, type FrequencyQuestion } from "./corpus";
import { findImagePairs, QuestionImages, questionPairKey, type ImageMatch } from "./image-candidates";
import { similarityScores, type TextPairScores } from "./similarity";

type Prepared = ReturnType<typeof prepareCandidate>;

function repeatTextCandidate(a: Prepared, b: Prepared, scores: TextPairScores, bothHaveImages: boolean) {
  const { combinedScore: s, questionScore: q, answerScore: answer, choicesScore: choices } = scores;
  if (a.truth || b.truth) return a.truth === b.truth && s >= (bothHaveImages ? 0.90 : 0.60);
  if (bothHaveImages) return s >= 0.90;
  if (s >= 0.60) return true;
  return (q >= 0.40 && (choices ?? 0) >= 0.12) || ((answer ?? 0) >= 0.90 && (choices ?? 0) >= 0.90);
}

interface TrialData {
  y: number;
  q: Record<string, { g: number; n5: number; nAll: number }>;
}

function newCounts() {
  return {
    questions: 0,
    imageQuestions: 0,
    s75: new Set<number>(),
    s90: new Set<number>(),
    exact: 0,
    near: 0,
    legacyJudge: 0,
    automatic: 0,
    judge: 0,
    rescue: 0,
    imageOnly: 0,
  };
}

interface ComparisonCounts {
  gold: number;
  goldWithOlder: number;
  goldPairs: number;
  coveredPairs: number;
  coveredQuestions: Set<number>;
  goldPairsWithOlder: number;
  coveredPairsWithOlder: number;
  coveredQuestionsWithOlder: Set<number>;
  s75: Set<number>;
  s90: Set<number>;
  s75WithOlder: Set<number>;
  s90WithOlder: Set<number>;
}

type CandidateSource = ImageMatch | "text" | "rescue" | "automatic";
const ipaCodes = new Set<ExamCode>(ALL_EXAM_CODES);

async function select(exam: ExamCode, rows: FrequencyQuestion[], from: number, images: QuestionImages,
  trial: TrialData | undefined, emit?: (a: string, b: string, source: CandidateSource, within: boolean) => void) {
  const indexes = new Map(rows.map(({ question }, index) => [question, index]));
  const prepared = rows.map(({ question }) => prepareCandidate(question));
  const image = await findImagePairs(rows, images, from);
  const within = newCounts();
  const includingOlder = newCounts();
  const comparison: ComparisonCounts = {
    gold: 0, goldWithOlder: 0, goldPairs: 0, coveredPairs: 0, coveredQuestions: new Set(),
    goldPairsWithOlder: 0, coveredPairsWithOlder: 0, coveredQuestionsWithOlder: new Set(),
    s75: new Set(), s90: new Set(), s75WithOlder: new Set(), s90WithOlder: new Set(),
  };
  const trialMember = rows.map(({ question }) => trial?.q[question.id]);
  let trialsSeen = 0;
  const rescues: [number, number][] = [];
  const groupCounts = new Map<number, { all: number; recent: number }>();
  const inWindow = rows.map(({ sitting }) => sitting.kind === "sitting" && sitting.year >= from);
  for (const index of rows.keys()) {
    const known = trialMember[index];
    if (known) {
      trialsSeen++;
      const group = groupCounts.get(known.g) ?? { all: 0, recent: 0 };
      group.all++;
      group.recent += +inWindow[index];
      groupCounts.set(known.g, group);
    }
    if (!inWindow[index]) continue;
    within.questions++;
    within.imageQuestions += +image.withImages.has(index);
    if (known) {
      comparison.gold += +(known.n5 >= 2);
      comparison.goldWithOlder += +(known.nAll >= 2);
    }
  }
  if (trial && (trial.y !== from + 4 || trialsSeen !== Object.keys(trial.q).length)) {
    throw new Error("試行データと現行データの問題・年度が一致しません: " + exam);
  }
  const chooseTwo = (n: number) => n * (n - 1) / 2;
  for (const { all, recent } of groupCounts.values()) {
    comparison.goldPairs += chooseTwo(recent);
    comparison.goldPairsWithOlder += chooseTwo(all) - chooseTwo(all - recent);
  }
  includingOlder.questions = within.questions;
  includingOlder.imageQuestions = within.imageQuestions;

  function addCandidate(a: number, b: number, source: CandidateSource) {
    const isWithin = inWindow[a] && inWindow[b];
    const sameGroup = trialMember[a] && trialMember[a]?.g === trialMember[b]?.g;
    if (sameGroup) {
      comparison.coveredPairsWithOlder++;
      if (inWindow[a]) comparison.coveredQuestionsWithOlder.add(a);
      if (inWindow[b]) comparison.coveredQuestionsWithOlder.add(b);
      if (isWithin) {
        comparison.coveredPairs++;
        comparison.coveredQuestions.add(a);
        comparison.coveredQuestions.add(b);
      }
    }
    for (const counts of isWithin ? [within, includingOlder] : [includingOlder]) {
      if (source === "automatic") counts.automatic++;
      else counts.judge++;
      if (source === "rescue") counts.rescue++;
    }
    emit?.(rows[a].question.id, rows[b].question.id, source, isWithin);
  }

  function record(a: number, b: number, match: ImageMatch | undefined, scores?: TextPairScores) {
    const left = prepared[a];
    const right = prepared[b];
    const isWithin = inWindow[a] && inWindow[b];
    const legacy = scores && classifyCandidate(
      ipaCodes.has(exam) && !(left.truth && right.truth) ? "ap" : "kikai-hozen",
      left, right, scores, image.withImages.has(a) || image.withImages.has(b),
    );
    const textCandidate = scores && repeatTextCandidate(left, right, scores, image.withImages.has(a) && image.withImages.has(b));
    const s = scores?.combinedScore ?? 0;
    for (const index of [a, b]) {
      if (!inWindow[index]) continue;
      if (s >= 0.75) {
        includingOlder.s75.add(index);
        if (isWithin) within.s75.add(index);
        if (trialMember[a] && trialMember[b]) {
          comparison.s75WithOlder.add(index);
          if (isWithin) comparison.s75.add(index);
        }
      }
      if (s >= 0.90) {
        includingOlder.s90.add(index);
        if (isWithin) within.s90.add(index);
        if (trialMember[a] && trialMember[b]) {
          comparison.s90WithOlder.add(index);
          if (isWithin) comparison.s90.add(index);
        }
      }
    }
    for (const counts of isWithin ? [within, includingOlder] : [includingOlder]) {
      if (match) counts[match]++;
      if (legacy === "judge") counts.legacyJudge++;
      if (match && !textCandidate) counts.imageOnly++;
    }
    if (match) addCandidate(a, b, match);
    else if (legacy === "same") addCandidate(a, b, "automatic");
    else if (textCandidate) {
      if (s < 0.60) rescues.push([a, b]);
      else addCandidate(a, b, "text");
    }
  }

  for (const { a, b, scores } of similarityScores(rows, from)) {
    const left = indexes.get(a.question)!;
    const right = indexes.get(b.question)!;
    const key = questionPairKey(left, right);
    const imageMatch = image.pairs.get(key)?.match;
    if (imageMatch) image.pairs.delete(key);
    record(left, right, imageMatch, scores);
  }
  for (const { a, b, match } of image.pairs.values()) record(a, b, match);
  // Reused response formats can dominate low-score pairs. Limit the rescue
  // to exams with a measurable signal in the five-year window.
  if (within.questions > 0 && within.s75.size * 10 >= within.questions) {
    for (const [a, b] of rescues) addCandidate(a, b, "rescue");
  }

  function sizes<T extends object>(data: T) {
    return Object.fromEntries(Object.entries(data).map(([key, value]) => [key, value instanceof Set ? value.size : value]));
  }
  return {
    within: sizes(within), includingOlder: sizes(includingOlder),
    imageReferences: image.references.size,
    imageMissing: image.missing.size,
    imageExactOnly: image.exactOnly.size,
    trial: trial ? {
      ...sizes(comparison),
      questions: trialMember.filter((known, index) => known && inWindow[index]).length,
      intersect75: [...comparison.s75].filter(i => trialMember[i]!.n5 >= 2).length,
      intersect90: [...comparison.s90].filter(i => trialMember[i]!.n5 >= 2).length,
      intersect75WithOlder: [...comparison.s75WithOlder].filter(i => trialMember[i]!.nAll >= 2).length,
      intersect90WithOlder: [...comparison.s90WithOlder].filter(i => trialMember[i]!.nAll >= 2).length,
    } : undefined,
  };
}

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { "asset-root": { type: "string" }, "git-assets": { type: "boolean" }, pairs: { type: "boolean" } },
  });
  if (values.pairs && !positionals.length) throw new Error("--pairs には区分コードを指定してください。");
  const coverage = JSON.parse(await readFile("reports/frequency/coverage.json", "utf8")) as {
    exams: { exam: ExamCode; name: string; coveredYearCount: number; windowYears: number[]; questionCount: number }[];
  };
  const eligible = coverage.exams.filter(row => row.coveredYearCount >= 3);
  for (const exam of positionals) {
    if (!eligible.some(row => row.exam === exam)) throw new Error("対象外の区分: " + exam);
  }
  const { exams, questionsFor } = await loadPublicCorpus();
  const images = new QuestionImages(resolve(values["asset-root"] ?? "."), values["git-assets"]);
  try {
    for (const { exam, name, coveredYearCount, windowYears, questionCount } of eligible) {
      if (positionals.length && !positionals.includes(exam)) continue;
      if (!exams.includes(exam)) throw new Error("公開資格が見つかりません: " + exam);
      const rows = assignSittings(exam, questionsFor(exam));
      if (rows.length !== questionCount) throw new Error("収録問題数が coverage と一致しません: " + exam);
      const trial = frequencyExams.some(code => code === exam)
        ? JSON.parse(await readFile(join("data/frequency", exam + ".json"), "utf8")) as TrialData : undefined;
      const from = Math.min(...windowYears);
      const emit = values.pairs ? (a: string, b: string, source: CandidateSource, within: boolean) => {
        if (within && source !== "automatic") console.log(JSON.stringify({ exam, a, b, source }));
      } : undefined;
      const result = await select(exam, rows, from, images, trial, emit);
      if (!emit) console.log(JSON.stringify({ exam, name, coveredYearCount, windowYears, ...result }));
    }
  } finally {
    images.close();
  }
}

if (require.main === module) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}
