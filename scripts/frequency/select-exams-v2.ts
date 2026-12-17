import { readFile, readdir, rename, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import type { ChoiceKey, ExamCode, Question } from "@/lib/questions/types";
import { validatedLabels } from "./build-groups";
import { batchDigest, normalizeExact, prepareCandidate, type BatchIndex, type JudgePair, type Label } from "./candidates";
import { assignSittings, frequencyExams, loadPublicCorpus, type FrequencyQuestion } from "./corpus";
import { findImagePairs, QuestionImages, questionImageReferences, questionPairKey } from "./image-candidates";
import { jaccard, textGrams } from "./scoring";
import { similarityScores } from "./similarity";
import { pairKey } from "./stage-e";

const coreExams = new Set<string>([
  ...frequencyExams, "koku-toku", "reform-mgr", "kenchiku-setsubishi", "kenchikushi1",
  "kenchikushi2", "mokuzo-kenchikushi", "zensho-boki-2", "zensho-english",
]);
const construction = new Set(["sekou-1kenchiku", "sekou-kenchiku2"]);
const repeatFloor = 0.02;
const minimumSignalQuestions = 4;
const commonGramRate = 0.15;
const tokensPerPair = 7_000;
const tokensPerPoint = 60_000_000;
const defaultScratch = "/tmp/claude-0/s/127184671437/scratchpad";

interface Previous {
  exam: ExamCode;
  name: string;
  decision: "対象" | "保留";
  from: number;
  to: number;
  questions: number;
  old90: number;
  oldWithin: number;
  oldWithOlder: number;
}

interface Choice {
  exact: string;
  grams: Set<string>;
}

type Options = readonly Choice[];

interface Features {
  grams: Set<string>;
  fullStem: string;
  totalWeight: number;
  options: Options;
  optionsKey: string;
  answers: Options[];
  answerKey: string;
  figure: boolean;
  image: boolean;
}

interface Truth {
  q: Record<string, { g: number; n5: number }>;
  y: number;
  known: Map<string, Label>;
  provisional: number;
}

function jsonLines<T>(source: string): T[] {
  return source.split(/\r?\n/u).filter(line => line.trim()).map(line => JSON.parse(line) as T);
}

function previousRows(source: string): Previous[] {
  const [, table] = source.split(/^## 全306区分\s*$/mu);
  if (!table) throw new Error("前回の全区分表が見つかりません。");
  const results: Previous[] = [];
  for (const line of table.split("\n")) {
    const columns = line.split("|").slice(1, -1).map(field => field.trim());
    const [, label, decision, years, total, , s90, , candidates] = columns;
    if (decision !== "対象" && decision !== "保留") continue;
    const [, exam, name] = /^`([^`]+)` (.+)$/u.exec(label) ?? [];
    const [from, to] = years.split("–").map(Number);
    const count = (value: string) => value === "—" ? 0 : Number(value.split("（")[0].replaceAll(",", ""));
    const [oldWithin, oldWithOlder] = candidates.split(" / ").map(count);
    const [questions, old90] = [total, s90].map(count);
    if (!exam || ![from, to, questions, old90, oldWithin, oldWithOlder].every(Number.isSafeInteger)) {
      throw new Error("前回の表の形式が不正です。 " + line);
    }
    results.push({ exam: exam as ExamCode, name, decision, from, to, questions, old90, oldWithin, oldWithOlder });
  }
  if (results.length !== 151 || new Set(results.map(row => row.exam)).size !== 151 ||
      results.filter(row => row.decision === "対象").length !== 81) {
    throw new Error("前回の対象81区分・保留70区分を確認できません。");
  }
  return results;
}

function removeImageMarkup(text: string) {
  return text.replace(/!\[[^\]\n]*\]\([^\n)]*\)|<img\b[^>]*>/giu, "");
}

function optionKey(options: Options) {
  return JSON.stringify(options.map(choice => choice.exact).sort());
}

function prepare(question: Question, choicesByText: Map<string, Choice>): Features {
  const old = prepareCandidate(question);
  const entries = Object.entries(question.choices ?? {}) as [ChoiceKey, string][];
  const options = old.choices.map(text => {
    const exact = normalizeExact(removeImageMarkup(text));
    let option = choicesByText.get(exact);
    if (!option) {
      option = { exact, grams: textGrams(exact) };
      choicesByText.set(exact, option);
    }
    return option;
  });
  const byKey = new Map(entries.map(([key], index) => [key, options[index]]));
  const groups = question.acceptedAnswerCombinations ?? [Array.isArray(question.answer) ? question.answer : [question.answer]];
  const answers = question.type !== "multiple-choice" || question.officialScoring ? [] : groups
    .map(keys => [...new Set(keys)].map(key => byKey.get(key as ChoiceKey)))
    .filter((set): set is Choice[] => set.length > 0 && set.every(choice => Boolean(choice?.exact)));
  const parts = [old.text, ...(question.originalContent?.sharedPassages ?? []).map(passage => passage.text),
    ...(question.originalContent?.tables ?? []).flatMap(table => [table.caption, ...table.rows.map(row => row.join(" | "))])];
  const fullStem = JSON.stringify(parts.map(normalizeExact).filter(Boolean));
  const grams = new Set(parts.flatMap(part => [...textGrams(removeImageMarkup(part))]));
  const image = question.hasImage || Boolean(question.answerImageUrls?.length || questionImageReferences(question).length);
  return {
    grams, fullStem, totalWeight: 0, options,
    optionsKey: options.length >= 2 && options.every(choice => choice.exact) ? optionKey(options) : "",
    answers, answerKey: answers.length ? JSON.stringify([...new Set(answers.map(optionKey))].sort()) : "",
    image, figure: image || old.figure,
  };
}

function weightStems(features: Features[]) {
  const weights = new Map<string, number>();
  for (const { grams } of features) {
    for (const gram of grams) weights.set(gram, (weights.get(gram) ?? 0) + 1);
  }
  for (const [gram, df] of weights) {
    if (df >= Math.max(4, commonGramRate * features.length)) weights.delete(gram);
    else weights.set(gram, Math.log((features.length + 1) / (df + 1)));
  }
  for (const row of features) {
    for (const gram of row.grams) {
      const weight = weights.get(gram);
      if (weight) row.totalWeight += weight;
      else row.grams.delete(gram);
    }
  }
  return weights;
}

function choiceSimilarity(a: Choice, b: Choice) {
  if (!a.exact || !b.exact) return 0;
  if (a === b) return 1;
  if (Math.min(a.grams.size, b.grams.size) < 4) return 0;
  return jaccard(a.grams, b.grams);
}

// Count the largest one-to-one matching above the threshold. In particular,
// a single common option cannot account for several choices on the other side.
function matchesAt(scores: readonly number[][], threshold: number, required: number) {
  if (required < 1 || Math.min(scores.length, scores[0]?.length ?? 0) < required) return false;
  const owner = Array<number>(scores[0].length).fill(-1);
  let matched = 0;
  const visit = (left: number, seen: Set<number>): boolean => {
    for (let right = 0; right < scores[left].length; right++) {
      if (scores[left][right] < threshold || seen.has(right)) continue;
      seen.add(right);
      if (owner[right] < 0 || visit(owner[right], seen)) {
        owner[right] = left;
        return true;
      }
    }
    return false;
  };
  for (const left of scores.keys()) {
    if (visit(left, new Set()) && ++matched >= required) return true;
    if (matched + scores.length - left - 1 < required) return false;
  }
  return false;
}

function answersMatch(a: Features, b: Features, threshold: number) {
  if (!a.answerKey || !b.answerKey) return false;
  if (a.answerKey === b.answerKey) return true;
  // Compare accepted combinations as groups, preserving multi-answer semantics.
  const combinations = a.answers.map(left => b.answers.map(right =>
    +(left.length === right.length &&
      matchesAt(left.map(x => right.map(y => choiceSimilarity(x, y))), threshold, left.length))));
  return a.answers.length === b.answers.length && matchesAt(combinations, 1, a.answers.length);
}

function pairEvidence(a: Features, b: Features, stem: number, distinctiveOptions: boolean, imageMatch: boolean) {
  const exactChoices = a.optionsKey !== "" && a.optionsKey === b.optionsKey;
  const exactAnswer = a.answerKey !== "" && a.answerKey === b.answerKey;
  const automatic = exactChoices && exactAnswer && a.fullStem !== "[]" && a.fullStem === b.fullStem &&
    !a.figure && !b.figure;
  const exactSet = distinctiveOptions && exactChoices && exactAnswer;
  if (stem < 0.20 && !exactSet && !automatic) {
    return { signal: false, candidate: imageMatch, automatic: false };
  }
  const count = Math.max(a.options.length, b.options.length);
  const scores = exactChoices ? [] : a.options.map(left => b.options.map(right => choiceSimilarity(left, right)));
  const optionsMatch = (threshold: number, required: number) => exactChoices || matchesAt(scores, threshold, required);
  const signal = (exactSet || (count >= 2 && (
    (stem >= 0.48 && optionsMatch(0.62, count) && answersMatch(a, b, 0.70)) ||
    (stem >= 0.20 && optionsMatch(0.82, count) && answersMatch(a, b, 0.84))
  ))) && (!(a.image || b.image) || imageMatch || (stem >= 0.65 && exactChoices && exactAnswer));
  const textCandidate = signal || automatic || (count >= 2 && (
    (stem >= 0.30 && optionsMatch(0.40, Math.max(2, count - 1)) && answersMatch(a, b, 0.50)) ||
    (stem >= 0.65 && optionsMatch(0.26, Math.max(2, count - 2)) && answersMatch(a, b, 0.33))
  ));
  return { signal, candidate: textCandidate || imageMatch, automatic };
}

function dropAlias(exam: ExamCode, id: string) {
  return exam === "sekou-1kenchiku" && id.startsWith("sekou-1kenchiku-2023-july-");
}

async function hasArtifact(path: string) {
  return readdir(path).then(() => true, (error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return false;
    throw error;
  });
}

async function readTruth(exam: ExamCode, scratch: string): Promise<Truth | undefined> {
  const core = coreExams.has(exam);
  if (!core && !construction.has(exam) && !exam.startsWith("jidosha-")) return;
  const trial = (frequencyExams as readonly string[]).includes(exam);
  const dir = join(scratch, trial ? "freq" : "freq-all", exam);
  if (!core && !await hasArtifact(join(dir, "labels"))) return;
  const known = new Map<string, Label>();
  const index = JSON.parse(await readFile(join(dir, "id-map.json"), "utf8")) as Record<string, BatchIndex>;
  const names = Object.keys(index).sort();
  const labelFiles = (await readdir(join(dir, "labels"))).filter(file => file.endsWith(".jsonl")).sort();
  if (labelFiles.join(",") !== names.map(name => name + ".jsonl").join(",")) {
    throw new Error("ラベルファイルの過不足 " + exam);
  }
  const screened = new Set<string>();
  let provisional = 0;
  if (construction.has(exam)) {
    const rows = jsonLines<[string, number, string, string]>(
      await readFile(join(dir, "screened-out.jsonl"), "utf8"));
    for (const [batch, id] of rows) screened.add(batch + "/" + id);
  }
  for (const name of names) {
    const { questions, digest } = index[name];
    const batch = await readFile(join(dir, "judge-batches", name + ".json"), "utf8");
    if (batchDigest(batch) !== digest) throw new Error("バッチのハッシュが不一致 " + exam + "/" + name);
    const [, pairs] = JSON.parse(batch) as [unknown, JudgePair[]];
    const path = join(dir, "labels", name + ".jsonl");
    const labels = validatedLabels(await readFile(path, "utf8"), pairs, path);
    for (const [id, a, b] of pairs) {
      const result = labels.get(id)!;
      if (screened.has(name + "/" + id)) {
        if (result !== "different") throw new Error("暫定ラベルと原簿が不一致 " + path);
        provisional++;
        continue;
      }
      if (!questions[a - 1] || !questions[b - 1]) throw new Error("無効な問題ID " + path);
      const key = pairKey(questions[a - 1], questions[b - 1]);
      if (known.has(key)) throw new Error("重複ペア " + path);
      known.set(key, result);
    }
  }
  if (provisional !== screened.size) throw new Error("未対応の暫定ラベル " + exam);
  if (trial) {
    const review = await readFile(join(scratch, "freq", "stage-e", exam + ".jsonl"), "utf8");
    for (const [a, b, label] of jsonLines<[string, string, Label]>(review)) {
      if (typeof a !== "string" || typeof b !== "string" || !["same", "topic", "different"].includes(label)) {
        throw new Error("不正な段階Eラベル " + exam);
      }
      known.set(pairKey(a, b), label);
    }
  }
  const data = JSON.parse(await readFile(join("data/frequency", exam + ".json"), "utf8")) as Omit<Truth, "known" | "provisional">;
  return { ...data, known, provisional };
}

function counts() {
  return { signal: new Set<number>(), candidates: 0, fresh: 0, auto: 0 };
}

async function measure(previous: Previous, publicRows: FrequencyQuestion[], images: QuestionImages, truth?: Truth) {
  const { exam, from, to } = previous;
  const rows = publicRows.filter(({ question, sitting }) =>
    sitting.kind === "sitting" && sitting.year <= to && !dropAlias(exam, question.id));
  const inWindow = rows.map(row => row.sitting.year >= from);
  const size = inWindow.filter(Boolean).length;
  if (size + (exam === "sekou-1kenchiku" ? 72 : 0) !== previous.questions) {
    throw new Error("前回と窓内問数が不一致 " + exam + "/" + size);
  }
  const members = rows.map(({ question }) => truth?.q[question.id]);
  const knownIds = new Set(publicRows.map(({ question }) => question.id));
  if (truth && (truth.y !== to || Object.keys(truth.q).some(id => !knownIds.has(id)))) {
    throw new Error("確定データと年度または問題IDが不一致 " + exam);
  }
  const referenceSize = members.filter((item, i) => item && inWindow[i]).length;
  const gold = members.filter((item, i) => item && inWindow[i] && item.n5 >= 2).length;
  const within = counts();
  const withOlder = counts();
  const reference = {
    signals: new Set<number>(), found: new Set<number>(), signalFound: new Set<number>(),
    totalPairs: 0, foundPairs: 0, signalPairs: 0, labeledCandidates: 0, labeledSame: 0,
  };
  const groups = new Map<string, number>();
  const groupSittings = new Map<string, number>();
  for (const [i, member] of members.entries()) {
    if (!member || !inWindow[i]) continue;
    const group = JSON.stringify([member.g, rows[i].question.session]);
    const sitting = JSON.stringify([member.g, rows[i].question.session, rows[i].sitting.id]);
    const n = groups.get(group) ?? 0;
    const sameSitting = groupSittings.get(sitting) ?? 0;
    reference.totalPairs += n - sameSitting;
    groupSittings.set(sitting, sameSitting + 1);
    groups.set(group, n + 1);
  }
  const choicesByText = new Map<string, Choice>();
  const features = rows.map(({ question }) => prepare(question, choicesByText));
  const weights = weightStems(features);
  const optionFrequency = new Map<string, number>();
  for (const { optionsKey } of features) {
    if (optionsKey) optionFrequency.set(optionsKey, (optionFrequency.get(optionsKey) ?? 0) + 1);
  }
  const image = await findImagePairs(rows, images, from);
  const distinct = features.map(row => row.optionsKey !== "" &&
    (optionFrequency.get(row.optionsKey) ?? 0) <= Math.max(3, 0.08 * rows.length) &&
    row.options.filter(choice => choice.grams.size >= 6).length >= 2);
  const sections = new Map<Question["session"], number[]>();
  for (const [i, { question }] of rows.entries()) {
    const section = sections.get(question.session) ?? [];
    section.push(i);
    sections.set(question.session, section);
  }
  function record(a: number, b: number, stem: number, imageMatch: boolean) {
    const result = pairEvidence(features[a], features[b], stem, distinct[a] && distinct[b], imageMatch);
    if (!result.candidate && !result.automatic) return;
    const isWithin = inWindow[a] && inWindow[b];
    const oldLabel = truth?.known.get(pairKey(rows[a].question.id, rows[b].question.id));
    const first = members[a];
    const second = members[b];
    const same = first && second && first.g === second.g;
    if (isWithin && first && second) {
      if (result.signal) {
        reference.signals.add(a);
        reference.signals.add(b);
      }
      if (same) {
        reference.found.add(a);
        reference.found.add(b);
        reference.foundPairs++;
        if (result.signal) {
          reference.signalFound.add(a);
          reference.signalFound.add(b);
          reference.signalPairs++;
        }
      }
      if (!result.automatic && oldLabel) {
        reference.labeledCandidates++;
        reference.labeledSame += +(oldLabel === "same");
      }
    }
    if (result.signal) {
      if (inWindow[a]) withOlder.signal.add(a);
      if (inWindow[b]) withOlder.signal.add(b);
      if (isWithin) {
        within.signal.add(a);
        within.signal.add(b);
      }
    }
    for (const list of isWithin ? [within, withOlder] : [withOlder]) {
      if (result.automatic) list.auto++;
      else {
        list.candidates++;
        list.fresh += +(oldLabel === undefined && !same);
      }
    }
  }

  for (const section of sections.values()) {
    section.sort((a, b) => rows[a].sitting.year - rows[b].sitting.year || a - b);
    const postings = new Map<string, number[]>();
    const exactOptions = new Map<string, number[]>();
    const exactStems = new Map<string, number[]>();
    const overlap = new Map<number, number>();
    for (const a of section) {
      const left = features[a];
      if (inWindow[a]) {
        for (const gram of left.grams) {
          for (const b of postings.get(gram) ?? []) {
            overlap.set(b, (overlap.get(b) ?? 0) + weights.get(gram)!);
          }
        }
        if (distinct[a]) {
          for (const b of exactOptions.get(left.optionsKey) ?? []) {
            if (!overlap.has(b)) overlap.set(b, 0);
          }
        }
        const signature = JSON.stringify([left.fullStem, left.optionsKey, left.answerKey]);
        for (const b of exactStems.get(signature) ?? []) {
          if (!overlap.has(b)) overlap.set(b, 0);
        }
        for (const [b, shared] of overlap) {
          if (rows[a].sitting.id === rows[b].sitting.id) continue;
          const denominator = left.totalWeight + features[b].totalWeight - shared;
          const stem = denominator > 0 ? Math.min(1, shared / denominator) : 0;
          const key = questionPairKey(a, b);
          const imageMatch = image.pairs.delete(key);
          if (stem >= 0.20 || imageMatch || (left.optionsKey && left.optionsKey === features[b].optionsKey)) {
            record(a, b, stem, imageMatch);
          }
        }
        overlap.clear();
      }
      for (const gram of left.grams) {
        const list = postings.get(gram) ?? [];
        list.push(a);
        postings.set(gram, list);
      }
      if (distinct[a]) {
        const list = exactOptions.get(left.optionsKey) ?? [];
        list.push(a);
        exactOptions.set(left.optionsKey, list);
      }
      if (left.optionsKey && left.answerKey && left.fullStem !== "[]" && !left.figure) {
        const signature = JSON.stringify([left.fullStem, left.optionsKey, left.answerKey]);
        const list = exactStems.get(signature) ?? [];
        list.push(a);
        exactStems.set(signature, list);
      }
    }
  }
  for (const { a, b } of image.pairs.values()) record(a, b, 0, true);

  let oldRate = size ? previous.old90 / size : 0;
  if (exam === "ap" || exam === "sekou-1kenchiku") {
    const referenceRows = rows.filter(({ question }) => truth?.q[question.id]);
    const eligible = new Set(referenceRows.filter(row => row.sitting.year >= from));
    const found = new Set<FrequencyQuestion>();
    for (const { a, b, scores } of similarityScores(referenceRows, from)) {
      if (eligible.has(a) && eligible.has(b) && scores.combinedScore >= 0.90) {
        found.add(a);
        found.add(b);
      }
    }
    oldRate = found.size / referenceSize;
  }
  const flatten = ({ signal, ...rest }: ReturnType<typeof counts>) => ({ ...rest, signals: signal.size });
  return {
    ...previous, size, within: flatten(within), withOlder: flatten(withOlder), missingImages: image.missing.size,
    truth: truth && {
      oldRate, size: referenceSize, gold, signals: reference.signals.size, caught: reference.found.size,
      signalCaught: reference.signalFound.size, pairs: reference.totalPairs, foundPairs: reference.foundPairs,
      signalPairs: reference.signalPairs, labeledCandidates: reference.labeledCandidates,
      labeledSame: reference.labeledSame, provisional: truth.provisional,
    },
  };
}

type Measurement = Awaited<ReturnType<typeof measure>>;
type Reference = NonNullable<Measurement["truth"]>;

const rate = (part: number, total: number) => total ? part / total : 0;
const integer = (n: number) => n.toLocaleString("ja-JP");
const percent = (n: number) => (n * 100).toFixed(1) + "%";
const fraction = (part: number, total: number) => `${integer(part)}/${integer(total)}`;
const describeRate = (part: number, total: number) => total ? `${fraction(part, total)}（${percent(rate(part, total))}）` : "—";
const sum = <T>(rows: readonly T[], value: (row: T) => number) => rows.reduce((total, row) => total + value(row), 0);
const target = (signals: number, size: number) => signals >= minimumSignalQuestions && rate(signals, size) >= repeatFloor;
const decision = (yes: boolean) => yes ? "対象" : "外す";

function correlation(x: number[], y: number[]) {
  const meanX = sum(x, n => n) / x.length;
  const meanY = sum(y, n => n) / y.length;
  const scale = Math.sqrt(sum(x, n => (n - meanX) ** 2) * sum(y, n => (n - meanY) ** 2));
  const covariance = x.reduce((total, n, i) => total + (n - meanX) * (y[i] - meanY), 0);
  return scale ? (covariance / scale).toFixed(3) : "—";
}

function validate(rows: (Measurement & { truth: Reference })[]) {
  const actual = (truth: Reference) => rate(truth.gold, truth.size) >= repeatFloor;
  const before = (row: Measurement) => row.decision === "対象";
  const after = ({ truth }: { truth: Reference }) => target(truth.signals, truth.size);
  const actualRates = rows.map(({ truth }) => rate(truth.gold, truth.size));
  const oldFalse = rows.filter(row => before(row) && !actual(row.truth));
  const newFalse = rows.filter(row => after(row) && !actual(row.truth));
  const oldMisses = rows.filter(row => !before(row) && actual(row.truth));
  const newMisses = rows.filter(row => !after(row) && actual(row.truth));
  const positives = rows.filter(row => actual(row.truth)).length;
  return {
    oldCorrelation: correlation(rows.map(({ truth }) => truth.oldRate), actualRates),
    newCorrelation: correlation(rows.map(({ truth }) => rate(truth.signals, truth.size)), actualRates),
    oldFalse, newFalse, oldMisses, newMisses, positives, negatives: rows.length - positives,
  };
}

function render(rows: Measurement[], scratch: string, assetRoot: string, gitAssets: boolean) {
  const sorted = [...rows].sort((a, b) => rate(b.within.signals, b.size) - rate(a.within.signals, a.size) ||
    b.within.signals - a.within.signals || Number(b.size > 0) - Number(a.size > 0) || a.exam.localeCompare(b.exam));
  const selected = sorted.filter(row => target(row.within.signals, row.size));
  const retained = selected.filter(row => row.decision === "対象");
  const newlySelected = selected.length - retained.length;
  const truth = rows.filter((row): row is Measurement & { truth: Reference } => row.truth !== undefined);
  const confirmed = truth.filter(row => row.truth.provisional === 0);
  const withProvisional = truth.filter(row => row.truth.provisional > 0);
  const validation = validate(confirmed);
  const supplementary = withProvisional.length ? validate(truth) : undefined;
  const pairCapture = describeRate(sum(confirmed, row => row.truth.foundPairs), sum(confirmed, row => row.truth.pairs));
  const questionCapture = describeRate(sum(confirmed, row => row.truth.caught), sum(confirmed, row => row.truth.gold));
  const signalCapture = describeRate(sum(confirmed, row => row.truth.signalCaught), sum(confirmed, row => row.truth.gold));
  const labelYield = describeRate(sum(confirmed, row => row.truth.labeledSame),
    sum(confirmed, row => row.truth.labeledCandidates));
  const missing = sum(rows, row => row.missingImages);
  const codes = (items: Measurement[]) => items.map(({ exam }) => `\`${exam}\``).join("、") || "なし";
  const costs = (n: number) => `${integer(n)}組、${integer(n * tokensPerPair)}トークン、${(n * tokensPerPair / tokensPerPoint).toFixed(2)}ポイント`;
  const budget = (scope: "within" | "withOlder", old: "oldWithin" | "oldWithOlder") => {
    const oldCount = sum(selected, row => row[old]);
    const count = sum(selected, row => row[scope].candidates);
    const fresh = sum(selected, row => row[scope].fresh);
    return `| ${scope === "within" ? "窓内同士" : "窓外の相手も含む"} | ${integer(oldCount)}組 | ${costs(count)} | ${costs(fresh)} |`;
  };

  return [
    "# 頻出度の対象試験選定のやり直し",
    "",
    `**対象 ${selected.length}区分、外す ${rows.length - selected.length}区分。** 前回対象から${retained.length}区分を継続し、保留から${newlySelected}区分を追加。集計は機械処理のみ。`,
    "",
    "## 選定と候補抽出",
    "",
    `- 最新5年度の同一科目・別実施回で、下の条件に通る相手が1問以上ある問題を1回数える。兆候が**${minimumSignalQuestions}問以上かつ${percent(repeatFloor)}以上**なら「対象」。窓内の実施回付き問題が0問の区分はデータ不足で「外す」。`,
    "- 本文は資格内で15%以上かつ4問以上に現れる文字3-gramを除き、残りをIDF重み付きJaccardで比較。共通資料文とテキスト表を含む。選択肢は順不同で1対1対応させ、正解は選択肢の内容で比較する。",
    "- 兆候の条件（本文／全肢の各対応／正解）を **0.48／0.62／0.70** または **0.20／0.82／0.84** とした。完全一致する肢集合が全収録の8%以下（3問までは許容）で、異なる3-gramを6種類以上持つ肢が2本以上あり、正解も完全一致する場合は本文条件を免除する。画像付きは画像一致、または本文0.65以上・全肢と正解の完全一致も求める。",
    "- AI候補には兆候ペアに加え、本文0.30以上・高々1肢を除く各肢0.40以上・正解0.50以上、または本文0.65以上・高々2肢を除く各肢0.26以上・正解0.33以上の組を入れる（各条件とも2肢以上の対応が必要）。画像ハッシュの完全・近似一致も候補に入れる。画像や図表参照がなく本文・全肢・正解が完全一致する組は自動候補としてAI候補数から差し引く。",
    `- 本文・正解を比較できない形式は兆候を拾いにくい。画像は窓外分を含めて${integer(missing)}件の区分別参照が読めなかった。窓外込みの候補も少なくとも片方は窓内。`,
    "",
    "## 確定データとの照合",
    "",
    `確定${confirmed.length}区分の区分別Pearson相関は、旧0.90兆候率 **${validation.oldCorrelation}**、新兆候率 **${validation.newCorrelation}**。実測再出題率${percent(repeatFloor)}以上を照合上の「対象」と置くと、誤って対象にした区分は **${validation.oldFalse.length}→${validation.newFalse.length}/${validation.negatives}**、見逃しは **${validation.oldMisses.length}→${validation.newMisses.length}/${validation.positives}**。新基準の誤採用は${codes(validation.newFalse)}、見逃しは${codes(validation.newMisses)}。`,
    "",
    `兆候で確定再出題を${signalCapture}問、新候補と自動候補まで広げると${questionCapture}問、比較可能な確定同群ペアを${pairCapture}組捕捉。新AI候補のうち既存ラベルと重なる組で \`same\` は${labelYield}。APの検証範囲は午前。実測は旧候補を中心に作られた確定グループに基づく。`,
    "",
    ...(supplementary ? [
      `施工管理${withProvisional.length}区分は、暫定 \`different\` ${integer(sum(withProvisional, row => row.truth.provisional))}組をラベル比較・再利用から外した。1級は重複登録72問を除いた。暫定再出題率を含む${truth.length}区分の相関は旧${supplementary.oldCorrelation}、新${supplementary.newCorrelation}。誤採用は${supplementary.oldFalse.length}→${supplementary.newFalse.length}/${supplementary.negatives}、見逃しは${supplementary.oldMisses.length}→${supplementary.newMisses.length}/${supplementary.positives}。`,
      "",
    ] : []),
    "| 区分 | 旧兆候 | 新兆候 | 既存再出題 | 旧→新選定 | 新候補＋自動の捕捉問 |",
    "| --- | ---: | ---: | ---: | --- | ---: |",
    ...truth.map(({ exam, decision: old, truth: g }) => `| \`${exam}\`${g.provisional ? "（暫定）" : ""} | ${percent(g.oldRate)} | ${describeRate(g.signals, g.size)} | ${describeRate(g.gold, g.size)} | ${old}→${decision(target(g.signals, g.size))} | ${g.gold ? fraction(g.caught, g.gold) : "—"} |`),
    "",
    "参照元は `data/frequency/*.json`、試行7区分の `freq/<区分>/labels` と段階E、追加区分の `freq-all/<区分>/labels`。 [前回選定](selection.md) [自動車整備士](../l2/fq1.md) [追加4区分](../l2/fq2.md) [施工管理](../l2/fq3.md) [建築士・リフォーム](../l2/fq4.md)",
    "",
    "## 対象区分のAI候補と使用量",
    "",
    "同じ新対象区分に絞って前回の候補数と比較した。未判定見込みは既存ラベルまたは確定同群で裏付けられた候補を引いた件数。1組7,000トークン、週枠1ポイント＝6,000万トークンで換算。",
    "",
    "| 範囲 | 旧候補 | 新候補の総見込み | 既存判定の再利用後 |",
    "| --- | ---: | ---: | ---: |",
    budget("within", "oldWithin"),
    budget("withOlder", "oldWithOlder"),
    "",
    "## 151区分の順位",
    "",
    "窓内の新兆候率順。同率では兆候問数の多い順。候補は窓内／窓外込み。既存再出題は検証対象内の実測値。",
    "",
    "| 順位 | 区分・試験 | 旧→新選定 | 年度窓 | 窓内問数 | 旧兆候率 | 新兆候率 | 既存再出題率 | AI候補 窓内／窓外込み |",
    "| ---: | --- | --- | --- | ---: | ---: | ---: | ---: | ---: |",
    ...sorted.map((row, i) => `| ${i + 1} | \`${row.exam}\` ${row.name.replaceAll("|", "｜")} | ${row.decision}→${decision(target(row.within.signals, row.size))} | ${row.from}–${row.to} | ${integer(row.size)} | ${row.questions ? percent(rate(row.old90, row.questions)) : "—"} | ${describeRate(row.within.signals, row.size)} | ${row.truth ? percent(rate(row.truth.gold, row.truth.size)) + (row.truth.provisional ? "（暫定）" : "") : "—"} | ${integer(row.within.candidates)}／${integer(row.withOlder.candidates)} |`),
    "",
    "再集計コマンド",
    "",
    "```sh",
    `TSX_DISABLE_CACHE=1 flock ${scratch}/heavy.lock node --import tsx scripts/frequency/select-exams-v2.ts --scratch ${scratch} --asset-root ${assetRoot}${gitAssets ? " --git-assets" : ""}`,
    "```",
    "",
  ].join("\n");
}

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { scratch: { type: "string" }, "asset-root": { type: "string" }, "git-assets": { type: "boolean" } },
  });
  const scratch = resolve(values.scratch ?? defaultScratch);
  const assetRoot = resolve(values["asset-root"] ?? ".");
  const gitAssets = values["git-assets"] ?? false;
  const dir = join(scratch, "freq-all");
  const previous = previousRows(await readFile(join(dir, "selection.md"), "utf8"));
  const unknown = positionals.filter(exam => !previous.some(row => row.exam === exam));
  if (unknown.length) throw new Error("対象外の区分 " + unknown.join(", "));
  if (!positionals.length) console.error("公開問題データを読み込みます");
  const { exams, questionsFor } = await loadPublicCorpus();
  const images = new QuestionImages(assetRoot, gitAssets);
  const results: Measurement[] = [];
  try {
    for (const row of previous) {
      const { exam } = row;
      if (positionals.length && !positionals.includes(exam)) continue;
      if (!exams.includes(exam)) throw new Error("公開資格が見つかりません " + exam);
      const corpus = assignSittings(exam, questionsFor(exam));
      const truth = await readTruth(exam, scratch);
      const result = await measure(row, corpus, images, truth);
      results.push(result);
      if (positionals.length) console.log(JSON.stringify(result));
      else if (results.length % 20 === 0) console.error(`${results.length}/${previous.length}区分を集計`);
    }
  } finally {
    images.close();
  }
  if (positionals.length) return;
  const path = join(dir, "selection-v2.md");
  const temporary = path + `.${process.pid}.tmp`;
  await writeFile(temporary, render(results, scratch, assetRoot, gitAssets));
  await rename(temporary, path);
  console.log(path);
}

if (require.main === module) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}
