import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { batchDigest } from "../candidates";
import { loadPublicCorpus } from "../corpus";
import { pairKey } from "../stage-e";
import { automotiveCandidates, automotiveConflicts, type AutomotiveReview } from "./automotive";
import { automotiveStatementMatching, splitAutomotiveTopics } from "./automotive-matching";
import { loadPilot, pilotExams, safetyExam, type PilotExam } from "./corpus";
import { calculateFrequency } from "./data";
import { frequencyLevels } from "./levels";
import { readOptional, strictRepeats, type RepeatDecision } from "./repeats";
import { extractStatements, statementPairs, type StatementDecision, type Truth } from "./statements";
import { topicCandidates, topicDecisions, type Topic, type TopicDecision } from "./topics";

interface Review {
  dictionary: Topic[];
  topics: TopicDecision[];
  statements: StatementDecision[];
  repeats: RepeatDecision[];
  truth: { questionId: string; key: string; value: Truth; reason: string }[];
  tokens?: { value: number; source: string };
  automotive?: AutomotiveReview;
}

function distribution(scores: (number | null)[], levelsAllowed: boolean) {
  const counts: Record<string, number> = {};
  const known = scores.filter((score): score is number => score !== null);
  for (const score of known) counts[score] = (counts[score] ?? 0) + 1;
  const levels = frequencyLevels(levelsAllowed && known.length === scores.length ? known : []);
  const byLevel = new Map<number | null, number>();
  if (levelsAllowed && known.length === scores.length) {
    for (const score of known) {
      const level = levels.level(score);
      byLevel.set(level, (byLevel.get(level) ?? 0) + 1);
    }
  }
  const ratio = (value: number) => known.length ? value / known.length : null;
  return { known: known.length, unknown: scores.length - known.length,
    distinct: Object.keys(counts).length, zeroRate: ratio(counts[0] ?? 0),
    maxTieRate: ratio(Math.max(0, ...Object.values(counts))), counts, k: levels.k, cuts: levels.cuts,
    levels: [...byLevel.entries()].sort(([a], [b]) => (b ?? 0) - (a ?? 0))
      .map(([level, count]) => ({ level, count, ratio: ratio(count) })) };
}

function json(value: unknown) {
  return JSON.stringify(value) + "\n";
}

async function atomic(path: string, contents: string | Uint8Array) {
  const temporary = path + "." + process.pid + ".tmp";
  await writeFile(temporary, contents, { flag: "wx" });
  await rename(temporary, path);
}

async function currentReview(dir: string): Promise<Review> {
  const empty: Review = { dictionary: [], topics: [], statements: [], repeats: [], truth: [] };
  const contents = await readOptional(join(dir, "review.json"));
  return contents ? { ...empty, ...JSON.parse(contents) } : empty;
}

