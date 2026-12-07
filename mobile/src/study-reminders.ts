import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import { Preferences } from "@capacitor/preferences";
import { z } from "zod";
import { paceAttempts } from "@/lib/study-plan/client";
import { latestAnswers } from "@/lib/study-plan/pace";
import { isStudyWeekdays } from "@/lib/study-plan/pace-compat";
import { listPacePlans } from "@/lib/study-plan/pace-storage";
import { nativeClient } from "../shared/contracts";
import {
  canRemindForPlan, DEFAULT_STUDY_REMINDER_TIME, isStudyReminderId, isStudyReminderTime, studyReminderNotifications,
  studyReminderPlan, studyReminderTap, type StudyReminderSetting, nextFreePracticeReminder, sameReminderDay,
} from "../shared/study-reminder-plan";
import { loadStudyFlags, supportsStudyListening } from "./study-listening";
import { EXAM_DATE_REMINDER_KIND, isExamDateReminderId, type examDateNotifications } from "../shared/exam-date-reminders";
import { DAILY_REVIEW_NOTIFICATION_ID } from "./platform";

const KEY = "kakomon:study-reminders:v1";
const FREE_REMINDER_ID = 11999;
const FREE_PERMISSION_KEY = "kakomon:free-practice-reminder:asked";
export const STUDY_REMINDER_CHANGED = "mobile:study-reminder-changed";
export const NOTIFICATION_SETTINGS_MESSAGE = "iPhoneの「設定」で過去問AIの通知を許可してください。";
const settingsSchema = z.array(z.object({
  id: z.string().min(1), time: z.string().refine(isStudyReminderTime),
  plan: z.object({ id: z.string().min(1), examDate: z.string(), startDate: z.string(),
    weekdays: z.custom<number[]>(isStudyWeekdays), remaining: z.number().int().nonnegative() }).nullable(),
})).max(20);

let operations: Promise<unknown> = Promise.resolve();
function serialize<T>(operation: () => Promise<T>) {
  const task = operations.then(operation);
  operations = task.catch(() => {});
  return task;
}

export function supportsStudyReminders() {
  return nativeClient() && Capacitor.getPlatform() === "ios" && Capacitor.isPluginAvailable("LocalNotifications");
}

async function readSettings(): Promise<StudyReminderSetting[]> {
  const { value } = await Preferences.get({ key: KEY });
  if (!value) return [];
  try { return settingsSchema.safeParse(JSON.parse(value)).data ?? []; }
  catch { return []; }
}

async function applySettings(next: readonly StudyReminderSetting[], now: Date, reserved = 0) {
  const { notifications: pending } = await LocalNotifications.getPending();
  const enabled = next.some(setting => setting.plan);
  const granted = enabled && (await LocalNotifications.checkPermissions()).display === "granted";
  const dailySlot = pending.some(({ id }) => id === DAILY_REVIEW_NOTIFICATION_ID) ? 0 : 1;
  const otherPending = pending.filter(({ id }) => !isStudyReminderId(id)).length + reserved + dailySlot;
  const wanted = granted ? studyReminderNotifications(next, now, otherPending) : [];
  const free = pending.find(item => item.id === FREE_REMINDER_ID);
  const freeAt = reminderDate(free?.extra);
  if (freeAt && wanted.some(item => sameReminderDay(item.schedule.at, freeAt))) {
    await LocalNotifications.cancel({ notifications: [{ id: FREE_REMINDER_ID }] });
  }
  const wantedIds = new Set(wanted.map(({ id }) => id));
  const cancel = pending.filter(({ id }) => isStudyReminderId(id) && !wantedIds.has(id)).map(({ id }) => ({ id }));
  if (cancel.length) await LocalNotifications.cancel({ notifications: cancel });
  // Same IDs replace existing pending requests on iOS. Do not churn entries
  // whose time, message and destination are already current.
  const byId = new Map(pending.map(item => [item.id, item]));
  const schedule = wanted.filter(item => {
    const current = byId.get(item.id);
    if (!current || current.title !== item.title || current.body !== item.body) return true;
    const at = current.schedule?.at;
    return !at || new Date(at).getTime() !== item.schedule.at.getTime() ||
      current.schedule?.repeats !== false || studyReminderTap("tap", current)?.planId !== item.extra.planId;
  });
  if (schedule.length) await LocalNotifications.schedule({ notifications: schedule });
}

