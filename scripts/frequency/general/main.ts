import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { batchDigest } from "../candidates";
import { loadPublicCorpus } from "../corpus";
import { pairKey } from "../stage-e";
import { discoverCandidates, type CandidatePair, type DiscoverOptions } from "./candidates";
import { discoverAdditionalCandidates } from "./additional";
import { discoverItemCandidates } from "./item-search";
import { directoryList, extraDirectories, json, jsonl, lines, readOptional, readCandidateSnapshot, readExtraLedger } from "./ledgers";
import { loadGeneralCorpus, type GeneralCorpus } from "./corpus";
import { mergeCandidateLedgers, scoreJudgments, type PairJudgment } from "./judgments";

const defaultScratch = "/tmp/claude-0/s/127184671437/scratchpad/freq-v4/general";
async function write(path: string, content: string) {
  const temporary = path + `.${process.pid}.tmp`;
  await writeFile(temporary, content);
  await rename(temporary, path);
}
async function ensureStable(path: string, content: string) {
  const previous = await readOptional(path);
  if (previous !== undefined && previous !== content) throw new Error(`候補または原文が変化しました。判定を再確認してください: ${path}`);
  if (previous === undefined) await write(path, content);
}
const corpusHash = (corpus: GeneralCorpus) => batchDigest(json([corpus.y, corpus.inventory, corpus.questions]));

type Manifest = { exam: string; source: string; revision: string; dataHash?: string; status: string; levels: number; ranking: boolean; frequentMode: boolean };
const recipeFiles = ["candidates.ts", "corpus.ts", "image-candidates.ts", "scoring.ts", "similarity.ts", "v2/corpus.ts",
  "v2/statements.ts", "v2/repeats.ts", "v2/levels.ts", "v2/revised-data.ts", "general/corpus.ts",
  "general/candidates.ts", "general/judgments.ts", "general/source-sentences.ts", "general/main.ts"];

