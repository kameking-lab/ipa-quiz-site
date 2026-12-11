import sharedPapers from "../kokka-sogo-dai/additional-papers.json";
import data from "./2026-kiso-selected.json";
import type { Question } from "@/lib/questions/types";

// 2024年度の基礎能力試験は院卒・大卒共通（人事院 C1C2-2024）。
const kiso2024 = (sharedPapers as Question[])
  .filter(q => q.year === 2024 && q.session === "kiso")
  .map((q): Question => ({
    ...q,
    id: q.id.replace(/^kokka-sogo-dai-/, "kokka-sogo-in-"),
    exam: "kokka-sogo-in",
    subject: "基礎能力試験",
    // 問7の本文は13ページから始まり、選択肢は14ページに続く。
    sourcePdfUrl: q.qNumber === 7 ? "https://www.jinji.go.jp/content/000007468.pdf#page=13" : q.sourcePdfUrl,
  }));

export const KOKKA_SOGO_IN_QUESTIONS: Question[] = [...(data as Question[]), ...kiso2024];
