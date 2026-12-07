import { qualificationDisplayKey } from "@/lib/qualifications/groups";

// Search Console review, 2026-12-07. Order by impressions among the reported exams.
const searchDemand = [
  "sc", "kankoji2", "kikai-hozen", "cg-creator-basic", "zenkou-pc", "zensho-bc",
  "kikai-hozen1", "multimedia-kentei-basic", "boueki-c", "kikai-hozen3", "nw", "ap", "sa", "kashikin",
];

// The January–March national exams published by the MHLW and the Social
// Welfare Promotion and National Examination Center. No dates are displayed here.
const earlyYearNationalExams = [
  "kangoshi", "shika-ishi", "hokenshi", "shinryo-hoshasengishi", "rinsho-kensagishi",
  "ishi", "yakuzaishi", "kaigo", "shakai", "seishin", "rigaku-ryohoshi",
  "sagyo-ryohoshi", "josanshi", "kanri-eiyoshi",
];

const priority = new Map([...new Set([...searchDemand, ...earlyYearNationalExams].map(qualificationDisplayKey))]
  .map((key, index) => [key, index]));

function qualificationRank(key: string): number {
  return priority.get(qualificationDisplayKey(key)) ?? priority.size;
}

export function isPriorityQualification(key: string): boolean {
  return qualificationRank(key) < priority.size;
}

export function prioritizeQualifications<T>(items: readonly T[], keyOf: (item: T) => string): T[] {
  return [...items].sort((a, b) => qualificationRank(keyOf(a)) - qualificationRank(keyOf(b)));
}
