import { permittedBatch } from "@/lib/billing/content-grant";
import { requiresPracticeContentGrant } from "@/lib/billing/practice-access";
import { NextResponse } from "next/server";
import { z } from "zod";
import { findQuestionById } from "@/lib/questions/pool-server";
import type { Question } from "@/lib/questions/types";
import { isReviewQuestion, REVIEW_BATCH_SIZE } from "@/lib/learning/review-due";
import { limitQuestionRequests } from "@/lib/rate-limit/questionRequests";
import { EXAM_LABELS } from "@/lib/utils";

export const runtime = "nodejs";

// buildReviewRequest includes every scheduled ID in historyIds.

const ReviewRecordSchema = z.object({
  nextReviewAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

const BodySchema = z.object({
  view: z.literal("queue").optional(),
  exam: z.string().refine((value) => Object.hasOwn(EXAM_LABELS, value)).optional(),
  historyIds: z.array(z.string().min(1).max(120)).max(REVIEW_BATCH_SIZE),
  reviewStore: z.custom<Record<string, unknown>>((value) =>
    value !== null && typeof value === "object" && !Array.isArray(value) &&
    Object.keys(value).length <= REVIEW_BATCH_SIZE,
  ).pipe(z.record(z.string(), ReviewRecordSchema)),
  today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

export async function POST(req: Request) {
  let parsed;
  try {
    parsed = BodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "invalid body" }, {
      status: 400, headers: { "Cache-Control": "private, no-store" },
    });
  }

  const denial = await limitQuestionRequests(req, "review");
  if (denial) return denial;
  const { today, exam } = parsed;
  let { historyIds, reviewStore } = parsed;
  const historyQuestions = new Map<string, Question | undefined>();
  if (exam) {
    // Resolve actual question metadata: qualification codes and IDs can contain hyphens.
    const historyIdSet = new Set(historyIds);
    const scopedIds = new Set<string>();
    for (const id of new Set([...historyIdSet, ...Object.keys(reviewStore)])) {
      const question = await findQuestionById(id);
      if (historyIdSet.has(id)) historyQuestions.set(id, question);
      if (question?.exam === exam) scopedIds.add(id);
    }
    historyIds = historyIds.filter((id) => scopedIds.has(id));
    reviewStore = Object.fromEntries(Object.entries(reviewStore).filter(([id]) => scopedIds.has(id)));
  }

  const dueQuestions: Question[] = [];
  const futureDates: string[] = [];

  for (const [, record] of Object.entries(reviewStore)) {
    if (record.nextReviewAt > today) futureDates.push(record.nextReviewAt);
  }
  futureDates.sort();

  for (const id of historyIds) {
    const record = reviewStore[id];
    if (record && record.nextReviewAt > today) continue;

    // A stored undefined means this ID was already looked up and was missing.
    if (!historyQuestions.has(id)) historyQuestions.set(id, await findQuestionById(id));
    const q = historyQuestions.get(id);
    if (q && isReviewQuestion(q)) dueQuestions.push(q);
  }

  const ordered = shuffle(dueQuestions);
  const summary = { seenCount: historyIds.length, scheduledCount: Object.keys(reviewStore).length, nextReviewDate: futureDates[0] ?? null };
  const options = { headers: { "Cache-Control": "private, no-store" } };
  if (parsed.view === "queue" && requiresPracticeContentGrant(req, true)) {
    return NextResponse.json({ ...summary, questions: ordered.map(({ id, exam }) => ({ id, exam })) }, options);
  }
  const permitted = await permittedBatch(req, ordered, { app: true });
  if(permitted.response)return permitted.response;
  return NextResponse.json({ ...summary, questions: permitted.rows }, options);
}
