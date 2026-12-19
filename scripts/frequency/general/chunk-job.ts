import { access, mkdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { atomicWrite, chunkPattern, defaultRoot, examPattern, parsePlan } from "./chunk-plan";
import { collectChunkReviews, type QuestionReview } from "./chunk-merge";
import { lines, readOptional } from "./ledgers";

async function main() {
  const { positionals: [command, exam, selected, ...rest], values } = parseArgs({ allowPositionals: true,
    options: { root: { type: "string", default: defaultRoot } } });
  if (!["brief", "status"].includes(command) || !exam || !examPattern.test(exam) || rest.length ||
      (command === "brief" && !selected) || (selected && !chunkPattern.test(selected))) {
    throw new Error("chunk-job.ts brief <exam> <chunk> | status <exam> [chunk] [--root dir]");
  }
  const bundle = join(resolve(values.root), "bundles5");
  let chunks = parsePlan(await readFile(join(bundle, "plan", `${exam}.txt`), "utf8"));
  if (selected) {
    chunks = chunks.filter(chunk => chunk.id === selected);
    if (!chunks.length) throw new Error(`計画外の塊: ${exam}/${selected}`);
  }
  const outputDir = join(bundle, "out", exam);
  if (command === "brief") {
    await access(join(bundle, "rank", `${exam}.jsonl`));
    const jobDir = join(bundle, "jobs", exam);
    await mkdir(jobDir, { recursive: true });
    await mkdir(outputDir, { recursive: true });
    const idsFile = join(jobDir, `${selected}.ids`);
    const briefFile = join(jobDir, `${selected}.md`);
    const template = await readFile(join(bundle, "chunk-template.md"), "utf8");
    await atomicWrite(idsFile, chunks[0].questions.join("\n") + "\n");
    await atomicWrite(briefFile, template.replaceAll("{EXAM}", exam).replaceAll("{CHUNK}", selected).replaceAll("{IDS_FILE}", idsFile));
    console.log(briefFile);
    return;
  }
  let incomplete = false;
  for (const chunk of chunks) {
    const input = await readOptional(join(outputDir, `${chunk.id}.jsonl`));
    const rows = lines<QuestionReview>(input ?? "");
    const result = collectChunkReviews([chunk], new Map([[chunk.id, rows]]), true);
    console.log(`${exam}\t${chunk.id}\t${result.done}/${result.total}\trejected=${result.rejected.length}`);
    if (result.done !== result.total) incomplete = true;
  }
  if (incomplete) process.exitCode = 1;
}

if (require.main === module) void main().catch(error => { console.error(error); process.exitCode = 1; });
