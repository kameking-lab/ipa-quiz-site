import { frequencyRankingPath, frequentPracticePath } from "@/lib/frequency/config";
import { getOrdinaryFrequencyMode } from "@/lib/frequency/pool";
import { hasFrequencyRankingPage } from "@/lib/frequency/ranking";
import { ExamQuestionLinks } from "@/components/seo/ExamQuestionLinks";
import { getIpPracticeQuestions, IpYearPractice } from "@/components/exam/IpYearPractice";
import { languageExamGuides, languageReviewTopics } from "@/lib/seo/language-exam-guides";
import { questionFormatCopy } from "@/lib/questions/format-copy";
import { qualificationOgImage } from "@/lib/seo/og-image";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import { NextExamSchedule } from "@/components/exam/NextExamSchedule";
import { RegionalExamScheduleLink } from "@/components/exam/RegionalExamScheduleLink";
import { HYGIENE_SCHEDULE_URL } from "@/lib/exam-qualification-hubs";
import { EditionPracticeLinks } from "@/components/exam/EditionPracticeLinks";
import { DENKO2_2026_SKILL } from "@/lib/denko2/skill-entry";
import { EDITION_QUESTION_LIST_ID, editionPracticeLinks } from "@/lib/seo/edition-practice";
import { juniorNursingEntries, regionalExamScheduleUrls } from "@/lib/qualifications/groups";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { ReferralPracticeLink } from "@/components/analytics/ReferralPracticeLink";
import { TsuginoWelcome } from "@/components/analytics/TsuginoWelcome";
import { referralPracticeHref } from "@/lib/questions/referral-practice";
import { PUBLISHED_SENTAKU } from "@/lib/sharoushi/sentaku";
import { practiceSessionCoverageLabel, questionPracticeSessionLabel } from "@/lib/questions/practice-session";
import { isIpaTop } from "@/lib/seo/ipa-top";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Clock, Code2, PenLine, TrendingUp } from "lucide-react";

import type { ExamCode } from "@/lib/questions/types";
import { entryEditionCoverage, entryEditionLabel, orderedEntrySessions } from "@/lib/seo/entry-edition";
import { publicExamLabel as examLabel } from "@/lib/exam-naming/history";
import { entryExamName } from "@/lib/seo/exam-entry-copy";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";
import { EXAM_STATS } from "@/lib/seo/exam-stats";
import { FP2_PRACTICAL_EDITIONS, getPracticalEdition } from "@/lib/fp2/practical";
import { FP3_PRACTICAL_EDITIONS, getPracticalEdition as getFp3PracticalEdition } from "@/lib/fp3/practical";
import {
  examMetaDescription,
  getAvailableExams,
  getQuestionsByExamStrict,
  groupByCategory,
  groupByYearSeason,
} from "@/lib/seo/exam-meta";
import { JsonLd } from "@/components/seo/JsonLd";
import { VideoExplanations } from "@/components/youtube/VideoExplanations";
import { listExamListeningVideos, listLatestExamVideos } from "@/lib/youtube/catalog";
import { ExamListeningLink } from "@/components/youtube/ExamListeningLink";
import { P3Mascot } from "@/components/ui/P3Mascot";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { FirstPracticeEntry, FIRST_PRACTICE_EXAMS } from "@/components/exam/FirstPracticeEntry";
import { ExamBrowseTabs, ExamYearLink } from "@/components/exam/ExamBrowseTabs";
import { StudyListeningEntry } from "@/components/exam/StudyListeningEntry";
import { ExamTopBrowse } from "@/components/exam/ExamTopBrowse";
import { ExamStudyGuide } from "@/components/exam/ExamStudyGuide";
import { ExamTopGuide } from "@/components/exam/ExamTopGuide";
import { ExamPastQuestionGuide } from "@/components/exam/ExamPastQuestionGuide";
import { ExamCbtFaq } from "@/components/exam/ExamCbtGuide";
import { isExamEntryCode } from "@/lib/seo/exam-entry";
import { examSearchMetadata } from "@/lib/seo/exam-search-metadata";
import { examCoverageYears, examYearCoverageLabel } from "@/lib/seo/exam-year-coverage";
import { EXAM_TOP_GUIDES, getExamTopGuide } from "@/lib/seo/exam-top-guide";
import { KanriCoverageNote } from "@/components/exam/KanriCoverageNote";
import { Tsushin1CoverageNote } from "@/components/exam/Tsushin1CoverageNote";
import { ExamOfficialResources } from "@/components/exam/ExamOfficialResources";
import {
  ExamDeepLead,
  ExamMainTopics,
  ExamRelatedExams,
} from "@/components/exam/ExamDeepContent";

