import { App } from "@capacitor/app";
import { LocalNotifications } from "@capacitor/local-notifications";
import { Preferences } from "@capacitor/preferences";
import { z } from "zod";
import { examDateNotifications } from "../shared/exam-date-reminders";
import { qualificationTargetById, qualificationTargets, validDay } from "../shared/qualification-schedules";
import { fetchQualificationSchedules } from "./qualification-platform";
import { supportsStudyReminders, syncExamDateNotifications } from "./study-reminders";
import { supportsStudyWidget } from "./study-widget";

const KEY = "kakomon:exam-date-reminders:v1";
const REFRESH_MS = 60 * 60_000;
const schema = z.object({
  targetId: z.string().nullable(), enabled: z.boolean(), asked: z.boolean(), refreshedAt: z.number().finite(),
  events: z.array(z.object({ id: z.string(), qualificationId: z.string(), title: z.string(),
    kind: z.enum(["exam", "deadline"]), startDay: z.string().refine(validDay), validUntil: z.string().refine(validDay) })),
});
type Settings = z.infer<typeof schema>;
const initial: Settings = { targetId: null, enabled: true, asked: false, refreshedAt: 0, events: [] };
export const EXAM_DATE_SETTINGS_CHANGED = "mobile:exam-date-reminders-changed";
let queue: Promise<unknown> = Promise.resolve();
let revision = 0;
let refreshing: { revision: number; task: Promise<void> } | undefined;

function serialize<T>(run: () => Promise<T>) {
  const task = queue.then(run);
  queue = task.catch(() => {});
  return task;
}

export function supportsExamDateReminders() {
  return supportsStudyWidget() && supportsStudyReminders();
}

async function read(): Promise<Settings> {
  const { value } = await Preferences.get({ key: KEY });
  if (!value) return initial;
  try { return schema.safeParse(JSON.parse(value)).data ?? initial; }
  catch { return initial; }
}

async function save(state: Settings) {
  await Preferences.set({ key: KEY, value: JSON.stringify(state) });
  window.dispatchEvent(new Event(EXAM_DATE_SETTINGS_CHANGED));
}

async function maybeRequest(state: Settings) {
  let { display } = await LocalNotifications.checkPermissions();
  if (state.enabled && !state.asked && (display === "prompt" || display === "prompt-with-rationale")) {
    await save({ ...state, asked: true });
    ({ display } = await LocalNotifications.requestPermissions());
  }
  return display;
}

export async function readExamDateReminders() {
  await queue;
  const settings = await read();
  const target = settings.targetId ? qualificationTargetById(settings.targetId) : undefined;
  const { display } = await LocalNotifications.checkPermissions();
  return { target, enabled: settings.enabled && !!target, blocked: settings.enabled && !!target && display === "denied" };
}

async function refresh() {
  if (!supportsExamDateReminders()) return;
  await queue;
  const currentRevision = revision;
  if (refreshing?.revision === currentRevision) return refreshing.task;
  const task = (async () => {
    const current = await read();
    const target = current.targetId ? qualificationTargetById(current.targetId) : undefined;
    const allowed = current.enabled && target && (await LocalNotifications.checkPermissions()).display === "granted";
    let events = current.events;
    let refreshedAt = current.refreshedAt;
    if (allowed && navigator.onLine && Date.now() - refreshedAt >= REFRESH_MS) {
      try {
        events = (await fetchQualificationSchedules(target)).slice(0, 50).map(({ id, qualificationId, title, kind, startDay, validUntil }) =>
          ({ id, qualificationId, title, kind, startDay, validUntil }));
        refreshedAt = Date.now();
      } catch { /* Keep the last confirmed dates through their source validity. */ }
    }
    await serialize(async () => {
      if (revision !== currentRevision) return;
      if (refreshedAt !== current.refreshedAt) await save({ ...current, events, refreshedAt });
      await syncExamDateNotifications(allowed ? examDateNotifications(events, new Date()) : []);
    });
  })();
  refreshing = { revision: currentRevision, task };
  try { await task; }
  finally { if (refreshing?.task === task) refreshing = undefined; }
}

export async function selectExamDateQualification(targetId: string, firstPlan = false) {
  if (!supportsExamDateReminders() || !qualificationTargetById(targetId)) return;
  const selected = await serialize(async () => {
    const current = await read();
    if (firstPlan && (current.targetId || !current.enabled)) return false;
    const changed = current.targetId !== targetId;
    const next = { ...current, targetId, enabled: true,
      events: changed ? [] : current.events, refreshedAt: changed ? 0 : current.refreshedAt };
    revision++;
    await save(next);
    if (changed) await syncExamDateNotifications([]);
    await maybeRequest(next);
    return true;
  });
  if (selected) await refresh();
}

export async function selectFirstPlanQualification(exam: string) {
  const targets = qualificationTargets(exam).filter(target => target.calendarScope === "specific");
  if (targets.length === 1) await selectExamDateQualification(targets[0].id, true);
}

export async function changeExamDateReminders(enabled: boolean) {
  if (!supportsExamDateReminders()) return;
  await serialize(async () => {
    const current = await read();
    if (!current.targetId) return;
    revision++;
    const next = { ...current, enabled, refreshedAt: 0 };
    await save(next);
    if (enabled) await maybeRequest(next);
    else await syncExamDateNotifications([]);
  });
  if (enabled) await refresh();
}

export function clearExamDateReminders() {
  return serialize(async () => {
    if (!supportsExamDateReminders()) return;
    const current = await read();
    revision++;
    await save({ ...initial, asked: current.asked, enabled: current.enabled });
    await syncExamDateNotifications([]);
  });
}

export function startExamDateReminders(report: (error: unknown) => void) {
  if (!supportsExamDateReminders()) return () => {};
  let stopped = false;
  const update = () => { if (!stopped) void refresh().catch(report); };
  const clear = () => { void clearExamDateReminders().catch(report); };
  const listener = App.addListener("appStateChange", state => { if (state.isActive) update(); });
  void listener.catch(report);
  window.addEventListener("online", update);
  window.addEventListener("mobile:account-deleted", clear);
  update();
  return () => {
    stopped = true;
    void listener.then(handle => handle.remove()).catch(report);
    window.removeEventListener("online", update);
    window.removeEventListener("mobile:account-deleted", clear);
  };
}
