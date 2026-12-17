import { gzipSync } from "node:zlib";
import { SAFETY_FREQUENCY_EXAM } from "@/lib/frequency/config";
import { getLibraryFrequency, getLibraryFrequencyMode } from "@/lib/frequency/library";
import type { LibraryFrequencyItem } from "@/lib/frequency/library-session";
import { getOrdinaryFrequencyMode, ordinaryFrequencyModes, questionFrequencyRows } from "@/lib/frequency/pool";
import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getAllQuestionsLazy, getQuestionsForExam } from "@/lib/questions/get-questions";
import { findQuestionById } from "@/lib/questions/pool-server";
import { narrowQuizPool, projectQuizPool, quizPoolRevision } from "@/lib/questions/quiz-pool-build";
import { PACKED_POOL_SUFFIX, QUIZ_POOL_YEARS, SEARCH_POOL, type QuizPoolIndex, type QuizPoolVariant } from "@/lib/questions/quiz-pool-index";
import type { ExamCode, Question } from "@/lib/questions/types";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const dynamicParams = false;

function variants(exam: string): QuizPoolVariant[] {
  const years = QUIZ_POOL_YEARS[exam];
  return years ? ["", ".trial", ".calculation", ...years.map(year => `.year-${year}` as const)] : [""];
}

export function generateStaticParams() {
  const revision = quizPoolRevision();
  const pools = [
    ...[...ALL_QUIZ_EXAM_CODES, SEARCH_POOL].flatMap(exam => variants(exam).map(variant => exam + variant)),
    ...Object.keys(ordinaryFrequencyModes()).map(exam => exam + ".frequent"),
    ...(getLibraryFrequencyMode() ? [SAFETY_FREQUENCY_EXAM + ".frequent"] : []),
  ];
  return pools.flatMap(pool => [{ revision, pool }, { revision, pool: pool + PACKED_POOL_SUFFIX }]);
}

async function searchIds() {
  const unique = new Map<string, Question>();
  const duplicates = new Set<string>();
  for (const question of await getAllQuestionsLazy()) {
    if (unique.has(question.id)) duplicates.add(question.id);
    else unique.set(question.id, question);
  }
  // Mirror the exact-ID API when the same original appears in multiple pools.
  await Promise.all([...duplicates].map(async id => {
    const question = await findQuestionById(id);
    if (question) unique.set(id, question);
  }));
  return [...unique.values()].filter(q => isPracticeReadyQuestion(q) && !answerInputIssue(q)).map(q => q.id).sort();
}

// All variants and both encodings use the same base index. Keep one recent
// projection per worker so a full build does not retain every projected pool.
let recentPool: { name: string; index: Promise<QuizPoolIndex | string[]> } | undefined;
function getPoolIndex(name: string) {
  if (recentPool?.name === name) return recentPool.index;
  const index = (name === SEARCH_POOL ? searchIds() : getQuestionsForExam(name as ExamCode).then(projectQuizPool))
    .catch(error => {
      if (recentPool?.index === index) recentPool = undefined;
      throw error;
    });
  recentPool = { name, index };
  return index;
}

export async function GET(_request: Request, { params }: { params: Promise<{ revision: string; pool: string }> }) {
  const { revision, pool: filename } = await params;
  const compressed = filename.endsWith(PACKED_POOL_SUFFIX);
  const key = compressed ? filename.slice(0, -PACKED_POOL_SUFFIX.length) : filename;
  const pool = key.split(".", 1)[0];
  const variant = key.slice(pool.length) as QuizPoolVariant;
  const library = pool === SAFETY_FREQUENCY_EXAM && variant === ".frequent";
  if (revision !== quizPoolRevision() || (!library && pool !== SEARCH_POOL && !ALL_QUIZ_EXAM_CODES.includes(pool as ExamCode))) {
    return new Response(null, { status: 404 });
  }
  let index: QuizPoolIndex | string[] | { libraryItems: LibraryFrequencyItem[] };
  if (library) {
    const data = getLibraryFrequencyMode() && getLibraryFrequency();
    if (!data?.rows.length) return new Response(null, { status: 404 });
    index = { libraryItems: data.rows.map(row => row.item) };
  } else if (variant === ".frequent") {
    const exam = pool as ExamCode;
    const source = getOrdinaryFrequencyMode(exam);
    if (!source) return new Response(null, { status: 404 });
    const rows = questionFrequencyRows(exam, source.data, await getQuestionsForExam(exam));
    if (!rows.length) return new Response(null, { status: 404 });
    index = rows.map(row => row.id);
  } else {
    if (!variants(pool).includes(variant)) return new Response(null, { status: 404 });
    const base = await getPoolIndex(pool);
    index = Array.isArray(base) ? base : narrowQuizPool(base, variant);
  }
  const headers = {
    "Cache-Control": revision === "local" ? "public, max-age=0, must-revalidate" : "public, max-age=31536000, immutable",
    "X-Robots-Tag": "noindex",
  };
  if (compressed) {
    // This is a gzip file, not HTTP Content-Encoding. Next 16.4.5 cannot
    // guarantee transport compression for a prerendered Route Handler.
    return new Response(Uint8Array.from(gzipSync(JSON.stringify(index))), {
      headers: { ...headers, "Content-Type": "application/gzip" },
    });
  }
  return Response.json(index, { headers });
}
