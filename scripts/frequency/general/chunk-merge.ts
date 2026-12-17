import { mkdir, readFile, readdir, unlink } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { batchDigest } from "../candidates";
import { pairKey } from "../stage-e";
import type { CandidatePair } from "./candidates";
import { atomicWrite, defaultRoot, examPattern, formatPlan, parsePlan, planChunks, type Chunk } from "./chunk-plan";
import type { GeneralCorpus } from "./corpus";
import { itemSearchSource } from "./item-search";
import { JudgmentValidationError, mergeCandidateLedgers, scoreJudgments, type PairJudgment } from "./judgments";
import { json, jsonl, lines, readCandidateSnapshot, readOptional } from "./ledgers";

export type ChunkMatch = { candidate: CandidatePair; judgment: PairJudgment; correction?: boolean };
export type QuestionReview = { questionId: string; matches: ChunkMatch[] };
type Ledger = { pairs: CandidatePair[]; judgments: PairJudgment[] };
type ReadonlyLedger = { pairs: readonly CandidatePair[]; judgments: readonly PairJudgment[] };
const chunkSource = "塊探索";
const priority = { reject: 0, ambiguous: 1, confirmed: 2 } as const;
const positive = (row: PairJudgment) => [row.A, row.C, ...row.B].some(v => priority[v.status] > 0);
const byPair = (a: Pick<CandidatePair, "a" | "b">, b: Pick<CandidatePair, "a" | "b">) => a.a.localeCompare(b.a, "en") || a.b.localeCompare(b.b, "en");
const statementPair = (s: PairJudgment["B"][number]) => JSON.stringify([s.aKey, s.bKey]);
const nonempty = (value: unknown): value is string => typeof value === "string" && Boolean(value.trim());

/** Both the query-first and canonical orientations are accepted. */
export function canonicalMatch(match: ChunkMatch): ChunkMatch {
  const { candidate: c, judgment: j, correction } = match;
  if (!c || !j || !nonempty(c.a) || !nonempty(c.b) || c.a === c.b || c.a !== j.a || c.b !== j.b ||
      !Array.isArray(c.inputHashes) || c.inputHashes.length !== 2 || !c.inputHashes.every(nonempty) || JSON.stringify(c.inputHashes) !== JSON.stringify(j.inputHashes) ||
      !Array.isArray(c.sources) || !c.sources.every(nonempty) || !Array.isArray(c.statements) ||
      !c.statements.every(s => Array.isArray(s) && s.length === 2 && s.every(nonempty)) || !Array.isArray(j.B) ||
      ![j.aRule, j.bRule, j.figureEvidence].every(nonempty) ||
      ![j.A, j.C, ...j.B].every(v => v && Object.hasOwn(priority, v.status) && nonempty(v.reason)) ||
      !j.B.every(v => nonempty(v.aKey) && nonempty(v.bKey) && ["B-same", "B-flip"].includes(v.kind) &&
        [v.aTruth, v.bTruth].every(t => t === undefined || t === null || t === 0 || t === 1)) ||
      (correction !== undefined && typeof correction !== "boolean") || (!correction && !positive(j))) {
    throw new Error(`不正な塊判定: ${JSON.stringify(match)}`);
  }
  if (new Set(j.B.map(statementPair)).size !== j.B.length || c.statements.some(([a, b]) => !j.B.some(s => s.aKey === a && s.bKey === b))) {
    throw new Error(`塊判定の原記述の重複・不足: ${pairKey(c.a, c.b)}`);
  }
  if (c.a < c.b) return match;
  const inputHashes: [string, string] = [c.inputHashes[1], c.inputHashes[0]];
  return { correction, candidate: { ...c, a: c.b, b: c.a, inputHashes, statements: c.statements.map(([a, b]) => [b, a]) },
    judgment: { ...j, a: j.b, b: j.a, inputHashes, aRule: j.bRule, bRule: j.aRule,
      B: j.B.map(s => ({ ...s, aKey: s.bKey, bKey: s.aKey, aTruth: s.bTruth, bTruth: s.aTruth, aText: s.bText, bText: s.aText })) } };
}

