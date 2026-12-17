import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pairKey } from "../stage-e";
import type { PilotQuestion } from "./corpus";
import type { calculateFrequency } from "./data";
import type { RepeatDecision } from "./repeats";
import type { Statement } from "./statements";

type Computation = ReturnType<typeof calculateFrequency>;
interface Evidence {
  results: Computation["rows"];
  tables: Pick<Computation, "s" | "h" | "g" | "tg" | "u" | "f">;
  repeatGroups: string[][];
}

const counts = {
  "rodo-anzen-consultant": 225, kenchikushi1: 624, kenchikushi2: 500, "mokuzo-kenchikushi": 500,
  "jidosha-2-chassis": 120, "jidosha-2-diesel": 318, "jidosha-2-gasoline": 319, "jidosha-2-motorcycle": 200,
  "jidosha-3-chassis": 240, "jidosha-3-diesel": 240, "jidosha-3-gasoline": 240, "jidosha-3-motorcycle": 120,
  "jidosha-body": 319, "jidosha-electrical": 240,
};

function read<T>(dir: string, name: string): T {
  return JSON.parse(readFileSync(join(dir, name + ".json"), "utf8")) as T;
}

function assertLegacyRegressions(exam: string, groupById: ReadonlyMap<string, string[]>) {
  const ids = (suffixes: string[]) => suffixes.map(suffix => "jidosha-" + suffix);
  const check = (members: string[]) => {
    for (const id of members) assert.deepEqual(groupById.get(id), [...members].sort(), id);
  };
  if (exam === "jidosha-2-diesel") check(ids([
    "2022-first-2-diesel-q07", "2023-second-2-diesel-q07", "2024-first-2-diesel-q11",
    "2024-second-2-diesel-q10", "2026-first-2-diesel-q10",
  ]));
  if (exam === "jidosha-2-gasoline") {
    check(ids(["2023-first-2-gasoline-q14", "2024-second-2-gasoline-q15", "2026-first-2-gasoline-q07"]));
    check(ids(["2024-first-2-gasoline-q07", "2025-second-2-gasoline-q08"]));
  }
  if (exam === "jidosha-3-diesel") {
    const timer = ids(["2022-first-3-diesel-q12", "2023-second-3-diesel-q12", "2024-second-3-diesel-q11"]);
    for (const id of timer) {
      const group = groupById.get(id);
      assert.ok(group);
      assert.ok(group.includes(id));
      assert.equal(group.filter(other => timer.includes(other)).length, 1);
    }
    check(ids(["2024-first-3-diesel-q10", "2025-second-3-diesel-q11"]));
  }
  if (exam === "jidosha-3-gasoline") {
    const [a, b] = ids(["2022-first-3-gasoline-q16", "2022-second-3-gasoline-q18"]);
    assert.ok(groupById.has(a) && groupById.has(b));
    assert.ok(!groupById.get(a)!.includes(b));
  }
}

