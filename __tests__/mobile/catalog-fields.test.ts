import { expect, it } from "vitest";
import { z } from "zod";
import type { ExamCatalogEntry } from "@/lib/exam-library-model";
import type { CatalogEntry } from "@/mobile/shared/contracts";
import generated from "@/mobile/src/generated/catalog.json";

const paper = z.strictObject({
  id: z.string(),
  group: z.enum(["lckohyo", "emkohyo", "cskohyo", "survey-assistant", "pe-first"]),
  subject: z.string(),
  label: z.string(),
  date: z.string(),
  dateKind: z.enum(["publication", "exam"]),
  pdfUrl: z.string(),
  sourceMode: z.enum(["official-pdf", "official-archive-copy"]).optional(),
  archiveSourceUrl: z.string().optional(),
  indexUrl: z.string(),
  answerMode: z.enum(["official-choice", "reference"]),
  checkedAt: z.string(),
  questionCount: z.number().optional(),
  scoredCount: z.number().optional(),
}) satisfies z.ZodType<ExamCatalogEntry>;

const common = {
  name: z.string(),
  count: z.number(),
  years: z.array(z.number()),
  categories: z.array(z.string()),
  sessions: z.array(z.string()),
  bytes: z.number(),
  revision: z.string(),
  qualification: z.string().optional(),
};

const entry = z.union([
  z.strictObject({
    ...common,
    code: z.string().refine(code => !code.startsWith("library.") && !code.startsWith("material.")),
  }),
  z.strictObject({ ...common, code: z.string().startsWith("library."), paper }),
  z.strictObject({
    ...common,
    code: z.string().startsWith("material."),
    material: z.literal(true),
    href: z.string().optional(),
  }),
]) satisfies z.ZodType<CatalogEntry>;

const catalog = z.strictObject({
  schema: z.number(),
  exams: z.array(entry),
});

it("教材目次の全行が種類ごとの許可項目と型に従う", () => {
  catalog.parse(generated);
});

const regular = {
  code: "sample",
  name: "教材",
  count: 1,
  years: [2025],
  categories: ["分野"],
  sessions: ["午前"],
  bytes: 100,
  revision: "sample",
};
const library = {
  ...regular,
  code: "library.sample",
  paper: {
    id: "sample",
    group: "lckohyo",
    subject: "科目",
    label: "原紙",
    date: "2025-01",
    dateKind: "publication",
    pdfUrl: "https://example.com/sample.pdf",
    indexUrl: "https://example.com/",
    answerMode: "reference",
    checkedAt: "2025-01-01",
  },
};
const material = { ...regular, code: "material.sample", material: true };
const sample = { schema: 1, exams: [regular, library, material] };

it("各種類の任意項目は省略できる", () => {
  catalog.parse(sample);
});

it.each([
  ["目次の追加項目", { ...sample, extra: true }],
  ["版の型", { ...sample, schema: "1" }],
  ["教材一覧の型", { ...sample, exams: {} }],
])("%sの違いを検出する", (_, value) => {
  expect(catalog.safeParse(value).success).toBe(false);
});

it.each([
  ["通常教材の追加項目", { ...regular, extra: true }],
  ["原紙の追加項目", { ...library, extra: true }],
  ["補助教材の追加項目", { ...material, extra: true }],
  ["通常教材の補助教材用項目", { ...regular, href: "/sample" }],
  ["原紙の必須項目", { ...regular, code: library.code }],
  ["補助教材の識別項目", { ...material, material: "true" }],
  ["補助教材のリンク", { ...material, href: 1 }],
  ["資格の型", { ...regular, qualification: null }],
  ["件数の型", { ...regular, count: "1" }],
  ["年度の配列要素", { ...regular, years: [2025, "2024"] }],
  ["分野の配列要素", { ...regular, categories: ["分野", {}] }],
  ["試験区分の配列要素", { ...regular, sessions: ["午前", null] }],
  ["paper の型", { ...library, paper: [] }],
  ["paper の追加項目", { ...library, paper: { ...library.paper, extra: true } }],
  ["paper の解答方式", { ...library, paper: { ...library.paper, answerMode: "other" } }],
  ["paper の任意項目", { ...library, paper: { ...library.paper, scoredCount: "1" } }],
])("%sの違いを検出する", (_, value) => {
  expect(catalog.safeParse({ ...sample, exams: [regular, value] }).success).toBe(false);
});
