import { FrequencyRankingList } from "@/components/frequency/FrequencyRankingList";
import { frequentPracticePath, SAFETY_FREQUENCY_EXAM } from "@/lib/frequency/config";
import { getLibraryFrequency } from "@/lib/frequency/library";
import { rankFrequencyTopics } from "@/lib/frequency/ranking-model";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { withCanonicalSocialMetadata } from "@/lib/seo/page-metadata";
import { TsuginoWelcome } from "@/components/analytics/TsuginoWelcome";
import { filterReferralPapers } from "@/lib/analytics/referral-query";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

import { ExamSourceNotes } from "@/components/exam-library/exam-source-notes";
import { RegionalExamScheduleLink } from "@/components/exam/RegionalExamScheduleLink";
import { StudyListeningEntry } from "@/components/exam/StudyListeningEntry";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  QUALIFICATION_HUBS,
  findQualificationHub,
  qualificationHubPath,
  type QualificationHub,
} from "@/lib/exam-qualification-hubs";
import { getQualificationHubEntries } from "@/lib/exam-qualification-hub-data";
import {
  describeExamDate,
  examPath,
  type ExamCatalogEntry,
} from "@/lib/exam-library-model";
import { getExamPaperStats } from "@/lib/exam-library-papers";
import { SITE_BASE_URL } from "@/lib/seo/config";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { VideoExplanations } from "@/components/youtube/VideoExplanations";
import { listExamListeningVideos } from "@/lib/youtube/catalog";

interface QualificationHubPageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

interface HubPaper {
  libraryPaperId?: string;
  subject: string;
  date: string;
  dateKind: ExamCatalogEntry["dateKind"];
  href: string;
  questionCount: number;
  scoredCount: number;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return QUALIFICATION_HUBS.map((hub) => ({ slug: hub.slug }));
}

async function getHubPapers(hub: QualificationHub): Promise<HubPaper[]> {
  const papers = getQualificationHubEntries(hub).flatMap((entry) => {
    const stats = getExamPaperStats(entry.id);
    return stats ? [{
      libraryPaperId: entry.id, subject: entry.subject, date: entry.date,
      dateKind: entry.dateKind, href: examPath(entry.id), ...stats,
    }] : [];
  });
  if (!hub.practiceExam) return papers;

  // Both entrances use the same published practice pool for overlapping editions.
  const editions = new Map<string, HubPaper>();
  const questions = await getQuestionsForExam(hub.practiceExam);
  for (const question of questions) {
    if (!isPracticeReadyQuestion(question) || answerInputIssue(question)) continue;
    const month = /^(\d{4})年(\d{1,2})月公表問題$/.exec(questionSourceEdition(question));
    if (!month) continue;
    const date = `${month[1]}-${month[2].padStart(2, "0")}`;
    const paper = editions.get(date) ?? {
      subject: hub.name, date, dateKind: "publication", href: `/${hub.practiceExam}/${question.year}-${question.season}`,
      questionCount: 0, scoredCount: 0,
    };
    paper.questionCount++;
    paper.scoredCount++;
    editions.set(date, paper);
  }
  return [...editions.values(), ...papers.filter(paper => !editions.has(paper.date))]
    .sort((a, b) => b.date.localeCompare(a.date));
}

function hubDescription(hub: QualificationHub, papers: readonly HubPaper[]): string {
  const subjectCount = new Set(papers.map(paper => paper.subject)).size;
  const questionCount = papers.reduce((sum, paper) => sum + paper.questionCount, 0);
  return `${hub.description} 現在、${subjectCount}科目・${papers.length}回・${questionCount.toLocaleString("ja-JP")}問を掲載しています。`;
}

async function selectedHubPapers(hub: QualificationHub, searchParams: QualificationHubPageProps["searchParams"]) {
  const query = await searchParams;
  const subject = Array.isArray(query?.subject) ? query.subject[0] : query?.subject;
  const year = Array.isArray(query?.year) ? query.year[0] : query?.year;
  return filterReferralPapers(await getHubPapers(hub), subject, year);
}

export async function generateMetadata({ params, searchParams }: QualificationHubPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = findQualificationHub(slug);
  if (!hub) return {};
  const papers = await selectedHubPapers(hub, searchParams);
  const questionCount = papers.reduce((sum, paper) => sum + paper.questionCount, 0);
  return withCanonicalSocialMetadata({
    title: `${hub.name}の過去問 ${questionCount.toLocaleString("ja-JP")}問｜公表問題を無料で演習`,
    description: hubDescription(hub, papers),
    alternates: { canonical: qualificationHubPath(hub.slug) },
    robots: { index: true, follow: true },
  });
}

