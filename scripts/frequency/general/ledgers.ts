import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { batchDigest } from "../candidates";
import type { CandidatePair } from "./candidates";
import type { GeneralCorpus } from "./corpus";
import type { PairJudgment } from "./judgments";

export const json = (value: unknown) => JSON.stringify(value) + "\n";
export const lines = <T>(value: string): T[] => value.split(/\r?\n/u).filter(line => line.trim()).map(line => JSON.parse(line));
export const jsonl = (value: readonly unknown[]) => value.map(json).join("");
export const readOptional = (path: string) => readFile(path, "utf8").catch((error: NodeJS.ErrnoException) => {
  if (error.code !== "ENOENT") throw error;
  return undefined;
});

export function directoryList(value?: string) {
  if (value === undefined) return [];
  const parts = value.split(",").map(part => part.trim());
  if (parts.some(part => !part)) throw new Error("ディレクトリの指定が空です");
  const directories = parts.map(part => resolve(part));
  if (new Set(directories).size !== directories.length) throw new Error("ディレクトリが重複しています");
  return directories;
}

export function extraDirectories(candidates?: string, judges?: string) {
  const left = directoryList(candidates);
  const right = directoryList(judges);
  if (left.length !== right.length) throw new Error("--extra-candidates と --extra-judge のディレクトリ数が不一致");
  return left.map((candidateDir, i) => ({ candidateDir, judgeDir: right[i] }));
}

export async function readExtraLedger(exam: string, candidateDir: string, judgeDir: string) {
  const candidateFile = join(candidateDir, exam + ".jsonl");
  const judgeFile = join(judgeDir, exam + ".jsonl");
  const candidateInput = await readFile(candidateFile, "utf8");
  const pairs = lines<CandidatePair>(candidateInput);
  const judgeInput = pairs.length ? await readFile(judgeFile, "utf8") : await readOptional(judgeFile) ?? "";
  return { pairs, judgments: lines<PairJudgment>(judgeInput), judgeFile, candidateInput, judgeInput };
}

/** Verify the immutable source snapshot and every candidate ledger against its input hashes. */
export async function readCandidateSnapshot(exam: string, directories: readonly string[]) {
  const base = directories[0];
  const [metadataInput, sourceInput, ...candidateInputs] = await Promise.all([
    readFile(join(base, exam + ".json"), "utf8"),
    readFile(join(base, exam + ".sources.jsonl"), "utf8"),
    ...directories.map(dir => readFile(join(dir, exam + ".jsonl"), "utf8")),
  ]);
  const metadata = JSON.parse(metadataInput);
  const records = lines<{ prepared: GeneralCorpus["questions"][number]; original: GeneralCorpus["rows"][number]["question"] }>(sourceInput);
  const questions = records.map(row => row.prepared);
  const firstPairs = lines<CandidatePair>(candidateInputs[0]);
  const pairs = [...firstPairs, ...candidateInputs.slice(1).flatMap(input => lines<CandidatePair>(input))];
  const inventoryHashes = new Map<string, string>(metadata.inventory.map((row: GeneralCorpus["inventory"][number]) => [row.id, row.hash]));
  const questionHashes = new Map(questions.map(q => [q.id, q.hash]));
  if (metadata.exam !== exam || metadata.candidateHash !== batchDigest(candidateInputs[0]) ||
      metadata.pairs !== firstPairs.length || metadata.eligibleQuestions !== questions.length ||
      metadata.corpusHash !== batchDigest(json([metadata.y, metadata.inventory, questions])) ||
      records.some(({ prepared, original }) => original.id !== prepared.id ||
        batchDigest(JSON.stringify(original)) !== inventoryHashes.get(prepared.id)) ||
      pairs.some(pair => questionHashes.get(pair.a) !== pair.inputHashes[0] ||
        questionHashes.get(pair.b) !== pair.inputHashes[1])) throw new Error(`既存候補・原文の入力不一致: ${exam}`);
  return { records, questions, pairs, year: metadata.y as number, metadata };
}
