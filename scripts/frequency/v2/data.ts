import type { PilotQuestion } from "./corpus";
import { annualWeight, frequencyLevels, occurrenceWeight } from "./levels";
import type { Statement, Truth } from "./statements";
import type { Topic } from "./topics";

type ChoiceRow = [string, number, number, Truth];

function memberships(groups: readonly string[][]) {
  return new Map(groups.flatMap((group, i) => group.map(id => [id, i] as const)));
}

export function calculateFrequency(
  questions: PilotQuestion[], y: number, dAll: number,
  dictionary: Topic[], topics: ReadonlyMap<string, string>,
  repeats: string[][], statements: Statement[], identical: string[][], variants: string[][],
  preserveMixedTruth = false,
) {
  const byId = new Map(questions.map(q => [q.id, q]));
  const sit = [...new Map(questions.map(q => [q.sitting.id, q.sitting])).values()]
    .sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  const years = new Set(sit.map(s => s.year));
  const s = sit.map(row => [row.year, row.label] as const);
  const sitIndex = new Map(sit.map((row, i) => [row.id, i]));
  const weights = sit.map(row => annualWeight(y, row.year));
  function runs(sittings: readonly string[]) {
    return [...new Set(sittings)].map(id => {
      const index = sitIndex.get(id);
      if (index === undefined || !weights[index]) throw new Error(`集計窓外の実施回 ${id}`);
      return index;
    }).sort((a, b) => a - b);
  }
  function questionRuns(ids: string[]) {
    return runs(ids.map(id => byId.get(id)!.sitting.id));
  }

  const officialSubjects = ["産業安全一般", "産業安全関係法令", "keikaku", "kankyo-setsubi", "houki", "kozo", "sekou",
    "gakka-I", "gakka-II", "gakka-III", "gakka-IV", "gakka"];
  const subjects = [...new Set(questions.map(q => q.subject))]
    .sort((a, b) => officialSubjects.indexOf(a) - officialSubjects.indexOf(b) || a.localeCompare(b));
  const h = subjects.map(subject => [subject, questionRuns(questions.filter(q => q.subject === subject).map(q => q.id))] as const);
  const denominator = h.map(([, indices]) => indices.reduce((sum, si) => sum + weights[si], 0));
  const topicIds = dictionary.map(topic => topic.topicId);
  const topicGroups = topicIds.map(topicId => questions.filter(q => topics.get(q.id) === topicId).map(q => q.id));
  const names = dictionary.map(topic => topic.name);
  const tg = topicGroups.map(questionRuns);
  const g = repeats.map(questionRuns);
  const repeatMembership = memberships(repeats);
  const byStatement = new Map(statements.map(statement => [statement.id, statement]));
  const exactMembership = memberships(identical);
  const variantMembership = memberships(variants);
  const u = identical.map(group => runs(group.map(id => byStatement.get(id)!.sitting)));
  const f = variants.map(group => {
    const occurrences = new Map<number, Set<Truth>>();
    for (const id of group) {
      const statement = byStatement.get(id)!;
      const index = sitIndex.get(statement.sitting)!;
      const truths = occurrences.get(index) ?? new Set<Truth>();
      truths.add(statement.truth);
      occurrences.set(index, truths);
    }
    return [...occurrences].sort(([a], [b]) => a - b)
      .flatMap(([index, truths]): [number, Truth][] => {
        if (!preserveMixedTruth) return [[index, truths.size === 1 ? [...truths][0] : null]];
        const confirmed = ([0, 1] as const).filter(value => truths.has(value));
        return confirmed.length ? confirmed.map(value => [index, value]) : [[index, null]];
      });
  });

  const perQuestion = new Map<string, Statement[]>();
  for (const statement of statements) {
    const items = perQuestion.get(statement.questionId) ?? [];
    items.push(statement);
    perQuestion.set(statement.questionId, items);
  }
  const rows = questions.map(q => {
    const subject = subjects.indexOf(q.subject);
    const si = sitIndex.get(q.sitting.id)!;
    const group = repeatMembership.get(q.id)!;
    const topic = topicIds.indexOf(topics.get(q.id) ?? "");
    const b = (perQuestion.get(q.id) ?? []).map((statement): ChoiceRow => [
      statement.key, exactMembership.get(statement.id)!, variantMembership.get(statement.id)!, statement.truth,
    ]);
    const D = denominator[subject];
    const allowedRuns = h[subject][1];
    const compatible = (indices: readonly number[]) => indices.includes(si) && indices.every(i => allowedRuns.includes(i));
    if (!compatible(g[group]) || (topic >= 0 && !compatible(tg[topic])) ||
        b.some(([, exact, variant]) => !compatible(u[exact]) || !compatible(f[variant].map(([i]) => i)))) {
      throw new Error(`実施回の参照不整合 ${q.id}`);
    }
    const aWeight = topic < 0 ? null : occurrenceWeight(tg[topic], weights);
    const choiceWeights = b.map(([, , variant]) => occurrenceWeight(f[variant].map(([index]) => index), weights));
    const bWeight = Math.max(0, ...choiceWeights);
    const cWeight = occurrenceWeight(g[group], weights);
    const points = (a: number, b: number, c: number) => Math.round((100 * a + 200 * b + 400 * c) / D);
    return {
      questionId: q.id, si, h: subject, g: group, tg: topic < 0 ? null : topic, b,
      weights: { a: aWeight, b: bWeight, c: cWeight, D },
      strongestChoices: bWeight === 0 ? [] : b.filter((_, i) => choiceWeights[i] === bWeight).map(([key]) => key),
      A: aWeight === null ? null : points(aWeight, 0, 0),
      AB: aWeight === null ? null : points(aWeight, bWeight, 0),
      ABC: aWeight === null ? null : points(aWeight, bWeight, cWeight),
      B: points(0, bWeight, 0), C: points(0, 0, cWeight),
    };
  });
  const complete = rows.every(row => row.ABC !== null);
  const eligible = years.size >= 2;
  const levels = frequencyLevels(complete && eligible ? rows.map(row => row.ABC!) : []);
  const data = complete ? {
    v: 2, y, d5: years.size, dAll, s, h, g, tg, names, u, f, k: levels.k, cuts: levels.cuts,
    q: Object.fromEntries(rows.map(row => [row.questionId, {
      si: row.si, h: row.h, g: row.g, tg: row.tg!, p: row.ABC!, l: levels.level(row.ABC!), b: row.b,
    }])),
  } : null;
  return { data, rows, s, h, g, tg, u, f, sit, topicGroups, levels, eligible };
}
