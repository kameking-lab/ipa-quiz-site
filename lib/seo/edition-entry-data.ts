import type { ExamCode, Session } from "@/lib/questions/types";

export interface EditionEntry {
  round?: number;
  calendarYear?: number;
  total?: number;
  dates?: string;
  coverage?: string;
  sessionSize?: number;
  sourceUrl?: string;
  applied?: { key: string; count: number };
}

const medicalPapers = "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/tp260424-";
const nursingPapers = `${medicalPapers}03_04_05.html`;
export const editionEntries: Readonly<Partial<Record<ExamCode, Readonly<Record<string, EditionEntry>>>>> = {
  kaigo: {
    "2025-annual": { round: 38, calendarYear: 2026, sourceUrl: "https://www.sssc.or.jp/kaigo/past_exam/index.html" },
    "2024-annual": { round: 37, calendarYear: 2025 },
    "2023-annual": { round: 36, calendarYear: 2024 },
    "2022-annual": { round: 35, calendarYear: 2023 },
    "2021-annual": { round: 34, calendarYear: 2022 },
  },
  shakai: {
    "2025-annual": { round: 38, calendarYear: 2026, sourceUrl: "https://www.sssc.or.jp/shakai/past_exam/index.html" },
    "2024-annual": { round: 37, calendarYear: 2025, total: 129 },
    "2023-annual": { round: 36, calendarYear: 2024 },
    "2022-annual": { round: 35, calendarYear: 2023 },
    "2021-annual": { round: 34, calendarYear: 2022 },
  },
  seishin: {
    "2025-annual": { round: 28, calendarYear: 2026, sourceUrl: "https://www.sssc.or.jp/seishin/past_exam/index.html" },
    "2024-annual": { round: 27, calendarYear: 2025, total: 132 },
    "2023-annual": { round: 26, calendarYear: 2024, total: 163 },
    "2022-annual": { round: 25, calendarYear: 2023 },
    "2021-annual": { round: 24, calendarYear: 2022 },
  },
  fp1: {
    "2026-september": { applied: { key: "202609", count: 15 } },
    "2026-may": { applied: { key: "202605", count: 15 } },
  },
  "shika-ishi": { "2026-annual": { round: 119, calendarYear: 2026, sourceUrl: `${medicalPapers}02.html` } },
  ishi: {
    "2026-annual": { round: 120, calendarYear: 2026, total: 400, sourceUrl: `${medicalPapers}01.html` },
    "2025-annual": { round: 119, calendarYear: 2025, total: 400, sourceUrl: "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/tp250428-01.html" },
  },
  josanshi: { "2025-annual": { round: 109, calendarYear: 2026, total: 110, sourceUrl: nursingPapers } },
  hokenshi: { "2025-annual": { round: 112, calendarYear: 2026, total: 110, sourceUrl: nursingPapers } },
  kangoshi: { "2025-annual": { round: 115, calendarYear: 2026, dates: "2026-02-15", total: 240, sessionSize: 120, sourceUrl: nursingPapers } },
  yakuzaishi: { "2026-annual": { round: 111, calendarYear: 2026, dates: "2026-02-21〜22", total: 345, sourceUrl: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000198929.html" } },
  "rigaku-ryohoshi": { "2026-annual": { round: 61, calendarYear: 2026, total: 200, sessionSize: 100, sourceUrl: `${medicalPapers}08_09.html` } },
  "sagyo-ryohoshi": { "2025-annual": { round: 61, calendarYear: 2026, total: 200, sessionSize: 100, sourceUrl: `${medicalPapers}08_09.html` } },
  "shino-kunrenshi": { "2025-annual": { round: 56, calendarYear: 2026, total: 150, sessionSize: 75, sourceUrl: `${medicalPapers}10.html` } },
  "rinsho-kensagishi": { "2026-annual": { round: 72, calendarYear: 2026, total: 200, sessionSize: 100, sourceUrl: `${medicalPapers}07.html` } },
  "shinryo-hoshasengishi": { "2026-annual": { round: 78, calendarYear: 2026, total: 200, sessionSize: 100, sourceUrl: `${medicalPapers}06.html` } },
  "kanri-eiyoshi": {
    "2026-annual": { round: 40, calendarYear: 2026, sourceUrl: "https://www.mhlw.go.jp/stf/newpage_17056.html" },
    "2025-annual": { round: 39, calendarYear: 2025 },
    "2024-annual": { round: 38, calendarYear: 2024 },
    "2023-annual": { round: 37, calendarYear: 2023 },
    "2022-annual": { round: 36, calendarYear: 2022 },
  },
  caremanager: {
    "2026-annual": { round: 29, calendarYear: 2026 },
    "2025-annual": { round: 28, calendarYear: 2025 },
  },
  sharoushi: {
    "2026-annual": { round: 58, calendarYear: 2026 },
    "2025-annual": { round: 57, calendarYear: 2025 },
    "2024-annual": { round: 56, calendarYear: 2024 },
    "2023-annual": { round: 55, calendarYear: 2023 },
  },
  "judo-seifukushi": { "2025-annual": { round: 34, calendarYear: 2026, total: 250, sourceUrl: "https://www.zaijusei.com/2026_shikenmondai.html" } },
  "rinsho-kogishi": { "2025-annual": { round: 39, calendarYear: 2026, total: 180, sourceUrl: "https://jaame.or.jp/ce/past-test.html" } },
  "junkango-kansai": { "2026-annual": { total: 150 } },
  "junkango-b": { "2026-annual": { dates: "2026-02-10" }, "2025-annual": { dates: "2025-02-13" } },
  "junkango-saitama": { "2024-annual": { dates: "2024-02-04" } },
  hoikushi: { "2026-early": { sourceUrl: "https://www.hoyokyo.or.jp/exam/pasttest/08-1.html" } },
  "gas-otsu": {
    "2023-annual": { total: 58, coverage: "基礎13問を収録（全58問）" },
  },
  "kikenbutsu-otsu4": {
    "2026-published": { sourceUrl: "https://www.shoubo-shiken.or.jp/kikenbutsu/exercise.html" },
    "2025-published": { sourceUrl: "https://www.shoubo-shiken.or.jp/news/pdf_files/20251114_kikennbutushiken.pdf#page=2" },
  },
  "shobo-setsubishi-otsu6": { "2026-published": { sourceUrl: "https://www.shoubo-shiken.or.jp/shoubou/exercise.html" } },
  "shobo-setsubishi-kou4": { "2026-published": { sourceUrl: "https://www.shoubo-shiken.or.jp/shoubou/exercise.html" } },
};

const morningFirst = ["am", "pm"] as const;
const ipaOrder = ["am1", "am2", "am", "kamoku-a", "pm", "pm1", "pm2", "kamoku-b"] as const;
export const entrySessionOrder: Readonly<Partial<Record<ExamCode, readonly Session[]>>> = {
  shakai: ["kyotsu", "senmon"],
  seishin: ["senmon", "kyotsu"],
  "shika-ishi": ["mondai-a", "mondai-b", "mondai-c", "mondai-d"],
  ishi: ["mondai-a", "mondai-b", "mondai-c", "mondai-d", "mondai-e", "mondai-f"],
  kangoshi: morningFirst, hokenshi: morningFirst, josanshi: morningFirst,
  "rigaku-ryohoshi": morningFirst, "sagyo-ryohoshi": morningFirst, "shino-kunrenshi": morningFirst,
  "rinsho-kensagishi": morningFirst, "shinryo-hoshasengishi": morningFirst,
  "rinsho-kogishi": morningFirst, "judo-seifukushi": morningFirst, "kanri-eiyoshi": morningFirst,
  yakuzaishi: ["required", "theory", "practical"],
  ap: ipaOrder, sc: ipaOrder, pm: ipaOrder, db: ipaOrder, au: ipaOrder, es: ipaOrder,
  hoikushi: ["hoiku-genri", "kyoiku-genri", "shakaiteki-yougo", "kodomo-katei-fukushi", "shakai-fukushi",
    "hoiku-shinrigaku", "kodomo-hoken", "kodomo-shokueiyou", "hoiku-jisshu-riron"],
};
