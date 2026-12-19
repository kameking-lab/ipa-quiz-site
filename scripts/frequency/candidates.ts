import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { createInterface } from "node:readline";
import { parseArgs } from "node:util";
import { ALL_EXAM_CODES } from "@/lib/exam-config";
import { isImageOnlyQuestion, isOriginalChoicePlaceholder } from "@/lib/questions/content-quality";
import type { ChoiceKey, ExamCode, Question } from "@/lib/questions/types";
import {
  assignSittings, frequencyExams, frequencyQuestions, loadPublicCorpus, recentWindow, type FrequencyExam,
} from "./corpus";
import { similarityPairLines } from "./similarity";

export type Edge = [string, string];
export type Label = "same" | "topic" | "different";
export type JudgePair = [number, number, number];
export type JudgeQuestion = [number, 0 | 1, string, number | "○" | "×", ...string[]];

export interface BatchIndex {
  questions: string[];
  digest: string;
}

export function batchDigest(json: string) {
  return createHash("sha256").update(json).digest("hex");
}

interface Scores {
  combinedScore: number;
  answerScore: number | null;
  choicesScore: number | null;
}

export interface ScoredPair extends Scores {
  a: { id: string; hasFigure: boolean };
  b: { id: string; hasFigure: boolean };
}

export function normalizeExact(value: string) {
  // Width folding is limited to fullwidth ASCII/halfwidth kana. Compatibility
  // folding other characters can merge exponents and unit symbols with text.
  return value.replace(/[！-～｡-ﾟ]+/gu, part => part.normalize("NFKC"))
    .replace(/\s+/gu, "")
    .replace(/[、，]/gu, ",")
    .replace(/〇/gu, "○");
}

function trueFalse(value: string): "○" | "×" | undefined {
  const text = normalizeExact(value);
  if (/^(?:○|正しい\(○\))$/u.test(text)) return "○";
  if (/^(?:×|誤り\(×\))$/u.test(text)) return "×";
  return undefined;
}

