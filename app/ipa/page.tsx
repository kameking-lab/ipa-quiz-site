import { DEFAULT_OG_IMAGE } from "@/lib/seo/og-image";
import { searchBreadcrumbs } from "@/lib/seo/search-breadcrumbs";
import * as React from "react";
import Link from "@/components/navigation/IntentLink";
import type { Metadata } from "next";
import { ALL_QUESTIONS } from "@/data/questions";
import { SessionSummaryGate } from "@/components/motivation/SessionSummaryGate";
import { HomeExamGrid } from "@/components/home/HomeExamGrid";
import { HomeFlagshipEssay } from "@/components/home/HomeFlagshipEssay";
import { HomeFoundationKamokuB } from "@/components/home/HomeFoundationKamokuB";
import { HomeTopicGrid } from "@/components/home/HomeTopicGrid";
import {
  HomeReturningHeader,
  type RecommendationItem,
} from "@/components/home/HomeReturningHeader";
import { LearningCalendar } from "@/components/home/LearningCalendar";
import { HomeAuxSection } from "@/components/home/HomeAuxSection";
import { ContinueFromLast } from "@/components/ContinueFromLast";
import { TotalAnswerCounter } from "@/components/home/TotalAnswerCounter";
import { JsonLd } from "@/components/seo/JsonLd";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { EXAM_QUESTION_COUNTS } from "@/lib/constants/exam-question-counts";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

const HOME_TITLE = "IPA情報処理技術者試験・支援士の過去問｜全13区分の問題と解説";
const HOME_SOCIAL_TITLE = `${HOME_TITLE} | 過去問AI`;
const HOME_DESCRIPTION = `IPAの情報処理技術者試験と情報処理安全確保支援士試験の過去問を、全13区分から選べます。基本情報・応用情報・セキスペなど、収録年度や分野から問題を選んで解答・解説を確認できます。演習は1日${PLAN_OFFER.freeDaily}問まで無料です。`;

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/ipa",
    // Feed readers / browser "subscribe" tools fetch the bare domain first and
    // look for autodiscovery in <head>; /blog and /blog/[slug] already declare
    // it, but the home page defines its own alternates which REPLACES (not
    // merges) the root layout's — so the most-checked surface emitted none.
    types: { "application/rss+xml": "/feed.xml" },
  },
  // Override the root-layout openGraph/twitter so social shares of the
  // landing page get the same keyword-rich title/description users see in
  // SERPs, not the generic site-wide fallback.
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: HOME_SOCIAL_TITLE,
    description: HOME_DESCRIPTION,
    url: "/ipa",
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE],
    title: HOME_SOCIAL_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function IpaPage() {
  const questionCounts = EXAM_QUESTION_COUNTS;

  // Stable pool for the returning-user 'today's picks' carousel. The
  // client component picks 5 per calendar date from this server-prepared
  // list so we do not ship the full ALL_QUESTIONS payload to the bundle.
  const recommendationPool: RecommendationItem[] = ALL_QUESTIONS
    .filter((q) => isPracticeReadyQuestion(q) && q.choices && q.year >= 2020)
    .slice(0, 200)
    .map((q) => ({
      id: q.id,
      exam: q.exam,
      year: q.year,
      season: q.season,
      session: q.session,
      qNumber: q.qNumber,
      category: q.category,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    ...searchBreadcrumbs([{ name: "ホーム", href: "/" }, { name: "IPAの過去問", href: "/ipa" }]),
  };

  return (
    <main data-native-banner-page className="mx-auto w-full max-w-3xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
      <JsonLd data={jsonLd} />
      <React.Suspense fallback={null}>
        <SessionSummaryGate />
      </React.Suspense>

      <Link href="/" className="mb-4 inline-flex min-h-11 items-center text-sm text-muted-foreground hover:underline">← IPA・安全を選び直す</Link>
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">IPA情報処理技術者試験・支援士の過去問</h1>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">全13区分の過去問と解説。受験する試験を選ぶと、年度別・分野別に解けます。</p>
      </header>
      <section aria-labelledby="ipa-exam-select" className="mb-8">
        <h2 id="ipa-exam-select" className="mb-3 text-lg font-semibold">資格を選ぶ</h2>
        <HomeExamGrid questionCounts={questionCounts} />
      </section>
      <HomeReturningHeader recommendationPool={recommendationPool} />
      <TotalAnswerCounter />

      <HomeFlagshipEssay />

      <HomeFoundationKamokuB />

      <HomeTopicGrid />

      <section className="mb-6" aria-label="続きから">
        <ContinueFromLast />
      </section>

      <section className="mb-6">
        <LearningCalendar />
      </section>

      <HomeAuxSection />
    </main>
  );
}
