// Keep verified dates for unchanged records and date changed records from their source history.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";
import { getQuestionCorpus } from "@/lib/questions/corpus-files";
import { getRecordedLastUpdatedISO } from "@/lib/questions/last-updated";
import { contentDay, paperHash, questionContentHash, questionPapers, type ContentDates } from "@/lib/seo/question-content-date";
import snapshot from "@/lib/seo/question-content-dates.json";

const output = "lib/seo/question-content-dates.json";
const previous = snapshot as ContentDates;
const corpus = getQuestionCorpus();
const papers = questionPapers(corpus.staticCodes().flatMap(exam => corpus.staticExam(exam)));
const manifest: ContentDates = {};
const pending = new Set<string>();
const refresh = new Map<string, { hash: string; hashes: string[]; previousPositions: Map<string | null, number> }>();
for (const [key, paper] of papers) {
  const hash = paperHash(paper);
  const stored = previous[key];
  // Each fingerprint includes the ID. Keep it even for verified papers so
  // an edit or insertion cannot invalidate the dates of the other records.
  const hashes = paper.map(questionContentHash);
  if (stored?.hash === hash) {
    const { dates, added } = stored;
    manifest[key] = { hash, dates, ...(added === undefined ? {} : { added }), recordHashes: hashes };
    continue;
  }
  const previousPositions = new Map(stored?.recordHashes?.map((fingerprint, i) => [fingerprint, i]));
  paper.forEach((q, i) => {
    if (!previousPositions.has(hashes[i])) pending.add(q.id);
  });
  refresh.set(key, { hash, hashes, previousPositions });
}
const sourceDates = new Map<string, string>();
const addedDates = new Map<string, string>();
const dirtyIds = new Set<string>();
function git(...args: string[]) {
  return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], maxBuffer: 64 * 1024 * 1024 });
}
function sourceRecord(node: ts.ObjectLiteralExpression, ast: ts.SourceFile) {
  for (const property of node.properties) {
    if (ts.isPropertyAssignment(property) && property.name.getText(ast).replace(/["']/g, "") === "id" &&
        ts.isStringLiteralLike(property.initializer)) {
      return { id: property.initializer.text, idLine: ast.getLineAndCharacterOfPosition(property.initializer.getStart(ast)).line + 1 };
    }
  }
  // Some corrections are stored as { "question-id": { explanation: ... } }.
  const parent = node.parent;
  return ts.isPropertyAssignment(parent) && ts.isStringLiteralLike(parent.name) ? { id: parent.name.text, idLine: undefined } : undefined;
}

function sourceRanges(file: string, source: string) {
  if (!Array.from(source.matchAll(/["']([\p{L}\p{N}_-]+)["']/gu), match => match[1]).some(id => pending.has(id))) return [];
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, file.endsWith(".json") ? ts.ScriptKind.JSON : ts.ScriptKind.TS);
  const ranges: { id: string; idLine?: number; start: number; end: number; node: ts.ObjectLiteralExpression }[] = [];
  function visit(node: ts.Node) {
    if (ts.isObjectLiteralExpression(node)) {
      const record = sourceRecord(node, ast);
      if (record && pending.has(record.id)) {
        ranges.push({ ...record, start: ast.getLineAndCharacterOfPosition(node.getStart(ast)).line + 1,
          end: ast.getLineAndCharacterOfPosition(node.end).line + 1, node });
        return;
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  return ranges;
}

function readSourceDates() {
  // A shallow boundary looks like a commit adding the entire tree. Never use it as a date.
  const shallow = git("rev-parse", "--is-shallow-repository").trim() === "true";
  const boundaries = shallow ? new Set(readFileSync(git("rev-parse", "--git-path", "shallow").trim(), "utf8").trim().split("\n")) : new Set<string>();
  const history = git("log", "--first-parent", "--diff-merges=first-parent", "--no-renames", "--format=@%H %cs", "--name-only", "--", "data/questions");
  const revisions = new Map<string, string[]>();
  let commit = "", day = "";
  for (const line of history.split("\n")) {
    if (line.startsWith("@")) [commit, day] = line.slice(1).split(" ");
    else if (/\.(json|ts)$/.test(line)) {
      const dates = revisions.get(line) ?? [];
      dates.push(boundaries.has(commit) ? "" : day);
      revisions.set(line, dates);
    }
  }
  const tracked = new Set(git("ls-tree", "-r", "--name-only", "HEAD", "--", "data/questions").trim().split("\n"));
  const dirty = new Set([
    ...git("diff", "--name-only", "--no-renames", "HEAD", "--", "data/questions").trim().split("\n"),
    ...git("ls-files", "--others", "--exclude-standard", "--", "data/questions").trim().split("\n"),
  ].filter(file => /\.(json|ts)$/.test(file)));
  for (const file of new Set([...tracked, ...dirty])) {
    if (!/\.(json|ts)$/.test(file)) continue;
    const days = revisions.get(file);
    if (!days?.some(Boolean) && !dirty.has(file)) continue;
    // Match record locations to the same revision used by blame.
    const workingSource = existsSync(file) ? readFileSync(file, "utf8") : "";
    const source = dirty.has(file) ? (tracked.has(file) ? git("show", `HEAD:${file}`) : "") : workingSource;
    const ranges = sourceRanges(file, source);
    if (dirty.has(file)) {
      // Compare each object or correction by ID, including objects added to or removed from the file.
      const working = new Map(sourceRanges(file, workingSource).map(({ id, node }) => [id, node.getText()]));
      for (const { id, node } of ranges) {
        if (working.get(id) !== node.getText()) dirtyIds.add(id);
        working.delete(id);
      }
      for (const id of working.keys()) dirtyIds.add(id);
    }
    if (!ranges.length || !days?.some(Boolean)) continue;
    const oneDate = new Set(days).size === 1;
    const lineDates: string[] = [];
    if (!oneDate) {
      const blame = git("blame", "-w", "--incremental", "--date=short", "HEAD", "--", file);
      const commits = new Map<string, string>();
      for (const group of blame.split(/(?=^[\da-f]{40} \d+ \d+ \d+$)/m)) {
        const header = /^([\da-f]{40}) \d+ (\d+) (\d+)/.exec(group);
        if (!header || boundaries.has(header[1])) continue;
        const time = /^committer-time (\d+)/m.exec(group);
        if (time) {
          const zone = /^committer-tz ([+-])(\d{2})(\d{2})/m.exec(group);
          const minutes = zone ? (Number(zone[2]) * 60 + Number(zone[3])) * (zone[1] === "-" ? -1 : 1) : 0;
          const localDay = new Date((Number(time[1]) + minutes * 60) * 1000).toISOString().slice(0, 10);
          commits.set(header[1], localDay);
        }
        const date = commits.get(header[1]);
        if (date) for (let i = Number(header[2]); i < Number(header[2]) + Number(header[3]); i++) lineDates[i] = date;
      }
    }
    for (const { id, idLine, start, end } of ranges) {
      const date = oneDate ? days[0] : lineDates.slice(start, end + 1).reduce((a, b) => a > b ? a : b, "");
      const added = idLine && (oneDate ? days[0] : lineDates[idLine]);
      if (added && (!addedDates.has(id) || added < addedDates.get(id)!)) addedDates.set(id, added);
      if (date > (sourceDates.get(id) ?? "")) sourceDates.set(id, date);
    }
  }
}
if (pending.size && existsSync(".git")) readSourceDates();
function packDays(days: (string | null)[]) {
  const first = days[0];
  return first && days.every(date => date === first) ? first : days;
}
let unresolved = 0;
for (const [key, { hash, hashes, previousPositions }] of refresh) {
  const paper = papers.get(key)!;
  const stored = previous[key];
  const needsDate: string[] = [];
  const records = paper.map((q, i) => {
    const fingerprint = hashes[i];
    const index = previousPositions.get(fingerprint);
    const added = contentDay(stored?.added, index) ?? addedDates.get(q.id) ?? null;
    if (index !== undefined) {
      return { fingerprint, modified: contentDay(stored?.dates, index) ?? null, added };
    }
    const source = sourceDates.get(q.id);
    const recorded = getRecordedLastUpdatedISO(q)?.slice(0, 10);
    // Only known working-tree changes invalidate a recorded date.
    if (dirtyIds.has(q.id)) {
      needsDate.push(q.id);
      return { fingerprint: null, modified: null, added };
    }
    const modified = [source, recorded].filter(Boolean).sort().at(-1) ?? null;
    return { fingerprint, modified, added };
  });
  const added = records.map(record => record.added);
  const dates = {
    dates: packDays(records.map(record => record.modified)),
    ...(added.some(Boolean) ? { added: packDays(added) } : {}),
    recordHashes: records.map(record => record.fingerprint),
  };
  manifest[key] = needsDate.length
    ? { ...dates, pending: needsDate }
    : { hash, ...dates };
  unresolved += needsDate.length;
}
// One entry per paper keeps review diffs local when a question is corrected.
const lines = Object.keys(manifest).sort().map(key => `  ${JSON.stringify(key)}: ${JSON.stringify(manifest[key])}`);
writeFileSync(output, "{\n" + lines.join(",\n") + "\n}\n");
console.log(`Verified ${papers.size} papers; checked source dates for ${pending.size} records (${unresolved} pending).`);