function preferred<T extends { status: keyof typeof priority }>(a: T, b: T): T {
  return priority[a.status] > priority[b.status] || (a.status === b.status && JSON.stringify(a) <= JSON.stringify(b)) ? a : b;
}

/** Corrections supply a complete replacement. Among equally authoritative
 * reviews, retain the strongest direct verdict independently for A/C/B. */
export function consolidateMatches(matches: readonly ChunkMatch[]): ChunkMatch[] {
  const groups = new Map<string, ChunkMatch[]>();
  for (const match of matches.map(canonicalMatch)) {
    const key = pairKey(match.candidate.a, match.candidate.b);
    const group = groups.get(key) ?? [];
    group.push(match);
    groups.set(key, group);
  }
  return [...groups.values()].map(group => {
    const correction = group.some(row => row.correction);
    const chosen = group.filter(row => Boolean(row.correction) === correction)
      .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b), "en"));
    const first = chosen[0];
    if (group.some(row => JSON.stringify(row.candidate.inputHashes) !== JSON.stringify(first.candidate.inputHashes))) {
      throw new Error(`両方向の入力ハッシュ不一致: ${pairKey(first.candidate.a, first.candidate.b)}`);
    }
    const B = new Map<string, PairJudgment["B"][number]>();
    for (const { judgment } of chosen) for (const verdict of judgment.B) {
      const key = statementPair(verdict);
      B.set(key, B.has(key) ? preferred(B.get(key)!, verdict) : verdict);
    }
    const statements: [string, string][] = [...new Set(chosen.flatMap(row => row.candidate.statements.map(pair => JSON.stringify(pair))))]
      .sort().map(key => JSON.parse(key));
    const A = chosen.map(row => row.judgment.A).reduce(preferred);
    const aEvidence = chosen.find(row => row.judgment.A === A)!.judgment;
    return { correction, candidate: { ...first.candidate, statements,
      sources: [...new Set(chosen.flatMap(row => row.candidate.sources))].sort() },
      judgment: { ...first.judgment, A, aRule: aEvidence.aRule, bRule: aEvidence.bRule,
        figureEvidence: [...new Set(chosen.map(row => row.judgment.figureEvidence))].join("。"),
        C: chosen.map(row => row.judgment.C).reduce(preferred), B: [...B].sort(([a], [b]) => a.localeCompare(b, "en")).map(([, verdict]) => verdict) } };
  }).sort((a, b) => byPair(a.candidate, b.candidate));
}

export function collectChunkReviews(chunks: readonly Chunk[], outputs: ReadonlyMap<string, QuestionReview[]>, partial: boolean) {
  const done = new Set<string>();
  const matches: ChunkMatch[] = [];
  const origins = new Map<ChunkMatch, { chunkId: string; questionId: string; match: ChunkMatch }>();
  const rejected: { chunkId: string; questionId: string; error: string; match: unknown }[] = [];
  let completedChunks = 0;
  for (const chunk of chunks) {
    const expected = new Set(chunk.questions);
    const rows = outputs.get(chunk.id) ?? [];
    for (const row of rows) {
      if (!expected.has(row.questionId) || done.has(row.questionId) || !Array.isArray(row.matches)) {
        throw new Error(`塊外・重複・不正な問: ${chunk.id}/${row.questionId}`);
      }
      done.add(row.questionId);
      for (const match of row.matches) {
        try {
          if (![match?.candidate?.a, match?.candidate?.b].includes(row.questionId)) throw new Error(`対象問を含まない判定: ${row.questionId}`);
          const canonical = canonicalMatch(match);
          matches.push(canonical);
          origins.set(canonical, { chunkId: chunk.id, questionId: row.questionId, match });
        } catch (error) {
          rejected.push({ chunkId: chunk.id, questionId: row.questionId, error: error instanceof Error ? error.message : String(error), match });
        }
      }
    }
    if (rows.length === expected.size) completedChunks++;
  }
  const total = chunks.reduce((sum, chunk) => sum + chunk.questions.length, 0);
  if (!partial && done.size !== total) throw new Error(`未完了 ${done.size}/${total}問、${completedChunks}/${chunks.length}塊`);
  return { matches, origins, rejected, done: done.size, total, completedChunks, totalChunks: chunks.length };
}

