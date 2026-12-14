import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LS_KEYS } from "@/lib/storage/keys";
import { ACTIVE_PLAN_LIMIT } from "@/lib/sync/limits";
import { createPacePlan } from "@/lib/study-plan/pace";
import { getLearningActions, listPacePlans, recordLearningAction, savePacePlan } from "@/lib/study-plan/pace-storage";
import { syncPacePlans, startPaceAutoSync } from "@/lib/study-plan/pace-sync";
import { continueWeaknessWeek, readWeek, weaknessWeekKey } from "@/lib/me/weakness-week";

const mocks = vi.hoisted(() => ({ session: vi.fn(), ownership: vi.fn() }));
vi.mock("@/lib/sync/ownership", () => ({ readSyncAccount: mocks.session, readOwnership: mocks.ownership }));
const plan = createPacePlan({ id: "pace-1", exam: "ap", sessionId: "next", startDate: "2026-11-17", examDate: "2026-12-17" }, [], "2026-11-17T12:00:00+09:00");
beforeEach(() => {
  localStorage.clear(); mocks.session.mockReset(); mocks.ownership.mockReset();
  mocks.session.mockResolvedValue({ id: "A" }); mocks.ownership.mockReturnValue("unknown");
});
afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });
describe("automatic StudyPlan-only sync", () => {
  it("leaves guests local and makes no cloud request", async () => {
    savePacePlan(plan); mocks.session.mockResolvedValue(null);
    const fetcher = vi.fn(); vi.stubGlobal("fetch", fetcher);
    expect(await syncPacePlans()).toBe("local-only"); expect(fetcher).not.toHaveBeenCalled();
    expect(listPacePlans()).toEqual([plan]);
  });
  it("auto-imports this feature without enabling legacy data sync", async () => {
    savePacePlan(plan);
    const fetcher = vi.fn().mockImplementation(async () => Response.json({ entries: [], merged: 0, total: 0 })); vi.stubGlobal("fetch", fetcher);
    expect(await syncPacePlans()).toBe("ok");
    const bodies = fetcher.mock.calls.map(call => JSON.parse(call[1].body));
    expect(bodies[0]).toEqual({ entries: [], expectedUserId: "A", includePace: true });
    expect(bodies[1].entries[0].payload).toEqual(plan);
    expect(localStorage.getItem(LS_KEYS.syncLocalOwner)).toBeNull();
    expect(localStorage.getItem(LS_KEYS.paceSyncOwner)).toBe("A");
  });
  it.each(["pace", "legacy"])("never uploads another %s owner's data", async type => {
    if (type === "pace") localStorage.setItem(LS_KEYS.paceSyncOwner, "B");
    else mocks.ownership.mockReturnValue("different");
    savePacePlan(plan); const fetcher = vi.fn(); vi.stubGlobal("fetch", fetcher);
    expect(await syncPacePlans()).toBe("local-only"); expect(fetcher).not.toHaveBeenCalled();
  });
  it("rejects a late response after the login account changes", async () => {
    mocks.session.mockResolvedValueOnce({ id: "A" }).mockResolvedValue({ id: "B" });
    const fetcher = vi.fn().mockResolvedValue(Response.json({ entries: [{ id: plan.id, payload: plan, updatedAt: Date.parse(plan.updatedAt) }] }));
    vi.stubGlobal("fetch", fetcher);
    expect(await syncPacePlans()).toBe("local-only"); expect(listPacePlans()).toEqual([]);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("unions server activity before sending, retaining answers made while waiting", async () => {
    const action = { id: "local", questionId: "q", exam: "ap", at: Date.now(), kind: "answer" as const, activeMs: 6000, correct: true };
    recordLearningAction(action);
    const remote = { id: "remote", payload: { kind: "study-activity-v1" }, updatedAt: Date.now(), progress: {
      kind: "study-activity-v1", id: "remote", updatedAt: new Date().toISOString(), actions: [{ ...action, id: "remote" }],
    } };
    const fetcher = vi.fn().mockImplementation(async (_url, options) => {
      const body = JSON.parse(options.body);
      if (!body.entries.length) recordLearningAction({ ...action, id: "during" });
      return Response.json({ entries: [remote] });
    });
    vi.stubGlobal("fetch", fetcher);
    expect(await syncPacePlans()).toBe("ok");
    expect(getLearningActions()).toHaveLength(3);
    expect(JSON.parse(fetcher.mock.calls[1][1].body).entries[0].progress.actions).toHaveLength(3);
  });
  it("loads the same finalized week on a second device and does not upload a provisional plan", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-19T10:00:00+09:00"));
    const key = weaknessWeekKey("A", "ap");
    const week = { from: "2026-11-19", to: "2026-11-25", examDate: "2026-12-17", startedAt: Date.now(),
      complete: true, groups: [[{ id: "q1", topic: "ネットワーク" }]] };
    const provisional = weaknessWeekKey("A", "ip");
    localStorage.setItem(provisional, JSON.stringify({ ...week, complete: false }));
    const entries = [{ id: key, payload: { kind: "weakness-week-v1", week }, updatedAt: Date.now() }];
    const fetcher = vi.fn().mockImplementation(async () => Response.json({ entries }));
    vi.stubGlobal("fetch", fetcher);
    expect(await syncPacePlans()).toBe("ok");
    expect(readWeek(key)).toEqual(week);
    expect(readWeek(provisional)?.complete).toBe(false);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it("syncs the previous forecast and carries forward its unanswered questions", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-26T10:00:00+09:00"));
    const key = weaknessWeekKey("A", "ap");
    const questions = ["q1", "q2", "q3"].map(id => ({ id, topic: "ネットワーク" }));
    const next = { from: "2026-11-26", to: "2026-12-02", groups: [questions.slice(1)] };
    const week = { from: "2026-11-19", to: "2026-11-25", examDate: "2026-12-02", startedAt: Date.parse("2026-11-19T00:00:00+09:00"),
      complete: true, groups: [[questions[0]]], forecast: { from: next.from, to: next.to, count: 2, weeks: [next] } };
    const remote = [{ id: key, payload: { kind: "weakness-week-v1", week }, updatedAt: week.startedAt }];
    const fetcher = vi.fn().mockImplementation(async () => Response.json({ entries: remote }));
    vi.stubGlobal("fetch", fetcher);
    expect(await syncPacePlans()).toBe("ok");
    const history = questions.slice(0, 2).map(question => ({ id: question.id, at: Date.now() - 86400_000, selected: "", correct: true }));
    const resumed = continueWeaknessWeek(readWeek(key), "2026-11-26", week.examDate, history);
    expect(resumed).toMatchObject({ from: next.from, to: next.to, groups: [[questions[2]]] });
    localStorage.setItem(key, JSON.stringify(resumed));
    expect(await syncPacePlans()).toBe("ok");
    expect(JSON.parse(fetcher.mock.lastCall?.[1].body).entries[0].payload.week).toMatchObject({ from: next.from });
    expect(readWeek(key)?.from).toBe(next.from);
  });
  it.each([401, 409, 503])("keeps all local data after HTTP %i", async status => {
    savePacePlan(plan); vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status })));
    expect(await syncPacePlans()).toBe("retry"); expect(listPacePlans()).toEqual([plan]);
  });
  it("uploads an offline weekday edit and preserves it through a legacy resync", async () => {
    const changed = { ...plan, studyWeekdays: [1, 3, 5], updatedAt: "2026-11-18T01:00:00Z" };
    savePacePlan(changed);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValueOnce(new Error("offline")));
    expect(await syncPacePlans()).toBe("retry");
    expect(listPacePlans()[0]).toEqual(changed);
    const legacy = { ...plan, examDate: "2026-12-28", updatedAt: "2026-11-19T01:00:00Z" };
    const fetcher = vi.fn().mockImplementation(async () => Response.json({
      entries: [{ id: legacy.id, payload: legacy, updatedAt: Date.parse(legacy.updatedAt) }],
    }));
    vi.stubGlobal("fetch", fetcher);
    expect(await syncPacePlans()).toBe("ok");
    expect(listPacePlans()[0]).toMatchObject({ examDate: legacy.examDate, studyWeekdays: [1, 3, 5] });
    expect(JSON.parse(fetcher.mock.calls[1][1].body).entries[0].payload.studyWeekdays).toEqual([1, 3, 5]);
  });
  it("debounces changes and cancels listeners/timers on cleanup", async () => {
    vi.useFakeTimers(); mocks.session.mockResolvedValue(null);
    const stop = startPaceAutoSync();
    savePacePlan(plan); window.dispatchEvent(new Event("study-plan:changed"));
    await vi.advanceTimersByTimeAsync(1999); expect(mocks.session).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1); expect(mocks.session).toHaveBeenCalledTimes(1);
    window.dispatchEvent(new Event("online")); stop();
    await vi.advanceTimersByTimeAsync(3000); expect(mocks.session).toHaveBeenCalledTimes(1);
  });
});

