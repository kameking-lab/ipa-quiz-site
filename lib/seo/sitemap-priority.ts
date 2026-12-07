import type { ExamCode } from "@/lib/questions/types";

// Search Console 28-day cohorts (2026-11-18 and 2026-12-07), the upcoming
// national exams, and the IPA catalog. Use the years as stored on the site.
const SITEMAP_PRIORITY = {
  search: [
    "sc", "kankoji2", "kikai-hozen", "cg-creator-basic", "zenkou-pc", "zensho-bc",
    "kikai-hozen1", "multimedia-kentei-basic", "boueki-c", "kikai-hozen3",
    "kangoshi", "shika-ishi", "nw", "ap", "sa", "shinryo-hoshasengishi",
    "kashikin", "hokenshi", "rinsho-kensagishi",
  ],
  national: [
    "kangoshi", "hokenshi", "josanshi", "ishi", "shika-ishi", "yakuzaishi",
    "rigaku-ryohoshi", "sagyo-ryohoshi", "rinsho-kensagishi", "shinryo-hoshasengishi",
    "kanri-eiyoshi", "shakai", "kaigo", "seishin",
  ],
  ipa: ["ip", "sg", "fe", "ap", "sc", "nw", "db", "es", "st", "sa", "pm", "sm", "au"],
  years: [2025, 2026],
} satisfies { search: ExamCode[]; national: ExamCode[]; ipa: ExamCode[]; years: number[] };

const priorityExams = new Set<string>([...SITEMAP_PRIORITY.search, ...SITEMAP_PRIORITY.national, ...SITEMAP_PRIORITY.ipa]);
const priorityYears = new Set(SITEMAP_PRIORITY.years);

export function isPrioritySitemapEntry(exam: string, year?: number): boolean {
  return priorityExams.has(exam) && (year === undefined || priorityYears.has(year));
}