export function verifyPilotArtifacts(root: string) {
  const allIds = new Set<string>();
  let unresolved = 0;
  for (const [exam, count] of Object.entries(counts)) {
    const dir = join(root, exam);
    const { questions, y } = read<{ questions: PilotQuestion[]; y: number }>(dir, "questions");
    const { results, tables, repeatGroups } = read<Evidence>(dir, "evidence");
    const decisions = read<RepeatDecision[]>(dir, "repeat-decisions");
    const statements = read<{ statements: Statement[] }[]>(dir, "statements").flatMap(row => row.statements);
    const statementIndex = new Map(statements.map(s => [s.id, s]));
    const groupById = new Map(repeatGroups.flatMap(group => group.map(id => [id, group] as const)));
    const byId = new Map(questions.map(q => [q.id, q]));
    const same = new Set(decisions.filter(d => d.label === "same").map(d => pairKey(d.a, d.b)));
    assert.equal(questions.length, count, exam);
    assert.equal(results.length, count, exam);
    assert.equal(groupById.size, count, exam);
    assert.equal(byId.size, count, exam);
    assert.equal(new Set(results.map(row => row.questionId)).size, count, exam);
    if (exam === "rodo-anzen-consultant") {
      assert.equal(questions.filter(q => q.subject === "産業安全一般").length, 150);
      assert.equal(questions.filter(q => q.subject === "産業安全関係法令").length, 75);
      assert.equal(questions.filter(q => q.id.startsWith("cskohyo-20261020-safety-law-")).length, 15);
      assert.deepEqual(["イ", "ロ", "ハ", "ニ"].map(key =>
        statementIndex.get(JSON.stringify(["cskohyo-CS20251901-q27", key]))?.truth), [0, 1, 1, 0]);
    }
    for (const group of repeatGroups) {
      for (const [i, a] of group.entries()) {
        for (const b of group.slice(i + 1)) assert.ok(same.has(pairKey(a, b)), pairKey(a, b));
      }
    }
    assertLegacyRegressions(exam, groupById);
    if (results.every(row => row.ABC !== null)) {
      const data = read<NonNullable<Computation["data"]>>(join(root, "data"), exam);
      const size = results.length;
      assert.equal(data.v, 2);
      assert.equal(Object.keys(data.q).length, size);
      const countsByLevel = new Map<number | null, number>();
      const equalScores = new Map<number, number | null>();
      for (const row of results) {
        const entry = data.q[row.questionId];
        assert.deepEqual([entry.si, entry.h, entry.g, entry.tg, entry.p, entry.b],
          [row.si, row.h, row.g, row.tg, row.ABC, row.b]);
        if (equalScores.has(entry.p)) assert.equal(equalScores.get(entry.p), entry.l);
        countsByLevel.set(entry.l, (countsByLevel.get(entry.l) ?? 0) + 1);
        equalScores.set(entry.p, entry.l);
      }
      const cuts: readonly number[] = data.cuts;
      assert.equal(cuts.length, Math.max(0, data.k - 1));
      if (data.k === 0) assert.deepEqual([...countsByLevel.keys()], [null]);
      else {
        const zeroCount = results.filter(row => row.ABC === 0).length;
        const omitZero = 2 * zeroCount >= size;
        const gradedSize = size - (omitZero ? zeroCount : 0);
        assert.equal(countsByLevel.get(null) ?? 0, omitZero ? zeroCount : 0);
        countsByLevel.delete(null);
        assert.equal(countsByLevel.size, data.k);
        for (const count of countsByLevel.values()) assert.ok(count >= 3 && count >= gradedSize * 0.05);
        const scores = [...equalScores.keys()].sort((a, b) => b - a);
        for (const [i, score] of scores.entries()) {
          if (cuts.includes(score)) assert.ok(score > scores[i + 1]);
          assert.equal(equalScores.get(score), omitZero && score === 0 ? null : 1 + cuts.filter(cut => score >= cut).length);
        }
      }
    }
    const weighted = (indices: number[], minimum: number) => {
      assert.equal(indices.length, new Set(indices).size, "同じ実施回を重複計上");
      return indices.length < minimum ? 0 : indices.reduce((sum, i) => {
        const age = y - tables.s[i][0];
        assert.ok(age >= 0 && age <= 4);
        return sum + 10 - age;
      }, 0);
    };
    for (const row of results) {
      const q = byId.get(row.questionId)!;
      assert.ok(!allIds.has(q.id), q.id);
      allIds.add(q.id);
      const [subject, eligibleRuns] = tables.h[row.h];
      assert.equal(q.subject, subject);
      assert.equal(tables.s[row.si][0], q.sitting.year);
      const denominator = weighted(eligibleRuns, 1);
      const b = Math.max(0, ...row.b.map(([key, index, variant, truth]) => {
        const occurrence = statementIndex.get(JSON.stringify([q.id, key]))!;
        assert.equal(occurrence.truth, truth);
        assert.ok(tables.u[index].includes(row.si));
        assert.ok(tables.f[variant].some(([i]) => i === row.si));
        return weighted([...new Set(tables.f[variant].map(([i]) => i))], 2);
      }));
      const c = weighted(tables.g[row.g], 2);
      const a = row.tg === null ? null : weighted(tables.tg[row.tg], 2);
      assert.deepEqual(row.weights, { a, b, c, D: denominator });
      assert.deepEqual([row.A, row.AB, row.ABC], a === null ? [null, null, null] : [
        Math.round((100 * a) / denominator),
        Math.round((100 * a + 200 * b) / denominator),
        Math.round((100 * a + 200 * b + 400 * c) / denominator),
      ]);
      if (a === null) unresolved++;
    }
  }
  assert.equal(allIds.size, 4205);
  return { size: allIds.size, unresolved };
}

if (require.main === module) console.log(verifyPilotArtifacts(process.argv[2]));
