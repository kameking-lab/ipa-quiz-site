// POST /api/account/study-plan-sync
//
// ログインユーザーのみ。学習計画（payload + progress を JSON で）を
// last-write-wins マージし、DB の全計画を返す。
//
// Body: { entries: StudyPlanSyncEntry[] }
// Response: { entries: StudyPlanSyncEntry[], merged: number, total: number }
//
// 未ログイン → 401 / DB 未設定 → 503

import { NextResponse } from "next/server";
import { isDeletedPlan } from "@/lib/sync/limits";
import { Prisma } from "@prisma/client";
import { isTimestamp } from "@/lib/sync/history-protocol";
import { readSyncRequest, syncError } from "@/lib/sync/request-server";
import { saveSnapshot, snapshotChanges, SyncConflict } from "@/lib/sync/quota-server";
import { prisma } from "@/lib/db/prisma";
import { preserveStudyWeekdays } from "@/lib/study-plan/pace-compat";
import type { StudyPlanSyncEntry } from "@/lib/sync/types";

export const runtime = "nodejs";

function isEntry(x: unknown): x is StudyPlanSyncEntry {
  if (!x || typeof x !== "object") return false;
  const e = x as Record<string, unknown>;
  return (
    typeof e.id === "string" &&
    isTimestamp(e.updatedAt) &&
    (e.createdAt == null || isTimestamp(e.createdAt)) &&
    e.payload !== undefined
  );
}

export async function POST(req: Request) {
  const request = await readSyncRequest(req, "plans");
  if (request instanceof Response) return request;
  const { userId, entries: incoming, body } = request;
  if (!incoming.every(isEntry)) return syncError("invalid_entry", 400);

  const merged = incoming.length && await saveSnapshot(userId, async tx => {
    // Include old formats, activity, progress and deletion markers, even when
    // the requesting client cannot display them.
    const existing = await tx.studyPlan.findMany({
      where: { userId },
      select: { id: true, updatedAt: true, createdAt: true, payload: true, progress: true },
    });
    const current = new Map(existing.map(row => [row.id, row]));
    const rows = [];
    for (const e of incoming) {
      const prev = current.get(e.id);
      if (prev && e.updatedAt <= prev.updatedAt.getTime()) continue;
      const row = {
        id: e.id,
        createdAt: prev?.createdAt ?? new Date(e.createdAt ?? e.updatedAt),
        updatedAt: new Date(e.updatedAt),
        payload: preserveStudyWeekdays(e.payload, prev?.payload) as Prisma.JsonValue,
        progress: (e.progress ?? null) as Prisma.JsonValue,
      };
      rows.push(row);
      current.set(e.id, row);
    }
    const changes = snapshotChanges("plans", existing, rows, r => r.id,
      r => [r.id, r.payload, r.progress ?? null], r => isDeletedPlan(r.payload));
    for (const { row, prev } of changes.accepted) {
      const data = {
        payload: row.payload ?? Prisma.JsonNull,
        progress: row.progress ?? Prisma.JsonNull,
        updatedAt: row.updatedAt,
      };
      if (prev) {
        const updated = await tx.studyPlan.updateMany({
          where: { id: row.id, userId, updatedAt: prev.updatedAt },
          data: { ...data, version: { increment: 1 } },
        });
        if (!updated.count) throw new SyncConflict();
      } else {
        // IDs are global and supplied by the client. Never upsert a foreign ID.
        const clash = await tx.studyPlan.findUnique({ where: { id: row.id }, select: { userId: true } });
        if (clash) throw new SyncConflict();
        await tx.studyPlan.create({ data: { id: row.id, userId, createdAt: row.createdAt, ...data, version: 1 } });
      }
    }
    return { merged: changes.merged, limitReached: changes.limitReached };
  }).catch((err: unknown) => {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return syncError("sync_retry", 409);
    }
    throw err;
  });
  if (merged instanceof Response) return merged;

  const all = await prisma.studyPlan.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
  });
  // Older clients cast every returned payload to the original task planner.
  // Only clients explicitly supporting tagged pace/activity JSON receive it.
  const visible = all.filter((row: { payload: unknown }) => body.includePace === true ||
    !row.payload || typeof row.payload !== "object" || !("kind" in row.payload));
  const entries: StudyPlanSyncEntry[] = visible.map(
    (r: { id: string; payload: unknown; progress: unknown; createdAt: Date; updatedAt: Date }) => ({
      id: r.id,
      payload: r.payload,
      progress: r.progress ?? undefined,
      createdAt: r.createdAt.getTime(),
      updatedAt: r.updatedAt.getTime(),
    }),
  );

  return NextResponse.json({ entries, merged, total: visible.length });
}
