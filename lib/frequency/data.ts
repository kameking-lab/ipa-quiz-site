import "server-only";

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import type { ChoiceKey, Question } from "@/lib/questions/types";
import { FREQUENCY_PUBLIC, isFrequencyExamCode } from "./config";
import { frequencyLevelName, type FrequencyDisplay } from "./display";

const index = z.int().nonnegative();
const ids = z.array(index);
const truth = z.union([z.literal(1), z.literal(0), z.null()]);
const sitting = z.tuple([index, z.string(), z.iso.date().nullish(), index.optional()]);
const v2Schema = z.object({
  v: z.literal(2),
  revision: z.string().optional(),
  levelLabel: z.string().min(1),
  order: z.array(z.string()),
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
    display: z.object({
      evidence: z.object({ line: z.string(), source: z.object({ questionId: z.string() }).optional() }).optional(),
      choices: z.record(z.string(), z.object({ line: z.string() })).default({}),
    }).optional(),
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
      if (entry.status !== "passed") continue;
      if (entry.auditRevision !== entry.revision || !entry.dataHash ||
          !entry.reviewedAt || !Number.isFinite(Date.parse(entry.reviewedAt))) return null;
      const bytes = read(entry.exam);
      if (createHash("sha256").update(bytes).digest("hex") !== entry.dataHash) return null;
      const data = v2Schema.parse(parseJson(bytes));
      if (data.k !== entry.levels || (data.revision !== undefined && data.revision !== entry.revision) ||
          data.order.length !== Object.keys(data.q).length || new Set(data.order).size !== data.order.length ||
          data.order.some(id => !Object.hasOwn(data.q, id))) return null;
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

export function getFrequencyData(exam: string): FrequencyDataV2 | null {
  if (!isFrequencyExamCode(exam)) return null;
  try {
    return v2Schema.parse(parseJson(read(exam)));
  } catch {
    return null;
  }
}

export function frequencyQuestion(data: FrequencyDataV2, id: string) {
  const q = Object.hasOwn(data.q, id) ? data.q[id] : undefined;
  if (!q || !data.s[q.si] || !data.h[q.h]?.[1].includes(q.si) || !data.names[q.tg]?.trim() ||
      !data.tg[q.tg]?.includes(q.si) || !data.g[q.g]?.includes(q.si)) return null;
  return q;
}

export function projectQuestionFrequency(data: FrequencyDataV2, id: string): FrequencyDisplay | undefined {
  const q = frequencyQuestion(data, id);
  if (!q || data.d5 < 3) return;
  const evidence = q.display?.evidence?.line;
  return {
    level: q.l && frequencyLevelName(q.l, data.k) ? q.l : null,
    levels: data.k,
    levelLabel: data.levelLabel,
    evidence: evidence?.trim() ? evidence : undefined,
    choices: Object.fromEntries(Object.entries(q.display?.choices ?? {}).filter(([, choice]) => choice.line.trim())),
    combination: q.bKind === "combination",
  };
}

export async function getQuestionFrequency(question: Question): Promise<FrequencyDisplay | undefined> {
  const source = getPublishedFrequency(question.exam);
  if (source?.entry.source !== "questions") return;
  const { data } = source;
  const display = projectQuestionFrequency(data, question.id);
  if (!display?.evidence) return display;

  // Render stable original choice keys using each question's printed labels.
  // Combination statements retain their original statement keys.
  let evidence = display.evidence;
  if (!display.combination) {
    evidence = evidence.replace(/^肢([アイウエオ])(?=は|と)/u,
      (_, key: ChoiceKey) => `肢${choiceDisplayLabel(question, key)}`);
  }
  const citedId = data.q[question.id].display?.evidence?.source?.questionId;
  const cited = citedId ? data.q[citedId] : undefined;
  const citedKey = /(問\d+ )肢([アイウエオ])(?=と正誤が反転|でも確認)/u;
  if (cited && cited.bKind !== "combination" && citedKey.test(evidence)) {
    const candidates = await getQuestionsForExam(question.exam).catch(() => []);
    const citedQuestion = candidates.find(q => q.id === citedId);
    if (citedQuestion) {
      evidence = evidence.replace(citedKey,
        (_, prefix: string, key: ChoiceKey) => `${prefix}肢${choiceDisplayLabel(citedQuestion, key)}`);
    } else {
      // The quoted choice cannot be identified from the current question corpus.
      return { ...display, evidence: undefined };
    }
  }
  return { ...display, evidence };
}