function samePositiveVerdicts(current: PairJudgment, reviewed: PairJudgment) {
  return (["A", "C"] as const).every(kind => current[kind].status === reviewed[kind].status) &&
    reviewed.B.every(v => v.status === "reject" || current.B.some(s => statementPair(s) === statementPair(v) && s.status === v.status && s.kind === v.kind));
}

/** Original base and P1 candidate rows are immutable, even for corrections. */
export function mergeChunkLedgers(ledgers: readonly [ReadonlyLedger, ReadonlyLedger, ReadonlyLedger], matches: readonly ChunkMatch[]) {
  const result = ledgers.map(ledger => ({ pairs: [...ledger.pairs], judgments: [...ledger.judgments] }));
  const owners = new Map<string, { ledger: Ledger; pair: CandidatePair; pairIndex: number; index: number }>();
  let combined: Ledger = { pairs: [], judgments: [] };
  for (const ledger of result) {
    combined = mergeCandidateLedgers(combined.pairs, combined.judgments, ledger.pairs, ledger.judgments);
    const pairs = new Map(ledger.pairs.map((pair, index) => [pairKey(pair.a, pair.b), { pair, pairIndex: index }]));
    ledger.judgments.forEach((j, index) => {
      const key = pairKey(j.a, j.b);
      owners.set(key, { ledger, ...pairs.get(key)!, index });
    });
  }
  let newPairs = 0;
  let correctedPairs = 0;
  const consolidated = consolidateMatches(matches);
  for (const { candidate, judgment, correction } of consolidated) {
    const key = pairKey(candidate.a, candidate.b);
    const owner = owners.get(key);
    const newCandidate = (): CandidatePair => ({ ...candidate,
      sources: [...new Set([...candidate.sources, "1問探索", itemSearchSource, chunkSource])].sort(),
      statements: judgment.B.filter(v => v.status !== "reject").map(v => [v.aKey, v.bKey]),
    });
    if (owner) {
      const current = owner.ledger.judgments[owner.index];
      if (JSON.stringify(owner.pair.inputHashes) !== JSON.stringify(candidate.inputHashes)) throw new Error(`既存候補との入力不一致: ${key}`);
      if (correction) {
        if (JSON.stringify(current) !== JSON.stringify(judgment)) {
          owner.ledger.judgments[owner.index] = judgment;
          correctedPairs++;
        }
      } else if (owner.pair.sources.includes(chunkSource)) {
        // A partial merge may already have published this new pair. Rebuild
        // its row from the cumulative output so later opposite-direction
        // reviews can strengthen it just as in a single full merge.
        const updated = newCandidate();
        owner.ledger.pairs[owner.pairIndex] = updated;
        if (JSON.stringify(current) !== JSON.stringify(judgment)) {
          owner.ledger.judgments[owner.index] = judgment;
          correctedPairs++;
        }
      } else if (!samePositiveVerdicts(current, judgment)) {
        throw new Error(`既存判定と異なります。訂正を指定してください: ${key}`);
      }
    } else {
      if (correction) throw new Error(`訂正対象の既存候補がありません: ${key}`);
      // Only positive B entries are nominated for a new candidate. The
      // judgment may contain additional checked (including rejected) entries.
      result[2].pairs.push(newCandidate());
      result[2].judgments.push(judgment);
      newPairs++;
    }
  }
  const extra = result[2];
  const generated = new Set(extra.pairs.filter(pair => pair.sources.includes(chunkSource)).map(pair => pairKey(pair.a, pair.b)));
  const byGeneration = (a: CandidatePair | PairJudgment, b: CandidatePair | PairJudgment) => {
    const left = generated.has(pairKey(a.a, a.b));
    const right = generated.has(pairKey(b.a, b.b));
    return Number(left) - Number(right) || (left ? byPair(a, b) : 0);
  };
  extra.pairs.sort(byGeneration);
  extra.judgments.sort(byGeneration);
  return { ledgers: result, newPairs, correctedPairs, reviewedPairs: consolidated.length };
}