async function main() {
  const { positionals: [command, ...exams], values } = parseArgs({ allowPositionals: true, options: {
    scratch: { type: "string", default: defaultScratch }, out: { type: "string" },
    "image-root": { type: "string" },
    "previous-manifest": { type: "string" },
    "top-k": { type: "string" }, "answer-group-max": { type: "string" },
    "additional-top-k": { type: "string" }, "item-search": { type: "string" }, "base-candidates": { type: "string" },
    "extra-candidates": { type: "string" }, "extra-judge": { type: "string" },
  } });
  if (!["discover", "build"].includes(command) || !exams.length || new Set(exams).size !== exams.length ||
      exams.some(exam => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(exam) || exam === "manifest")) {
    throw new Error("使い方: main.ts discover|build <exam> [<exam> ...] [--scratch dir] [--out dir] [--image-root dir] [--previous-manifest file] [--top-k n] [--answer-group-max n] [--additional-top-k n --base-candidates dir] [--item-search n --base-candidates dir[,dir...]] [--extra-candidates dir[,dir...] --extra-judge dir[,dir...]]");
  }
  const positiveInteger = (name: "top-k" | "answer-group-max" | "additional-top-k" | "item-search") => {
    const value = values[name];
    if (value === undefined) return undefined;
    const number = Number(value);
    if (command !== "discover" || !/^\d+$/u.test(value) || !Number.isSafeInteger(number) || number < 1) {
      throw new Error(`--${name}: discover に正の整数を指定してください`);
    }
    return number;
  };
  const options: DiscoverOptions = { topK: positiveInteger("top-k"), answerGroupMax: positiveInteger("answer-group-max") };
  const additionalTopK = positiveInteger("additional-top-k");
  const itemSearch = positiveInteger("item-search");
  const bases = directoryList(values["base-candidates"]);
  if (Boolean(additionalTopK || itemSearch) !== Boolean(bases.length) ||
      (additionalTopK && itemSearch) || (additionalTopK && bases.length !== 1) ||
      ((additionalTopK || itemSearch) && (options.topK !== undefined || options.answerGroupMax !== undefined))) {
    throw new Error("--additional-top-k または --item-search と --base-candidates を一緒に指定してください（通常の探索設定とは併用不可）");
  }
  const extras = extraDirectories(values["extra-candidates"], values["extra-judge"]);
  if (extras.length && command !== "build") throw new Error("追加判定台帳は build で指定してください");
  const scratch = resolve(values.scratch);
  const out = resolve(values.out ?? join(scratch, "out"));
  const candidateDir = join(scratch, "candidates");
  const judgeDir = join(scratch, "judge");
  const dataDir = join(out, "data");
  const auditDir = join(out, "audit");
  if (additionalTopK !== undefined || itemSearch !== undefined) {
    if (bases.includes(candidateDir)) throw new Error("追加候補は別のディレクトリに保存してください");
    await mkdir(candidateDir, { recursive: true });
    for (const exam of exams) {
      const { records, questions, pairs, year } = await readCandidateSnapshot(exam, bases);
      const found = itemSearch !== undefined ? discoverItemCandidates(records, year, pairs, itemSearch) :
        { pairs: discoverAdditionalCandidates(questions, year, pairs, additionalTopK!), combinations: 0 };
      await ensureStable(join(candidateDir, exam + ".jsonl"), jsonl(found.pairs));
      console.log(`${exam}\t${questions.length}\t${pairs.length}\t${found.pairs.length}${itemSearch === undefined ? "" : `\t${found.combinations}`}`);
    }
    return;
  }
  const corpus = await loadPublicCorpus();
  if (command === "discover") {
    await mkdir(candidateDir, { recursive: true });
    await mkdir(judgeDir, { recursive: true });
    for (const exam of exams) {
      const current = await loadGeneralCorpus(exam, corpus);
      const found = await discoverCandidates(current, resolve(values["image-root"] ?? process.cwd()), options);
      const metadata = { exam, y: current.y, dAll: current.dAll, d5: current.d5, corpusHash: corpusHash(current),
        publicQuestions: current.inventory.length, eligibleQuestions: current.questions.length, pairs: found.pairs.length,
        ...(options.topK !== undefined || options.answerGroupMax !== undefined ? { discoveryOptions: options } : {}),
        figures: found.figures, candidateHash: batchDigest(jsonl(found.pairs)), inventory: current.inventory };
      await ensureStable(join(candidateDir, exam + ".json"), json(metadata));
      await ensureStable(join(candidateDir, exam + ".jsonl"), jsonl(found.pairs));
      // Raw original content, all choices, answers and explanations are
      // available alongside the prepared fields, linked by the input hash.
      await ensureStable(join(candidateDir, exam + ".sources.jsonl"), jsonl(current.rows.map((row, i) => ({
        prepared: current.questions[i], original: row.question,
      }))));
      console.log(`${exam}: 公開${metadata.publicQuestions}問 / 実施回確定${metadata.eligibleQuestions}問 / 窓内${metadata.d5}年度 / ${metadata.pairs}組`);
    }
    return;
  }
  const previousPath = join(dataDir, "manifest.json");
  const currentManifest = JSON.parse(await readOptional(previousPath) ?? "[]") as Manifest[];
  const previous = JSON.parse(values["previous-manifest"] ? await readFile(values["previous-manifest"], "utf8") : json(currentManifest)) as Manifest[];
  const manifest = new Map(currentManifest.map(row => [row.exam, row]));
  const boundaries = JSON.parse(await readOptional(join(auditDir, "boundaries.json")) ?? "{}") as Record<string, unknown>;
  const oldRevision = await readOptional(join(auditDir, "revision.txt"));
  const inputs = new Map<string, string>();
  const outputs = new Map<string, string>();
  let section = inputs;
  for (const line of (oldRevision ?? "").split("\n")) {
    if (line.startsWith("# 出力")) section = outputs;
    const match = /^([a-f0-9]{64})  (.+)$/u.exec(line);
    if (match) section.set(match[2], match[1]);
  }
  const files = new Map<string, string>();
  const recipe = await Promise.all([...recipeFiles, ...(extras.length ? ["general/additional.ts", "general/item-search.ts", "general/combinations.ts", "general/ledgers.ts"] : [])].map(async name => {
    const path = join("scripts/frequency", name);
    return [path, batchDigest(await readFile(path, "utf8"))] as const;
  }));
  for (const exam of exams) {
    const current = await loadGeneralCorpus(exam, corpus);
    const candidateFile = join(candidateDir, exam + ".jsonl");
    const judgeFile = join(judgeDir, exam + ".jsonl");
    const metadataFile = join(candidateDir, exam + ".json");
    const [candidateInput, judgeInput, metadataInput] = await Promise.all([candidateFile, judgeFile, metadataFile].map(path => readFile(path, "utf8")));
    const metadata = JSON.parse(metadataInput);
    if (metadata.exam !== exam || metadata.corpusHash !== corpusHash(current) || metadata.candidateHash !== batchDigest(candidateInput)) {
      throw new Error(`候補の入力が現行コーパスと一致しません: ${exam}`);
    }
    let pairs = lines<CandidatePair>(candidateInput);
    if (metadata.pairs !== pairs.length) throw new Error(`候補件数不一致: ${exam}`);
    const used = [[`corpus:${exam}`, corpusHash(current)], [`candidates/${exam}.json`, batchDigest(metadataInput)],
      [`candidates/${exam}.jsonl`, batchDigest(candidateInput)], [`judge/${exam}.jsonl`, batchDigest(judgeInput)]];
    let judgments = lines<PairJudgment>(judgeInput);
    const extraSources = new Map<string, string>();
    // Validate each ledger independently before scoring their union.
    for (const key of inputs.keys()) {
      if (/^extra-(?:candidates|judge)(?:\/\d+)?\//u.test(key) && key.endsWith(`/${exam}.jsonl`)) inputs.delete(key);
    }
    for (const [i, { candidateDir: extraCandidateDir, judgeDir: extraJudgeDir }] of extras.entries()) {
      const extra = await readExtraLedger(exam, extraCandidateDir, extraJudgeDir);
      ({ pairs, judgments } = mergeCandidateLedgers(pairs, judgments, extra.pairs, extra.judgments));
      for (const pair of extra.pairs) extraSources.set(pairKey(pair.a, pair.b), extra.judgeFile);
      const suffix = extras.length === 1 ? "" : `/${i + 1}`;
      used.push([`extra-candidates${suffix}/${exam}.jsonl`, batchDigest(extra.candidateInput)],
        [`extra-judge${suffix}/${exam}.jsonl`, batchDigest(extra.judgeInput)]);
    }
    if (!extras.length) {
      for (const name of ["additional", "item-search", "combinations", "ledgers"]) inputs.delete(`recipe:${exam}:scripts/frequency/general/${name}.ts`);
    }
    const result = scoreJudgments(current, pairs, judgments, judgeFile);
    if (extraSources.size) {
      for (const row of result.audit) {
        for (const match of [...row.confirmed, ...row.uncertain]) {
          match.source = extraSources.get(pairKey(row.questionId, match.partnerId)) ?? match.source;
        }
      }
    }
    if (result.data.d5 !== current.d5) throw new Error(`収録年度数が不一致: ${exam}`);
    for (const [path, hash] of recipe) inputs.set(`recipe:${exam}:${path}`, hash);
    for (const [path, hash] of used) inputs.set(path, hash);
    let revision = batchDigest(json([...recipe, ...used]));
    const prior = previous.find(entry => entry.exam === exam);
    if (prior && prior.dataHash === batchDigest(json({ ...result.data, revision: prior.revision }))) revision = prior.revision;
    const data = json({ ...result.data, revision });
    const dataHash = batchDigest(data);
    const previousEntry = prior?.revision === revision && prior.dataHash === dataHash ? prior : undefined;
    manifest.set(exam, previousEntry ?? { exam, source: "questions", revision, dataHash,
      status: result.data.k ? "pending" : "insufficient", levels: result.data.k,
      ranking: result.data.k > 0 && result.topicNames.size > 0, frequentMode: result.data.k > 0 });
    const excluded = current.inventory.length - current.questions.length;
    boundaries[exam] = { ...result.boundaries, publicQuestions: current.inventory.length,
      excluded, unlevelledPublic: result.boundaries.unlevelled + excluded, pairs: pairs.length, rejudge: result.counts };
    files.set(`data/${exam}.json`, data);
    files.set(`audit/${exam}.jsonl`, jsonl(result.audit));
    console.log(exam, JSON.stringify(boundaries[exam]));
  }
  files.set("data/manifest.json", json([...manifest.values()].sort((a, b) => a.exam.localeCompare(b.exam, "en"))));
  files.set("audit/boundaries.json", JSON.stringify(Object.fromEntries(Object.entries(boundaries).sort(([a], [b]) => a.localeCompare(b, "en"))), null, 2) + "\n");
  for (const [path, contents] of files) outputs.set(path, batchDigest(contents));
  const hashes = (map: Map<string, string>) => [...map].sort(([a], [b]) => a.localeCompare(b, "en")).map(([name, hash]) => `${hash}  ${name}`);
  files.set("audit/revision.txt", ["# 入力", ...hashes(inputs), "# 出力 (data/ は画面用、audit/ は検品用)", ...hashes(outputs), ""].join("\n"));
  await mkdir(dataDir, { recursive: true });
  await mkdir(auditDir, { recursive: true });
  // Validate all selected exams before replacing any outputs; publish manifest last.
  for (const [path, contents] of files) if (path !== "data/manifest.json") await write(join(out, path), contents);
  await write(previousPath, files.get("data/manifest.json")!);
}

if (require.main === module) void main().catch(error => { console.error(error); process.exitCode = 1; });
