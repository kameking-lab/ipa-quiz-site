import { createHistoryStore } from "@/lib/storage/history";
import { getCards } from "./spaced-repetition";
import { jstDateString } from "@/lib/streak/core";
import { LS_KEYS } from "@/lib/storage/keys";
import { dayNumber, latestAnswers } from "@/lib/study-plan/pace";
import { getPaceAttempts } from "@/lib/study-plan/pace-storage";

type Appointment = { nextReviewAt: string; lastReviewedAt?: number; level?: number; correctStreak?: number };
const intervals = [1, 3, 7, 14, 30, 60, 120];
const validCount = (value: unknown) => value === undefined || (typeof value === "number" && Number.isInteger(value) && value >= 0);

function readSchedule(forUpdate = false): Record<string, unknown> {
  const raw = localStorage.getItem(LS_KEYS.reviewSchedule);
  if (raw === null) return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
  } catch { /* Recover malformed JSON just like an invalid top-level value. */ }
  // Reading the queue must not change storage. If backup fails, let the
  // caller abort the update without overwriting the original bytes.
  if (forUpdate) localStorage.setItem(LS_KEYS.reviewScheduleBackup, raw);
  return {};
}

function isAppointment(value: unknown): value is Appointment {
  const entry = value as Partial<Appointment> | null;
  return typeof entry?.nextReviewAt === "string" && dayNumber(entry.nextReviewAt) !== null &&
    validCount(entry.level) && validCount(entry.correctStreak);
}

export function readLegacyAppointments(): Record<string, Appointment> {
  try {
    return Object.fromEntries(Object.entries(readSchedule()).filter(
      (entry): entry is [string, Appointment] => isAppointment(entry[1]),
    ));
  } catch { return {}; }
}

/** Web and saved reviews share the existing on-device format. */
export function advanceAppointment(id: string, correct: boolean, now = Date.now()) {
  try {
    // Update only this ID, even if another record uses an unfamiliar format.
    const appointments = readSchedule(true);
    const previous = isAppointment(appointments[id]) ? appointments[id] : undefined;
    if (previous?.lastReviewedAt === now) return;
    const level = correct ? Math.min((previous?.level ?? 0) + 1, intervals.length - 1) : 0;
    const nextReviewAt = jstDateString(new Date(now + intervals[level] * 86_400_000));
    localStorage.setItem(LS_KEYS.reviewSchedule, JSON.stringify({ ...appointments,
      [id]: { questionId: id, level, correctStreak: correct ? (previous?.correctStreak ?? 0) + 1 : 0, nextReviewAt, lastReviewedAt: now },
    }));
  } catch { /* Keep practice available if the device cannot save. */ }
}

/** Resolve the two saved formats without migrating them. Only an explicit
 * request for extra practice includes unmarked, unscheduled correct answers. */
export function buildReviewRequest(legacy: Record<string, Appointment> = readLegacyAppointments(), now = Date.now()) {
  const history = createHistoryStore();
  const latest = latestAnswers(getPaceAttempts(history.getAllEntries()), now);
  const stars = history.getStarredIds();
  const cards = new Map(getCards().map(card => [card.id, card]));
  const today = jstDateString(new Date(now));
  const reviewStore: Record<string, Appointment> = { ...legacy };
  for (const [id, card] of cards) {
    const saved = legacy[id];
    // Keep undated appointments unless there is a timestamped success or miss.
    // A tie belongs to the appointment written by the same grading event.
    if (saved && (saved.lastReviewedAt ? saved.lastReviewedAt >= card.lastReviewedAt : card.reps === 0)) continue;
    reviewStore[id] = { nextReviewAt: jstDateString(new Date(card.dueAt)), lastReviewedAt: card.lastReviewedAt };
  }
  for (const [id, entry] of latest) {
    if (entry.correct) continue;
    const saved = legacy[id];
    const card = cards.get(id);
    // A review miss already scheduled for tomorrow must not reappear today.
    if (saved?.lastReviewedAt !== undefined && saved.lastReviewedAt >= entry.at) continue;
    if (card && card.reps > 0 && card.lastReviewedAt >= entry.at) continue;
    reviewStore[id] = { nextReviewAt: today };
  }
  for (const id of stars) {
    if (!reviewStore[id]) reviewStore[id] = { nextReviewAt: today };
  }
  const ids = new Set([...latest.keys(), ...stars, ...cards.keys(), ...Object.keys(legacy)]);
  const historyIds: string[] = [], unscheduledIds: string[] = [];
  for (const id of ids) {
    if (Object.hasOwn(reviewStore, id)) historyIds.push(id);
    else unscheduledIds.push(id);
  }
  return { historyIds, reviewStore, today, unscheduledIds };
}