type Change = { path: string; before?: string; after: string };

function renderLedger(previous: string | undefined, rows: readonly (CandidatePair | PairJudgment)[]) {
  if (previous === undefined) return jsonl(rows);
  const old = new Map(previous.split(/(?<=\n)/u).filter(line => line.trim()).map(line => {
    const row = JSON.parse(line) as CandidatePair | PairJudgment;
    return [pairKey(row.a, row.b), line];
  }));
  // Preserve the original text of every untouched ledger row (including
  // P1's formatting), and only replace changed judgments or append new rows.
  return rows.map(row => {
    const line = old.get(pairKey(row.a, row.b));
    if (line && JSON.stringify(JSON.parse(line)) === JSON.stringify(row)) return line.endsWith("\n") ? line : line + "\n";
    return json(row);
  }).join("");
}

// A merge may update several ledgers. Persist the validated changes before
// replacing any file, so an interrupted invocation can safely finish them.
async function publish(root: string, journal: string, changes: Change[]) {
  for (const change of changes) {
    const path = join(root, change.path);
    const current = await readOptional(path);
    if (current !== change.after && (current === undefined ? undefined : batchDigest(current)) !== change.before) {
      throw new Error(`合成中に台帳が変更されました: ${path}`);
    }
  }
  for (const change of changes) {
    const path = join(root, change.path);
    await mkdir(dirname(path), { recursive: true });
    if (await readOptional(path) !== change.after) await atomicWrite(path, change.after);
  }
  await unlink(journal);
}

