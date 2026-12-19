import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { mkdir, readdir, rename, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import { loadRevisedLegacyCorpus } from "../corpus";
import { revisedLegacyExams } from "../revised-exams";
import { pilotExams, safetyExam, loadPilot } from "./corpus";
import { loadPublicCorpus } from "../corpus";
import { buildRevisedData, type JudgeDecision, type RejudgeDecision } from "./revised-data";
import { legacySource, reviewedSource } from "./revised-sources";
import { correctRejudgeDecisions } from "./rejudge-corrections";

const sha256 = (bytes: Buffer | string) => createHash("sha256").update(bytes).digest("hex");
const defaultScratch = "/tmp/claude-0/s/127184671437/scratchpad";
const serialize = (value: unknown) => JSON.stringify(value) + "\n";
const round3Exams = ["rodo-anzen-consultant", "kenchikushi1", "kenchikushi2", "mokuzo-kenchikushi",
  "jidosha-2-diesel", "jidosha-electrical"];
const supplementedExams = new Set(["jidosha-2-chassis", "jidosha-3-motorcycle", "jidosha-electrical"]);
const round5Exams = new Set(["rodo-anzen-consultant", "kenchikushi2", "mokuzo-kenchikushi"]);

async function main() {
  const { values } = parseArgs({ options: {
    scratch: { type: "string", default: defaultScratch },
    "audit-out": { type: "string" },
    "data-out": { type: "string", default: "data/frequency" },
    "legacy-data": { type: "string" },
    "rejudge-exam": { type: "string", multiple: true },
  } });
  const scratch = resolve(values.scratch);
  const auditDir = resolve(values["audit-out"] ?? join(scratch, "freq-v4"));
  const dataDir = resolve(values["data-out"]);
  const legacyDir = resolve(values["legacy-data"] ?? join(scratch, "freq-v4", "legacy"));
  const codeDir = join("scripts", "frequency");
  const recipe = new Map<string, string>();
  for (const dir of [codeDir, join(codeDir, "v2")]) {
    for (const file of (await readdir(dir)).filter(file => file.endsWith(".ts")).sort()) {
      const path = join(dir, file);
      recipe.set(path, sha256(readFileSync(path)));
    }
  }
  const allOutputs = new Map<string, string>();
  const inputs = new Map<string, string>(recipe);
  const exams = [...pilotExams, ...revisedLegacyExams];
  const rejudgeExams = new Set([...round3Exams, "ap", ...round5Exams, ...(values["rejudge-exam"] ?? [])]);
  for (const exam of rejudgeExams) {
    if (!exams.some(known => known === exam)) throw new Error(`rejudgeの対象資格が不明: ${exam}`);
  }
  const previousManifestPath = join(scratch, "freq-v4", "round7", "data", "manifest.json");
  const previousManifest = readFileSync(previousManifestPath);
  const previous = new Map<string, { revision: string; dataHash: string }>(
    (JSON.parse(previousManifest.toString("utf8")) as { exam: string; revision: string; dataHash: string }[])
      .map(row => [row.exam, row]));
  inputs.set(previousManifestPath, sha256(previousManifest));
  const boundaries = {};
  const manifest = [];
  const corpus = await loadRevisedLegacyCorpus();
  const publicCorpus = await loadPublicCorpus();
  for (const exam of exams) {
    const used = new Map<string, string>();
    function read(file: string) {
      const bytes = readFileSync(file);
      used.set(file, sha256(bytes));
      return bytes.toString("utf8");
    }
    const readers = {
      json: <T>(file: string): T => JSON.parse(read(file)),
      optional: <T>(file: string): T | undefined => existsSync(file) ? JSON.parse(read(file)) : undefined,
      lines: <T>(file: string): T[] => read(file).split(/\r?\n/u).filter(line => line.trim()).map(line => JSON.parse(line)),
      record: (file: string) => { used.set(file, sha256(readFileSync(file))); },
    };
    const source = exam === "ap" || exam === "kikai-hozen3" || exam === "kikai-hozen-denki3" ?
      await legacySource(exam, scratch, legacyDir, readers, corpus) : await reviewedSource(exam, scratch, readers,
        supplementedExams.has(exam) ? await loadPilot(exam, publicCorpus) : undefined);
    const judgeFile = join(scratch, "freq-v4", "judge", exam + ".jsonl");
    const rejudgeFile = join(scratch, "freq-v4", exam === "kenchikushi1" ? "rejudge4" : round5Exams.has(exam) ? "rejudge2" : "rejudge", exam + ".jsonl");
    const decisions = rejudgeExams.has(exam) ? {
      rejudge: source.collector.replaceWithRejudge(correctRejudgeDecisions(exam, readers.lines<RejudgeDecision>(rejudgeFile)), rejudgeFile,
        source.truth, source.statementTexts),
    } : {
      judge: source.collector.mergeJudge(readers.lines<JudgeDecision>(judgeFile), judgeFile,
        source.truth, source.statementTexts),
    };
    if (source.addedIds.size) {
      const addedFile = join(scratch, "freq-v4", "judge-y", exam + ".jsonl");
      const added = readers.lines<JudgeDecision>(addedFile);
      if (added.some(row => !source.addedIds.has(row.a) && !source.addedIds.has(row.b))) {
        throw new Error(`年度補充以外の判定: ${exam}`);
      }
      Object.assign(decisions, { judgeY: source.collector.mergeJudge(added, addedFile, source.truth, source.statementTexts) });
    }
    used.set(`corpus:${exam}`, sha256(serialize(source.questions)));
    for (const [file, hash] of used) inputs.set(file, hash);
    let revision = sha256(serialize([...recipe, ...used].map(([path, hash]) => [
      path.startsWith(scratch + "/") ? relative(scratch, path) : path, hash,
    ]).sort(([a], [b]) => a.localeCompare(b, "en"))));
    const result = buildRevisedData(source.questions, source.y, source.dAll, source.collector.byQuestion(), source.topicNames,
      source.truth, source.combinations);
    // Keep the previous revision when the freshly generated document matches
    // the archived data hash, including the previous revision itself.
    const prior = previous.get(exam);
    if (prior &&
        sha256(serialize({ ...result.data, revision: prior.revision })) === prior.dataHash) {
      revision = prior.revision;
    }
    const data = serialize({ ...result.data, revision });
    allOutputs.set(`data/${exam}.json`, data);
    allOutputs.set(`audit/${exam}.jsonl`, result.audit.map(serialize).join(""));
    Object.assign(boundaries, { [exam]: { ...result.boundaries, preciseSourceRecords: source.precisionCount, ...decisions } });
    manifest.push({
      exam, source: exam === safetyExam ? "exam-library" : "questions", revision,
      status: result.data.k ? "pending" : "insufficient", levels: result.data.k,
      ranking: result.data.k > 0 && source.topicNames.size > 0, frequentMode: result.data.k > 0,
      dataHash: sha256(data),
    });
    console.log(exam, result.boundaries.total, result.boundaries.distribution.map(row => row.count).join("/"),
      result.boundaries.zeroPercent, result.boundaries.uncertainMatches,
      decisions.rejudge ? ["rejudge", decisions.rejudge.confirmed, decisions.rejudge.ambiguous, decisions.rejudge.reject].join(" ") :
        ["judge", decisions.judge!.confirmed, decisions.judge!.ambiguous, decisions.judge!.redundant, decisions.judge!.conflictCount].join(" "));
  }
  allOutputs.set("data/manifest.json", serialize(manifest));
  allOutputs.set("audit/boundaries.json", JSON.stringify(boundaries, null, 2) + "\n");
  const lines = (hashes: ReadonlyMap<string, string>) =>
    [...hashes].sort(([a], [b]) => a.localeCompare(b, "en")).map(([name, hash]) => `${hash}  ${name}`);
  const outputs = new Map([...allOutputs].map(([name, contents]) => [name, sha256(contents)]));
  allOutputs.set("audit/revision.txt", [
    "# 入力 (corpus:<exam> は読み込んだ問題のJSON)", ...lines(inputs),
    "# 出力 (data/ は画面用、audit/ は検品用)", ...lines(outputs), "",
  ].join("\n"));
  await mkdir(auditDir, { recursive: true });
  await mkdir(dataDir, { recursive: true });
  for (const [file, contents] of allOutputs) {
    const name = file.slice(file.indexOf("/") + 1);
    const target = join(file.startsWith("audit/") ? auditDir : dataDir, name);
    const temporary = target + `.${process.pid}.tmp`;
    await writeFile(temporary, contents);
    await rename(temporary, target);
  }
}

if (require.main === module) void main().catch(error => { console.error(error); process.exitCode = 1; });