export function syncExamDateNotifications(wanted: ReturnType<typeof examDateNotifications>) {
  return serialize(async () => {
    if (!supportsStudyReminders()) return;
    const { notifications: pending } = await LocalNotifications.getPending();
    const exam = pending.filter(item => isExamDateReminderId(item.id));
    const unmanaged = pending.filter(item => !isExamDateReminderId(item.id) && !isStudyReminderId(item.id)).length;
    const dailySlot = pending.some(({ id }) => id === DAILY_REVIEW_NOTIFICATION_ID) ? 0 : 1;
    const allowed = wanted.slice(0, Math.max(0, 64 - unmanaged - dailySlot));
    const ids = new Set(allowed.map(item => item.id));
    const cancel = exam.filter(item => !ids.has(item.id)).map(({ id }) => ({ id }));
    if (cancel.length) await LocalNotifications.cancel({ notifications: cancel });
    if (!allowed.length) return;
    const byId = new Map(exam.map(item => [item.id, item]));
    const schedule = allowed.filter(item => {
      const current = byId.get(item.id);
      if (!current) return true;
      const at = current.schedule?.at;
      return !at || new Date(at).getTime() !== item.schedule.at.getTime() ||
        current.title !== item.title || current.body !== item.body || current.extra?.kind !== EXAM_DATE_REMINDER_KIND;
    });
    if (!schedule.length) return;
    const newSlots = allowed.filter(item => !byId.has(item.id)).length;
    if (newSlots && pending.length - cancel.length + newSlots + dailySlot > 64) {
      await applySettings(await readSettings(), new Date(), newSlots);
    }
    await LocalNotifications.schedule({ notifications: schedule });
  });
}

function reminderDate(extra: unknown) {
  const parsed = z.object({ at: z.number().finite() }).safeParse(extra);
  return parsed.success ? new Date(parsed.data.at) : null;
}

export async function clearFreePracticeReminder() {
  if (!supportsStudyListening() || !supportsStudyReminders()) return;
  await LocalNotifications.cancel({ notifications: [{ id: FREE_REMINDER_ID }] });
}

export function scheduleFreePracticeReminder() {
  return serialize(async () => {
    if (!supportsStudyListening() || !supportsStudyReminders() || !(await loadStudyFlags()).reminder) return "unavailable";
    const now = new Date();
    const date = nextFreePracticeReminder(now);
    const { notifications } = await LocalNotifications.getPending();
    const settings = currentWebSettings(await readSettings(), now);
    if (studyReminderNotifications(settings, now).some(item => sameReminderDay(item.schedule.at, date))) return "study-plan";
    if (notifications.some(item => item.id === FREE_REMINDER_ID && sameReminderDay(reminderDate(item.extra) ?? now, date))) return "scheduled";
    if (notifications.length >= 64) return "unavailable";
    let { display } = await LocalNotifications.checkPermissions();
    if (display === "prompt" || display === "prompt-with-rationale") {
      if ((await Preferences.get({ key: FREE_PERMISSION_KEY })).value) return "blocked";
      await Preferences.set({ key: FREE_PERMISSION_KEY, value: "1" });
      ({ display } = await LocalNotifications.requestPermissions());
    }
    if (display !== "granted") return "blocked";
    if (!(await loadStudyFlags()).reminder) return "unavailable";
    await LocalNotifications.schedule({ notifications: [{
      id: FREE_REMINDER_ID, title: "過去問AI", body: "今日の10問が使えます",
      schedule: { at: date, repeats: false }, extra: { at: date.getTime() },
    }] });
    return "scheduled";
  });
}

function reconcileFreePracticeReminder(openedApp: boolean) {
  return serialize(async () => {
    if (!supportsStudyListening() || !supportsStudyReminders()) return;
    const { notifications } = await LocalNotifications.getPending();
    const pending = notifications.find(item => item.id === FREE_REMINDER_ID);
    if (!pending) return;
    const date = reminderDate(pending.extra);
    if (!date || (openedApp && sameReminderDay(date, new Date())) ||
        (navigator.onLine && !(await loadStudyFlags()).reminder)) {
      await clearFreePracticeReminder();
    }
  });
}

function currentWebSettings(settings: readonly StudyReminderSetting[], now: Date) {
  if (!settings.length) return [];
  const plans = new Map(listPacePlans().map(plan => [plan.id, plan]));
  const answers = latestAnswers(settings.some(setting => setting.plan) ? paceAttempts() : [], now.getTime());
  return settings.flatMap(setting => {
    const plan = plans.get(setting.id);
    if (!plan || !canRemindForPlan(plan, now)) return [];
    return [{ ...setting, plan: setting.plan ? studyReminderPlan(plan, answers, now) : null }];
  });
}

async function saveAndApply(previous: readonly StudyReminderSetting[], next: readonly StudyReminderSetting[], now: Date) {
  if (JSON.stringify(previous) !== JSON.stringify(next)) await Preferences.set({ key: KEY, value: JSON.stringify(next) });
  try { await applySettings(next, now); }
  finally { window.dispatchEvent(new Event(STUDY_REMINDER_CHANGED)); }
}

