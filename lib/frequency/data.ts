import "server-only";

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import type { Question } from "@/lib/questions/types";
import { FREQUENCY_PUBLIC, isFrequencyExamCode } from "./config";
import { combinationStatements, frequencyLevelName, type FrequencyChoice, type FrequencyDisplay } from "./display";

const index = z.int().nonnegative();
const ids = z.array(index);
const truth = z.union([z.literal(1), z.literal(0), z.null()]);
const sitting = z.tuple([index, z.string(), z.iso.date().nullish(), index.optional()]);
const v2Schema = z.object({
  v: z.literal(2),
  revision: z.string().optional(),
  y: index, d5: index.max(5), dAll: index,
  s: z.array(sitting),
  h: z.array(z.tuple([z.string(), ids])),
  g: z.array(ids), tg: z.array(ids), names: z.array(z.string()),
  u: z.array(ids), f: z.array(z.array(z.tuple([index, truth]))),
  k: z.union([z.literal(0), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  cuts: ids,
  q: z.record(z.string(), z.object({
    si: index, h: index, g: index, tg: index, p: index.max(700), l: index.nullable(),
    b: z.array(z.tuple([z.string(), index.nullable(), index.nullable(), truth])),
    bKind: z.literal("combination").optional(),
  })),
});
const v1Schema = z.object({
  v: z.literal(1).optional(), y: index, d5: index, dAll: index,
  s: z.array(z.tuple([index, z.string()], z.unknown())),
  g: z.array(ids), tg: z.array(ids).optional(),
  q: z.record(z.string(), z.object({
    g: index, tg: index.nullish(), n5: index.optional(), nAll: index.optional(), tn5: index.optional(),
  })),
});
const digest = z.string().regex(/^[a-f0-9]{64}$/u);
const manifestSchema = z.array(z.object({
  exam: z.string().refine(isFrequencyExamCode),
  source: z.enum(["questions", "exam-library"]),
  revision: digest,
  status: z.enum(["pending", "failed", "passed", "insufficient"]),
  levels: index.max(5),
  ranking: z.boolean(),
  frequentMode: z.boolean(),
  auditRevision: digest.nullish(),
  reviewedAt: z.string().nullish(),
  dataHash: digest.optional(),
}));
type FrequencyDataV1 = z.infer<typeof v1Schema>;
export type FrequencyDataV2 = z.infer<typeof v2Schema>;
type ManifestEntry = z.infer<typeof manifestSchema>[number];

const directory = join(process.cwd(), "data/frequency");
const read = (exam: string) => readFileSync(join(directory, `${exam}.json`));

function parseJson(contents: Buffer) {
  return JSON.parse(contents.toString("utf8")) as unknown;
}

type PublishedFrequency = { entry: ManifestEntry; data: FrequencyDataV2 };

function readPublication(): ReadonlyMap<string, PublishedFrequency> | null {
  try {
    const manifest = manifestSchema.parse(parseJson(read("manifest")));
    const exams = new Set<string>();
    const entries = new Map<string, PublishedFrequency>();
    for (const entry of manifest) {
      if (exams.has(entry.exam)) return null;
      exams.add(entry.exam);
      if (entry.status === "insufficient") {
        if (entry.ranking || entry.frequentMode || entry.levels !== 0) return null;
        continue;
      }
      if (entry.status !== "passed" || entry.auditRevision !== entry.revision || !entry.dataHash ||
          !entry.reviewedAt || !Number.isFinite(Date.parse(entry.reviewedAt))) return null;
      const bytes = read(entry.exam);
      if (createHash("sha256").update(bytes).digest("hex") !== entry.dataHash) return null;
      const data = v2Schema.parse(parseJson(bytes));
      if (data.k !== entry.levels || (data.revision !== undefined && data.revision !== entry.revision)) return null;
      entries.set(entry.exam, { entry, data });
    }
    return entries;
  } catch {
    return null;
  }
}

let publication: ReturnType<typeof readPublication> | undefined;
function readyPublication() {
  if (!FREQUENCY_PUBLIC) return null;
  // The manifest and its data are immutable within a deployment. Publish the
  // complete snapshot only after every publishable file passes validation.
  if (publication === undefined) publication = readPublication();
  return publication;
}

export function getPublishedFrequency(exam: string) {
  return readyPublication()?.get(exam) ?? null;
}

export function publishedFrequencyExams(source: ManifestEntry["source"]) {
  return [...(readyPublication()?.values() ?? [])].flatMap(({ entry }) => entry.source === source ? [entry] : []);
}

export function getFrequencyData(exam: string): FrequencyDataV1 | FrequencyDataV2 | null {
  if (!isFrequencyExamCode(exam)) return null;
  try {
    const raw = parseJson(read(exam));
    const current = v2Schema.safeParse(raw);
    return current.success ? current.data : v1Schema.parse(raw);
  } catch {
    return null;
  }
}

function recentSittings(data: Pick<FrequencyDataV1, "s" | "y">, sittings: readonly number[]) {
  return [...new Set(sittings)].filter(si => data.s[si] && data.s[si][0] > data.y - 5 && data.s[si][0] <= data.y);
}

export function getLegacyFrequency(data: FrequencyDataV1, id: string) {
  const q = Object.hasOwn(data.q, id) ? data.q[id] : undefined;
  if (!q || !data.g[q.g]) return null;
  const rounds = data.g[q.g];
  return {
    n5: q.n5 ?? recentSittings(data, rounds).length,
    ...(q.nAll === undefined ? {} : { nAll: q.nAll }),
    tn5: q.tn5 ?? (q.tg == null ? undefined : recentSittings(data, data.tg?.[q.tg] ?? []).length),
    sittings: recentSittings(data, rounds).map(si => data.s[si][1]),
  };
}

export function frequencyQuestion(data: FrequencyDataV2, id: string) {
  const q = Object.hasOwn(data.q, id) ? data.q[id] : undefined;
  if (!q || !recentSittings(data, [q.si]).length ||
      !data.h[q.h]?.[1].includes(q.si) || !data.names[q.tg]?.trim() ||
      !data.tg[q.tg]?.includes(q.si) || !data.g[q.g]?.includes(q.si)) return null;
  return q;
}

function getChoice(data: FrequencyDataV2, row: FrequencyDataV2["q"][string]["b"][number], si: number): FrequencyChoice | null {
  const [, sameId, judgmentId, verdict] = row;
  const same = recentSittings(data, sameId === null ? [si] : data.u[sameId] ?? []);
  const judgments = judgmentId === null ? [[si, verdict] as const] : data.f[judgmentId];
  if (!same.includes(si) || !judgments?.some(([round, value]) =>
    round === si && (value === null || value === verdict))) return null;
  const bySitting = new Map<number, Set<0 | 1 | null>>();
  for (const [round, value] of judgments) {
    if (!recentSittings(data, [round]).length) continue;
    const values = bySitting.get(round) ?? new Set();
    values.add(value);
    bySitting.set(round, values);
  }
  let yes = 0;
  let no = 0;
  for (const values of bySitting.values()) {
    if (values.size === 1 && values.has(1)) yes++;
    if (values.size === 1 && values.has(0)) no++;
  }
  return {
    same: same.length, judgments: bySitting.size,
    flip: verdict !== null && yes > 0 && no > 0,
    ...(yes + no === bySitting.size ? { truth: { yes, no } } : {}),
  };
}

export function projectQuestionFrequency(
  data: FrequencyDataV2, id: string, prompt = "", choiceKeys: readonly string[] = [],
): FrequencyDisplay | undefined {
  const q = frequencyQuestion(data, id);
  if (!q) return;
  const subjectSittings = recentSittings(data, data.h[q.h][1]);
  const years = [...new Set(subjectSittings.map(si => data.s[si][0]))].sort((a, b) => a - b);
  if (years.length < 3) return;
  const inSubject = new Set(subjectSittings);
  const labels = (rounds: number[]) => recentSittings(data, rounds).filter(si => inSubject.has(si))
    .sort((a, b) => data.s[b][0] - data.s[a][0] || b - a).map(si => data.s[si][1]);
  const choices = Object.fromEntries(q.b.flatMap(row => {
    const choice = getChoice(data, row, q.si);
    return choice ? [[row[0], choice] as const] : [];
  }));
  const weight = (rounds: readonly number[]) => recentSittings(data, rounds)
    .filter(si => inSubject.has(si)).reduce((sum, si) => sum + 10 + data.s[si][0] - data.y, 0);
  const choiceGroups = q.b.flatMap(([key, sameId, judgmentId]) => {
    const choice = choices[key];
    if (!choice) return [];
    const sittings = choice.flip && judgmentId !== null ? (data.f[judgmentId] ?? []).map(([si]) => si)
      : sameId === null ? [q.si] : data.u[sameId] ?? [];
    return [{ choice, sittings, weight: sittings.length > 1 ? weight(sittings) : 0 }];
  }).sort((a, b) => b.weight - a.weight || b.choice.same - a.choice.same);
  const best = choiceGroups[0];
  const statements = q.b.length && q.bKind === undefined ? combinationStatements(prompt) : undefined;
  return {
    level: q.l && frequencyLevelName(q.l, data.k) ? q.l : null,
    levels: data.k, years: years.length, period: `${years[0]}〜${years.at(-1)}年度`,
    topic: data.names[q.tg], topicSittings: labels(data.tg[q.tg]), sameSittings: labels(data.g[q.g]),
    bestChoice: best?.choice, choiceSittings: best ? labels(best.sittings) : [], choices,
    combination: q.bKind === "combination" ||
      !!(statements && statements.size >= 2 && q.b.every(([key]) => statements.has(key)) &&
        (!choiceKeys.length || q.b.some(([key]) => !choiceKeys.includes(key)))),
  };
}

export function getQuestionFrequency({ exam, id, question, choices }: { exam: string; id: string; question?: string; choices?: Question["choices"] }) {
  const source = getPublishedFrequency(exam);
  return source?.entry.source === "questions" ? projectQuestionFrequency(source.data, id, question, Object.keys(choices ?? {})) : undefined;
}
