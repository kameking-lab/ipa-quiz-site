import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { loadEdges } from "../build-groups";
import { normalizeExact, type Label } from "../candidates";
import { frequencyQuestions, type loadRevisedLegacyCorpus } from "../corpus";
import type { revisedLegacyExams } from "../revised-exams";
import { pairKey } from "../stage-e";
import { regularQuestion, type PilotExam, type PilotQuestion } from "./corpus";
import { strictTextKey, type RepeatDecision } from "./repeats";
import { collectMatches, statementKey, type MatchKind } from "./revised-data";
import { extractStatements, type Statement, type StatementDecision, type Truth } from "./statements";
import type { Topic } from "./topics";

type JsonReader = <T>(file: string) => T;
type OptionalReader = <T>(file: string) => T | undefined;
type LinesReader = <T>(file: string) => T[];
interface Snapshot { questions: PilotQuestion[]; y: number; dAll: number }
interface OldData {
  s: [number, string][];
  q: Record<string, { g: number; tg: number | null }>;
  dAll: number;
  y: number;
}
interface Review {
  dictionary: Topic[];
  topics: { questionId: string; topicId: string }[];
  statements: StatementDecision[];
  repeats: RepeatDecision[];
}
interface PrecisionRecord {
  questionId: string;
  source: { corpusHash: string };
  A: { target: string; judgment: string; conditions: string; rule: string; state: string };
  B: { key: string; raw: string; state: "included" | "excluded"; truth?: Truth;
    truthUnknownReason?: string; context?: { text: string | null } }[];
  oldExtracts: { key: string; newKey?: string }[];
}
interface OldStatementExtract {
  questionId: string;
  statements: Statement[];
  combination?: boolean;
}
interface CloseRepeat {
  a: string;
  b: string;
  reason: string;
  priorLabel?: Label;
  label?: Label;
  source?: string;
}
interface CaseReview {
  A: { a: string; b: string; same: boolean; reason: string }[];
  B: { a: string; b: string; expected: StatementDecision["label"] | "pending"; reason: string }[];
}
type InputReaders = { json: JsonReader; optional: OptionalReader; lines: LinesReader; record: (file: string) => void };

function visitGroups<T>(groups: Iterable<T[]>, visit: (a: T, b: T) => void) {
  for (const group of groups) {
    for (const [i, a] of group.entries()) {
      for (const b of group.slice(i + 1)) visit(a, b);
    }
  }
}

function groupBy<T>(items: readonly T[], key: (item: T) => string | null) {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const index = key(item);
    if (index === null) continue;
    const group = groups.get(index) ?? [];
    group.push(item);
    groups.set(index, group);
  }
  return groups.values();
}

const statementText = (text: string) => normalizeExact(text.replace(/^\s*(?:[（(][0-9０-９]+[）)]|[①-⑳])\s*/u, ""));
const end = (item: Statement) => ({ id: item.questionId, key: item.key });
const questionEnd = (id: string) => ({ id });

function statementMatches(
  statements: Statement[], set: ReturnType<typeof collectMatches>["set"],
  byId: ReadonlyMap<string, PilotQuestion>, included: (statement: Statement) => boolean,
  source = "原記述の全文・条件・正誤",
) {
  visitGroups(groupBy(statements, item => {
    const text = statementText(item.text);
    const q = byId.get(item.questionId)!;
    const independent = item.context !== null && (item.context !== "" || !q.figureRequired) &&
      !/(?:[図表]|適用時点|字形|保留|確認待ち)/u.test(item.context);
    return included(item) && independent && text.length >= 16 ?
      JSON.stringify([item.subject, text, item.context, item.context === "" ? q.conditions.map(normalizeExact) : []]) : null;
  }), (a, b) => {
    const unknown = a.truth === null || b.truth === null;
    if (!unknown && a.truth !== b.truth) return;
    if (unknown && (a.context === "" || b.context === "")) return;
    set("B-exact", end(a), end(b), 1, source);
  });
}