async function pilot(exam: PilotExam, scratch: string, legacy: string, output: string, corpus: Awaited<ReturnType<typeof loadPublicCorpus>>) {
  const source = exam === safetyExam ? "exam-library" : "questions";
  const { questions, excluded, y, dAll } = await loadPilot(exam, corpus);
  const dir = join(scratch, exam);
  await mkdir(dir, { recursive: true });
  const review = await currentReview(dir);
  const automotive = exam.startsWith("jidosha-") ? review.automotive : undefined;
  const topicChanges = automotive ? splitAutomotiveTopics(questions, review.dictionary, review.topics) : [];
  const topics = topicDecisions(questions, review.dictionary, review.topics);
  const repeatGroups = (decisions: readonly RepeatDecision[]) =>
    strictRepeats(questions, join(legacy, exam), join("data/frequency", exam + ".json"), decisions);
  let repeats = await repeatGroups(review.repeats);
  const extracts = questions.map(q => {
    const extracted = extractStatements(q);
    const overrides = automotive?.statements[q.id];
    if (overrides) {
      extracted.statements = extracted.statements.filter(statement => {
        const override = overrides[statement.key];
        if (!override) return true;
        if (override.context !== null) {
          statement.context = override.context;
          return true;
        }
        extracted.excluded.push({ key: statement.key, reason: override.reason });
        return false;
      });
    }
    return { questionId: q.id, ...extracted };
  });
  const statementIndex = new Map(extracts.flatMap(row => row.statements.map(s => [s.id, s] as const)));
  for (const correction of review.truth) {
    const statement = statementIndex.get(JSON.stringify([correction.questionId, correction.key]));
    if (!statement || ![0, 1, null].includes(correction.value) || !correction.reason.trim() ||
        statement.truthSource.startsWith("判定記録 ")) throw new Error("肢の正誤確認が不正");
    statement.truth = correction.value;
    statement.truthSource = "判定記録 " + correction.reason;
  }
  const automotiveMatches = automotive && automotiveStatementMatching(questions, extracts, topics.assigned,
    review.statements, repeats.accepted);
  if (automotiveMatches?.repeatCorrections.length) {
    repeats = await repeatGroups([...review.repeats, ...automotiveMatches.repeatCorrections]);
  }
  const candidatesA = topicCandidates(questions, topics.assigned,
    new Set(repeats.decisions.filter(d => d.label === "topic").map(d => pairKey(d.a, d.b))));
  const statements = extracts.flatMap(row => row.statements);
  const b = automotiveMatches || statementPairs(statements, topics.assigned, review.statements);
  const result = calculateFrequency(questions, y, dAll, review.dictionary, topics.assigned,
    repeats.groups, statements, b.identical, b.variants, Boolean(automotiveMatches));
  const conflicts = automotive && automotiveConflicts(b, repeats);
  const automotiveSearch = automotive && automotiveCandidates(questions,
    new Set([...automotive.zeroBefore, ...result.rows.filter(row => row.ABC === 0).map(row => row.questionId)]));
  const byId = new Map(questions.map(q => [q.id, q]));
  const adjudicatedC = new Set([...repeats.decisions, ...repeats.pending].map(row => pairKey(row.a, row.b)));
  const candidatesC = [];
  for (const row of candidatesA) {
    const a = byId.get(row.questionId)!;
    for (const match of [...row.neighbors, ...row.excludedNeighbors]) {
      const c = byId.get(match.id)!;
      if (a.sitting.id === c.sitting.id || a.subject !== c.subject || !(match.score >= 0.42 || match.sameFigure)) continue;
      const key = pairKey(a.id, c.id);
      if (adjudicatedC.has(key)) continue;
      adjudicatedC.add(key);
      candidatesC.push({ a: a.id, b: c.id, score: match.score, reason: match.sameFigure ?
        "同じ図の参照" : "未判定の高類似候補。本文、正答、全肢、図を要比較" });
    }
  }
  const subjectSizes = new Map(result.h.map(([subject]) => [subject, questions.filter(q => q.subject === subject).length]));
  const { tokens, ...reviewContent } = review;
  const revision = batchDigest(json({
    spec: await Promise.all(["corpus", "data", "levels", "pilot", "repeats", "statements", "topics"]
      .map(file => readFile(join(__dirname, file + ".ts"), "utf8").then(batchDigest))),
    input: questions.map(q => q.hash), review: reviewContent, legacyDecisions: repeats.decisions,
    ...(automotive ? { automotiveSpec: await Promise.all(["automotive", "automotive-matching", "automotive-matching-dictionary"]
      .map(file => readFile(join(__dirname, file + ".ts"), "utf8").then(batchDigest))) } : {}),
  }));
  const alignmentPending = automotiveMatches?.alignment.reduce((n, row) => row.difference ? n :
    n + row.unmatched.length + row.options.filter(option => option.counted && !option.same).length, 0) ?? 0;
  const blocked = conflicts && (alignmentPending || conflicts.B.length || conflicts.C.length || automotive?.unresolved.length ||
    b.candidates.length || repeats.pending.length || candidatesC.length);
  const manifest = { exam, source, revision, status: blocked ? "failed" : result.eligible ? "pending" : "insufficient",
    levels: result.levels.k, ranking: false, frequentMode: false, auditRevision: null, reviewedAt: null };
  const reviewTopics = result.topicGroups.flatMap((members, index) => {
    if (!members.length) return [];
    const subject = byId.get(members[0])!.subject;
    const ratio = members.length / subjectSizes.get(subject)!;
    return members.length >= 30 || ratio >= 0.15 ?
      [{ topicId: review.dictionary[index].topicId, members, subject, ratio }] : [];
  });
  const topicalConflicts = repeats.accepted.filter(([a, b]) => topics.assigned.get(a) && topics.assigned.get(b) &&
    topics.assigned.get(a) !== topics.assigned.get(b));
  const rowReport = (rows: typeof result.rows, levelsAllowed: boolean) => ({
    A: distribution(rows.map(q => q.A), levelsAllowed),
    AB: distribution(rows.map(q => q.AB), levelsAllowed),
    ABC: distribution(rows.map(q => q.ABC), levelsAllowed),
    B: distribution(rows.map(q => q.B), levelsAllowed),
    C: distribution(rows.map(q => q.C), levelsAllowed),
  });
  const levelsAllowed = result.eligible && result.data !== null;
  const topOrder = (mode: "ABC" | "C") => result.rows.filter(row => row[mode] !== null).sort((a, b) => {
    const x = byId.get(a.questionId)!;
    const y = byId.get(b.questionId)!;
    return b[mode]! - a[mode]! || y.sitting.year - x.sitting.year || y.date.localeCompare(x.date) ||
      result.h.findIndex(([subject]) => subject === x.subject) - result.h.findIndex(([subject]) => subject === y.subject) ||
      x.number - y.number || x.id.localeCompare(y.id);
  }).slice(0, 20).map(row => ({
    ...row, href: byId.get(row.questionId)!.href, source: byId.get(row.questionId)!.source,
    topic: row.tg === null ? null : review.dictionary[row.tg], statements: row.strongestChoices,
    sameGroup: repeats.groups[row.g],
  }));
  const report = {
    ...manifest, completeA: result.data !== null, rankingCalculated: result.data !== null && result.eligible,
    ...(conflicts ? { conflicts: { B: conflicts.B.length, C: conflicts.C.length }, unresolved: automotive?.unresolved } : {}),
    years: [...new Set(result.s.map(([year]) => year))], allYears: dAll,
    runs: result.sit, size: questions.length,
    exclusions: excluded.reduce<Record<string, number>>((counts, row) => {
      counts[row.reason] = (counts[row.reason] ?? 0) + (row.questions ?? 1);
      return counts;
    }, {}),
    topics: { assigned: topics.assigned.size, unresolved: questions.length - topics.assigned.size,
      total: review.dictionary.length, single: result.topicGroups.filter(group => group.length === 1).length,
      largest: Math.max(0, ...result.topicGroups.map(group => group.length)), oversized: reviewTopics, topicalConflicts },
    ...(automotiveMatches ? { automotiveMatching: { ...automotiveMatches.counts, alignmentPending } } : {}),
    statements: { extracted: statements.length, unknownTruth: statements.filter(s => s.truth === null).length,
      identicalGroups: result.u.filter(runs => runs.length >= 2).length,
      flipGroups: result.f.filter(rows => rows.some(([, v]) => v === 0) && rows.some(([, v]) => v === 1)).length,
      automatic: b.decisions.filter(d => d.status === "automatic").length, reviewed: b.decisions.filter(d => d.status === "reviewed").length,
      flips: b.decisions.filter(d => d.label === "flip").length, pending: b.candidates.length },
    repeats: { pairs: repeats.accepted.length, groups: result.g.filter(runs => runs.length >= 2).length,
      repeated: result.rows.filter(row => row.C > 0).length, priorRepeated: repeats.priorAvailable ? repeats.priorRepeated : null,
      difference: repeats.priorAvailable ? result.rows.filter(row => row.C > 0).length - repeats.priorRepeated : null,
      pending: repeats.pending.length + candidatesC.length, changed: repeats.changes.length },
    comparisons: rowReport(result.rows, levelsAllowed),
    bySubject: result.h.map(([subject, runs], h) => ({
      subject, runs, ...rowReport(result.rows.filter(row => row.h === h), false),
      levelsABC: result.data ? result.rows.filter(row => row.h === h).reduce<Record<string, number>>((counts, row) => {
          const level = String(result.levels.level(row.ABC!));
          counts[level] = (counts[level] ?? 0) + 1;
          return counts;
        }, {}) : null,
    })),
    top20: result.data ? topOrder("ABC") : null,
    diagnosticTop20Classified: result.data ? null : topOrder("ABC"),
    diagnosticTop20C: topOrder("C"),
    counts: { a: candidatesA.reduce((sum, row) => sum + row.neighbors.length, 0), aDecided: topics.assigned.size,
      b: b.candidates.length + b.decisions.length, bDecided: b.decisions.length,
      c: repeats.pending.length + candidatesC.length + repeats.decisions.length, cDecided: repeats.decisions.length },
    tokens: tokens ?? { value: null, source: "この資格のレビュー区間を未計測" },
    weeklyProjection: { measured: null, designPoints: 43.47, population: 110494,
      reason: "資格別実測と判定完了数がそろってから再推計" },
  };
  const files: Record<string, unknown> = {
    "questions.json": { questions, excluded, y, dAll }, "topics.json": review.dictionary,
    "topic-decisions.json": topics.records, "topic-candidates.json": candidatesA,
    "statements.json": extracts, "statement-decisions.json": b.decisions,
    "statement-candidates.json": b.candidates, "statement-excluded.json": b.excluded,
    "repeat-decisions.json": repeats.decisions, "repeat-pending.json": repeats.pending,
    "repeat-changes.json": repeats.changes, "repeat-candidates.json": candidatesC, "evidence.json": { results: result.rows, tables: {
      s: result.s, h: result.h, g: result.g, tg: result.tg, u: result.u, f: result.f,
    }, repeatGroups: repeats.groups, identicalStatements: b.identical, statementVariants: b.variants },
    "report.json": report,
  };
  if (automotiveMatches) {
    files["statement-features.json"] = automotiveMatches.features;
    files["statement-matching-counts.json"] = automotiveMatches.counts;
    files["repeat-statement-alignment.json"] = automotiveMatches.alignment;
    files["repeat-statement-corrections.json"] = automotiveMatches.repeatCorrections;
    files["automotive-topic-changes.json"] = topicChanges;
  }
  if (automotiveSearch) files["automotive-candidates.json"] = automotiveSearch;
  if (conflicts) {
    files["automotive-conflicts.json"] = conflicts;
    files["manifest.json"] = manifest;
  }
  await Promise.all(Object.entries(files).map(([name, data]) => atomic(join(dir, name), json(data))));
  if (automotiveMatches) await atomic(join(dir, "statement-pair-metrics.bin.gz"), automotiveMatches.pairMetrics);
  if (result.data) {
    const destination = join(output, exam + ".json");
    const before = await readOptional(destination);
    if (before && JSON.parse(before).v !== 2) throw new Error(`v1保全のため出力先を分けてください ${destination}`);
    await atomic(destination, json(result.data));
  }
  return { manifest, report };
}

