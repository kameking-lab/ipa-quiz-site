import type { ExamCode } from "@/lib/questions/types";

export const qualificationProgression = {
  ip: ["sg", "fe"],
  fe: ["ap"],
  ap: ["sc", "nw", "db"],
  fp3: ["fp2"],
  fp2: ["fp1"],
  denko2: ["denko1"],
  denken3: ["denken2"],
  denken2: ["denken1"],
  kankoji2: ["kankoji1"],
  civil2: ["civil1"],
  zoen2: ["zoen1"],
  denki2: ["denki1"],
  tsushin2: ["tsushin1"],
  kenki2: ["kenki1"],
  "sekou-kenchiku2": ["sekou-1kenchiku"],
  takken: ["kanri", "chintai"],
} satisfies Partial<Record<ExamCode, readonly ExamCode[]>>;

export const relatedQualificationFields: readonly (readonly ExamCode[])[] = [
  ["ip", "sg", "fe", "ap", "sc", "nw", "db", "st", "sa", "pm", "sm", "es", "au"],
  ["takken", "kanri", "chintai", "mankan"],
  ["fp3", "fp2", "fp1"],
  ["denko2", "denko1", "denken3", "denken2", "denken1"],
  ["kankoji2", "kankoji1", "civil2", "civil1", "zoen2", "zoen1"],
];

// The calendar stores dates without round labels for these exams.
export const calendarRoundLabels: Readonly<Partial<Record<string, Readonly<Record<string, string>>>>> = {
  kankoji2: { "2026-06-07": "前期" },
  denko2: { "2026-09-24": "下期", "2026-10-25": "下期" },
};
