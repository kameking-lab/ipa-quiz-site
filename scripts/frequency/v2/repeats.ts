import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { batchDigest, normalizeExact, truncateCenter, type BatchIndex, type Edge, type JudgePair, type JudgeQuestion, type Label } from "../candidates";
import { partitionGroups, validatedLabels } from "../build-groups";
import { pairKey } from "../stage-e";
import type { PilotQuestion } from "./corpus";

interface OldQuestion {
  text: string;
  choices: string[];
  rawChoices?: Record<string, string>;
  position: number;
  figure: boolean;
  refs: string[];
  pdf?: string;
  source?: string;
  session: string;
  sitting: { id: string };
  assets?: { url?: string; relativePath?: string }[];
}
interface OldData { q: Record<string, { g: number; n5: number }> }

export interface RepeatDecision {
  a: string;
  b: string;
  label: Label;
  reason: string;
}

export async function readOptional(path: string) {
  return readFile(path, "utf8").catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
    return undefined;
  });
}

function lines<T>(contents: string | undefined): T[] {
  return (contents ?? "").split(/\r?\n/u).filter(line => line.trim()).map(line => JSON.parse(line));
}

function snapshotMatches(q: PilotQuestion, old: OldQuestion | undefined) {
  if (!old || old.text !== q.prompt || old.session !== q.subject || old.sitting.id !== q.sitting.id ||
      (old.pdf ?? old.source) !== q.source || JSON.stringify([...old.refs].sort()) !== JSON.stringify(q.figures)) return false;
  const choices = Object.entries(q.choices);
  const legacyChoices = old.rawChoices ?? Object.fromEntries(choices.map(([key], i) => [key, old.choices[i]]));
  return Object.keys(legacyChoices).length === choices.length && choices.every(([key, value]) => legacyChoices[key] === value) &&
    !q.ambiguousAnswers && q.answers.length === 1 && old.position === choices.findIndex(([key]) => key === q.answers[0]) + 1;
}

function batchMatches(row: JudgeQuestion, original: OldQuestion) {
  if (normalizeExact(row[2]) !== normalizeExact(truncateCenter(original.text, 480))) return false;
  if (typeof row[3] !== "number") return false;
  return row[3] === original.position && row.slice(4).length === original.choices.length &&
    row.slice(4).every((value, i) =>
      normalizeExact(String(value)) === normalizeExact(truncateCenter(original.choices[i], i + 1 === row[3] ? 160 : 96)));
}

export function strictTextKey(q: PilotQuestion) {
  if (q.figureRequired || q.figures.length || !q.prompt || q.answers.length !== 1 || q.ambiguousAnswers) return null;
  const choices = Object.values(q.choices).map(choice => normalizeExact(choice.replace(/^\s*\([1-9]\)\s*/u, ""))).sort();
  const answer = q.choices[q.answers[0]];
  if (!answer || choices.length < 2 || choices.some(choice => !choice)) return null;
  return JSON.stringify([q.subject, normalizeExact(q.prompt), q.conditions.map(normalizeExact),
    choices, normalizeExact(answer.replace(/^\s*\([1-9]\)\s*/u, ""))]);
}