export function prepareCandidate(q: Question) {
  const text = isImageOnlyQuestion(q) ? q.originalContent?.body ?? "" : q.question;
  const entries = Object.entries(q.choices ?? {}) as [ChoiceKey, string][];
  const choices = entries.map(([, choice]) => isOriginalChoicePlaceholder(choice) ? "" : choice);
  const exactChoices = choices.map(normalizeExact);
  const position = entries.findIndex(([key]) => q.answer === key) + 1;
  const answer = q.officialScoring || q.acceptedAnswerCombinations ? "" : exactChoices[position - 1] ?? "";
  const signs = new Set(choices.map(trueFalse));
  const truth = choices.length === 2 && signs.has("○") && signs.has("×")
    ? trueFalse(answer) : undefined;
  const figure = q.hasImage || !!q.imageUrls?.length || !!q.answerImageUrls?.length ||
    Object.values(q.choiceImageUrls ?? {}).some(Boolean) || [text, ...choices].some(value =>
      /下図|次の図|図に示|下表|次の表|表に示|原図|!\[[^\]]*\][(\[]/u.test(value));
  return {
    text, choices, position: answer ? position : 0, truth, figure, answer,
    exactText: normalizeExact(text), exactChoices: JSON.stringify(exactChoices.sort()),
  };
}

type Prepared = ReturnType<typeof prepareCandidate>;

export function classifyCandidate(exam: FrequencyExam, a: Prepared, b: Prepared, scores: Scores, pairHasFigure = false) {
  const ap = exam === "ap";
  const binary = !!a.truth && !!b.truth;
  const { combinedScore: s, answerScore: answer, choicesScore: choices } = scores;
  const matchingOptions = binary || (ap ? (choices ?? 0) >= 0.90 : a.exactChoices === b.exactChoices);
  if (s >= (ap ? 1 : 0.95) && !pairHasFigure && !a.figure && !b.figure &&
      a.exactText && a.exactText === b.exactText && a.answer && b.answer &&
      (binary ? a.truth === b.truth : a.answer === b.answer) && matchingOptions) return "same";
  if (s >= (binary ? 0.30 : 0.60)) return "judge";
  if (!a.truth && !b.truth && ((choices ?? 0) >= 0.12 || (answer ?? 0) >= 0.50)) return "judge";
  return "drop";
}

export function truncateCenter(text: string, limit: number) {
  const chars = Array.from(text.trim());
  if (chars.length <= limit) return chars.join("");
  const head = Math.ceil((limit - 1) / 2);
  return [...chars.slice(0, head), "…", ...chars.slice(chars.length - (limit - 1 - head))].join("");
}

function toJudgeQuestion(id: number, q: Prepared, pairFigure: boolean): JudgeQuestion {
  const flag = +(q.figure || pairFigure) as 0 | 1;
  const text = truncateCenter(q.text, 480);
  if (q.truth) return [id, flag, text, q.truth];
  return [id, flag, text, q.position, ...q.choices.map((choice, i) =>
    truncateCenter(choice, i + 1 === q.position ? 160 : 96))];
}

function* judgeBatches(edges: Edge[]) {
  const byEndpoint = new Map<string, number[]>();
  for (const [i, edge] of edges.entries()) {
    for (const id of edge) {
      const related = byEndpoint.get(id) ?? [];
      related.push(i);
      byEndpoint.set(id, related);
    }
  }
  const remaining = new Set(edges.keys());
  while (remaining.size) {
    const batch: Edge[] = [];
    const nearby = new Set<number>();
    while (batch.length < 32 && remaining.size) {
      const i = nearby.values().next().value ?? remaining.values().next().value!;
      nearby.delete(i);
      remaining.delete(i);
      const edge = edges[i];
      batch.push(edge);
      for (const id of edge) {
        for (const other of byEndpoint.get(id) ?? []) if (remaining.has(other)) nearby.add(other);
      }
    }
    yield batch;
  }
}

async function generate(exam: FrequencyExam, dir: string, rows: ReturnType<typeof frequencyQuestions>) {
  const window = recentWindow(rows);
  const byId = new Map(rows.map(row => [row.question.id, row]));
  const prepared = new Map(rows.map(({ question }) => [question.id, prepareCandidate(question)]));
  const figures = new Set<string>();
  const auto: Edge[] = [];
  const candidates: Edge[] = [];
  let dropped = 0;
  let outside = 0;

  const input = createInterface({ input: createReadStream(join(dir, "pairs.jsonl")), crlfDelay: Infinity });
  for await (const line of input) {
    if (!line) continue;
    const pair = JSON.parse(line) as ScoredPair;
    const a = byId.get(pair.a.id);
    const b = byId.get(pair.b.id);
    if (!a || !b || a.sitting.id === b.sitting.id || a.question.session !== b.question.session) {
      throw new Error(`段階Aの比較対象が現行データと一致しません: ${pair.a.id}, ${pair.b.id}`);
    }
    if (a.sitting.year < window.from && b.sitting.year < window.from) {
      outside++;
      continue;
    }
    if (pair.a.hasFigure) figures.add(pair.a.id);
    if (pair.b.hasFigure) figures.add(pair.b.id);
    const edge: Edge = [pair.a.id, pair.b.id];
    const result = classifyCandidate(exam, prepared.get(edge[0])!, prepared.get(edge[1])!, pair,
      pair.a.hasFigure || pair.b.hasFigure);
    if (result === "same") auto.push(edge);
    else if (result === "judge") candidates.push(edge);
    else dropped++;
  }

  const batches = new Map<string, string>();
  const index: Record<string, BatchIndex> = {};
  for (const [i, batch] of [...judgeBatches(candidates)].entries()) {
    const name = String(i + 1).padStart(3, "0");
    const questions = [...new Set(batch.flat())];
    const ids = new Map(questions.map((id, i) => [id, i + 1]));
    const pairs: JudgePair[] = batch.map(([a, b], i) => [i + 1, ids.get(a)!, ids.get(b)!]);
    const contents = JSON.stringify([
      questions.map((id, i) => toJudgeQuestion(i + 1, prepared.get(id)!, figures.has(id))),
      pairs,
    ]) + "\n";
    batches.set(name, contents);
    index[name] = { questions, digest: batchDigest(contents) };
  }

  const indexPath = join(dir, "id-map.json");
  const indexJson = JSON.stringify(index) + "\n";
  const labelFiles = await readdir(join(dir, "labels")).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
    return [];
  });
  if (labelFiles.some(file => file.endsWith(".jsonl")) && await readFile(indexPath, "utf8") !== indexJson) {
    throw new Error(`既存の判定とバッチの対応が変わります: ${exam}`);
  }

  // The index is the source of truth for expected batches on each run.
  await mkdir(join(dir, "judge-batches"), { recursive: true });
  await mkdir(join(dir, "labels"), { recursive: true });
  for (const [name, contents] of batches) await writeFile(join(dir, "judge-batches", name + ".json"), contents);
  await writeFile(join(dir, "auto.jsonl"), auto.map(pair => JSON.stringify(pair) + "\n").join(""));
  await writeFile(join(dir, "dropped-count"), dropped + "\n");
  await writeFile(indexPath, indexJson);
  console.log(`${exam}: 自動 ${auto.length} / 判定 ${candidates.length}（${batches.size}バッチ） / 破棄 ${dropped} / 窓外 ${outside}`);
}

