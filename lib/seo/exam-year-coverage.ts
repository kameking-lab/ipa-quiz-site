import type { Question } from "@/lib/questions/types";

type Edition = Pick<Question, "exam" | "year" | "season" | "fiscalYear" | "examDate" | "sourceAttribution">;

export function fiscalYearFromExamDate(date?: string): number | undefined {
  const match = /^(\d{4})-(0[1-9]|1[0-2])-\d{2}$/.exec(date ?? "");
  if (match) return Number(match[1]) - (Number(match[2]) < 4 ? 1 : 0);
}

/** Resolve the year once per edition, sharing explicit year and date evidence across its sessions. */
export function examCoverageYears(questions: readonly Edition[], originalPaperYears: readonly number[] = []): number[] {
  const sittings = new Map<string, { fallbackYear?: number; declared: Set<number>; dated: Set<number> }>();
  for (const question of questions) {
    const { exam, year, fiscalYear, season, examDate, sourceAttribution } = question;
    // These samples use the publication year in their keys, even when the
    // key distinguishes first and second stages.
    const publicationOnly = exam === "suken" || exam === "eisei1" || exam === "eisei2" ||
      ((exam === "fp2" || exam === "fp3") && /\d{4}年\d{1,2}月公表/.test(sourceAttribution ?? ""));
    const sample = season === "published" && (exam.startsWith("kikenbutsu-") || exam.startsWith("shobo-setsubishi-"));
    if (sample) continue;

    const key = `${exam}/${year}/${season}`;
    let sitting = sittings.get(key);
    if (!sitting) {
      sitting = { declared: new Set(), dated: new Set() };
      sittings.set(key, sitting);
    }

    if (season !== "published" && !publicationOnly) sitting.fallbackYear = year;
    if (fiscalYear !== undefined) sitting.declared.add(fiscalYear);
    const dated = fiscalYearFromExamDate(examDate);
    if (dated !== undefined) sitting.dated.add(dated);
  }

  const years = new Set(originalPaperYears);
  for (const { fallbackYear, declared, dated } of sittings.values()) {
    const confirmed = declared.size ? declared : dated;
    if (confirmed.size === 1) years.add([...confirmed][0]);
    else if (confirmed.size === 0 && fallbackYear !== undefined) years.add(fallbackYear);
  }
  return [...years].sort((a, b) => a - b);
}

export function examYearCoverageLabel(years: readonly number[]): string | undefined {
  const first = years[0];
  const last = years.at(-1);
  if (first === undefined || last === undefined) return;
  const period = first === last ? `${first}年度` : `${first}〜${last}年度`;
  const gap = last - first + 1 > years.length ? "うち" : "";
  return `${period}の${gap}${years.length}年度分を収録`;
}
