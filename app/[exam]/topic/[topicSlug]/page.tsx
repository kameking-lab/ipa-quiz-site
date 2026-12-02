import { TsuginoWelcome } from "@/components/analytics/TsuginoWelcome";
import { referralPracticeHref } from "@/lib/questions/referral-practice";
import { questionNumberLabel } from "@/lib/questions/display";
import { practiceCategoryLabel, practiceSessionLabel } from "@/lib/questions/practice-session";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";

import type { ExamCode } from "@/lib/questions/types";
import { publicExamLabel as examLabel } from "@/lib/exam-naming/history";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";
import {
  getAvailableExams,
  getQuestionsByExamStrict,
} from "@/lib/seo/exam-meta";
import { questionPagePath } from "@/lib/seo/question-url";
import { decodeRouteSegment } from "@/lib/seo/route-segment";
import { isIndexableCategoryCollection } from "@/lib/seo/collection-policy";
import { isPlaceholderExplanation } from "@/lib/questions/filter";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// ~1,900 (exam, category) pages render on their first request and are then
// cached until the next deployment (no revalidate: content changes only on
// deploy). The reachable set is unchanged: the page 404s unless the exam is
// available and the category has at least one question in the strict pool —
// exactly the pairs the old full prerender listed (see
// __tests__/seo/adk-collection-indexing.test.ts).
export const dynamicParams = true;

function topicHeading(examName: string, categoryLabel: string): string {
  return examName === categoryLabel ? examName : [examName, categoryLabel].join(" ");
}

interface RouteParams {
  exam: string;
  topicSlug: string;
}

export async function generateStaticParams(): Promise<RouteParams[]> {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { exam, topicSlug } = await params;
  if (!getAvailableExams().includes(exam as ExamCode)) {
    return { title: "分野が見つかりません", robots: { index: false } };
  }
  const category = decodeRouteSegment(topicSlug);
  if (category === undefined) {
    return { title: "分野が見つかりません", robots: { index: false } };
  }
  const questionCount = getQuestionsByExamStrict(exam as ExamCode)
    .filter((q) => q.category === category).length;
  const categoryLabel = practiceCategoryLabel(category, exam as ExamCode);
  const examName = examLabel(exam as ExamCode);
  const topic = topicHeading(examName, categoryLabel);
  const title = `${topic} 過去問・解説`;
  const subject = examName === categoryLabel ? examName : `${examName}の「${categoryLabel}」`;
  const description = `${subject}の過去問${questionCount.toLocaleString("ja-JP")}問を掲載。出題年度と問題文から選び、答えと解説を確認できます。`;
  const ogImageUrl = `${SITE_BASE_URL}/api/og?${new URLSearchParams({
    type: "topic",
    title: categoryLabel,
    subtitle: `${examLabel(exam as ExamCode)} 分野別`,
  }).toString()}`;
  return {
    title,
    description,
    alternates: { canonical: `/${exam}/topic/${encodeURIComponent(category)}` },
    robots: { index: isIndexableCategoryCollection(questionCount), follow: true },
    openGraph: {
      title,
      description,
      url: `/${exam}/topic/${encodeURIComponent(category)}`,
      type: "website",
      siteName: SITE_NAME,
      locale: "ja_JP",
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImageUrl] },
  };
}

export default async function ExamTopicPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { exam, topicSlug } = await params;
  if (!getAvailableExams().includes(exam as ExamCode)) notFound();
  const category = decodeRouteSegment(topicSlug);
  if (category === undefined) notFound();
  const code = exam as ExamCode;
  const pool = getQuestionsByExamStrict(code)
    .filter((q) => q.category === category)
    .sort((a, b) => (b.year !== a.year ? b.year - a.year : a.qNumber - b.qNumber));
  if (pool.length === 0) notFound();
  const categoryLabel = practiceCategoryLabel(category, code);
  const examName = examLabel(code);
  const topic = topicHeading(examName, categoryLabel);

  const absUrl = `${SITE_BASE_URL}/${exam}/topic/${encodeURIComponent(category)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${topic} 過去問`,
        url: absUrl,
        inLanguage: "ja",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: examLabel(code),
            item: `${SITE_BASE_URL}/${exam}`,
          },
          { "@type": "ListItem", position: 3, name: categoryLabel, item: absUrl },
        ],
      },
    ],
  };

  return (
    <main className="relative flex-1">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-spotlight"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid opacity-30 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000_30%,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-3xl px-4 pb-20 pt-6 sm:px-6 sm:pt-10">
        <JsonLd data={jsonLd} />
      <TsuginoWelcome href={referralPracticeHref(pool, `/${exam}/topic/${encodeURIComponent(category)}`, category)} qualification={`${examLabel(code)}・${categoryLabel}`} />

        <nav
          aria-label="パンくずリスト"
          className="mb-4 text-xs text-muted-foreground"
        >
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="inline-flex min-h-11 min-w-11 items-center py-1.5 hover:text-foreground hover:underline">
                ホーム
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`/${exam}`}
                className="inline-flex min-h-11 min-w-11 items-center py-1.5 hover:text-foreground hover:underline"
              >
                {examLabel(code)}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {categoryLabel}
            </li>
          </ol>
        </nav>

        <header className="mb-6">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {examName !== categoryLabel && `${examName} `}
            <span className="text-primary">{categoryLabel}</span>
          </h1>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <Badge variant="outline">{pool.length} 問</Badge>
          </div>
        </header>

        <section aria-label="クイズを始める" className="mb-8">
          <div className="flex flex-wrap gap-2">
            {[...new Set(pool.filter((q) => q.type === "multiple-choice").map((q) => q.session))].map((session) => (
              <Button className="min-h-12 min-w-11 h-auto whitespace-normal py-2.5" key={session} asChild variant="gradient" size="lg">
                <Link href={`/quiz?mode=topic&exam=${exam}&category=${encodeURIComponent(category)}&session=${session}&returnTo=${encodeURIComponent(`/${exam}/topic/${topicSlug}`)}`}>
                  {practiceSessionLabel(session, exam as ExamCode)}・この分野を解く<ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            ))}
          </div>
        </section>

        <ul className="space-y-2">
          {pool.map((q) => {
            const isPlaceholder = isPlaceholderExplanation(q);
            return (
              <li key={q.id}>
                <Link
                  href={questionPagePath(q)}
                  prefetch={false}
                  className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-muted/30"
                >
                  <span className="flex h-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft px-2.5 text-xs font-bold text-primary-soft-foreground">
                    {questionNumberLabel(q)}
                  </span>
                  <span className="flex-1 space-y-1.5 min-w-0">
                    <span className="flex flex-wrap items-center gap-1.5 text-xs">
                      <Badge variant="outline">
                        {questionSourceEdition(q)}
                      </Badge>
                      {q.isCalculation && <Badge variant="warn">計算</Badge>}
                      {isPlaceholder && <Badge variant="warn">解説準備中</Badge>}
                    </span>
                    <span className="line-clamp-2 block text-sm leading-relaxed text-foreground">
                      {q.question.slice(0, 140)}
                      {q.question.length > 140 ? "…" : ""}
                    </span>
                  </span>
                  <ChevronRight className="mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
