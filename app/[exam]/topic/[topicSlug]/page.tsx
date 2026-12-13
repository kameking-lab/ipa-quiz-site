import { QuestionDiscoveryLinks } from "@/components/analytics/QuestionDiscoveryLinks";
import { collectionQuestionPath, questionEditions } from "@/lib/seo/collection-questions";
import { questionFormatCopy } from "@/lib/questions/format-copy";
import { qualificationOgImage } from "@/lib/seo/og-image";
import { TsuginoWelcome } from "@/components/analytics/TsuginoWelcome";
import { referralPracticeHref } from "@/lib/questions/referral-practice";
import { questionNumberForLearner } from "@/lib/questions/display";
import { practiceCategoryLabel, questionPracticeSessionLabel } from "@/lib/questions/practice-session";
import { EditionPracticeLinks } from "@/components/exam/EditionPracticeLinks";
import { editionPracticeLinks, topicPracticeSessions } from "@/lib/seo/edition-practice";
import { entryEditionLabel } from "@/lib/seo/entry-edition";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";

import type { ExamCode } from "@/lib/questions/types";
import { publicExamLabel as examLabel } from "@/lib/exam-naming/history";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";
import {
  getAvailableExams,
  getQuestionsByExamStrict,
} from "@/lib/seo/exam-meta";
import { decodeRouteSegment } from "@/lib/seo/route-segment";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import { topicContext } from "@/lib/seo/topic-context";
import { examTopicIntroduction } from "@/lib/seo/exam-topic-intros";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Retained categories are cached on first access.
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
  const destination = mergedTopic(exam, category);
  if (destination) return { alternates: { canonical: destination }, robots: { index: false, follow: true } };
  const questionCount = getQuestionsByExamStrict(exam as ExamCode)
    .filter((q) => q.category === category).length;
  const categoryLabel = practiceCategoryLabel(category, exam as ExamCode);
  const examName = examLabel(exam as ExamCode);
  const topic = topicHeading(examName, categoryLabel);
  const title = `${topic} 過去問・解説`;
  const subject = examName === categoryLabel ? examName : `${examName}の「${categoryLabel}」`;
  const introduction = examTopicIntroduction(exam, category)?.split("。", 1)[0];
  const detail = introduction ? `${introduction}。` : "出題年度と問題文から選び、答えと解説を確認できます。";
  const description = `${subject}の過去問${questionCount.toLocaleString("ja-JP")}問を掲載。${detail}`;
  const image = qualificationOgImage(topic, questionCount, "topic");
  return {
    title,
    description,
    alternates: { canonical: `/${exam}/topic/${encodeURIComponent(category)}` },
    robots: { index: questionCount > 0, follow: true },
    openGraph: {
      title,
      description,
      url: `/${exam}/topic/${encodeURIComponent(category)}`,
      type: "website",
      siteName: SITE_NAME,
      locale: "ja_JP",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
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
  if (category === undefined || mergedTopic(exam, category)) notFound();
  const code = exam as ExamCode;
  const questions = getQuestionsByExamStrict(code);
  const pool = questions
    .filter((q) => q.category === category)
    .sort((a, b) => (b.year !== a.year ? b.year - a.year : a.qNumber - b.qNumber));
  if (pool.length === 0) notFound();
  const editions = questionEditions(pool);
  const perEdition = pool.length <= 200 ? pool.length : Math.floor(200 / editions.length);
  const categoryLabel = practiceCategoryLabel(category, code);
  const examName = examLabel(code);
  const topic = topicHeading(examName, categoryLabel);
  const introduction = examTopicIntroduction(code, category);
  const relatedEdition = (
    (code === "kaigo" && category === "生活支援技術") ||
    (code === "sagyo-ryohoshi" && category === "身体障害作業療法")
  ) ? questions.filter(q => q.year === pool[0].year && q.season === pool[0].season) : [];
  const topicPath = `/${exam}/topic/${encodeURIComponent(category)}`;

  const context = topicContext(pool, category, `/${exam}/topic/${encodeURIComponent(category)}`);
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
    <main data-native-banner-page className="relative flex-1">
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
          {introduction && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{introduction}</p>}
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <Badge variant="outline">{pool.length} 問</Badge>
            {context.mentions && <span>解説で扱う主な用語：{questionFormatCopy(context.mentions)}</span>}
            {context.related.length > 0 && <span>関連分野：{context.related.map(({ href, label }, i) => (
              <span key={label}>{i > 0 && "、"}{href
                ? <Link href={href} prefetch={false} className="underline">{label}</Link> : label}</span>
            ))}</span>}
          </div>
        </header>

        <section aria-label="クイズを始める" className="mb-8">
          <div className="flex flex-wrap gap-2">
            {topicPracticeSessions(code, pool).map(({ session, label }) => (
              <Button className="min-h-12 min-w-11 h-auto whitespace-normal py-2.5" key={session} asChild variant="gradient" size="lg">
                <Link href={`/quiz?mode=topic&exam=${exam}&category=${encodeURIComponent(category)}&session=${session}&returnTo=${encodeURIComponent(`/${exam}/topic/${topicSlug}`)}`}>
                  {label}・この分野を解く<ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            ))}
          </div>
        </section>
        {relatedEdition.length > 0 && <EditionPracticeLinks title={entryEditionLabel(relatedEdition)}
          href={`/${code}/${relatedEdition[0].year}-${relatedEdition[0].season}`}
          links={editionPracticeLinks(relatedEdition, topicPath)} />}

        <QuestionDiscoveryLinks variant="exam_topic" className="space-y-6">
          {editions.map(({ key, label, items }) => (
            <section key={key} aria-labelledby={`topic-edition-${key}`}>
              <h2 id={`topic-edition-${key}`} className="mb-2 text-sm font-semibold">{label}</h2>
              <ul className="space-y-2">
                {items.slice(0, perEdition).map(q => (
                  <li key={q.id}>
                    <Link
                      href={collectionQuestionPath(q)}
                      prefetch={false}
                      className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-muted/30"
                    >
                      <span className="flex h-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft px-2.5 text-xs font-bold text-primary-soft-foreground">
                        {questionNumberForLearner(q)}
                      </span>
                      <span className="flex-1 space-y-1.5 min-w-0">
                        <span className="flex flex-wrap items-center gap-1.5 text-xs">
                          <Badge variant="outline">{questionPracticeSessionLabel(q)}</Badge>
                          {q.isCalculation && <Badge variant="warn">計算</Badge>}
                        </span>
                        <span className="line-clamp-2 block text-sm leading-relaxed text-foreground">
                          {q.question.slice(0, 140)}
                          {q.question.length > 140 ? "…" : ""}
                        </span>
                      </span>
                      <ChevronRight className="mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
              {items.length > perEdition && (
                <ul aria-label={`${label}のその他の問題`} className="mt-2 flex flex-wrap gap-x-4 text-sm">
                  {items.slice(perEdition).map(q => (
                    <li key={q.id}>
                      <Link href={collectionQuestionPath(q)} prefetch={false} className="inline-flex min-h-11 items-center underline">
                        {questionPracticeSessionLabel(q)} {questionNumberForLearner(q)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </QuestionDiscoveryLinks>
      </div>
    </main>
  );
}
