// POST /api/account/custom-tag-sync
//
// ログインユーザーのみ。ユーザーのタグカタログ（name/color/sortOrder）を
// last-write-wins マージし、DB の全カタログを返す。
//
// Body: { entries: CustomTagSyncEntry[] }
// Response: { entries: CustomTagSyncEntry[], merged: number, total: number }
//
// 未ログイン → 401 / DB 未設定 → 503

import { NextResponse } from "next/server";
import { isTimestamp } from "@/lib/sync/history-protocol";
import { readSyncRequest, syncError } from "@/lib/sync/request-server";
import { saveSnapshot, snapshotChanges } from "@/lib/sync/quota-server";
import { prisma } from "@/lib/db/prisma";
import type { CustomTagSyncEntry } from "@/lib/sync/types";

export const runtime = "nodejs";

function isEntry(x: unknown): x is CustomTagSyncEntry {
  if (!x || typeof x !== "object") return false;
  const e = x as Record<string, unknown>;
  return typeof e.name === "string" && !!e.name && isTimestamp(e.updatedAt);
}

export async function POST(req: Request) {
  const request = await readSyncRequest(req, "tags");
  if (request instanceof Response) return request;
  const { userId, entries: incoming } = request;
  if (!incoming.every(isEntry)) return syncError("invalid_entry", 400);

  if (incoming.some(e => e.name.length > 40)) return syncError("entry_too_large", 413);
  const merged = incoming.length && await saveSnapshot(userId, async tx => {
    const existing = await tx.customTag.findMany({
      where: { userId },
      select: { name: true, updatedAt: true, color: true, sortOrder: true },
    });
    const rows = incoming.map(e => ({
      name: e.name,
      color: String(e.color ?? "zinc").slice(0, 16),
      sortOrder: Number.isFinite(e.sortOrder) ? Number(e.sortOrder) : 0,
      updatedAt: new Date(e.updatedAt),
    }));
    const { accepted, merged, limitReached } = snapshotChanges("tags", existing, rows,
      r => r.name, r => [r.name, r.color]);
    const fresh = accepted.filter(change => !change.prev).map(({ row }) => ({ ...row, userId, version: 1 }));
    if (fresh.length) await tx.customTag.createMany({ data: fresh });
    for (const { row, prev } of accepted) {
      if (!prev) continue;
      await tx.customTag.update({
        where: { userId_name: { userId, name: row.name } },
        data: { ...row, version: { increment: 1 } },
      });
    }
    return { merged, limitReached };
  });
  if (merged instanceof Response) return merged;

  const all = await prisma.customTag.findMany({
    where: { userId },
    orderBy: { sortOrder: "asc" },
  });
  const entries: CustomTagSyncEntry[] = all.map(
    (r: { name: string; color: string; sortOrder: number; updatedAt: Date }) => ({
      name: r.name,
      color: r.color,
      sortOrder: r.sortOrder,
      updatedAt: r.updatedAt.getTime(),
    }),
  );

  return NextResponse.json({ entries, merged, total: all.length });
}
