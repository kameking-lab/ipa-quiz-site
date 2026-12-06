import { gzipSync } from "node:zlib";
import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getAllQuestionsLazy, getQuestionsForExam } from "@/lib/questions/get-questions";
import { findQuestionById } from "@/lib/questions/pool-server";
import { projectQuizPool, quizPoolRevision } from "@/lib/questions/quiz-pool-build";
import { PACKED_POOL_SUFFIX, SEARCH_POOL } from "@/lib/questions/quiz-pool-index";
import type { ExamCode, Question } from "@/lib/questions/types";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  const revision = quizPoolRevision();
  return [...ALL_QUIZ_EXAM_CODES, SEARCH_POOL].flatMap(pool => [
    { revision, pool }, { revision, pool: pool + PACKED_POOL_SUFFIX },
  ]);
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

export async function GET(_request: Request, { params }: { params: Promise<{ revision: string; pool: string }> }) {
  const { revision, pool: filename } = await params;
  const compressed = filename.endsWith(PACKED_POOL_SUFFIX);
  const pool = compressed ? filename.slice(0, -PACKED_POOL_SUFFIX.length) : filename;
  if (revision !== quizPoolRevision() || (pool !== SEARCH_POOL && !ALL_QUIZ_EXAM_CODES.includes(pool as ExamCode))) {
    return new Response(null, { status: 404 });
  }
  const index = pool === SEARCH_POOL ? await searchIds() : projectQuizPool(await getQuestionsForExam(pool as ExamCode));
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