export async function strictRepeats(
  questions: PilotQuestion[], legacyDir: string, legacyJson: string, reviewed: readonly RepeatDecision[],
) {
  const current = new Map(questions.map(q => [q.id, q]));
  const old = JSON.parse(await readOptional(legacyJson) ?? '{"q":{}}') as OldData;
  const snapshots = JSON.parse(await readOptional(join(legacyDir, "questions.json")) ?? "{}") as Record<string, OldQuestion>;
  const batches = JSON.parse(await readOptional(join(legacyDir, "id-map.json")) ?? "{}") as Record<string, BatchIndex>;
  const decisions = new Map<string, RepeatDecision & { source: string; inputHashes: [string, string]; priorLabel?: Label }>();
  const pending = new Map<string, { a: string; b: string; reason: string; source: string; priorLabel?: Label }>();

  function set(a: string, b: string, label: Label, reason: string, source: string) {
    const key = pairKey(a, b);
    const x = current.get(a);
    const y = current.get(b);
    if (!x || !y || x.subject !== y.subject || x.sitting.id === y.sitting.id) return false;
    decisions.set(key, { a, b, label, reason, source, inputHashes: [x.hash, y.hash],
      priorLabel: decisions.get(key)?.label ?? pending.get(key)?.priorLabel });
    pending.delete(key);
    return true;
  }

  const screened = new Set(lines<[string, number]>(await readOptional(join(legacyDir, "screened-out.jsonl")))
    .map(([batch, index]) => `${batch}/${index}`));
  for (const name of Object.keys(batches).sort()) {
    const index = batches[name];
    const file = join(legacyDir, "judge-batches", name + ".json");
    const input = await readFile(file, "utf8");
    if (batchDigest(input) !== index.digest) throw new Error(`旧バッチハッシュ不一致 ${file}`);
    const [rows, pairs] = JSON.parse(input) as [JudgeQuestion[], JudgePair[]];
    const labelFile = join(legacyDir, "labels", name + ".jsonl");
    const labels = validatedLabels(await readFile(labelFile, "utf8"), pairs, labelFile);
    for (const [i, left, right] of pairs) {
      const a = index.questions[left - 1];
      const b = index.questions[right - 1];
      const x = current.get(a);
      const y = current.get(b);
      if (!x || !y || x.subject !== y.subject || x.sitting.id === y.sitting.id) continue;
      const oa = snapshots[a];
      const ob = snapshots[b];
      const source = `${labelFile}#${i} sha256=${index.digest}`;
      const label = labels.get(i)!;
      const key = pairKey(a, b);
      if (decisions.has(key) || pending.has(key)) throw new Error(`重複旧ラベル ${key}`);
      const verified = snapshotMatches(x, oa) && snapshotMatches(y, ob) &&
        batchMatches(rows[left - 1], oa) && batchMatches(rows[right - 1], ob);
      const omittedFigure = label === "same" && ((oa?.figure && !oa.refs.length && !oa.assets?.length) ||
        (ob?.figure && !ob.refs.length && !ob.assets?.length));
      if (omittedFigure || !verified || screened.has(`${name}/${i}`)) {
        pending.set(key, { a, b, source, priorLabel: label, reason: omittedFigure ? "旧原図が未収録" :
          !verified ? "旧バッチまたは原問題を現行入力と照合できない" : "旧暫定 different" });
      } else {
        set(a, b, label, "旧バッチと非省略原文・正答・出典・図の参照が一致", source);
      }
    }
  }
  if (Object.keys(batches).length) {
    const labelFiles = (await readdir(join(legacyDir, "labels"))).filter(file => file.endsWith(".jsonl")).sort();
    if (labelFiles.join(",") !== Object.keys(batches).sort().map(name => name + ".jsonl").join(",")) {
      throw new Error(`旧ラベルファイルの過不足 ${legacyDir}`);
    }
  }

  // The old automatic list had no judge batch. Recheck it against the
  // current original before merging and keep discrepancies in the queue.
  for (const [a, b] of lines<Edge>(await readOptional(join(legacyDir, "auto.jsonl")))) {
    const x = current.get(a);
    const y = current.get(b);
    if (!x || !y || x.subject !== y.subject || x.sitting.id === y.sitting.id) continue;
    const key = pairKey(a, b);
    const signature = strictTextKey(x);
    if (signature && signature === strictTextKey(y) && !decisions.has(key) && !pending.has(key)) {
      set(a, b, "same", "旧自動判定を現行の原文・条件・全肢・正答で再計算", join(legacyDir, "auto.jsonl"));
    } else {
      pending.set(key, { a, b, source: join(legacyDir, "auto.jsonl"), priorLabel: "same",
        reason: "旧自動判定の再計算に差異" });
    }
  }
  const exact = new Map<string, PilotQuestion[]>();
  for (const q of questions) {
    const fingerprint = strictTextKey(q);
    if (!fingerprint) continue;
    const group = exact.get(fingerprint) ?? [];
    for (const p of group) {
      const key = pairKey(q.id, p.id);
      const known = decisions.get(key);
      if (known && known.label !== "same") {
        pending.set(key, { a: p.id, b: q.id, reason: "現行全文一致と旧判定が矛盾", source: known.source, priorLabel: known.label });
      } else if (!known && !pending.has(key)) {
        set(p.id, q.id, "same", "原文・適用条件・全肢・正答一致。図を使用しない問題", "exact");
      }
    }
    group.push(q);
    exact.set(fingerprint, group);
  }
  for (const decision of reviewed) {
    if (!["same", "topic", "different"].includes(decision.label) || !decision.reason.trim() ||
        !set(decision.a, decision.b, decision.label, decision.reason, "reviewed")) throw new Error("再出題判定が不正");
  }

  const same = [...decisions.values()].filter(d => d.label === "same");
  const preferred = (d: RepeatDecision) => old.q[d.a] && old.q[d.a].g === old.q[d.b]?.g ? 0 : 1;
  same.sort((a, b) => preferred(a) - preferred(b) || pairKey(a.a, a.b).localeCompare(pairKey(b.a, b.b)));
  const groups = partitionGroups(questions.map(q => q.id), same.map(d => [d.a, d.b]), true);
  const membership = new Map(groups.flatMap((group, index) => group.map(id => [id, index] as const)));
  for (const { a, b, source } of same) {
    if (membership.get(a) === membership.get(b)) continue;
    for (const left of groups[membership.get(a)!]) {
      for (const right of groups[membership.get(b)!]) {
        const key = pairKey(left, right);
        const priorLabel = decisions.get(key)?.label;
        if (priorLabel !== "same" && decisions.get(key)?.source !== "reviewed" && !pending.has(key) &&
            current.get(left)!.sitting.id !== current.get(right)!.sitting.id) {
          pending.set(key, { a: left, b: right, reason: "same成分に未判定または異なるラベル", source, priorLabel });
        }
      }
    }
  }
  const changes = questions.flatMap(q => {
    const before = old.q[q.id]?.n5;
    const after = new Set(groups[membership.get(q.id)!].map(id => current.get(id)!.sitting.id)).size;
    return before === undefined || before === after ? [] : [{ questionId: q.id, before, after }];
  });
  const accepted: Edge[] = same.filter(d => membership.get(d.a) === membership.get(d.b)).map(d => [d.a, d.b]);
  return { groups, accepted, decisions: [...decisions.values()], pending: [...pending.values()], changes,
    priorAvailable: Object.keys(old.q).length > 0, priorRepeated: questions.filter(q => (old.q[q.id]?.n5 ?? 0) >= 2).length };
}
