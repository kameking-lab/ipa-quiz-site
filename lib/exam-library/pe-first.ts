import "server-only";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import manifest from "@/reports/LQ3-20261104/adoption-manifest.json";
import continuationManifest from "@/reports/LQ3B-20261104/adoption-manifest.json";
import electrical2023Pins from "@/data/exam-library/pe-first/catalog-pins-electrical-2023.json";
import cloudPins from "@/data/exam-library/pe-first/cloud-paper-pins.json";
import informationGradingIndex from "@/data/exam-library/pe-first/information-grading-index.json";
import lq3dManifest from "@/reports/LQ3D-20261104/adoption-manifest.json";
import { PE_FIRST_CATALOG } from "./pe-first-catalog";
import type { ExamQuestion } from "@/lib/exam-library-model";

const cache = new Map<string, readonly ExamQuestion[] | null>();

function restoreInformationQuestionGrading(question: ExamQuestion): ExamQuestion {
  const grading = informationGradingIndex.find(entry => entry.id === question.id);
  if (!question.referenceOnly || !question.presentation || !question.referenceReasons || !question.originalPdf || !question.answerPdf || !grading || grading.answerAuthority !== "official"
    || grading.correctChoice === null || grading.correctChoice !== question.officialKey) return question;

  return {
    ...question,
    referenceOnly: false,
    correctChoice: grading.correctChoice,
    choiceCount: grading.choiceCount,
    answerAuthority: "official",
    explanation: "③はカテゴリを親とし、カテゴリ要素である商品とカテゴリを子に持ちます。公式正答は③です。②の循環を排除できるかは、共有集約をこのモデルでどう定義するかによります。",
    choiceExplanation: {
      sourceHash: question.presentation.sourceHash,
      correctChoice: grading.correctChoice,
      summary: "③はカテゴリを親にして、商品とカテゴリを子に置く図です。",
      choices: question.referenceReasons.map(({ number, reason }) => ({
        number,
        reason,
        verdict: number === grading.correctChoice ? "correct" : "incorrect",
      })),
      sources: [
        { title: "日本技術士会の問題冊子", url: question.originalPdf },
        { title: "日本技術士会の公式正答表", url: question.answerPdf },
      ],
    },
    presentation: {
      ...question.presentation,
      choices: Array.from({ length: grading.choiceCount }, (_, index) => ({
        number: index + 1,
        text: "図の選択肢 " + (index + 1),
      })),
    },
  };
}

/** Only hash-bound, already reviewed manuscripts in the finite catalog may load. */
export function loadPeFirstPaper(id: string): readonly ExamQuestion[] | null {
  if (!PE_FIRST_CATALOG.some(entry => entry.id === id)) return null;
  if (cache.has(id)) return cache.get(id) ?? null;
  let questions: readonly ExamQuestion[] | null = null;
  try {
    // Git may check out text with CRLF on Windows; pins use the authored LF form.
    const raw = readFileSync(join(process.cwd(), "data/exam-library/pe-first", `${id}.json`), "utf8").replace(/\r\n/g, "\n");
    const pin = [...manifest, ...continuationManifest, ...lq3dManifest, ...electrical2023Pins, ...cloudPins].find(item => item.paperId === id);
    if (pin && createHash("sha256").update(raw).digest("hex") === pin.normalizedSha256) {
      const manuscript = JSON.parse(raw) as ExamQuestion[];
      questions = id === "pe-first-information-2025" ? manuscript.map(restoreInformationQuestionGrading) : manuscript;
    }
  } catch { /* An absent or changed packet must not become a different exam. */ }
  cache.set(id, questions);
  return questions;
}
