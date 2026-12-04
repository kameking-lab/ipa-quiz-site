import { requiresPracticeContentGrant } from "@/lib/billing/practice-access";
import { contentGrant } from "@/lib/billing/content-grant";
import { isCompleteSelectionCorrect, requiredSelectionCount } from "@/lib/questions/answers";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { formatQuestionAnswerForDisplay } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { NextResponse } from "next/server";
import { z } from "zod";

import { findQuestionById } from "@/lib/questions/pool-server";
import { publicQuestionSource } from "@/lib/api/question-source";
import { buildRateLimitHeaders, checkApiRateLimit } from "@/lib/api/rate-limit";

export const runtime = "nodejs";

const BodySchema = z.object({
  questionId: z.string().min(1).max(120),
  answer: z.union([z.string().min(1).max(120), z.array(z.string().min(1).max(20)).min(1).max(10)]),
});

export async function POST(req: Request) {
  const rl = await checkApiRateLimit(req);
  if (!rl.ok) {
    return NextResponse.json(
      {
        error: "rate_limited",
        message:
          rl.reason === "minute"
            ? "1 分あたりのリクエスト上限に達しました。"
            : "1 日あたりのリクエスト上限に達しました。",
        resetAt: rl.resetAt,
      },
      { status: 429, headers: buildRateLimitHeaders(rl) },
    );
  }

  let parsed: z.infer<typeof BodySchema>;
  try {
    parsed = BodySchema.parse(await req.json());
  } catch {
    return NextResponse.json(
      {
        error: "invalid_request",
        message: "リクエストボディは {questionId, answer} の JSON で送信してください。",
      },
      { status: 400, headers: buildRateLimitHeaders(rl) },
    );
  }

  const q = await findQuestionById(parsed.questionId);
  if (!q) {
    return NextResponse.json(
      { error: "not_found", message: "対象の問題が見つかりません。" },
      { status: 404, headers: buildRateLimitHeaders(rl) },
    );
  }

  if (!isPracticeReadyQuestion(q)) {
    return NextResponse.json({ error: "content_under_review", message: "原典との照合中のため、この問題の演習・採点は停止しています。" }, { status: 409, headers: { "Cache-Control": "no-store" } });
  }
  if (requiresPracticeContentGrant(req) && (q.type === "multiple-choice" || q.type === "numeric")) {
    const grant = await contentGrant(req, q.id);
    if (!grant.ok) {
      for (const [name, value] of Object.entries(buildRateLimitHeaders(rl))) grant.headers.set(name, value);
      return grant;
    }
  }
  if (q.type !== "multiple-choice") {
    return NextResponse.json(
      {
        error: "unsupported",
        message: "Public API v1 は多肢選択問題のみ採点できます。数値記入・記述・論述問題は採点対象外です。",
        questionType: q.type,
        supportedQuestionTypes: ["multiple-choice"],
        ...(q.type === "numeric" ? { numericAnswer: q.numericAnswer } : {}),
      },
      { status: 400, headers: buildRateLimitHeaders(rl) },
    );
  }

  const correctAnswer = q.answer;
  const correct = isCompleteSelectionCorrect(correctAnswer, (Array.isArray(parsed.answer) ? parsed.answer : [parsed.answer]).map(key => key.trim()), requiredSelectionCount(q));

  return NextResponse.json(
    {
      correct,
      correctAnswer,
      correctAnswerLabel: formatQuestionAnswerForDisplay(q, correctAnswer),
      explanation: displayQuestionExplanation(q, q.explanation),
      ...publicQuestionSource(q),
    },
    { headers: {...buildRateLimitHeaders(rl),"Cache-Control":"private, no-store"} },
  );
}
