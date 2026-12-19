import { mkdir, readdir, rename, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { jsonl, readCandidateSnapshot, readOptional } from "./ledgers";
import { rankQuestionItems } from "./item-search";

export const defaultRoot = "/tmp/claude-0/s/127184671437/scratchpad/freq-v4";
export const examPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
export const chunkPattern = /^C\d{3,}$/u;
export const chunkSize = 80;
export type Chunk = { id: string; questions: string[] };

export function planChunks(ids: readonly string[]): Chunk[] {
  const ordered = [...ids].sort((a, b) => a.localeCompare(b, "en"));
  if (new Set(ordered).size !== ordered.length || ordered.some(id => !id || /\s/u.test(id))) throw new Error("問IDの重複・不正");
  const count = Math.ceil(ordered.length / chunkSize);
  // Balance the tail (e.g. 81 -> 41 + 40) while limiting each job to 80.
  return Array.from({ length: count }, (_, i) => ({ id: `C${String(i + 1).padStart(3, "0")}`,
    questions: ordered.slice(Math.floor(i * ordered.length / count), Math.floor((i + 1) * ordered.length / count)) }));
}

export function formatPlan(chunks: readonly Chunk[]) {
  return chunks.map(chunk => [chunk.id, ...chunk.questions].join("\t") + "\n").join("");
}

export function parsePlan(input: string): Chunk[] {
  const chunks = input.split(/\r?\n/u).filter(line => line.trim()).map(line => {
    const [id, ...questions] = line.trim().split(/\s+/u);
    return { id, questions };
  });
  const questions = chunks.flatMap(chunk => chunk.questions);
  if (new Set(chunks.map(chunk => chunk.id)).size !== chunks.length || new Set(questions).size !== questions.length ||
      chunks.some(chunk => !chunkPattern.test(chunk.id) || !chunk.questions.length || chunk.questions.length > chunkSize)) {
    throw new Error("塊計画に重複・不正なIDがあります");
  }
  return chunks;
}

export async function atomicWrite(path: string, contents: string) {
  const temporary = `${path}.${process.pid}.tmp`;
  await writeFile(temporary, contents);
  await rename(temporary, path);
}

async function stableWrite(path: string, contents: string) {
  const previous = await readOptional(path);
  if (previous === contents) return;
  if (previous !== undefined) throw new Error(`計画・順位表が変化しました: ${path}`);
  await atomicWrite(path, contents);
}

async function main() {
  const { positionals: [command, ...requested], values } = parseArgs({ allowPositionals: true, options: {
    root: { type: "string", default: defaultRoot },
  } });
  if (!["plan", "rank"].includes(command) || requested.some(exam => !examPattern.test(exam)) || new Set(requested).size !== requested.length) {
    throw new Error("chunk-plan.ts plan|rank [exam ...] [--root dir]");
  }
  const root = resolve(values.root);
  const source = join(root, "bundles2", "candidates");
  const bundle = join(root, "bundles5");
  const exams = requested.length ? requested : (await readdir(source)).filter(name => name.endsWith(".sources.jsonl"))
    .map(name => name.replace(/\.sources\.jsonl$/u, "")).sort();
  await mkdir(join(bundle, "plan"), { recursive: true });
  await mkdir(join(bundle, "rank"), { recursive: true });
  let totalQuestions = 0;
  let totalChunks = 0;
  for (const exam of exams) {
    const { records, questions, year } = await readCandidateSnapshot(exam, [source]);
    const chunks = planChunks(questions.filter(q => q.sitting.year >= year - 4).map(q => q.id));
    const plan = formatPlan(chunks);
    await stableWrite(join(bundle, "plan", `${exam}.txt`), plan);
    if (command === "rank") {
      const path = join(bundle, "rank", `${exam}.jsonl`);
      const previous = await readOptional(path);
      // Existing rank files were published atomically. Validate the ID set
      // before resuming an interrupted multi-exam invocation.
      if (previous !== undefined) {
        const ids = previous.split("\n").filter(Boolean).map(line => JSON.parse(line).questionId);
        if (plan !== formatPlan(planChunks(ids))) throw new Error(`順位表・計画の問ID不一致: ${exam}`);
      } else {
        const rows = rankQuestionItems(records, year, 10);
        if (plan !== formatPlan(planChunks(rows.map(row => row.questionId)))) throw new Error(`順位表・計画の問ID不一致: ${exam}`);
        await stableWrite(path, jsonl(rows));
      }
    }
    const count = chunks.reduce((sum, chunk) => sum + chunk.questions.length, 0);
    totalQuestions += count;
    totalChunks += chunks.length;
    console.log(`${exam}\t${count}\t${chunks.length}`);
  }
  console.log(`TOTAL\t${totalQuestions}\t${totalChunks}`);
}

if (require.main === module) void main().catch(error => { console.error(error); process.exitCode = 1; });