// localStorage 依存のクライアント専用コンポーネント。
// 初期ロードのバンドルから外して TBT を削減する目的で dynamic import する。
const ExamProgressBar = dynamic(
  () => import("@/components/exam/ExamProgressBar").then((m) => m.ExamProgressBar),
  { loading: () => null },
);
import { getQualificationByExamCode } from "@/lib/qualifications/catalog";
import ahakiCoverage from "@/data/questions/ahaki/held-ids.json";

export const dynamicParams = false;
const fp2PracticalCount = FP2_PRACTICAL_EDITIONS.reduce(
  (sum, edition) => sum + (getPracticalEdition(edition)?.questions.length ?? 0), 0,
);
const fp3PracticalCount = FP3_PRACTICAL_EDITIONS.reduce(
  (sum, edition) => sum + (getFp3PracticalEdition(edition)?.questions.length ?? 0), 0,
);

interface RouteParams {
  exam: string;
}

export async function generateStaticParams(): Promise<RouteParams[]> {
  // Denken exams have dedicated launch pages under app/. Including them
  // in this catch-all route's static params makes Next emit a conflicting
  // fallback entry, which turns unknown one-segment URLs into soft 404s (200).
  return getAvailableExams()
    .filter((exam) => exam !== "denken3" && exam !== "denken2" && exam !== "denken1")
    .map((exam) => ({ exam }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { exam } = await params;
  if (!getAvailableExams().includes(exam as ExamCode)) {
    return { title: "試験区分が見つかりません", robots: { index: false } };
  }
  const code = exam as ExamCode;
  const count = getQuestionsByExamStrict(code).length;
  const coverageDescription = code === "sharoushi"
    ? `第55〜58回の択一式${count}原問（第56・58回は各全70問）と別掲載の選択式${PUBLISHED_SENTAKU.length}原問を収録。公式正答と解説を確認できます。`
    : examMetaDescription(code, count);
  const { title, description } = examSearchMetadata(code, count + (code === "sharoushi" ? PUBLISHED_SENTAKU.length : 0), coverageDescription);
  const image = qualificationOgImage(
    code === "takken" ? "宅建" : examLabel(code),
    count + (code === "sharoushi" ? PUBLISHED_SENTAKU.length : 0),
    "exam",
    code === "literas" ? "公式例題" : "過去問",
  );
  if (getExamTopGuide(code) && count === 0) image.alt = title;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/${exam}` },
    openGraph: {
      title,
      description,
      url: `/${exam}`,
      type: "website",
      siteName: SITE_NAME,
      locale: "ja_JP",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ExamTopPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { exam } = await params;
  if (!getAvailableExams().includes(exam as ExamCode)) notFound();
  const code = exam as ExamCode;
  const questions = code === "ip" ? getIpPracticeQuestions() : getQuestionsByExamStrict(code);
  const yearCoverage = examYearCoverageLabel(examCoverageYears(questions));
  const hasStudyGuide = Boolean(EXAM_TOP_GUIDES[code]);
  const showPractice = !getExamTopGuide(code) || questions.length > 0;
  const videos = [
    ...listLatestExamVideos(code),
    ...listExamListeningVideos(code),
  ];
  const name = entryExamName(code);
  const rigakuCoverage = code === "rigaku-ryohoshi" ? {
    sixtyFirstAm: questions.filter((question) => question.year === 2026 && question.session === "am").length,
    sixtyFirstPm: questions.filter((question) => question.year === 2026 && question.session === "pm").length,
    sixtiethAm: questions.filter((question) => question.year === 2025 && question.session === "am").length,
    sixtiethPm: questions.filter((question) => question.year === 2025 && question.session === "pm").length,
  } : null;
  // 作業療法士の第61・60回と視能訓練士の第56・55回は、データ上の年度 2025・2024（2026・2025年実施）。
  const latestTwoRoundCount = questions.filter((question) => question.year === 2025 || question.year === 2024).length;
  const publishedOriginalCount = questions.length + (code === "sharoushi" ? PUBLISHED_SENTAKU.length : 0);
  const showYearProgress = code === "ip" || code === "fe" || code === "takken";
  const years = groupByYearSeason(questions).map((group) => {
    const items = questions.filter((q) => q.year === group.year && q.season === group.season);
    const sessions = orderedEntrySessions(code, items.map(q => q.session));
    const coverageLabels = [...new Set(sessions.flatMap(session =>
      items.filter(q => q.session === session).map(questionPracticeSessionLabel)))];
    const limited = entryEditionCoverage(items);
    // Preserve exact membership, including gaps and multiple sessions, without
    // repeating the qualification, year and session for every question in Flight.
    const groups: Record<string, string[]> = {};
    if (showYearProgress) {
      for (const { id } of items) {
        const prefix = id.slice(0, id.lastIndexOf("-") + 1);
        (groups[prefix] ??= []).push(id.slice(prefix.length));
      }
    }
    return {
      ...group,
      progressGroups: showYearProgress ? groups : undefined,
      label: entryEditionLabel(items),
      // The card's badge owns the total question count. Keep this line for the
      // covered range only so assistive technology and visual readers do not
      // encounter a duplicated value such as "67問 67問".
      coverage: limited ?? (code === "zoen2" || code === "zoen1" || code === "tsushin2" || code === "tsushin1"
        ? "第一次検定の収録済み設問"
        : coverageLabels.length === 1
          ? code === "fp1" ? coverageLabels[0] : `${coverageLabels[0]}のみ`
          : coverageLabels.join("・")),
      missingSpecialist: isIpaTop(code) && sessions.includes("am1") && !sessions.includes("am2"),
    };
  });
  const latest = years[0];
  const hygiene = code === "eisei1" || code === "eisei2";
  const latestPool = latest ? questions.filter(q => q.year === latest.year && q.season === latest.season) : [];
  const latestLinks = latestPool.length ? editionPracticeLinks(latestPool, `/${code}`) : [];
  const regionalScheduleUrl = hygiene ? HYGIENE_SCHEDULE_URL
    : code === "kikenbutsu-otsu4" ? regionalExamScheduleUrls.hazard
    : code.startsWith("shobo-setsubishi-") ? regionalExamScheduleUrls.fireEquipment : null;
  const nursingRegion = Object.hasOwn(juniorNursingEntries, code) ? juniorNursingEntries[code as keyof typeof juniorNursingEntries] : null;
  const rawCategories = groupByCategory(questions);
  const categories = languageExamGuides[code] ? languageReviewTopics(code, rawCategories) : rawCategories;
  const topicPages = languageExamGuides[code] ? rawCategories : categories.filter(c => !mergedTopic(exam, c.category));
  const absUrl = `${SITE_BASE_URL}/${exam}`;
  const externalQualification = getQualificationByExamCode(code);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name,
            item: absUrl,
          },
        ],
      },
    ],
  };

  const hasAm1 = questions.some((q) => q.session === "am1");
  const hasAm2 = questions.some((q) => q.session === "am2");
  const isHighLevel = code !== "kenchiku-setsubishi" && hasAm1 && hasAm2;


  return (
    <main data-native-banner-page className="p3-page p3-exam flex-1">
      <div className="study-column pb-12">
        <JsonLd data={jsonLd} />
      {showPractice && !isExamEntryCode(code) && code !== "takken" && <TsuginoWelcome href={referralPracticeHref(questions, '/' + exam)} qualification={examLabel(code)} />}

        <nav aria-label="パンくずリスト" className="mb-1 text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="inline-flex min-h-11 min-w-11 items-center py-1.5 hover:text-foreground hover:underline">
                ホーム
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={externalQualification ? "/qualifications" : "/ipa"}
                className="inline-flex min-h-11 min-w-11 items-center py-1.5 hover:underline"
              >
                {externalQualification ? "その他資格" : "IPA"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {name}
            </li>
          </ol>
        </nav>

        <header className="mb-4">
          <div className="p3-landscape p3-hero p3-exam-hero" data-auto-ad-keep-clear="exam-hero">
            <div className="min-w-0 self-center">
              <h1 className="study-title wrap-anywhere">
                <span className="block text-balance break-keep">{name}{code === "junkango-kansai" && "（関西広域連合）"}</span>{" "}
                <span className="mt-1 block text-lg">{!showPractice ? "試験ガイド" : code === "literas" ? "公式例題・解説" : "過去問・解説"}</span>
              </h1>
              {yearCoverage && <p className="mt-2 text-[13px] font-medium">{yearCoverage}</p>}
              <p className="mt-2 text-[13px] leading-relaxed">{showPractice
                ? `${years[0]?.label ?? ""} ／ 収録${publishedOriginalCount.toLocaleString("ja-JP")}問。${hasStudyGuide ? "演習は" : "登録なしで"}1日${PLAN_OFFER.freeDaily}問まで無料。`
                : "現在、このページで公開している演習問題はありません。"}</p>
            </div>
            <P3Mascot exam={code} />
          </div>
          {showPractice && isExamEntryCode(code) && <FirstPracticeEntry exam={code} referralHref={referralPracticeHref(questions, "/" + exam)} qualification={examLabel(code)} />}
        {/* Big CTA */}
        {showPractice && !FIRST_PRACTICE_EXAMS.some((entry) => entry === code) && <section aria-label="今すぐ解く" className="mt-4">
          {code === "fp2" || code === "fp3" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Button asChild variant="gradient" size="lg" className="w-full font-semibold min-h-12 min-w-11 h-auto whitespace-normal py-2.5">
                <Link href={`/quiz?mode=random&exam=${code}&session=gakka`}>学科を解く</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full font-semibold min-h-12 min-w-11 h-auto whitespace-normal py-2.5">
                <Link href={`/${code}/practical`}>
                  実技の問題と模範解答（{code === "fp2" ? fp2PracticalCount : fp3PracticalCount}問）
                </Link>
              </Button>
            </div>
          ) : code === "kenchiku-setsubishi" ? (
            <div className="rounded-xl border border-hairline bg-card p-3">
              <h2 className="mb-2 text-sm font-semibold text-foreground">出題する科目を選択</h2>
              <div className="grid gap-2 sm:grid-cols-3">
                {(["am1", "am2", "pm"] as const).map(session => (
                  <Button className="min-h-12 min-w-11 h-auto whitespace-normal py-2.5" key={session} asChild variant="outline" size="lg">
                    <Link href={`/quiz?mode=random&exam=${code}&session=${session}`}>
                      {practiceSessionCoverageLabel(questions.filter(q => q.session === session))}
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          ) : isHighLevel ? (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <h2 className="mb-3 text-sm font-semibold text-foreground">
                ランダム出題の範囲を選択
              </h2>
              <div className="grid gap-2 sm:grid-cols-2">
                <Button asChild variant="gradient" size="lg" className="font-semibold min-h-12 min-w-11 h-auto whitespace-normal py-2.5">
                  <Link href={`/quiz?mode=random&exam=${exam}&session=am2`}>
                    科目A-2（旧午前II）
                  </Link>
                </Button>
                <Button className="min-h-12 min-w-11 h-auto whitespace-normal py-2.5" asChild variant="outline" size="lg">
                  <Link prefetch={false} href={`/quiz?mode=random&exam=${exam}&session=am1`}>科目A-1（旧午前I）</Link>
                </Button>
              </div>
            </div>
          ) : (
            <Button
              asChild
              variant="gradient"
              size="xl"
              className="w-full text-lg font-bold shadow-paper min-h-14 min-w-11 h-auto whitespace-normal py-2.5"
            >
              <ReferralPracticeLink href={'/quiz?mode=random&exam=' + exam} referralHref={code === "takken" ? referralPracticeHref(questions, "/" + exam) : null} qualification={examLabel(code)}>
                今すぐ解く
                <ChevronRight className="h-4 w-4" />
              </ReferralPracticeLink>
            </Button>
          )}
        </section>}
          {showPractice && <StudyListeningEntry key={code} exam={code} />}
          <ExamListeningLink exam={code} listedYoutubeIds={videos.map((video) => video.youtubeId)} />
          {latest && hygiene && <ul className="mt-3" aria-label="最新の公表問題"><ExamYearLink item={latest} exam={code} /></ul>}
          {!regionalScheduleUrl && <NextExamSchedule exam={code} withCbtGuide />}
          {code === "denko2" && (
            <Button asChild variant="outline" className="mt-3 min-h-11 h-auto whitespace-normal py-2.5">
              <Link href={DENKO2_2026_SKILL.href}>{DENKO2_2026_SKILL.title} <ChevronRight className="h-4 w-4" /></Link>
            </Button>
          )}
          {latest && <EditionPracticeLinks title={`${latest.label}・${latest.count}問`} href={`/${code}/${latest.key}`} links={latestLinks} />}
          {regionalScheduleUrl && <RegionalExamScheduleLink href={regionalScheduleUrl} />}
          {nursingRegion && <nav aria-label="ほかの准看護師試験" className="flex flex-wrap gap-x-4 text-sm">
            {Object.entries(juniorNursingEntries).filter(([exam]) => exam !== code).map(([exam, region]) =>
              <Link key={exam} href={`/${exam}`} prefetch={false} className="inline-flex min-h-11 items-center underline">{region}の過去問</Link>
            )}
          </nav>}
          {showPractice && <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <Badge variant="outline">{years.length} 期分</Badge>
            <Badge variant="outline">{categories.length} 分野</Badge>
          </div>}
          {code === "fp1" && <p className="mt-3 text-sm">
            <Link href="/fp1/applied" className="inline-flex min-h-[44px] items-center text-primary underline">学科応用編の問題と模範解答を見る</Link>
          </p>}
          {code === "sharoushi" && <p className="mt-3 text-sm"><Link href="/sharoushi/sentaku" className="inline-flex min-h-[44px] items-center text-primary underline">選択式の問題一覧（{PUBLISHED_SENTAKU.length}原問・{PUBLISHED_SENTAKU.length * 5}空欄）</Link></p>}
        </header>

        {code === "soukan" && (
          <section aria-label="受験日程と受験条件" className="mb-8 rounded-2xl border border-border bg-card p-5">
            <h2 className="font-semibold text-foreground">第二次試験の日程を確認する</h2>
            <a
              href="https://tsugino-shikaku.jp/shikaku/gijutsushi-second?utm_source=kakomon_ai&utm_medium=referral&utm_campaign=soukan_two_rounds"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 min-w-11 items-center font-medium text-primary underline-offset-4 hover:underline"
            >
              次の資格で技術士第二次試験の日程を見る ↗
            </a>
          </section>
        )}

        {code === "eisei2" && (
          <section aria-label="受験日程と受験条件" className="mb-8 rounded-2xl border border-border bg-card p-5">
            <h2 className="font-semibold text-foreground">受験日程と受験条件を確認する</h2>
            <a
              href="https://tsugino-shikaku.jp/shikaku/eisei-kanrisha-2shu?utm_source=kakomon_ai&utm_medium=referral&utm_campaign=eisei2_two_editions"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 min-w-11 items-center font-medium text-primary underline-offset-4 hover:underline"
            >
              次の資格で第二種衛生管理者の日程を見る ↗
            </a>
          </section>
        )}

        {code === "ip" && <IpYearPractice pool={questions} />}

        {showPractice && getOrdinaryFrequencyMode(code) && (
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href={frequentPracticePath(code)} prefetch={false}
              className="study-focus inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 font-semibold text-primary-foreground">
              頻出順に解く <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <p className="text-sm text-muted-foreground">収録した過去問で繰り返し問われた論点や記述をもとに並べます。</p>
          </div>
        )}
        {showPractice && hasFrequencyRankingPage(code) && (
          <Link href={frequencyRankingPath(code)} prefetch={false}
            className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">
            頻出論点・問題ランキング <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        )}

        {/* Browse tabs */}
        {showPractice && (isExamEntryCode(code) ? <ExamTopBrowse exam={code} years={years} categories={topicPages} /> : <section aria-label="問題を探す" className="mb-8">
          <ExamBrowseTabs exam={code} years={hygiene ? years.slice(1) : years} categories={topicPages} />
        </section>)}

        <ExamQuestionLinks exam={code} questions={questions} editionListAnchor={EDITION_QUESTION_LIST_ID} />

        <VideoExplanations videos={videos} />

        {isExamEntryCode(code) && (showPractice ? <>
          <ExamTopGuide exam={code} />
          <details className="mb-6 rounded-xl border border-border px-4">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">科目・収録範囲</summary>
            <ExamPastQuestionGuide exam={code} questions={questions} />
          </details>
        </> : <ExamCbtFaq exam={code} />)}

        <ExamStudyGuide exam={code} hasQuestions={questions.length > 0} topics={categories} />

        {/* Progress */}
        {showPractice && <section aria-label="進捗" className="mb-8 empty:hidden">
          <ExamProgressBar exam={code} totalQuestions={questions.length} />
        </section>}

        {/* Stats: pass rate / study hours / topic trend */}
        {(() => {
          const stats = EXAM_STATS[code];
          if (!stats) return null;
          const topCategories = categories.slice(0, 3);
          return (
            <section aria-label="試験統計" className="mb-8">
              <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-foreground">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                試験統計と出題傾向
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                  <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    <TrendingUp className="h-3 w-3" />
                    合格率（{stats.passRatePeriod ?? "直近"}）
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    {stats.passRateRecent}
                    <span className="ml-0.5 text-base font-medium text-muted-foreground">%</span>
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    {stats.passRateTrend}
                    {stats.passRateSourceUrl && <><br /><a href={stats.passRateSourceUrl} className="underline">出典: IPA公式統計</a>（確認日: {stats.passRateVerifiedAt}）</>}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                  <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    学習時間の目安
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    {stats.studyHoursLow}–{stats.studyHoursHigh}
                    <span className="ml-0.5 text-base font-medium text-muted-foreground">時間</span>
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                  <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    出題傾向
                  </div>
                  <p className="text-[13px] leading-relaxed text-foreground">
                    {stats.topicTrend}
                  </p>
                  {topCategories.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-1">
                      {topCategories.map((c) => (
                        <li key={c.category}>
                          <Badge variant="outline" className="text-[10px]">
                            {c.category}
                            <span className="ml-1 text-muted-foreground">{c.count}</span>
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>
          );
        })()}

        {/* Exam characteristic lead text */}
        <ExamDeepLead exam={code} />

        {/* Main topics — exam-specific syllabus highlights */}
        <ExamMainTopics exam={code} />

        <div className="mb-6 empty:hidden">
          {code === "fp1" && <p className="mt-3 text-sm text-muted-foreground">金融財政事情研究会の1級学科試験を収録。2026年5月は基礎全50問と応用全15原問62回答欄、2026年9月は基礎全50問と応用全15原問57回答欄を掲載しています。</p>}
          {code === "denko1" && <p className="mt-3 text-sm text-muted-foreground">令和7年度下期の学科試験50問と、令和8年度上期CBT方式で試験センターが公表した出題例50問を収録しています。いずれも一般問題40問・配線図問題10問です。</p>}
          {code === "shakai" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">第34回〜第38回（令和3〜7年度）の社会福祉士国家試験を収録しています。第37回は129問です。「2つ選びなさい」の問題は2つ選ぶと採点します。出典は公益財団法人社会福祉振興・試験センター。解説は過去問AIが独自に作成したもので、同センターとは関係ありません。過去問題には、その後の法改正等により現時点では問題として成立していないものが含まれる場合があります。</p>}
          {code === "seishin" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">第24回〜第28回の精神保健福祉士国家試験を収録しています。第26回は共通83問と専門80問です。第27・28回はそれぞれ共通84問と専門48問です。出典は公益財団法人社会福祉振興・試験センター。解説は過去問AIが独自に作成したもので、同センターとは関係ありません。過去問題には、その後の法改正等により現時点では問題として成立していないものが含まれる場合があります。</p>}
          {code === "kaigo" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">第34回〜第38回（令和3〜7年度）介護福祉士国家試験の過去問を収録しています。出典は公益財団法人社会福祉振興・試験センター。解説は過去問AIが独自に作成したもので、同センターとは関係ありません。過去問題には、その後の法改正等により現時点では問題として成立していないものが含まれる場合があります。</p>}
          {code === "tohan" && <p className="mt-3 text-sm text-muted-foreground">令和6年度（2024年8月31日）・令和7年度（2025年8月23日）の試験を各120問、計240問収録しています。出典は関西広域連合の公式問題・正答です。解説は厚生労働省「試験問題の作成に関する手引き（令和7年4月）」に沿って作成しています。</p>}
          {code === "kanri" && <KanriCoverageNote questions={questions} />}
          {code === "civil2" && <p className="mt-3 text-sm text-muted-foreground">令和8年度前期と令和7年度10月実施分の第一次検定（土木）各全66問を収録。実試験ではNo.1〜5とNo.48〜66が必須、No.6〜16から9問、No.17〜36から6問、No.37〜47から6問を選びます。演習では全問を自由に解けます。</p>}
          {code === "zoen2" && <p className="mt-3 text-sm text-muted-foreground">令和8年度前期と令和7年度後期の第一次検定を各全40問、計80問収録しています。各回とも実試験は40問全て必須です。公式問題・正答、図表、全選択肢の解説を確認できます。No.37〜40は複数の正答を全て選ぶ形式です。</p>}
          {code === "zoen1" && <p className="mt-3 text-sm text-muted-foreground">令和8年度の第一次検定の設問を収録しています。実試験は問題Aの36問と問題Bの29問が全て必須です。問題BのNo.24〜29は正解番号を全て選びます。</p>}
          {code === "tsushin2" && <p className="mt-3 text-sm text-muted-foreground">令和8年度前期の第一次検定の設問を収録しています。実試験は全65問のうち、設問群ごとの選択・必須条件に従って40問を解答します。</p>}
          {code === "tsushin1" && <Tsushin1CoverageNote questionCount={questions.length} />}
          {code === "soukan" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">公益社団法人日本技術士会が公表した令和7年度・令和8年度の技術士第二次試験 総合技術監理部門 必須科目Ⅰ－1（択一式、各年度40問・五肢択一）から{questions.length}問を収録。法令・制度は各年度の問題冊子が示す基準日（令和7年度は2025年4月1日、令和8年度は2026年4月1日）時点です。出典：公益社団法人日本技術士会。解説は過去問AIの独自作成で、日本技術士会とは関係ありません。</p>}
          {code === "civil1" && <p className="mt-3 text-sm text-muted-foreground">令和8年度（7月5日実施）の第一次検定を収録。試験問題AはNo.1〜5が必須、No.6〜20から12問、No.21〜54から10問、No.55〜66から8問を選び、試験問題BはNo.1〜35の全問が必須です。演習では全問を自由に解けます。問題BのNo.7は未収録です。</p>}
          {code === "mankan" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">公益財団法人マンション管理センターが公表した令和6年度・令和7年度のマンション管理士試験（各50問・四肢択一）から{questions.length}問を収録。法令・制度は各年度の問題冊子が示す基準日（令和6年度は2024年4月1日、令和7年度は2025年4月1日）時点です。令和6年度問40は未収録です。出典：公益財団法人マンション管理センター。解説は過去問AIの独自作成で、同センターとは関係ありません。</p>}
          {code === "kashikin" && (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              一般社団法人日本貸金業協会が公表した試験問題（四肢択一）を{years.length}回分・計{questions.length.toLocaleString("ja-JP")}問収録。
              法令・制度は各回の出題基準日時点です。解説は過去問AIの独自作成です。
            </p>
          )}
          {code === "sharoushi" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">第55〜58回の択一式{questions.length}原問（第56・58回は各全70問）と、第57・58回の選択式{PUBLISHED_SENTAKU.length}原問を収録しています。選択式は1原問に5空欄です。択一式は各回7科目70問で、科目ごとに問1〜10があります。このサイトでは科目別に番号を保持し、選択式とは分けて表示します。選択肢は原本どおりA〜Eで表示します。法令・行政解釈の基準日は第56回が2024年4月12日、第57回が2025年4月11日、第58回が2026年4月10日です。統計問題は各問題文が指定する調査年度に基づきます。出典：全国社会保険労務士会連合会 試験センター（問題・正答）。解説は過去問AIの独自作成です。</p>}
          {(code === "kangoshi" || code.startsWith("keiryoshi")) && externalQualification && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{questionFormatCopy(externalQualification.reuseSummary)}</p>}
          {rigakuCoverage && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">第61・60回の午前・午後、計400原問のうち{rigakuCoverage.sixtyFirstAm + rigakuCoverage.sixtyFirstPm + rigakuCoverage.sixtiethAm + rigakuCoverage.sixtiethPm}原問を収録しています（第61回は午前{rigakuCoverage.sixtyFirstAm}問・午後{rigakuCoverage.sixtyFirstPm}問、第60回は午前{rigakuCoverage.sixtiethAm}問・午後{rigakuCoverage.sixtiethPm}問）。それ以前の回も収録しています。出典：厚生労働省。解説は過去問AIの独自作成です。</p>}
          {code === "sagyo-ryohoshi" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{questions.length}原問を部分収録しています。うち第61・60回の午前・午後は400原問中{latestTwoRoundCount}原問で、未収録は{400 - latestTwoRoundCount}原問です。出典：厚生労働省。解説は過去問AIの独自作成です。</p>}
          {code === "shino-kunrenshi" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{questions.length}原問を部分収録しています。うち第56・55回の午前・午後は{latestTwoRoundCount}原問です。出典：厚生労働省。解説は過去問AIの独自作成です。</p>}
          {code === "judo-seifukushi" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">第34・33回の午前128問・午後122問、各250原問のうち{questions.length}問を収録しています。必修は各回の午前問1〜50、一般は午前問51〜128と午後全問です。二つ選ぶ問題は両肢を選択し、第34回午前問67・第33回午前問39は公式に認められたいずれか一肢を選ぶ形式です。出典：公益財団法人柔道整復研修試験財団（問題）、厚生労働省（最終正答）。解説は過去問AIの独自作成です。</p>}
          {code === "rinsho-kogishi" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">第39・38回の午前・午後を{latestTwoRoundCount}問収録しています。出典：公益財団法人医療機器センター。解説は過去問AIの独自作成です。</p>}
          {(code === "gas-kou" || code === "gas-otsu" || code === "gas-hei") && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">令和8・7年度の法令・基礎・ガス技術を科目別に収録しています。{code === "gas-otsu" && "令和5年度の基礎も一部収録しています。"}各年度の原問は法令16問、基礎15問、ガス技術27問です。実試験では法令16問に加え、基礎から10問、ガス技術から20問を選んで解答します。演習では全問を自由に解けます。出典：一般財団法人日本ガス機器検査協会。解説は過去問AIの独自作成です。 <Link href={`/${code}/essay`} className="font-medium underline">論述原問8題と独自解答例を読む</Link></p>}
          {code === "ahaki-anma" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">第34・33回の各160問と、第32回の午前を収録しています。出典：公益財団法人東洋療法研修試験財団。解説は過去問AIの独自作成です。</p>}
          {code === "ahaki-hari-kyu" && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">第34・33回の各180問と、第32回の午前・午後を収録しています。午後問161〜170ははり師専用、問171〜180はきゅう師専用です。出典：公益財団法人東洋療法研修試験財団。解説は過去問AIの独自作成です。</p>}
          {(code === "ahaki-anma" || code === "ahaki-hari-kyu") && (
            <details className="mt-3 rounded-xl border border-border p-3 text-sm text-muted-foreground">
              <summary className="min-h-11 cursor-pointer py-2 text-foreground">未収録の原問番号</summary>
              <ul className="mt-2 space-y-1">
                {ahakiCoverage.sections.filter((section) => section.exam === code).map((section) => (
                  <li key={`${section.exam}-${section.year}-${section.session}`}>
                    {section.year}年 {section.session === "am" ? "午前" : "午後"}：問{section.numbers.join("・")}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>

        {/* Official resources */}
        <details className="mb-6 rounded-xl border border-border px-4">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold">公式資料</summary>
          <ExamOfficialResources exam={code} />
        </details>

        {/* High-level exam: AI essay / description grading CTA */}
        {!isExamEntryCode(code) && (["pm", "sm", "au"] as ExamCode[]).includes(code) && (
          <section
            aria-label="AI 午後問題対策"
            className="mb-8 overflow-hidden rounded-2xl border border-violet-200/70 bg-gradient-to-br from-violet-50 via-card to-card p-5 shadow-sm dark:border-violet-900/40 dark:from-violet-950/40"
          >
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
              <PenLine className="h-3 w-3" />
              午後 II 論述対策
            </div>
            <h2 className="mb-1.5 text-base font-bold tracking-tight text-foreground sm:text-lg">
              オリジナル論述教材で午後II対策
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5" asChild variant="primary" size="sm">
                <Link href="/essay">
                  論述の練習問題を見る
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </section>
        )}

        {/* 土台＝基本情報 科目B（アルゴリズム・擬似言語）対策。FE ハブにのみ表示し、
            旗艦の「AI 午後問題対策」(高度試験) と対称の通年・即金の入口を作る。
            リンク先は土台ピラー /blog/fe-kamoku-b-taisaku（indexable）と
            アルゴリズム分野別プール（実演習・AIコパイロット）の 2 つ。 */}
        {code === "fe" && (
          <section
            aria-label="科目B（アルゴリズム・擬似言語）対策"
            className="mb-8 overflow-hidden rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50 via-card to-card p-5 shadow-sm dark:border-indigo-900/40 dark:from-indigo-950/40"
          >
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <Code2 className="h-3 w-3" />
              科目B（アルゴリズム）対策
            </div>
            <h2 className="mb-1.5 text-base font-bold tracking-tight text-foreground sm:text-lg">
              科目B（擬似言語）を AI と体系的に攻略
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5" asChild variant="primary" size="sm">
                <Link href="/blog/fe-kamoku-b-taisaku">
                  科目B 完全対策を読む
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button className="min-h-11 min-w-11 h-auto whitespace-normal py-2.5" asChild variant="outline" size="sm">
                <Link href="/fe/topic/アルゴリズムとプログラミング">
                  アルゴリズム問題で演習
                </Link>
              </Button>
            </div>
          </section>
        )}

        {/* Related exams — cross-link to neighboring exam categories */}
        <ExamRelatedExams exam={code} />

        {/* Qualification hubs have no completed page-specific ad review. */}
      </div>
    </main>
  );
}
