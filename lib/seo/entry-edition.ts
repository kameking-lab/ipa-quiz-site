import type { ExamCode, Question, Session } from "@/lib/questions/types";
import { isIpaTop } from "./ipa-top";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { editionEntries, entrySessionOrder } from "./edition-entry-data";
import { practiceSessionLabel } from "@/lib/questions/practice-session";

const monthNumber: Readonly<Record<string, number>> = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
  spring: 4, autumn: 10, early: 4, late: 10, first: 4, second: 10,
  round1: 4, round2: 8, round3: 12, round4: 13, session1: 4, session2: 8, session3: 12,
};

export function editionOrder(q: Question): number {
  if (q.examDate && /^\d{4}-\d{2}-\d{2}$/.test(q.examDate)) return Number(q.examDate.replaceAll("-", ""));
  if (q.exam === "eisei1" && q.season === "published") {
    const month = /\/wp-content\/uploads\/\d{4}\/(04|10)\/LC/.exec(q.sourcePdfUrl)?.[1];
    if (month) return q.year * 10000 + Number(month) * 100;
  }
  return q.year * 10000 + (monthNumber[q.season] ?? 0) * 100;
}

export function editionLinkLabel(label: string, examDate?: string): string {
  const date = /^(\d{4})-(0[1-9]|1[0-2])-\d{2}$/.exec(examDate ?? "");
  if (!date) return label;
  const month = `${date[1]}年${Number(date[2])}月`;
  if (/^\d{4}年\d{1,2}月試験$/.test(label)) return `${month}試験`;
  return label.includes(month) ? label : `${label}（${month}実施）`;
}

export function entryEditionLabel(pool: readonly Question[]): string {
  const q = pool[0];
  const entry = editionEntries[q.exam]?.[`${q.year}-${q.season}`];
  if (entry?.round && entry.calendarYear) return `第${entry.round}回（${entry.calendarYear}年実施）`;
  const label = questionSourceEdition(q);
  if (/^\d{4}年\d{1,2}月試験$/.test(label)) {
    return editionLinkLabel(label, pool.find(question => question.examDate)?.examDate);
  }
  if (q.exam === "kikenbutsu-otsu4" && q.season === "published") return label.split("（")[0];
  if (entry?.dates && q.exam.startsWith("junkango-")) return `${entry.dates.slice(0, 4)}年実施`;
  if (isIpaTop(q.exam) && (q.season === "spring" || q.season === "autumn") && q.year <= 2019 && !label.includes("特別")) {
    const era = q.year === 2019 && q.season === "autumn" ? "令和元" : "平成" + (q.year - 1988);
    return era + "年度 " + (q.season === "spring" ? "春期" : "秋期");
  }
  if (q.exam === "literas") return "2級・3級 社会理解力（実施年度不明）";
  if (q.exam.startsWith("eiken")) {
    const round = /\/(\d{4})-(\d)-1ji/.exec(q.sourcePdfUrl);
    if (round) return `${round[1]}年度 第${round[2]}回`;
  }
  let pattern: RegExp;
  if (q.exam.startsWith("zensho-")) pattern = /\/(?:wp|cal|info|eco|ac|bk|en)_(\d+)_/i;
  else if (q.exam === "topik1") pattern = /[?&]sNo=(\d+)/;
  else if (q.exam === "gengo-chokakushi") pattern = /\/(\d+)[AB]\d+\.pdf/i;
  else return label;

  const rounds = new Set<number>();
  for (const question of pool) {
    const match = pattern.exec(question.sourcePdfUrl);
    if (!match) return label;
    rounds.add(Number(match[1]));
  }
  const numbers = [...rounds].sort((a, b) => a - b);
  if (q.exam === "gengo-chokakushi" || q.exam === "topik1") return `第${numbers.join("・")}回（${q.year}年）`;
  const period = q.season.startsWith("round") ? q.year + "年度" : label;
  return `${period}（第${numbers.join("・")}回）`;
}

export function entryEditionCoverage(pool: readonly Question[]): string | undefined {
  const q = pool[0];
  const entry = editionEntries[q.exam]?.[`${q.year}-${q.season}`];
  const expected = entry?.total;
  if (expected && pool.length < expected) return entry?.coverage ?? `一部収録（全${expected}問）`;
  if (q.exam.startsWith("kikenbutsu-") || q.exam.startsWith("shobo-setsubishi-")) return "公式の公開抜粋";
}

export function entryMissingNumbers(pool: readonly Question[], sessionSize: number): string[] {
  return (["am", "pm"] as const).flatMap(session => {
    const present = new Set(pool.filter(q => q.session === session).map(q => q.qNumber));
    const missing = Array.from({ length: sessionSize }, (_, index) => index + 1).filter(n => !present.has(n));
    return missing.length ? [`${practiceSessionLabel(session)} 問${missing.join("・")}`] : [];
  });
}

export function orderedEntrySessions(exam: ExamCode, sessions: Iterable<Session>): Session[] {
  const present = new Set(sessions);
  const ordered = (entrySessionOrder[exam] ?? []).filter(session => present.delete(session));
  return [...ordered, ...present];
}

export function entryTopicSessionLabel(exam: ExamCode, session: Session): string {
  if (exam === "ap" && session === "am") return "科目A（旧午前）";
  if (isIpaTop(exam) && session === "am2") return "科目A-2（旧午前II）";
  if (isIpaTop(exam) && session === "am1") return "科目A-1（旧午前I）";
  return practiceSessionLabel(session, exam);
}

/** Keep verified sittings (and publication dates) intact. Add the Western year
 * only when the source label uses an era year alone. */
export function editionDescriptionLabel(label: string): string {
  if (/\d{4}年/.test(label)) return label;
  return label.replace(/(平成|令和)(元|\d+)年度/, (eraYear, era: string, year: string) =>
    `${eraYear}（${(era === "平成" ? 1988 : 2018) + (year === "元" ? 1 : Number(year))}年度）`);
}