export default async function QualificationHubPage({ params, searchParams }: QualificationHubPageProps) {
  const { slug } = await params;
  const hub = findQualificationHub(slug);
  if (!hub) notFound();

  const papers = await selectedHubPapers(hub, searchParams);
  if (papers.length === 0) notFound();

  const paperIds = new Set(papers.map((paper) => paper.libraryPaperId));
  const videos = listExamListeningVideos(hub.slug).filter(({ libraryPaperId }) =>
    libraryPaperId !== undefined && paperIds.has(libraryPaperId)
  );
  const subjects = [...new Set(papers.map(paper => paper.subject))];
  const questionCount = papers.reduce((sum, paper) => sum + paper.questionCount, 0);
  const scoredCount = papers.reduce((sum, paper) => sum + paper.scoredCount, 0);
  const latest = [...papers].sort((a, b) => b.date.localeCompare(a.date))[0];
  const path = qualificationHubPath(hub.slug);
  const url = `${SITE_BASE_URL}${path}`;
  const description = hubDescription(hub, papers);
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "安全衛生の過去問",
          item: `${SITE_BASE_URL}/e-learning/exams`,
        },
        { "@type": "ListItem", position: 3, name: hub.name, item: url },
      ],
    },
  ];

  const frequency = hub.slug === SAFETY_FREQUENCY_EXAM ? getLibraryFrequency() : null;
  const ranking = frequency?.entry.ranking && !strictContentGateEnabled()
    ? rankFrequencyTopics(frequency.data, frequency.rows) : [];

  return (
    <div data-native-banner-page className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <JsonLd data={schemas} />
      <TsuginoWelcome href={latest?.href ?? null} qualification={hub.name} />

      <nav aria-label="パンくずリスト" className="mb-5 text-sm text-muted-foreground">
        <Link
          href="/e-learning/exams"
          className="inline-flex min-h-11 items-center gap-2 hover:text-foreground hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          安全衛生の資格一覧へ
        </Link>
      </nav>

      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {hub.name}の過去問
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="掲載内容">
          <Badge variant="outline">{subjects.length}科目</Badge>
          <Badge variant="outline">{papers.length}回</Badge>
          <Badge variant="outline">{questionCount.toLocaleString("ja-JP")}問</Badge>
          <Badge variant="outline">公式正答で採点 {scoredCount.toLocaleString("ja-JP")}問</Badge>
        </div>
        {latest ? (
          <Button asChild variant="primary" size="lg" className="mt-5">
            <Link href={latest.href} prefetch={false}>
              {latest.dateKind === "publication" ? `${describeExamDate(latest)}の問題を解く（${latest.questionCount}問）` : "最新の問題を解く"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        ) : null}
        {frequency?.entry.frequentMode && frequency.rows.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button asChild variant="outline" size="lg">
              <Link href={frequentPracticePath(hub.slug)} prefetch={false}>頻出順に解く</Link>
            </Button>
            <p className="text-sm text-muted-foreground">収録した過去問で繰り返し問われた論点や記述をもとに並べます。</p>
          </div>
        )}
        {hub.scheduleUrl && <RegionalExamScheduleLink href={hub.scheduleUrl} />}
        <StudyListeningEntry key={hub.slug} exam={hub.slug} />
      </header>

      {ranking.length > 0 && <section className="mb-8 space-y-4" aria-label="頻出論点・問題ランキング">
        <h2 className="text-xl font-bold">頻出論点・問題ランキング</h2>
        <FrequencyRankingList exam={hub.slug} rows={ranking} />
      </section>}
      <section aria-labelledby="qualification-papers-heading">
        <h2 id="qualification-papers-heading" className="text-xl font-bold">
          科目・公表回を選ぶ
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          免許試験は公表時期、測定士・コンサルタント試験は実施日を表示しています。
        </p>

        <div className="mt-6 space-y-8">
          {subjects.map((subject) => {
            const subjectPapers = papers.filter(paper => paper.subject === subject);
            return (
              <section key={subject} id={`subject-section-${subject}`} aria-labelledby={`subject-${subject}`} className="scroll-mt-24">
                <h3 id={`subject-${subject}`} className="text-lg font-semibold">
                  {subject}
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {subjectPapers.map((paper) => (
                    <li key={paper.href}>
                      <Link
                        href={paper.href}
                        prefetch={false}
                        className="group flex min-h-20 items-center justify-between gap-3 rounded-xl border border-border bg-card p-3.5 text-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                      >
                        <span>
                          <span className="block font-medium text-foreground">
                            {describeExamDate(paper)}
                          </span>
                          <span className="mt-1 block text-xs text-muted-foreground">
                            {paper.scoredCount > 0 ? `公式正答で採点 ${paper.scoredCount}問` : "模範解答で自己確認"}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2">
                          <Badge>{paper.questionCount}問</Badge>
                          <ChevronRight
                            className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </section>

      <ExamSourceNotes groupIds={[hub.group]} className="mt-10" />

      <VideoExplanations videos={videos} />

      <section aria-labelledby="related-qualifications-heading" className="mt-10">
        <h2 id="related-qualifications-heading" className="text-lg font-bold">
          ほかの安全衛生資格
        </h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {QUALIFICATION_HUBS.filter((candidate) => candidate.slug !== hub.slug).map(
            (candidate) => (
              <li key={candidate.slug}>
                <Link
                  href={qualificationHubPath(candidate.slug)}
                  className="flex min-h-11 items-center justify-between rounded-xl border border-border px-3 py-2 text-sm font-medium hover:border-primary/40 hover:bg-muted"
                >
                  {candidate.name}の過去問
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            ),
          )}
        </ul>
      </section>
    </div>
  );
}