export function frequencyCommand(includeStageE = false) {
  const { positionals, values } = parseArgs({
    allowPositionals: true, options: { scratch: { type: "string" },
      ...(includeStageE ? { "stage-e": { type: "boolean" } } : {}) },
  });
  if (!values.scratch) throw new Error("一時ディレクトリを --scratch <dir> で指定してください。");
  const exams = positionals.length ? positionals.map(exam => {
    const supported = frequencyExams.find(code => code === exam);
    if (!supported) throw new Error(`対象外の資格: ${exam}`);
    return supported;
  }) : frequencyExams;
  return { exams, scratch: resolve(values.scratch), stageE: values["stage-e"] === true };
}

async function countCandidates(coveragePath: string) {
  const { exams: coverage } = JSON.parse(await readFile(coveragePath, "utf8")) as {
    exams: { exam: ExamCode; coveredYearCount: number; windowYears: number[]; questionCount: number }[];
  };
  const { exams, questionsFor } = await loadPublicCorpus();
  const publicExams = new Set(exams);
  const ipa = new Set<ExamCode>(ALL_EXAM_CODES);
  for (const entry of coverage.filter(row => row.coveredYearCount >= 3)) {
    const { exam, windowYears, questionCount } = entry;
    if (!publicExams.has(exam)) throw new Error(`公開資格が見つかりません: ${exam}`);
    const rows = assignSittings(exam, questionsFor(exam));
    if (rows.length !== questionCount) throw new Error(`収録問題数が coverage と一致しません: ${exam}`);
    const sections = new Map<string, {
      questions: number;
      sittingQuestions: number;
      recent: { same: number; judge: number; figures: number };
      older: { same: number; judge: number; figures: number };
    }>();
    const byId = new Map<string, { prepared: Prepared; year: number }>();
    for (const { question, sitting } of rows) {
      const section = sections.get(question.session) ?? {
        questions: 0, sittingQuestions: 0,
        recent: { same: 0, judge: 0, figures: 0 },
        older: { same: 0, judge: 0, figures: 0 },
      };
      sections.set(question.session, section);
      section.questions++;
      if (sitting.kind !== "sitting") continue;
      section.sittingQuestions++;
      const key = JSON.stringify([question.session, question.id]);
      if (byId.has(key)) throw new Error(`同一科目に問題 ID の重複があります: ${exam} ${key}`);
      byId.set(key, { prepared: prepareCandidate(question), year: sitting.year });
    }
    const from = Math.min(...windowYears);
    for (const chunk of similarityPairLines(rows)) {
      for (const line of chunk.trimEnd().split("\n")) {
        const pair = JSON.parse(line) as ScoredPair & { session: string };
        const a = byId.get(JSON.stringify([pair.session, pair.a.id]))!;
        const b = byId.get(JSON.stringify([pair.session, pair.b.id]))!;
        const section = sections.get(pair.session)!;
        const counts = Math.max(a.year, b.year) >= from ? section.recent : section.older;
        const pairHasFigure = pair.a.hasFigure || pair.b.hasFigure;
        const profile = ipa.has(exam) && !(a.prepared.truth && b.prepared.truth) ? "ap" : "kikai-hozen";
        const result = classifyCandidate(profile, a.prepared, b.prepared, pair, pairHasFigure);
        if (result === "drop") continue;
        counts[result]++;
        if (result === "judge" && (pairHasFigure || a.prepared.figure || b.prepared.figure)) counts.figures++;
      }
    }
    console.log(JSON.stringify({ exam, windowYears, sections: Object.fromEntries(sections) }));
  }
}

if (require.main === module) {
  void (async () => {
    if (process.argv[2] === "--count-only" && process.argv.length === 4) {
      await countCandidates(process.argv[3]);
      return;
    }
    const { exams, scratch } = frequencyCommand();
    const corpus = await loadPublicCorpus();
    for (const exam of exams) {
      await generate(exam, join(scratch, exam), frequencyQuestions(exam, corpus.questionsFor(exam)));
    }
  })().catch(error => { console.error(error); process.exitCode = 1; });
}