it.each([413, 429])("does not evict pending plans during the read before an HTTP %i refusal", async status => {
  for (let i = 0; i < 20; i++) savePacePlan({ ...plan, id: "local-" + i });
  const before = listPacePlans();
  const remote = { ...plan, id: "remote", updatedAt: "2026-11-19T01:00:00Z" };
  const fetcher = vi.fn().mockResolvedValueOnce(Response.json({ entries: [
    { id: remote.id, payload: remote, updatedAt: Date.parse(remote.updatedAt) },
  ] })).mockResolvedValueOnce(new Response(null, { status }));
  vi.stubGlobal("fetch", fetcher);
  expect(await syncPacePlans()).toBe(status === 413 ? "limitReached" : "retry");
  expect(listPacePlans()).toEqual(before);
  expect(JSON.parse(fetcher.mock.calls[1][1].body).entries).toHaveLength(20);
});

it.each([0, 19])("restores a full account into free slots with %i unsent plans despite repeated activity refusals", async count => {
  for (let i = 0; i < count; i++) savePacePlan({ ...plan, id: "local-" + i });
  const local = listPacePlans();
  const action = { id: "a", questionId: "q", exam: "ap", kind: "answer", at: 1000, correct: true };
  const plans = Array.from({ length: ACTIVE_PLAN_LIMIT - 1 }, (_, i) => {
    const payload = { ...plan, id: "remote-" + i, updatedAt: "2026-11-19T01:00:00Z" };
    return { id: payload.id, payload, updatedAt: Date.parse(payload.updatedAt) };
  });
  const activity = { kind: "study-activity-v1", id: "remote-activity", actions: [action], updatedAt: plan.updatedAt };
  const entries = [...plans, { id: activity.id, updatedAt: Date.parse(activity.updatedAt), payload: { kind: activity.kind }, progress: activity }];
  const fetcher = vi.fn().mockImplementation(async (_url, options) => {
    if (!JSON.parse(options.body).entries.length) return Response.json({ entries });
    return new Response(null, { status: 413 });
  });
  vi.stubGlobal("fetch", fetcher);
  for (let attempt = 0; attempt < 2; attempt++) {
    expect(await syncPacePlans()).toBe("limitReached");
    expect(listPacePlans()).toHaveLength(20);
    expect(listPacePlans()).toEqual(expect.arrayContaining([...local, plans[0].payload]));
    expect(getLearningActions()).toEqual([action]);
    const upload = JSON.parse(fetcher.mock.lastCall![1].body).entries;
    expect(upload).toContainEqual(expect.objectContaining({
      id: expect.not.stringMatching(/^remote-/), progress: expect.objectContaining({ actions: [action] }),
    }));
  }
});