async function main() {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    scratch: { type: "string" }, legacy: { type: "string" }, output: { type: "string" },
  } });
  if (!values.scratch || !values.legacy) throw new Error("pilot.ts --scratch <freq-v2> --legacy <freq-all> [--output <dir>] [資格...]");
  const exams = positionals.length ? positionals.map(code => {
    const exam = pilotExams.find(exam => code === exam);
    if (!exam) throw new Error(`試行の対象外 ${code}`);
    return exam;
  }) : pilotExams;
  if (new Set(exams).size !== exams.length) throw new Error("資格を重複指定");
  const scratch = resolve(values.scratch);
  const output = resolve(values.output ?? join(scratch, "data"));
  await mkdir(output, { recursive: true });
  const corpus = await loadPublicCorpus();
  const results = [];
  for (const exam of exams) {
    const result = await pilot(exam, scratch, resolve(values.legacy), output, corpus);
    results.push(result);
    console.log(exam, result.report.size, result.report.topics.unresolved, result.report.statements.pending,
      result.report.repeats.repeated, result.report.repeats.pending);
  }
  await atomic(join(output, "manifest.json"), json(results.map(({ manifest }) => manifest)));
  await atomic(join(scratch, "summary.json"), json(results.map(({ report }) => ({
    exam: report.exam, years: report.years, runs: report.runs.length, size: report.size,
    assigned: report.topics.assigned, statementCandidates: report.statements.pending,
    repeated: report.repeats.repeated, priorRepeated: report.repeats.priorRepeated, levels: report.levels,
  }))));
}

if (require.main === module) main().catch(error => { console.error(error); process.exitCode = 1; });
