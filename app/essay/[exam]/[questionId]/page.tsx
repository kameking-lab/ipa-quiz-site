import { socialImageUrl } from "@/lib/seo/og-image";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { ContentPage } from "@/mobile/server/ContentPage";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { notFound } from "next/navigation";
import { AlertTriangle, ChevronLeft, BookOpen } from "lucide-react";

import {
  findEssayQuestion,
  getAllEssayQuestions,
  ESSAY_EXAM_CODES,
} from "@/lib/essay/load";
import type { EssayExamCode } from "@/lib/essay/load";
import { examLabel, formatYearSeason } from "@/lib/utils";
import { InlineBookHint } from "@/components/quiz/InlineBookHint";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";
import { ORG_ID, SITE_LOGO_IMAGE, STUDENT_AUDIENCE } from "@/lib/seo/structured-data";

interface RouteParams {
  exam: string;
  questionId: string;
}

// Prerender only the real essay questions and 404 everything else. Without this
// the route is fully dynamic, so an invalid /essay/{exam}/{id} (stale/external
// link) renders notFound() as a SOFT-404 (HTTP 200) instead of a clean 404 —
// wasted crawl budget. Mirrors the proven /blog/[slug] pattern in this repo.
export function generateStaticParams(): RouteParams[] {
  return getAllEssayQuestions().map((q) => ({
    exam: q.exam,
    questionId: q.id,
  }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { questionId } = await params;
  const q = findEssayQuestion(questionId);
  if (!q) return { title: "論述問題が見つかりません", robots: { index: false } };
  const title = `${examLabel(q.exam)} 独自論述練習 ${formatYearSeason(q.year, q.season)} 問${q.qNumber}`;
  const description = `${q.title} — 論述の練習問題と設問ア・イ・ウの解答骨子。`;
  const canonical = `/essay/${q.exam}/${q.id}`;
  const ogImage = socialImageUrl({
    type: "essay",
    title: `${examLabel(q.exam)} 午後II 問${q.qNumber}`,
    body: q.title,
  });
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      siteName: SITE_NAME,
      locale: "ja_JP",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function EssayPracticePage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  if (strictContentGateEnabled()) { const gatedParams=await params; return <ContentPage path={`/essay/${gatedParams.exam}/${gatedParams.questionId}`}/>; }

  const { exam, questionId } = await params;
  if (!ESSAY_EXAM_CODES.includes(exam as EssayExamCode)) notFound();

  const question = findEssayQuestion(questionId);
  if (!question || question.exam !== exam) notFound();

  const url = `${SITE_BASE_URL}/essay/${question.exam}/${question.id}`;
  const label = examLabel(question.exam);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        "@id": `${url}#learning-resource`,
        name: `${label} 独自論述練習 ${formatYearSeason(question.year, question.season)} 問${question.qNumber} ── ${question.title}`,
        url,
        inLanguage: "ja",
        description: `${question.title} — 論述の練習問題と解答骨子。`,
        learningResourceType: "練習問題",
        educationalLevel: "Professional",
        educationalUse: "Self-assessment",
        audience: STUDENT_AUDIENCE,
        teaches: `${label} の午後II論述対策`,
        publisher: {
          "@type": "Organization",
          "@id": ORG_ID,
          name: SITE_NAME,
          url: SITE_BASE_URL,
          logo: SITE_LOGO_IMAGE,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "IPA 論文対策",
            item: `${SITE_BASE_URL}/essay`,
          },
          { "@type": "ListItem", position: 3, name: question.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-16 pt-6 sm:px-6">
      <JsonLd data={jsonLd} />
      <Link
        href="/essay"
        className="mb-4 inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ChevronLeft className="h-3 w-3" /> IPA 論文対策
      </Link>

      <header className="mb-6">
        <p className="mb-2 text-xs font-medium tracking-wide text-sky-600 dark:text-sky-400">
          {examLabel(question.exam)} 独自論述練習 ──{" "}
          {formatYearSeason(question.year, question.season)} 問{question.qNumber}
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
          {question.title}
        </h1>
      </header>

      <div
        role="note"
        className="mb-6 flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100"
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
        <p>
          <strong>編集者作成の練習問題です。</strong> 年度・季節は教材整理用のラベルです。
        </p>
      </div>

      <section className="mb-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-sm leading-relaxed text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300">
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          問題本文
        </h2>
        <div className="whitespace-pre-wrap">{question.context}</div>
      </section>

      {/* Hub→spoke: the user is about to write — link the "how to write" guide
          at the tightest intent moment (deep flagship surface had no path to the
          educational 論述 articles, only book + IPA source). Subtle, single link. */}
      <p className="mb-4 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
        <BookOpen className="h-3.5 w-3.5 flex-shrink-0 text-zinc-400" />
        書き方に迷ったら{" "}
        <Link
          href="/blog/koudo-ronjutsu-kakikata-kotsu"
          className="font-medium text-sky-600 hover:underline dark:text-sky-400"
        >
          合格答案の構成と書き方のコツ
        </Link>
      </p>

      <div className="space-y-3">
        {question.subPrompts.map((section) => (
          <section key={section.key} className="rounded-xl border border-border p-4">
            <h2 className="mb-2 font-semibold">設問{section.key}</h2>
            <p className="text-sm leading-relaxed">{section.prompt}</p>
            <details className="mt-3 text-sm">
              <summary className="cursor-pointer font-medium">解答骨子</summary>
              <p className="mt-2 whitespace-pre-wrap text-muted-foreground">{section.modelOutline}</p>
            </details>
          </section>
        ))}
      </div>

      <InlineBookHint exam={question.exam} category="論文" />

      <p className="mt-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
        試験制度・公式過去問の確認:{" "}
        <a
          href="https://www.ipa.go.jp/shiken/mondai-kaiotu/index.html"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          IPA 情報処理技術者試験 公式
        </a>
      </p>
    </main>
  );
}