function trueFalseStatement(q: PilotQuestion): Statement | undefined {
  if (q.ambiguousAnswers || q.answers.length !== 1) return;
  const choices = Object.values(q.choices).map(statementText).sort();
  if (choices.length !== 2 || choices[0] !== "正しい(○)" || choices[1] !== "誤り(×)") return;
  const truth = statementText(q.choices[q.answers[0]] ?? "") === "正しい(○)" ? 1 : 0;
  return {
    id: JSON.stringify([q.id, statementKey]), questionId: q.id, key: statementKey,
    subject: q.subject, domain: q.domain, sitting: q.sitting.id, raw: q.original, text: q.original,
    truth, truthSource: "公式正答", context: q.figureRequired || q.figures.length || q.conditions.length ? null : "",
  };
}

function legacyStatements(q: PilotQuestion) {
  const stem = trueFalseStatement(q);
  return { questionId: q.id, ...(stem ? { statements: [stem], combination: false } : extractStatements(q)) };
}

function truthIndex(statements: readonly Statement[], questions: readonly PilotQuestion[]) {
  const index = new Map(questions.map(q => [q.id, new Map<string, Truth>()]));
  for (const { questionId, key, truth } of statements) index.get(questionId)!.set(key, truth);
  return index;
}

export async function reviewedSource(exam: PilotExam, scratch: string, input: InputReaders, current?: Snapshot) {
  const { json, optional } = input;
  const automotive = exam.startsWith("jidosha-");
  const root = join(scratch, "freq-v2", ...(automotive ? [] : ["fix4-work"]));
  const dir = join(root, exam);
  const path = (name: string) => join(dir, name + ".json");
  const { questions, y, dAll } = json<Snapshot>(path("questions"));
  const byId = new Map(questions.map(q => [q.id, q]));
  const old = json<OldData>(join(root, "data", exam + ".json"));
  const review = json<Review>(path("review"));
  const evidence = json<{ repeatGroups: string[][]; identicalStatements: string[][]; statementVariants: string[][] }>(path("evidence"));
  const extracts = json<OldStatementExtract[]>(path("statements"));
  const byStatement = new Map(extracts.flatMap(row => row.statements).map(item => [item.id, item]));
  const original = new Map(byStatement);
  const combinations = new Set(extracts.filter(row => row.combination).map(row => row.questionId));
  if (Object.keys(old.q).length !== byId.size || Object.keys(old.q).some(id => !byId.has(id)) || old.y !== y) {
    throw new Error(`旧集計と問題の版が違います: ${exam}`);
  }
  const reimport = json<Snapshot>(join(scratch, "freq-v3", "reimport", exam + ".json"));
  if (reimport.questions.length !== byId.size || reimport.questions.some(q => byId.get(q.id)?.hash !== q.hash)) {
    throw new Error(`再取得した問題と採用版が違います: ${exam}`);
  }
  const precise = new Map<string, PrecisionRecord>();
  const mapped = new Map<string, string>();
  const noCertainty = new Set<string>();
  const precisionPaths = new Map<string, string>();
  if (!automotive) {
    const sourceDir = join(scratch, "freq-v3", exam);
    for (const sub of (await readdir(sourceDir, { withFileTypes: true })).filter(entry => entry.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
      const subdir = join(sourceDir, sub.name);
      for (const name of (await readdir(subdir)).filter(name => /^q\d+-\d+\.json$/u.test(name)).sort()) {
        const file = join(subdir, name);
        for (const record of json<PrecisionRecord[]>(file)) {
          const q = byId.get(record.questionId);
          if (!q || record.source.corpusHash !== q.hash || precise.has(q.id)) {
            throw new Error(`原文票の対象・版が不一致または重複: ${record.questionId}`);
          }
          precise.set(q.id, record);
          precisionPaths.set(q.id, file);
          for (const item of extracts.find(row => row.questionId === q.id)?.statements ?? []) byStatement.delete(item.id);
          for (const item of record.oldExtracts) {
            mapped.set(JSON.stringify([q.id, item.key]), JSON.stringify([q.id, item.newKey ?? item.key]));
          }
          for (const item of record.B) {
            if (item.state !== "included") continue;
            const id = JSON.stringify([q.id, item.key]);
            const oldItem = original.get(id);
            byStatement.set(id, {
              id, questionId: q.id, key: item.key, subject: q.subject, domain: q.domain, sitting: q.sitting.id,
              text: item.raw, raw: item.raw, truth: item.truth ?? null, truthSource: file,
              context: item.context?.text ?? (item.context?.text === null ? "" : null),
            });
            if (item.truthUnknownReason || (oldItem && statementText(oldItem.raw) !== statementText(item.raw))) noCertainty.add(id);
          }
        }
      }
    }
  }

  const added = current?.questions.filter(q => !byId.has(q.id)) ?? [];
  if (current && (current.y !== y || questions.some(q =>
    current.questions.find(peer => peer.id === q.id)?.hash !== q.hash))) {
    throw new Error(`年度補充以外の問題または集計窓の変更: ${exam}`);
  }
  const supplemented = current?.questions ?? questions;
  const collector = collectMatches(supplemented);
  const { set, reject, byQuestion } = collector;
  const topics = new Map(review.topics.map(row => [row.questionId, row.topicId]));
  const names = new Map(review.dictionary.map(row => [row.topicId, row.name]));
  const topicNames = new Map(review.topics.map(row => [row.questionId, names.get(row.topicId)!]));
  const authoredA = new Map<string, { same: boolean; source: string }>();
  const authoredB = new Map<string, { label: StatementDecision["label"] | "pending"; source: string }>();
  const topicWeight = (a: string, b: string) =>
    [a, b].some(id => precise.get(id)?.A.state.startsWith("pending")) ? 0.5 : 1;
  for (const name of ["case-decisions", "continuation-decisions"]) {
    const reviewFile = path(name);
    const cases = optional<CaseReview>(reviewFile);
    for (const row of cases?.A ?? []) authoredA.set(pairKey(row.a, row.b), { same: row.same, source: reviewFile });
    for (const row of cases?.B ?? []) authoredB.set(pairKey(row.a, row.b), { label: row.expected, source: reviewFile });
  }
  const topicMatch = (a: string, b: string, source: string, weight = topicWeight(a, b)) => {
    const decision = authoredA.get(pairKey(a, b));
    set("A", questionEnd(a), questionEnd(b), decision?.same === false ? 0 : weight, decision?.source ?? source);
  };
  visitGroups(groupBy(questions, q => topics.get(q.id) ?? null), (a, b) => topicMatch(a.id, b.id, path("review")));
  visitGroups(groupBy([...precise.values()], row => row.A.state === "source-reviewed" ?
    JSON.stringify([byId.get(row.questionId)!.subject, row.A.target, row.A.judgment, row.A.conditions, row.A.rule]
      .map(normalizeExact)) : null),
  (a, b) => topicMatch(a.questionId, b.questionId, precisionPaths.get(a.questionId)!));
  for (const [key, decision] of authoredA) {
    const [a, b] = JSON.parse(key) as [string, string];
    if (decision.same && byId.has(a) && byId.has(b)) topicMatch(a, b, decision.source);
  }

  const acceptedC = new Set<string>();
  const repeatDecisions = json<CloseRepeat[]>(path("repeat-decisions"));
  const cByPair = new Map(repeatDecisions.map(row => [pairKey(row.a, row.b), row]));
  visitGroups(evidence.repeatGroups, (a, b) => {
    const key = pairKey(a, b);
    acceptedC.add(key);
    set("C", questionEnd(a), questionEnd(b), 1, path("evidence"));
    topicMatch(a, b, path("evidence"), 1);
  });
  for (const row of [...repeatDecisions, ...review.repeats]) {
    if (row.label !== "same") continue;
    const key = pairKey(row.a, row.b);
    if (acceptedC.has(key)) continue;
    const a = byId.get(row.a)!;
    const b = byId.get(row.b)!;
    const exact = strictTextKey(a);
    const confirmed = Boolean(exact && exact === strictTextKey(b)) ||
      !(a.figureRequired || b.figureRequired || a.figures.length || b.figures.length) || cByPair.get(key)?.source === "reviewed";
    set("C", questionEnd(a.id), questionEnd(b.id), confirmed ? 1 : 0.5, path("repeat-decisions"));
    topicMatch(a.id, b.id, path("repeat-decisions"), confirmed ? 1 : 0.5);
  }
  for (const row of json<CloseRepeat[]>(path("repeat-pending"))) {
    if (row.priorLabel === "different" || cByPair.get(pairKey(row.a, row.b))?.label === "different") continue;
    if (row.priorLabel === "topic") topicMatch(row.a, row.b, path("repeat-pending"), 0.5);
    else set("C", questionEnd(row.a), questionEnd(row.b), 0.5, path("repeat-pending"));
  }
  const findings = join(dir, "selfcheck-round-3", "continuation-C-findings.json");
  for (const { pair: [a, b], C } of optional<{ pair: [string, string]; C: string }[]>(findings) ?? []) {
    set("C", questionEnd(a), questionEnd(b), C === "保留" ? 0.5 : 0, findings);
  }

  const oldB = json<StatementDecision[]>(path("statement-decisions"));
  const bDecisions = new Map(oldB.map(row => [pairKey(row.a, row.b), row]));
  const exact = new Map(evidence.identicalStatements.flatMap((ids, i) => ids.map(id => [id, i] as const)));
  function putStatement(left: string, right: string, kind: MatchKind, weight: number, source: string) {
    const a = byStatement.get(mapped.get(left) ?? left);
    const b = byStatement.get(mapped.get(right) ?? right);
    if (!a || !b) return;
    const sameText = statementText(a.raw) === statementText(b.raw);
    if (kind === "B-exact" && !sameText) kind = "B-variant";
    if (kind === "B-variant" && sameText) kind = "B-exact";
    const bothKnown = a.truth !== null && b.truth !== null;
    if (kind === "B-flip" && (sameText || (bothKnown && a.truth === b.truth))) weight = 0;
    else if ((kind === "B-flip" && !bothKnown) ||
      ((kind === "B-exact" || kind === "B-variant") && bothKnown && a.truth !== b.truth) ||
      (kind === "B-family" && (a.truth !== 0 || b.truth !== 0)) ||
      ((noCertainty.has(a.id) || noCertainty.has(b.id)) && (!sameText || kind === "B-flip"))) weight = Math.min(weight, 0.5);
    set(kind, end(a), end(b), weight, source);
  }
  statementMatches([...byStatement.values()], set, byId, item => !noCertainty.has(item.id));
  visitGroups(evidence.statementVariants, (a, b) => {
    const key = pairKey(a, b);
    const decision = bDecisions.get(key);
    const label = authoredB.get(key)?.label ?? decision?.label;
    if (label === "different" || label === "same_judgment") return;
    const same = exact.has(a) && exact.get(a) === exact.get(b);
    const kind = same ? "B-exact" : label === "same_statement" ? "B-variant" : label === "flip" ? "B-flip" : "B-family";
    putStatement(a, b, kind, label === "pending" ? 0.5 : 1, path("evidence"));
  });
  for (const row of review.statements) {
    if (authoredB.has(pairKey(row.a, row.b))) continue;
    if (row.label === "same_statement" || row.label === "flip") {
      putStatement(row.a, row.b, row.label === "flip" ? "B-flip" : "B-variant", 1, path("review"));
    } else if (row.label === "different") putStatement(row.a, row.b, "B-exact", 0, path("review"));
  }
  for (const [key, decision] of authoredB) {
    const [a, b] = JSON.parse(key) as [string, string];
    const label = decision.label;
    if (label === "same_statement" || label === "flip" || label === "pending") {
      putStatement(a, b, label === "flip" ? "B-flip" : "B-variant", label === "pending" ? 0.5 : 1, decision.source);
    } else putStatement(a, b, "B-exact", 0, decision.source);
  }
  const truth = truthIndex([...byStatement.values()], questions);
  for (const [id, matches] of byQuestion()) {
    const q = byId.get(id)!;
    for (const match of matches) {
      const peer = byId.get(match.partnerId)!;
      if (id >= peer.id || match.weight !== 1 || !match.key || !match.partnerKey || match.kind === "B-family" ||
          q.ambiguousAnswers || peer.ambiguousAnswers || combinations.has(id) || combinations.has(peer.id) ||
          q.answers.length !== 1 || peer.answers.length !== 1 || q.answers[0] !== match.key ||
          peer.answers[0] !== match.partnerKey || truth.get(id)?.get(match.key) == null ||
          truth.get(peer.id)?.get(match.partnerKey) == null) continue;
      topicMatch(id, peer.id, match.source);
    }
  }
  // Keep explicit negative decisions available for the additional review.
  // Merely placing two questions in different topic groups is not a negative decision.
  for (const [key, decision] of authoredA) {
    if (!decision.same) {
      const [a, b] = JSON.parse(key) as [string, string];
      reject("A", questionEnd(a), questionEnd(b), decision.source);
    }
  }
  const finalC = new Map(repeatDecisions.map(row => [pairKey(row.a, row.b), { ...row, source: path("repeat-decisions") }]));
  for (const row of review.repeats) finalC.set(pairKey(row.a, row.b), { ...row, source: path("review") });
  for (const row of finalC.values()) {
    if (row.label === "different") reject("A", questionEnd(row.a), questionEnd(row.b), row.source);
    if (row.label === "different" || row.label === "topic") reject("C", questionEnd(row.a), questionEnd(row.b), row.source);
  }
  const finalB = new Map<string, { label: StatementDecision["label"] | "pending"; source: string }>(
    oldB.map(row => [pairKey(row.a, row.b), { label: row.label, source: path("statement-decisions") }]));
  for (const row of review.statements) finalB.set(pairKey(row.a, row.b), { label: row.label, source: path("review") });
  for (const [key, decision] of authoredB) finalB.set(key, decision);
  for (const [key, decision] of finalB) {
    if (decision.label !== "different" && decision.label !== "same_judgment") continue;
    const [left, right] = JSON.parse(key) as [string, string];
    const [a, aKey] = JSON.parse(mapped.get(left) ?? left) as [string, string];
    const [b, bKey] = JSON.parse(mapped.get(right) ?? right) as [string, string];
    reject("B-variant", { id: a, key: aKey }, { id: b, key: bKey }, decision.source);
  }
  for (const q of added) {
    const extracted = extractStatements(q);
    if (extracted.combination) combinations.add(q.id);
    truth.set(q.id, new Map(extracted.statements.map(item => [item.key, item.truth])));
    for (const statement of extracted.statements) byStatement.set(statement.id, statement);
  }
  return { questions: supplemented, y: current?.y ?? y, dAll: current?.dAll ?? dAll,
    addedIds: new Set(added.map(q => q.id)), collector, topicNames, truth,
    statementTexts: new Map([...byStatement].map(([id, item]) => [id, statementText(item.raw)])),
    combinations, precisionCount: precise.size };
}

export async function legacySource(
  exam: typeof revisedLegacyExams[number], scratch: string, oldDir: string, input: InputReaders,
  corpus: Awaited<ReturnType<typeof loadRevisedLegacyCorpus>>,
) {
  const oldFile = join(oldDir, exam + ".json");
  const old = input.json<OldData>(oldFile);
  const legacyDir = join(scratch, "freq", exam);
  const stageDir = join(scratch, "freq", "stage-e");
  const current = frequencyQuestions(exam, corpus.questionsFor(exam));
  const rows = current.filter(row => Object.hasOwn(old.q, row.question.id));
  const questions = rows.map(row => regularQuestion(row.question, row.sitting));
  if (questions.length !== Object.keys(old.q).length) {
    const loaded = new Set(questions.map(q => q.id));
    throw new Error(`旧版の問題を現行コーパスから取得できません ${exam}: ${Object.keys(old.q).filter(id => !loaded.has(id)).slice(0, 15)}`);
  }
  const byId = new Map(questions.map(q => [q.id, q]));
  const collector = collectMatches(questions);
  const { set, reject } = collector;
  for (const name of ["id-map.json", "auto.jsonl", "dropped-count"]) input.record(join(legacyDir, name));
  for (const folder of ["judge-batches", "labels"]) {
    for (const file of (await readdir(join(legacyDir, folder))).sort()) input.record(join(legacyDir, folder, file));
  }
  const baseline = await loadEdges(legacyDir, rows);
  const stageFile = join(stageDir, exam + ".jsonl");
  const figureFile = join(stageDir, "figure-sources.jsonl");
  const figures = new Set(input.lines<[string, string, string, string, [string[], string[]], Label]>(figureFile)
    .flatMap(([name, a, b, , refs, label]) =>
      name === exam && label === "same" && refs.every(list => list.length > 0) ? [pairKey(a, b)] : []));
  const labels = new Map<string, { a: string; b: string; label: Label; source: string }>();
  function label(a: string, b: string, label: Label, source: string) {
    if (byId.has(a) && byId.has(b)) labels.set(pairKey(a, b), { a, b, label, source });
  }
  for (const [a, b] of baseline.auto) label(a, b, "same", join(legacyDir, "auto.jsonl"));
  for (const { edge: [a, b], label: prior } of baseline.judged) label(a, b, prior, join(legacyDir, "labels"));
  for (const [a, b, last] of input.lines<[string, string, Label]>(stageFile)) label(a, b, last, stageFile);
  const signatures = new Map(questions.map(q => [q.id, strictTextKey(q)]));
  visitGroups(groupBy(questions, q => signatures.get(q.id) ?? null), (a, b) => {
    const key = pairKey(a.id, b.id);
    if (!labels.has(key)) label(a.id, b.id, "same", "原文・出題条件・全肢・正答の一致");
  });

  const extracts = questions.map(legacyStatements);
  const statements = extracts.flatMap(row => row.statements);
  const byQuestionStatements = new Map(extracts.map(row => [row.questionId, row.statements]));
  statementMatches(statements, set, byId, () => true);
  // A whole standalone statement with an explicit terminal negation can be
  // checked against the opposite original and both official answers.
  const endings = /(?:ではない|である|しない|する)。?$/u;
  const negative = /(?:ではない|しない)。?$/u;
  visitGroups(groupBy(statements, item => {
    if (item.key !== statementKey || item.context !== "" || !endings.test(item.text)) return null;
    const text = statementText(item.text);
    const ending = /(?:ではない|である)。?$/u.test(text) ? "である" : "する";
    return JSON.stringify([item.subject, text.replace(endings, ending)]);
  }), (a, b) => {
    if (negative.test(a.text) === negative.test(b.text)) return;
    const confidence = a.truth === b.truth ? 0.5 : 1;
    set("B-flip", end(a), end(b), confidence, "独立した原記述の肯否と公式正答");
    set("A", end(a), end(b), confidence, "独立した原記述の肯否と公式正答");
  });
  for (const [key, row] of labels) {
    if (row.label === "different") {
      reject("A", questionEnd(row.a), questionEnd(row.b), row.source);
      reject("C", questionEnd(row.a), questionEnd(row.b), row.source);
      continue;
    }
    if (row.label === "topic") reject("C", questionEnd(row.a), questionEnd(row.b), row.source);
    const a = byId.get(row.a)!;
    const b = byId.get(row.b)!;
    const strict = signatures.get(a.id);
    const adopted = old.q[a.id].g === old.q[b.id].g;
    const needsFigure = a.figureRequired || b.figureRequired || a.figures.length || b.figures.length;
    const same = row.label === "same";
    const certain = same && ((strict && strict === signatures.get(b.id)) ||
      (adopted && (!needsFigure || figures.has(key))));
    if (same) set("C", questionEnd(a.id), questionEnd(b.id), certain ? 1 : 0.5, row.source);
    set("A", questionEnd(a.id), questionEnd(b.id), same && !certain ? 0.5 : 1, row.source);
    if (!certain) continue;
    for (const left of byQuestionStatements.get(a.id)!) {
      const right = byQuestionStatements.get(b.id)!.filter(item => statementText(left.text) === statementText(item.text));
      if (right.length === 1 && (left.truth === null || right[0].truth === null || left.truth === right[0].truth)) {
        set("B-exact", end(left), end(right[0]), 1, row.source);
      }
    }
  }
  return { questions, y: old.y, dAll: old.dAll, addedIds: new Set<string>(), collector, topicNames: new Map<string, string>(),
    statementTexts: new Map(statements.map(item => [item.id, statementText(item.raw)])),
    truth: truthIndex(statements, questions), combinations: new Set(extracts.filter(row => row.combination).map(row => row.questionId)),
    precisionCount: 0 };
}