export function refreshStudyReminders(fromWeb = false) {
  return serialize(async () => {
    if (!supportsStudyReminders()) return;
    const settings = await readSettings();
    const now = new Date();
    const next = fromWeb ? currentWebSettings(settings, now) : settings.filter(({ plan }) =>
      !plan || canRemindForPlan({ examDate: plan.examDate }, now));
    await saveAndApply(settings, next, now);
  });
}

export function clearStudyReminders() {
  return serialize(async () => {
    if (!supportsStudyReminders()) return;
    await saveAndApply(await readSettings(), [], new Date());
  });
}

export async function readStudyReminder(id: string) {
  await operations;
  const setting = (await readSettings()).find(item => item.id === id);
  const blocked = (await LocalNotifications.checkPermissions()).display === "denied";
  return { enabled: Boolean(setting?.plan), time: setting?.time ?? DEFAULT_STUDY_REMINDER_TIME, blocked };
}

export function changeStudyReminder(id: string, time: string, enabled?: boolean) {
  return serialize(async () => {
    if (!supportsStudyReminders() || !isStudyReminderTime(time)) return;
    const settings = await readSettings();
    const now = new Date();
    const plan = listPacePlans().find(item => item.id === id);
    if (!plan || !canRemindForPlan(plan, now)) {
      await saveAndApply(settings, currentWebSettings(settings, now), now);
      return;
    }
    const current = settings.find(item => item.id === id);
    if (enabled === true && !current?.plan) {
      let { display } = await LocalNotifications.checkPermissions();
      if (display === "prompt" || display === "prompt-with-rationale") {
        ({ display } = await LocalNotifications.requestPermissions());
      }
      if (display !== "granted") throw new Error(NOTIFICATION_SETTINGS_MESSAGE);
    }
    // iOS may keep the permission sheet open while a newer plan arrives via sync.
    const reminder = { id, time, plan: (enabled ?? Boolean(current?.plan)) ? studyReminderPlan(plan, new Map(), now) : null };
    const refreshedAt = new Date();
    const next = currentWebSettings([...settings.filter(item => item.id !== id), reminder], refreshedAt);
    await saveAndApply(settings, next, refreshedAt);
  });
}

export async function observeStudyReminderTap(open: (path: string) => void) {
  if (!supportsStudyReminders()) return () => {};
  let stopped = false;
  const listener = await LocalNotifications.addListener("localNotificationActionPerformed", ({ actionId, notification }) => {
    if (actionId === "tap" && notification.id === FREE_REMINDER_ID && !stopped) { open("/quiz/today"); return; }
    if (actionId === "tap" && !stopped && isExamDateReminderId(notification.id) && notification.extra?.kind === EXAM_DATE_REMINDER_KIND) {
      open("/settings#app-settings");
      return;
    }
    const tap = studyReminderTap(actionId, notification);
    if (!tap) return;
    void operations.then(readSettings).then(settings => {
      const plan = settings.find(setting => setting.id === tap.planId)?.plan;
      if (!stopped && plan && canRemindForPlan({ examDate: plan.examDate })) open(tap.path);
    }).catch(() => {});
  });
  return () => { stopped = true; void listener.remove(); };
}

export function startWebStudyReminders(href: (path: string) => void, report: (error: unknown) => void) {
  if (!supportsStudyReminders()) return () => {};
  let stopped = false;
  const disposers: Array<() => void> = [];
  const keep = (dispose: () => void) => { if (stopped) dispose(); else disposers.push(dispose); };
  const refresh = () => { void refreshStudyReminders(true).catch(report); };
  const clear = () => { void clearStudyReminders().catch(report); };
  const checkFree = (opened: boolean) => { void reconcileFreePracticeReminder(opened).catch(report); };
  refresh();
  checkFree(true);
  if (supportsStudyListening()) {
    const timer = window.setInterval(() => { if (!document.hidden) checkFree(false); }, 30_000);
    keep(() => window.clearInterval(timer));
  }
  void App.addListener("appStateChange", state => { if (state.isActive) { refresh(); checkFree(true); } })
    .then(listener => keep(() => { void listener.remove(); })).catch(report);
  void observeStudyReminderTap(href).then(keep).catch(report);
  const events = ["study-plan:changed", "study-plan:synced", "study-activity:synced", "storage"];
  for (const event of events) window.addEventListener(event, refresh);
  window.addEventListener("mobile:account-deleted", clear);
  return () => {
    stopped = true;
    for (const dispose of disposers) dispose();
    for (const event of events) window.removeEventListener(event, refresh);
    window.removeEventListener("mobile:account-deleted", clear);
  };
}