export async function mergeExam(root: string, exam: string, partial = false) {
  if (!examPattern.test(exam)) throw new Error("区分ID不正");
  const bundle = join(root, "bundles5");
  const journal = join(bundle, "merge", `${exam}.pending.json`);
  const pending = await readOptional(journal);
  if (pending !== undefined) await publish(root, journal, JSON.parse(pending));
  const snapshot = await readCandidateSnapshot(exam, [join(root, "bundles2", "candidates")]);
  const plan = await readFile(join(bundle, "plan", `${exam}.txt`), "utf8");
  const chunks = parsePlan(plan);
  const window = snapshot.questions.filter(q => q.sitting.year >= snapshot.year - 4).map(q => q.id);
  if (formatPlan(planChunks(window)) !== formatPlan(chunks)) throw new Error(`計画が原文スナップショットと不一致: ${exam}`);
  const outputDir = join(bundle, "out", exam);
  const filenames = await readdir(outputDir).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  const outputs = new Map<string, QuestionReview[]>();
  for (const filename of filenames.filter(name => name.endsWith(".jsonl")).sort()) {
    const chunk = chunks.find(c => `${c.id}.jsonl` === filename);
    if (!chunk) throw new Error(`計画外の塊ファイル: ${filename}`);
    outputs.set(chunk.id, lines<QuestionReview>(await readFile(join(outputDir, filename), "utf8")));
  }
  const progress = collectChunkReviews(chunks, outputs, partial);
  const windowIds = new Set(window);
  for (const match of progress.matches) {
    if (!windowIds.has(match.candidate.a) || !windowIds.has(match.candidate.b)) throw new Error(`窓外の塊判定: ${JSON.stringify(match.candidate)}`);
  }
  const paths = [2, 3, 5].map(n => [`bundles${n}/candidates/${exam}.jsonl`, `bundles${n}/judge/${exam}.jsonl`] as const);
  const inputs = await Promise.all(paths.map(async ([c, j], i) => {
    const candidate = i < 2 ? await readFile(join(root, c), "utf8") : await readOptional(join(root, c));
    const judge = await readOptional(join(root, j));
    return { candidate, judge, pairs: lines<CandidatePair>(candidate ?? ""), judgments: lines<PairJudgment>(judge ?? "") };
  }));
  // Use the same full-ledger validation as build before writing. This also
  // detects contradictory truth corrections across different pairs.
  const corpus: GeneralCorpus = { exam, y: snapshot.year, dAll: snapshot.metadata.dAll, d5: snapshot.metadata.d5,
    inventory: snapshot.metadata.inventory, questions: snapshot.questions,
    rows: snapshot.records.map(r => ({ question: r.original, sitting: r.prepared.sitting })) };
  const originalJudgments = new Set(inputs.flatMap(ledger => ledger.judgments));
  let matches = progress.matches;
  const maxRetries = Math.min(matches.length, 1000);
  let merged: ReturnType<typeof mergeChunkLedgers>;
  let scored: ReturnType<typeof scoreJudgments>;
  for (let attempt = 0; ; attempt++) {
    merged = mergeChunkLedgers([inputs[0], inputs[1], inputs[2]], matches);
    try {
      scored = scoreJudgments(corpus, merged.ledgers.flatMap(l => l.pairs), merged.ledgers.flatMap(l => l.judgments), "chunk-merge");
      break;
    } catch (error) {
      if (!(error instanceof JudgmentValidationError) || attempt >= maxRetries) throw error;
      const culprit = error.judgments.find(row => !originalJudgments.has(row));
      if (!culprit) throw error;
      const key = pairKey(culprit.a, culprit.b);
      const remaining = matches.filter(match => pairKey(match.candidate.a, match.candidate.b) !== key);
      if (remaining.length === matches.length) throw error;
      // Both directions may have contributed to a consolidated pair. Roll back
      // the pair as a unit, restoring the original ledger row for a correction.
      for (const match of matches) {
        if (pairKey(match.candidate.a, match.candidate.b) === key) {
          progress.rejected.push({ ...progress.origins.get(match)!, error: error.message });
        }
      }
      matches = remaining;
    }
  }
  const changes: Change[] = [];
  for (const [i, ledger] of merged.ledgers.entries()) {
    const { candidate, judge } = inputs[i];
    for (const [path, before, after] of [[paths[i][0], candidate, renderLedger(candidate, ledger.pairs)], [paths[i][1], judge, renderLedger(judge, ledger.judgments)]] as const) {
      // Base and P1 candidate rows are immutable. Formatting of unchanged
      // rows is preserved when appending or replacing a chunk-generated row.
      if (before !== undefined && JSON.stringify(lines(before)) === JSON.stringify(lines(after))) continue;
      changes.push({ path, before: before === undefined ? undefined : batchDigest(before), after });
    }
  }
  if (changes.length) {
    await mkdir(dirname(journal), { recursive: true });
    await atomicWrite(journal, json(changes));
    await publish(root, journal, changes);
  }
  const rejectedPath = join(root, "rejected", `${exam}.jsonl`);
  await mkdir(dirname(rejectedPath), { recursive: true });
  await atomicWrite(rejectedPath, jsonl(progress.rejected));
  const { done, total, completedChunks, totalChunks } = progress;
  return { exam, done, total, completedChunks, totalChunks, rejected: progress.rejected.length, newPairs: merged.newPairs, correctedPairs: merged.correctedPairs,
    reviewedPairs: merged.reviewedPairs, bundle5Pairs: merged.ledgers[2].pairs.length, distribution: scored.boundaries.distribution };
}

async function main() {
  const { positionals: exams, values } = parseArgs({ allowPositionals: true, options: {
    root: { type: "string", default: defaultRoot }, partial: { type: "boolean", default: false },
  } });
  if (!exams.length || new Set(exams).size !== exams.length || exams.some(exam => !examPattern.test(exam))) {
    throw new Error("chunk-merge.ts <exam> [exam ...] [--root dir] [--partial]");
  }
  for (const exam of exams) console.log(JSON.stringify(await mergeExam(resolve(values.root), exam, values.partial)));
}

if (require.main === module) void main().catch(error => { console.error(error); process.exitCode = 1; });
