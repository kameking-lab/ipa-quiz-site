import { readdir, readFile, mkdir, rename, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { batchDigest } from "../candidates";
import { pairKey } from "../stage-e";
import { jsonl, readCandidateSnapshot, readOptional } from "./ledgers";
import { rankItemCandidates } from "./item-search";

async function files(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const result: string[] = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await files(path));
    else if (entry.name.endsWith(".jsonl")) result.push(path);
  }
  return result.sort();
}

type Match = { weight?: number; status?: string; partnerId?: string; questionId?: string };
type AuditRow = { questionId?: string; astraMatches?: Match[] };
type CalibrationRow = { exam: string; gold: number; base: number; basePairs: number; questions: number; combinations: number; counts: number[]; hits: number[] };

async function main() {
  const root = resolve(process.argv[2]);
  const output = resolve(process.argv[3]);
  const settings = process.argv[4].split(",").map(Number);
  if (!settings.length || settings.some(n => !Number.isSafeInteger(n) || n < 1) ||
      settings.some((n, i) => i > 0 && n <= settings[i - 1])) throw new Error("探索件数は昇順の正の整数");
  const b2 = join(root, "bundles2");
  const b3 = join(root, "bundles3");
  const bases = [join(b2, "candidates"), join(b3, "candidates")];
  const bundles = (await readFile(join(b2, "queue.txt"), "utf8")).trim().split(/\s+/u);
  const exams = (await Promise.all(bundles.map(async b => (await readFile(join(b2, "briefs", b + ".exams"), "utf8")).trim().split(/\s+/u)))).flat();
  if (new Set(exams).size !== exams.length) throw new Error("区分重複");
  const ids = new Map<string, string>();
  for (const exam of exams) {
    const metadata = JSON.parse(await readFile(join(bases[0], exam + ".json"), "utf8"));
    for (const row of metadata.inventory) ids.set(row.id, exam);
  }
  const gold = new Map<string, Set<string>>();
  const outOfScope = new Set<string>();
  const inputFiles: string[] = [];
  const incomplete: string[] = [];
  const directories = [join(b2, "audit"), join(b2, "audit2"), join(b2, "audit-r2"), join(b2, "audit-r3"), join(root, "general", "audit"),
    ...(await readdir(root)).filter(name => /^audit\d*$/u.test(name)).map(name => join(root, name))];
  for (const dir of directories) for (const path of await files(dir)) {
    const input = await readFile(path, "utf8");
    let count = 0;
    const rows = input.split(/\r?\n/u);
    for (const [i, line] of rows.entries()) {
      if (!line.trim()) continue;
      let row: AuditRow;
      try { row = JSON.parse(line); } catch (error) {
        if (i === rows.length - 1) { incomplete.push(relative(root, path)); continue; }
        throw error;
      }
      if (!row?.questionId || !Array.isArray(row.astraMatches)) continue;
      for (const match of row.astraMatches) {
        if (match.weight !== 1 && match.weight !== 0.5 && match.status !== "confirmed") continue;
        const partner = match.partnerId ?? match.questionId;
        if (!partner) continue;
        count++;
        const key = pairKey(row.questionId, partner);
        const exam = ids.get(row.questionId) ?? ids.get(partner);
        if (!exam) { outOfScope.add(key); continue; }
        const set = gold.get(exam) ?? new Set<string>();
        set.add(key);
        gold.set(exam, set);
      }
    }
    if (count) inputFiles.push(`${relative(root, path)}\t${count}\t${batchDigest(input)}`);
  }
  await mkdir(output, { recursive: true });
  await writeFile(join(output, "audit-inputs.tsv"), "file\tpositive_records\tsha256\n" + inputFiles.join("\n") + "\n");
  const emit = process.argv.includes("--emit");
  const selectedExams = new Set(process.argv.slice(5).filter(arg => arg !== "--emit"));
  if (emit) await mkdir(join(output, "candidates"), { recursive: true });
  const rows: CalibrationRow[] = [];
  for (const [exam, positive] of [...gold].filter(([exam]) => !selectedExams.size || selectedExams.has(exam)).sort((a, b) => a[0].localeCompare(b[0], "en"))) {
    const snapshot = await readCandidateSnapshot(exam, bases);
    const base = new Set(snapshot.pairs.map(p => pairKey(p.a, p.b)));
    const baseHits = [...positive].filter(key => base.has(key)).length;
    const { ranked, combinations } = rankItemCandidates(snapshot.records, snapshot.year, snapshot.pairs, settings.at(-1)!);
    const counts = settings.map(() => 0);
    const hits = settings.map(() => baseHits);
    for (const entry of ranked) {
      const isGold = positive.has(pairKey(entry.pair.a, entry.pair.b));
      for (const [i, n] of settings.entries()) if (entry.rank <= n) {
        counts[i]++;
        if (isGold) hits[i]++;
      }
    }
    const row = { exam, gold: positive.size, base: baseHits, basePairs: base.size, questions: snapshot.questions.length, combinations, counts, hits };
    if (emit) {
      const path = join(output, "candidates", exam + ".jsonl");
      const pairs = ranked.map(entry => entry.pair).sort((a, b) => a.a.localeCompare(b.a, "en") || a.b.localeCompare(b.b, "en"));
      const content = jsonl(pairs);
      const previous = await readOptional(path);
      if (previous !== undefined && previous !== content) throw new Error(`追加候補が変化しました: ${path}`);
      if (previous === undefined) {
        const temporary = path + `.${process.pid}.tmp`;
        await writeFile(temporary, content);
        await rename(temporary, path);
      }
    }
    rows.push(row);
    console.log(JSON.stringify(row));
    await writeFile(join(output, "calibration-results.json"), JSON.stringify({ settings, rows, outOfScope: outOfScope.size, incomplete, inputFiles: inputFiles.length }, null, 2) + "\n");
  }
}

if (require.main === module) void main().catch(error => { console.error(error); process.exitCode = 1; });
