"use client";

import { LS_KEYS } from "@/lib/storage/keys";
import { readOwnership, readSyncAccount } from "@/lib/sync/ownership";
import { snapshotBatches } from "@/lib/sync/limits";
import type { StudyPlanSyncEntry } from "@/lib/sync/types";
import { getPaceSyncEntries, mergePaceSyncEntries } from "./pace-storage";
import { getWeaknessWeekEntries, mergeWeaknessWeekEntries } from "@/lib/me/weakness-week";

/** Auto-sync only this feature's data. Does not opt older history/bookmarks into cloud sync. */
export async function syncPacePlans(readAccount = readSyncAccount): Promise<"ok" | "local-only" | "retry" | "limitReached"> {
  try {
    const account = await readAccount();
    if (!account) return "local-only";
    const owner = localStorage.getItem(LS_KEYS.paceSyncOwner);
    if ((owner && owner !== account.id) || readOwnership(account.id) === "different") return "local-only";
    if (!owner) {
      if (readAccount !== readSyncAccount) {
        // A shared display lookup cannot claim an unowned plan after an account switch.
        if ((await readSyncAccount())?.id !== account.id) return "local-only";
        const currentOwner = localStorage.getItem(LS_KEYS.paceSyncOwner);
        if ((currentOwner && currentOwner !== account.id) || readOwnership(account.id) === "different") return "local-only";
      }
      localStorage.setItem(LS_KEYS.paceSyncOwner, account.id);
    }
    const ownsPlans = () => localStorage.getItem(LS_KEYS.paceSyncOwner) === account.id && readOwnership(account.id) !== "different";
    const stillOwned = async () => ownsPlans() && (await readSyncAccount())?.id === account.id && ownsPlans();
    async function exchange(entries: StudyPlanSyncEntry[]): Promise<StudyPlanSyncEntry[] | "limitReached"> {
      const response = await fetch("/api/account/study-plan-sync", { method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ entries, expectedUserId: account!.id, includePace: true }) });
      if (response.status === 413) return "limitReached";
      if (!response.ok) throw new Error("sync_unavailable");
      const body: unknown = await response.json();
      if (body && typeof body === "object" && "limitReached" in body && body.limitReached) return "limitReached";
      if (!body || typeof body !== "object" || !("entries" in body) || !Array.isArray(body.entries)) throw new Error("invalid_sync");
      return body.entries.filter((entry: unknown): entry is StudyPlanSyncEntry => !!entry && typeof entry === "object" &&
        "id" in entry && typeof entry.id === "string" && "updatedAt" in entry && typeof entry.updatedAt === "number" && "payload" in entry);
    }
    // Read before upload: union immutable actions before the existing LWW endpoint writes a row.
    const remote = await exchange([]);
    if (!(await stillOwned())) return "local-only";
    if (remote === "limitReached") return remote;
    mergePaceSyncEntries(remote);
    const remoteWeeks = mergeWeaknessWeekEntries(account.id, remote);
    const entries = [...getPaceSyncEntries(), ...getWeaknessWeekEntries(account.id).filter(week => !remoteWeeks.has(week.id))];
    let limited = false;
    if (entries.length) for (const batch of snapshotBatches("plans", entries)) {
      if (!(await stillOwned())) return "local-only";
      const latest = await exchange(batch);
      if (!(await stillOwned())) return "local-only";
      if (latest === "limitReached") {
        limited = true;
        continue;
      }
      mergePaceSyncEntries(latest);
      mergeWeaknessWeekEntries(account.id, latest);
    }
    return limited ? "limitReached" : "ok";
  } catch { return "retry"; }
}
/** No toast, consent checkbox, or additional button. Offline writes stay local. */
export function startPaceAutoSync(readAccount = readSyncAccount): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let running = false, disposed = false, dirty = false;
  const schedule = () => {
    dirty = true;
    if (disposed || running || timer) return;
    timer = setTimeout(() => { timer = undefined; void run(); }, 2000);
  };
  const run = async () => {
    if (disposed || running || navigator.onLine === false) return;
    running = true; dirty = false;
    try { await syncPacePlans(readAccount); } finally { running = false; if (dirty) schedule(); }
  };
  window.addEventListener("study-plan:changed", schedule);
  window.addEventListener("focus", schedule);
  window.addEventListener("online", schedule);
  schedule();
  return () => { disposed = true; if (timer) clearTimeout(timer);
    window.removeEventListener("study-plan:changed", schedule); window.removeEventListener("focus", schedule); window.removeEventListener("online", schedule); };
}
