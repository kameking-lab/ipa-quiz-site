import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
import { openQuestionCorpus, QUESTION_CORPUS_DIR } from "@/lib/questions/corpus-files";
import { getRecordedLastUpdatedISO } from "@/lib/questions/last-updated";
import type { Question } from "@/lib/questions/types";
import { contentDay, paperHash, questionContentHash, questionContentForDates, questionPapers, type ContentDates, type PaperDates } from "@/lib/seo/question-content-date";
import snapshot from "@/lib/seo/question-content-dates.json";

const output = "lib/seo/question-content-dates.json";
const previous = snapshot as ContentDates;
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

function readSourceDates(pending: Set<string>) {
  const modified = new Map<string, string>();
  const added = new Map<string, string>();
  const dirtyIds = new Set<string>();
  if (!pending.size || !existsSync(".git")) return { modified, added, dirtyIds };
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
      const first = idLine && (oneDate ? days[0] : lineDates[idLine]);
      if (first && (!added.has(id) || first < added.get(id)!)) added.set(id, first);
      if (date > (modified.get(id) ?? "")) modified.set(id, date);
    }
  }
  return { modified, added, dirtyIds };
}
function packDays(days: (string | null)[]) {
  const first = days[0];
  return first && days.every(date => date === first) ? first : days;
}
export function refreshPaperDates(
  paper: Question[],
  prior: Question[] | undefined,
  stored: PaperDates | undefined,
  history: Pick<ReturnType<typeof readSourceDates>, "modified" | "added">,
  dirtyIds?: Set<string>,
): PaperDates {
  const verified = prior && stored?.hash === paperHash(prior) ? stored : undefined;
  const byId = new Map(verified ? prior!.map((q, index) => [q.id, { q, index }] as const) : []);
  const positions = new Map(stored?.recordHashes?.map((hash, i) => [hash, i]));
  const pending: string[] = [];
  const hashes = paper.map(questionContentHash);
  const rows = paper.map((q, i) => {
    const index = positions.get(hashes[i]);
    if (index !== undefined) {
      return { modified: contentDay(stored?.dates, index) ?? null,
        added: contentDay(stored?.added, index) ?? history.added.get(q.id) ?? null };
    }
    const old = byId.get(q.id);
    const oldModified = old && contentDay(verified?.dates, old.index);
    const oldAdded = old && contentDay(verified?.added, old.index);
    const added = oldAdded ?? history.added.get(q.id) ?? null;
    if (old && JSON.stringify(questionContentForDates(old.q)) === JSON.stringify(questionContentForDates(q))) {
      return { modified: oldModified ?? null, added };
    }
    if (dirtyIds?.has(q.id)) {
      pending.push(q.id);
      return { modified: null, added };
    }
    const recorded = getRecordedLastUpdatedISO(q)?.slice(0, 10);
    const modified = [oldModified, history.modified.get(q.id), recorded].filter(Boolean).sort().at(-1) ?? null;
    return { modified, added };
  });
  const added = rows.map(row => row.added);
  return {
    ...(pending.length ? { pending } : { hash: paperHash(paper) }),
    ...(dirtyIds && { recordHashes: hashes.map((hash, i) => pending.includes(paper[i].id) ? null : hash) }),
    dates: packDays(rows.map(row => row.modified)),
    ...(added.some(Boolean) && { added: packDays(added) }),
  };
}

export function prepareQuestionContentDates(questions: Question[]) {
  const papers = questionPapers(questions);
  const manifest: ContentDates = {};
  const changed = [...papers].filter(([key, paper]) => {
    const stored = previous[key];
    if (stored?.hash !== paperHash(paper)) return true;
    manifest[key] = { ...stored, recordHashes: paper.map(questionContentHash) };
    return false;
  });
  // Use the corpus on disk before it is replaced. For a clean checkout, a
  // corpus generated at the snapshot's revision can be supplied explicitly.
  const root = process.env.QUESTION_CONTENT_DATES_BASELINE ?? process.cwd();
  const baseline = changed.length && existsSync(join(root, QUESTION_CORPUS_DIR, "manifest.json"))
    ? openQuestionCorpus(root) : undefined;
  const prior = new Map([...new Set(changed.map(([, paper]) => paper[0].exam))].flatMap(exam =>
    [...questionPapers(baseline?.staticExamFile(exam) ?? [])]));
  const pending = new Set(changed.flatMap(([, paper]) => paper.map(q => q.id)));
  const history = readSourceDates(pending);
  for (const [key, paper] of changed) {
    manifest[key] = refreshPaperDates(paper, prior.get(key), previous[key], history, history.dirtyIds);
  }
  return () => {
    // One entry per paper keeps review diffs local when a question is corrected.
    const lines = Object.keys(manifest).sort().map(key => `  ${JSON.stringify(key)}: ${JSON.stringify(manifest[key])}`);
    writeFileSync(output, "{\n" + lines.join(",\n") + "\n}\n");
    console.log(`Verified ${papers.size} papers; refreshed source dates for ${pending.size} records.`);
  };
}
