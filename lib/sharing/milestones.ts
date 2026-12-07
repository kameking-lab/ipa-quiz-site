import type { CardKind } from "./card";
import { dayNumber, latestAnswers, type AnswerAttempt, type PlanQuestion } from "@/lib/study-plan/pace";
import { jstDateString } from "@/lib/streak/core";

export function achievementKind({ passed, lap, streak, goal }: {
  passed: boolean; lap: boolean; streak: number; goal: boolean;
}): CardKind | null {
  if (passed) return "passed";
  if (lap) return "lap";
  if ([3, 7, 14, 30].includes(streak)) return "streak";
  return goal ? "goal" : null;
}

export type StudyReviewReason = "correct_streak" | "daily_ten" | "paid_completion" | "streak" | "passed_exam" | "daily_goal";

export function qualifiesForReview({
  ageDays, daily, score, at, paid, streak, passed, goalCount,
}: {
  ageDays: number; daily: ReturnType<typeof dailyReviewProgress>;
  score?: { answered: number; correct: number }; at?: number;
  paid: boolean; streak: number; passed: boolean; goalCount: number;
}): StudyReviewReason | null {
  if (ageDays < 1 || daily.answered === 0 || daily.correct * 5 < daily.answered * 3) return null;
  if (score && (score.answered === 0 || score.correct * 5 < score.answered * 3)) return null;
  const passedDailyTen = daily.tenthAt !== undefined && daily.firstTenCorrect >= 6;
  if (!score) return passedDailyTen && daily.tenthAt === at ? "daily_ten" : null;
  if (passedDailyTen) return "daily_ten";
  if (paid && ageDays >= 2) return "paid_completion";
  if (streak >= 3) return "streak";
  if (passed) return "passed_exam";
  return goalCount >= 3 ? "daily_goal" : null;
}

export function dailyReviewProgress(answers: readonly AnswerAttempt[], today: string) {
  const start = Date.parse(`${today}T00:00:00+09:00`);
  const attempts = answers.filter(answer => answer.at >= start && answer.at < start + 86_400_000
    && typeof answer.correct === "boolean").sort((a, b) => a.at - b.at);
  const firstAnswers = new Map<string, AnswerAttempt>();
  for (const attempt of attempts) if (!firstAnswers.has(attempt.id)) firstAnswers.set(attempt.id, attempt);
  const distinct = [...firstAnswers.values()];
  const firstTen = distinct.slice(0, 10);
  return {
    answered: distinct.length,
    correct: distinct.filter(answer => answer.correct).length,
    firstTenCorrect: firstTen.filter(answer => answer.correct).length,
    tenthAt: firstTen[9]?.at,
    lastAt: attempts.at(-1)?.at,
  };
}

/** A recent run must end at the answer that triggered this check. */
export function hasFreshCorrectRun(answers: readonly AnswerAttempt[], at: number) {
  const day = jstDateString(new Date(at));
  const start = Date.parse(day + "T00:00:00+09:00");
  const ordered = answers.filter(answer => answer.at >= start && answer.at >= at - 10 * 60_000 && answer.at <= at)
    .sort((a, b) => b.at - a.at || Number(a.correct) - Number(b.correct));
  if (ordered[0]?.at !== at) return false;
  const ids = new Set<string>();
  for (const answer of ordered) {
    if (!answer.correct) return false;
    ids.add(answer.id);
    if (ids.size === 3) return true;
  }
  return false;
}

export function completedDailyGoal(answers: readonly AnswerAttempt[], goal: number, today: string): boolean {
  const start = Date.parse(`${today}T00:00:00+09:00`);
  return goal > 0 && new Set(answers.filter(answer => answer.correct && answer.at >= start
    && answer.at < start + 86_400_000).map(answer => answer.id)).size >= goal;
}

export function rangeProgress(scope: readonly PlanQuestion[], attempts: readonly AnswerAttempt[], at: number, currentId?: string) {
  const current = latestAnswers(attempts, at);
  const progress = scope.reduce((count, question) => {
    const answer = current.get(question.id);
    if (answer) count.answered++;
    if (answer?.correct) count.mastered++;
    return count;
  }, { answered: 0, mastered: 0 });
  const result = { mastered: progress.mastered, total: scope.length, lap: false };
  if (!currentId || progress.answered !== scope.length || !current.get(currentId)?.correct) return result;
  const ids = new Set(scope.map(question => question.id));
  if (!ids.has(currentId)) return result;
  const firstAttempts = new Map<string, number>();
  let previousCorrect = -Infinity;
  for (const answer of attempts) {
    if (!ids.has(answer.id) || !Number.isFinite(answer.at) || answer.at > at || typeof answer.correct !== "boolean") continue;
    firstAttempts.set(answer.id, Math.min(firstAttempts.get(answer.id) ?? Infinity, answer.at));
    if (answer.correct && answer.at < at) previousCorrect = Math.max(previousCorrect, answer.at);
  }
  let completedAt = -Infinity;
  for (const first of firstAttempts.values()) completedAt = Math.max(completedAt, first);
  // A wrong answer can complete the range. Wait for the next correct answer that day.
  const start = Date.parse(`${jstDateString(new Date(at))}T00:00:00+09:00`);
  return { ...result, lap: completedAt >= start && previousCorrect < completedAt };
}

export function canOfferAchievement(firstDay: string, today: string) {
  const first = dayNumber(firstDay);
  const current = dayNumber(today);
  return first !== null && current !== null && first < current;
}