it.each([413, 200])("continues after a capacity response (%i), keeps deletions and retries on the next sync", async code => {
  const markers = Object.fromEntries(Array.from({ length: 51 }, (_, i) => ["deleted-" + i, 1]));
  localStorage.setItem(LS_KEYS.pacePlanDeleted, JSON.stringify(markers));
  const fetcher = vi.fn().mockResolvedValueOnce(Response.json({ entries: [] }))
    .mockResolvedValueOnce(Response.json({ limitReached: true }, { status: code }))
    .mockImplementation(async () => Response.json({ entries: [] }));
  vi.stubGlobal("fetch", fetcher);
  expect(await syncPacePlans()).toBe("limitReached");
  expect(fetcher).toHaveBeenCalledTimes(3);
  expect(JSON.parse(localStorage.getItem(LS_KEYS.pacePlanDeleted)!)).toEqual(markers);
  expect(await syncPacePlans()).toBe("ok");
  const sent = fetcher.mock.calls.map(call => JSON.parse(call[1].body).entries);
  expect(sent.map(batch => batch.length)).toEqual([0, 50, 1, 0, 50, 1]);
  expect(sent[2][0].id).toBe("deleted-50");
  expect(sent[4]).toEqual(sent[1]);
});

it("stops after a refused batch when the account changes", async () => {
  const markers = Object.fromEntries(Array.from({ length: 51 }, (_, i) => ["deleted-" + i, 1]));
  localStorage.setItem(LS_KEYS.pacePlanDeleted, JSON.stringify(markers));
  const fetcher = vi.fn().mockResolvedValueOnce(Response.json({ entries: [] })).mockImplementationOnce(async () => {
    mocks.session.mockResolvedValue({ id: "B" });
    return new Response(null, { status: 413 });
  });
  vi.stubGlobal("fetch", fetcher);
  expect(await syncPacePlans()).toBe("local-only");
  expect(fetcher).toHaveBeenCalledTimes(2);
  expect(JSON.parse(localStorage.getItem(LS_KEYS.pacePlanDeleted)!)).toEqual(markers);
});
