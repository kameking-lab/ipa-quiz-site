// Reuse dates only for identical resolved records (including corrections). Bootstrap
// changed records from the commits that last changed their source object or patch.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";
import { getQuestionCorpus } from "@/lib/questions/corpus-files";
import { getRecordedLastUpdatedISO } from "@/lib/questions/last-updated";
import { paperHash, questionPapers, type ContentDates } from "@/lib/seo/question-content-date";
import snapshot from "@/lib/seo/question-content-dates.json";

const output = "lib/seo/question-content-dates.json";
const previous = snapshot as ContentDates;
const corpus = getQuestionCorpus();
const papers = questionPapers(corpus.staticCodes().flatMap(exam => corpus.staticExam(exam)));
const manifest: ContentDates = {};
const pending = new Set<string>();
for (const [key, paper] of papers) {
  const hash = paperHash(paper);
  if (previous[key]?.hash === hash) manifest[key] = previous[key];
  else {
    for (const q of paper) pending.add(q.id);
    manifest[key] = { hash, dates: [] };
  }
}
const sourceDates = new Map<string, string>();
const addedDates = new Map<string, string>();
function git(...args: string[]) {
  return execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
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
  const dirty = new Set(git("diff", "--name-only", "HEAD", "--", "data/questions").trim().split("\n"));
  for (const file of git("ls-files", "data/questions").trim().split("\n")) {
    const days = revisions.get(file);
    if (!days?.some(Boolean) || !existsSync(file)) continue;
    const source = readFileSync(file, "utf8");
    if (!Array.from(source.matchAll(/["']([\p{L}\p{N}_-]+)["']/gu), match => match[1]).some(id => pending.has(id))) continue;
    const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, file.endsWith(".json") ? ts.ScriptKind.JSON : ts.ScriptKind.TS);
    const ranges: { id: string; idLine?: number; start: number; end: number }[] = [];
    function visit(node: ts.Node) {
      if (ts.isObjectLiteralExpression(node)) {
        const record = sourceRecord(node, ast);
        if (record && pending.has(record.id)) {
          ranges.push({ ...record, start: ast.getLineAndCharacterOfPosition(node.getStart(ast)).line + 1, end: ast.getLineAndCharacterOfPosition(node.end).line + 1 });
          return;
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(ast);
    if (!ranges.length) continue;
    const modified = dirty.has(file);
    const oneDate = !modified && new Set(days).size === 1;
    const lineDates: string[] = [];
    if (!oneDate) {
      const revision = modified ? [] : ["HEAD"];
      const blame = git("blame", "-w", "--incremental", "--date=short", ...revision, "--", file);
      const commits = new Map<string, string>();
      for (const group of blame.split(/(?=^[\da-f]{40} \d+ \d+ \d+$)/m)) {
        const header = /^([\da-f]{40}) \d+ (\d+) (\d+)/.exec(group);
        // Uncommitted lines have an all-zero revision and a synthetic timestamp.
        if (!header || /^0+$/.test(header[1]) || boundaries.has(header[1])) continue;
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
for (const [key, paper] of papers) {
  if (previous[key] === manifest[key]) continue;
  const days = paper.map(q => {
    const recorded = getRecordedLastUpdatedISO(q)?.slice(0, 10);
    return [sourceDates.get(q.id), recorded].filter(Boolean).sort().at(-1) ?? null;
  });
  manifest[key].dates = packDays(days);
  const added = paper.map(q => addedDates.get(q.id) ?? null);
  if (added.some(Boolean)) manifest[key].added = packDays(added);
}
// One entry per paper keeps review diffs local when a question is corrected.
const lines = Object.keys(manifest).sort().map(key => `  ${JSON.stringify(key)}: ${JSON.stringify(manifest[key])}`);
writeFileSync(output, "{\n" + lines.join(",\n") + "\n}\n");
console.log(`Verified ${papers.size} papers; refreshed source dates for ${pending.size} records.`);
