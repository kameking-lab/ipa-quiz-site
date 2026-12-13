import { questionFormatCopy } from "@/lib/questions/format-copy";
import { qualificationOgImage } from "@/lib/seo/og-image";
import { QuestionDiscoveryLinks } from "@/components/analytics/QuestionDiscoveryLinks";
import { ReferralPracticeLink } from "@/components/analytics/ReferralPracticeLink";
import { referralPracticeHref } from "@/lib/questions/referral-practice";
import { practiceSessionCoverageLabel, practiceSessionLabel } from "@/lib/questions/practice-session";
import { allowsAnnualQuiz } from "@/lib/questions/annual-quiz";
import { answerInputIssue } from "@/lib/questions/answer-input";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";

import type { ExamCode, Question } from "@/lib/questions/types";
import { examLabelAt, publicExamLabel as examLabel } from "@/lib/exam-naming/history";
import { editionExamDates, sessionAnswerSource } from "@/lib/seo/edition-facts";
import { entryEditionLabel, editionDescriptionLabel, entryEditionCoverage, entryMissingNumbers, orderedEntrySessions } from "@/lib/seo/entry-edition";
import { editionEntries } from "@/lib/seo/edition-entry-data";
import { EDITION_QUESTION_LIST_ID, editionPracticeLinks, editionSessionAnchor } from "@/lib/seo/edition-practice";
import { EditionPracticeLinks } from "@/components/exam/EditionPracticeLinks";
import { DENKO2_2026_SKILL } from "@/lib/denko2/skill-entry";
import { isIpaTop } from "@/lib/seo/ipa-top";
import { entryExamName } from "@/lib/seo/exam-entry-copy";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";
import {
  getAvailableExams,
  getQuestionsByExamStrict,
  groupByCategory,
  groupByYearSeason,
} from "@/lib/seo/exam-meta";
import { matchingDenken3OriginalPath } from "@/lib/denken3/native";
import { parseQuestionYearSeason, questionPagePath } from "@/lib/seo/question-url";
import { isPlaceholderExplanation, isPracticeReadyQuestion } from "@/lib/questions/filter";
import { JsonLd } from "@/components/seo/JsonLd";
import { VideoExplanations } from "@/components/youtube/VideoExplanations";
import { listEditionListeningVideos, listEditionVideos } from "@/lib/youtube/catalog";
import { P3Mascot } from "@/components/ui/P3Mascot";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  QuestionListWithFilter,
  type SessionGroup,
} from "./QuestionListWithFilter";
import { getIpPracticeQuestions } from "@/components/exam/IpYearPractice";
import { IpYearQuestionList } from "./IpYearQuestionList";
import { displayQuestionGroupLabel } from "./question-list-label";

export const dynamic = "force-static";
export const dynamicParams = true;

interface RouteParams {
  exam: string;
  yearSeason: string;
}

const CIVIL2_EXAM_SECTIONS = [
  { id: "civil2-required-basic", label: "土木一般・必須 1〜5", first: 1, last: 5 },
  { id: "civil2-select-basic", label: "土木一般・9問選択 6〜16", first: 6, last: 16 },
  { id: "civil2-select-specialized", label: "専門土木・6問選択 17〜36", first: 17, last: 36 },
  { id: "civil2-select-law", label: "法規・6問選択 37〜47", first: 37, last: 47 },
  { id: "civil2-required-management", label: "施工管理・必須 48〜66", first: 48, last: 66 },
] as const;

/** 2級管工事 第一次検定の公式区分（前期・後期とも同じ番号構成）。 */
/** 1級土木 第一次検定の公式区分。問題Aと問題Bは同じ番号を使うため session で区別する。 */
const CIVIL1_EXAM_SECTIONS = [
  { id: "civil1-a-required", label: "問題A・必須 1〜5", session: "mondai-a", first: 1, last: 5 },
  { id: "civil1-a-select-basic", label: "問題A・土木一般・12問選択 6〜20", session: "mondai-a", first: 6, last: 20 },
  { id: "civil1-a-select-specialized", label: "問題A・専門土木・10問選択 21〜54", session: "mondai-a", first: 21, last: 54 },
  { id: "civil1-a-select-law", label: "問題A・法規・8問選択 55〜66", session: "mondai-a", first: 55, last: 66 },
  { id: "civil1-b-required", label: "問題B・必須 1〜20", session: "mondai-b", first: 1, last: 20 },
  { id: "civil1-b-required-applied", label: "問題B・施工管理法（応用能力）・必須 21〜35", session: "mondai-b", first: 21, last: 35 },
] as const;

const KANKOJI2_EXAM_SECTIONS = [
  { id: "kankoji2-required-basic", label: "一般基礎・必須 1〜6", first: 1, last: 6 },
  { id: "kankoji2-select-equipment", label: "空調・衛生設備・9問選択 7〜23", first: 7, last: 23 },
  { id: "kankoji2-required-materials", label: "設備機器・材料・必須 24〜28", first: 24, last: 28 },
  { id: "kankoji2-select-management", label: "施工管理法・8問選択 29〜38", first: 29, last: 38 },
  { id: "kankoji2-select-law", label: "法規・8問選択 39〜48", first: 39, last: 48 },
  { id: "kankoji2-required-ability", label: "施工管理法（基礎的な能力）・必須・各2肢選択 49〜52", first: 49, last: 52 },
] as const;

/** 関西広域連合の試験は前半（問1〜60）・後半（問61〜120）で、手引きの5項目ごとに問番号がまとまっている。 */
const TOHAN_KANSAI_SECTIONS = [
  { id: "tohan-chapter1", label: "前半 医薬品に共通する特性と基本的な知識 1〜20", first: 1, last: 20 },
  { id: "tohan-chapter3", label: "前半 主な医薬品とその作用 21〜60", first: 21, last: 60 },
  { id: "tohan-chapter2", label: "後半 人体の働きと医薬品 61〜80", first: 61, last: 80 },
  { id: "tohan-chapter4", label: "後半 薬事に関する法規と制度 81〜100", first: 81, last: 100 },
  { id: "tohan-chapter5", label: "後半 医薬品の適正使用と安全対策 101〜120", first: 101, last: 120 },
] as const;

function isCommonMorning(pool: readonly Question[]): boolean {
  return isIpaTop(pool[0].exam) && pool.every(q => q.session === "am1");
}

function editionExamName(pool: readonly Question[], commonOnly: boolean): string {
  const { exam, year, season } = pool[0];
  if (commonOnly) {
    return `${entryExamName(exam)}向け 高度試験共通 午前I`;
  }
  const historical = examLabelAt(exam, year, season);
  return historical === examLabel(exam) ? entryExamName(exam) : historical;
}

function paperQuestionPath(q: Question): string {
  return matchingDenken3OriginalPath(q, { requireSameId: true }) ?? questionPagePath(q);
}

function usesYearQuiz(question: Question): boolean {
  return (question.type === "multiple-choice" || question.type === "numeric") &&
    allowsAnnualQuiz(question.exam, String(question.year), question.season, question.session) && !answerInputIssue(question);
}

export async function generateStaticParams(): Promise<RouteParams[]> {
  const out: RouteParams[] = [];
  for (const exam of getAvailableExams()) {
    const groups = groupByYearSeason(getQuestionsByExamStrict(exam));
    // Keep the latest year's sittings ready. Older archives are cached on first access.
    const latestYear = groups[0]?.year;
    for (const g of groups) {
      if (g.year === latestYear) out.push({ exam, yearSeason: g.key });
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { exam, yearSeason } = await params;
  if (!getAvailableExams().includes(exam as ExamCode)) {
    return { title: "年度が見つかりません", robots: { index: false } };
  }
  const parsed = parseQuestionYearSeason(yearSeason);
  if (!parsed) return { title: "年度が見つかりません", robots: { index: false } };
  const pool = getQuestionsByExamStrict(exam as ExamCode).filter(q => q.year === parsed.year && q.season === parsed.season);
  if (!pool.length) return { title: "年度が見つかりません", robots: { index: false } };
  const label = entryEditionLabel(pool);
  const commonOnly = isCommonMorning(pool);
  const histLabel = editionExamName(pool, commonOnly);
  const kind = exam === "literas" ? "公式例題" : "過去問";
  const size = parsed.season === "published" || editionEntries[exam as ExamCode]?.[yearSeason] || exam === "eisei1" || exam === "eisei2" ? pool.length.toLocaleString("ja-JP") + "問" : "";
  const title = `${histLabel} ${label} ${kind}${size}・解説`;
  const formats = [...new Set(pool.map(q => q.session))].map(session => practiceSessionLabel(session, exam as ExamCode))
    .filter(session => /○×問題|択一問題|[45]択/u.test(session));
  const formatNote = formats.length ? `${formats.join("・")}を掲載。` : "";
  const description = `${histLabel}の${kind}から、${editionDescriptionLabel(label)}の${pool.length.toLocaleString("ja-JP")}問を収録。${formatNote}問題番号から演習や解説を選べます。`;
  const image = qualificationOgImage(histLabel + " " + label, pool.length, "exam", kind);
  return {
    title,
    description,
    alternates: { canonical: `/${exam}/${yearSeason}` },
    openGraph: {
      title,
      description,
      url: `/${exam}/${yearSeason}`,
      type: "website",
      siteName: SITE_NAME,
      locale: "ja_JP",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ExamYearSeasonPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { exam, yearSeason } = await params;
  if (!getAvailableExams().includes(exam as ExamCode)) notFound();
  const parsed = parseQuestionYearSeason(yearSeason);
  if (!parsed) notFound();

  const code = exam as ExamCode;
  const all = code === "ip" ? getIpPracticeQuestions() : getQuestionsByExamStrict(code);
  const scoringNotes = code === "hoikushi"
    ? all.filter(q => q.year === parsed.year && q.season === parsed.season && q.officialScoring?.kind === "credit-for-all")
    : [];
  const pool = all
    .filter((q) => q.year === parsed.year && q.season === parsed.season)
    .sort((a, b) => (a.session === b.session ? a.qNumber - b.qNumber : a.session.localeCompare(b.session)));
  if (pool.length === 0) notFound();

  const label = entryEditionLabel(pool);
  const commonOnly = isCommonMorning(pool);
  const histLabel = editionExamName(pool, commonOnly);
  const absUrl = `${SITE_BASE_URL}/${exam}/${yearSeason}`;

  const sessionMap = new Map<Question["session"], typeof pool>();
  for (const session of orderedEntrySessions(code, pool.map(q => q.session))) sessionMap.set(session, []);
  for (const q of pool) {
    if (!sessionMap.has(q.session)) sessionMap.set(q.session, []);
    sessionMap.get(q.session)!.push(q);
  }
  const editionEntry = editionEntries[code]?.[yearSeason];
  const examDates = editionEntry?.dates ?? editionExamDates(pool);
  const coverage = entryEditionCoverage(pool);
  const missingNumbers = coverage && editionEntry?.sessionSize ? entryMissingNumbers(pool, editionEntry.sessionSize) : [];
  const practiceLinks = code === "kaigo" || code === "fp1" || code === "kikenbutsu-otsu4" || code === "judo-seifukushi"
    ? editionPracticeLinks(pool, `/${code}/${yearSeason}`)
    : [];
  const sessionCodes: ReadonlySet<string> = new Set(sessionMap.keys());
  const videos = [
    ...listEditionVideos(code, parsed.year, parsed.season).filter((video) => sessionCodes.has(video.sessionCode)),
    ...listEditionListeningVideos(code, parsed.year, parsed.season),
  ];
  let sessionGroups: SessionGroup[] = [...sessionMap.entries()].map(
    ([session, items]) => ({
      session,
      label: practiceSessionCoverageLabel(items),
      id: editionSessionAnchor(session),
      items: items.map((q) => ({
        id: q.id,
        qNumber: q.qNumber,
        questionLabel: q.officialQuestionLabel
          ? questionFormatCopy(q.officialQuestionLabel, { question: q, skillTestQuestionNumber: true }) : undefined,
        category: q.category,
        isCalculation: !!q.isCalculation,
        isPlaceholder: isPlaceholderExplanation(q),
        questionPreview:
          q.question.length > 140
            ? `${q.question.slice(0, 140)}…`
            : q.question,
        href: usesYearQuiz(q)
          ? `/quiz?${new URLSearchParams({ mode: "year", exam: q.exam, year: String(q.year), season: q.season, session: q.session, question: q.id, order: "1", returnTo: `/${exam}/${yearSeason}` }).toString()}`
          : paperQuestionPath(q),
        explanationHref: isPracticeReadyQuestion(q) ? paperQuestionPath(q) : undefined,
      })),
    }),
  );
  const civil2Sections: ReadonlyArray<{ id: string; label: string; first: number; last: number }> | null = code === "civil2" && parsed.year === 2026 && parsed.season === "early"
    ? CIVIL2_EXAM_SECTIONS
    : code === "kankoji2"
      ? KANKOJI2_EXAM_SECTIONS
    : code === "tohan" && parsed.season === "kansai"
      ? TOHAN_KANSAI_SECTIONS
      : null;
  if (code === "civil1") {
    sessionGroups = CIVIL1_EXAM_SECTIONS.map((section) => ({
      session: section.label,
      id: section.id,
      items: (sessionGroups.find((group) => group.session === section.session)?.items ?? [])
        .filter((item) => item.qNumber >= section.first && item.qNumber <= section.last),
    })).filter((group) => group.items.length > 0);
  } else if (code === "zoen1" || code === "tsushin1") {
    sessionGroups = sessionGroups.map((group) => ({
      ...group,
      id: `${code}-${group.session}`,
      session: practiceSessionLabel(group.session as typeof pool[number]["session"], code),
    }));
  } else if (civil2Sections) {
    const allItems = sessionGroups.flatMap((group) => group.items);
    sessionGroups = civil2Sections.map((section) => ({
      session: section.label,
      id: section.id,
      items: allItems.filter((item) => item.qNumber >= section.first && item.qNumber <= section.last),
    }));
  }
  // 福祉系国家試験は公式問題冊子の科目順に区切って一覧する。精神保健福祉士は
  // 専門科目と共通科目で問題番号がそれぞれ1から始まるため、区分ごとに区切る。
  const subjectSections = code === "kaigo" || code === "shakai" || code === "seishin";
  if (subjectSections) {
    const sections: SessionGroup[] = [];
    for (const group of sessionGroups) {
      const sessionName = code === "kaigo" ? "" : `${practiceSessionLabel(group.session as typeof pool[number]["session"], code)}・`;
      const items = [...group.items].sort((a, b) => a.qNumber - b.qNumber);
      for (const item of items) {
        const current = sections.at(-1);
        if (current && current.id?.startsWith(`${code}-${group.session}-`) && current.items.at(-1)?.category === item.category) current.items.push(item);
        else sections.push({ session: `${sessionName}${item.category}`, id: `${code}-${group.session}-q${item.qNumber}`, items: [item] });
      }
    }
    sessionGroups = sections.map((section) => ({
      ...section,
      session: `${section.session} 問題${section.items[0]!.qNumber}〜${section.items.at(-1)!.qNumber}`,
    }));
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${label} ${histLabel} 過去問一覧`,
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
            name: entryExamName(code),
            item: `${SITE_BASE_URL}/${exam}`,
          },
          { "@type": "ListItem", position: 3, name: label, item: absUrl },
        ],
      },
    ],
  };

  return (
    <main data-native-banner-page className="p3-page p3-year flex-1">
      <div className="study-column pb-12">
        <JsonLd data={jsonLd} />

        <nav
          aria-label="パンくずリスト"
          className="mb-1 text-xs text-muted-foreground"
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
                {entryExamName(code)}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {label}
            </li>
          </ol>
        </nav>

        <header className="mb-3">
          <div className="p3-landscape p3-hero p3-year-hero">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{histLabel}</p>
              <h1 className="mt-1 text-2xl font-bold leading-tight tracking-tight wrap-anywhere sm:text-3xl">
                <span>{label}</span>{" "}<span className="sr-only">{histLabel}</span>
              </h1>
              <p className="mt-1 text-sm tabular-nums"><strong className="font-display text-[25px]">{pool.length}</strong> 問</p>
            </div>
            <P3Mascot exam={code} className="p3-year-mascot" />
          </div>
          {(examDates || coverage || editionEntry?.sourceUrl) && <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
            {examDates && <span>収録問題の試験日 {examDates}</span>}
            {coverage && <span>{coverage}</span>}
            {editionEntry?.sourceUrl && <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={editionEntry.sourceUrl}>公式の問題・正答</a>}
          </p>}
          {missingNumbers.length > 0 && <p className="text-sm text-muted-foreground">未収録 {missingNumbers.join("、")}</p>}
          {code === "denko2" && parsed.year === 2026 && parsed.season === "second" && (
            <Button asChild variant="outline" className="mt-3 min-h-11 h-auto whitespace-normal py-2.5">
              <Link href={DENKO2_2026_SKILL.href}>{DENKO2_2026_SKILL.title} <ChevronRight className="h-4 w-4" /></Link>
            </Button>
          )}
          {code === "shakai" && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {parsed.year === 2021 || parsed.year === 2022
                ? `第${editionEntry?.round}回の共通科目${sessionMap.get("kyotsu")?.length}問と専門科目${sessionMap.get("senmon")?.length}問です。`
                : parsed.year === 2023
                ? "第36回の共通科目・専門科目を収録しています。"
                : parsed.year === 2024
                  ? "第37回（試験日 令和7年2月2日）の共通科目84問と専門科目45問です。共通科目は精神保健福祉士第27回と同じ問題です。"
                  : "第38回（試験日 令和8年2月1日）の全129問です。共通科目は問題1〜84、専門科目は問題85〜129。"}「2つ選びなさい」の問題は2つ選ぶと採点します。出典は公益財団法人社会福祉振興・試験センター。解説は過去問AIが独自に作成したもので、同センターとは関係ありません。過去問題には、その後の法改正等により現時点では問題として成立していないものが含まれる場合があります。
            </p>
          )}
          {code === "seishin" && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {parsed.year === 2021 || parsed.year === 2022
                ? `第${editionEntry?.round}回の専門科目${sessionMap.get("senmon")?.length}問と共通科目${sessionMap.get("kyotsu")?.length}問です。`
                : parsed.year === 2024
                  ? "第27回（試験日 令和7年2月1日・2日）の専門科目48問と共通科目84問です。共通科目は社会福祉士第37回と同じ問題です。"
                  : parsed.year === 2023 ? "第26回（試験日 令和6年2月3日・4日）の専門科目80問と共通科目83問です。共通科目は社会福祉士第36回と同じ問題です。"
                  : "第28回（試験日 令和8年1月31日・2月1日）の専門科目48問と共通科目84問です。共通科目は社会福祉士第38回と同じ問題です。"}出典は公益財団法人社会福祉振興・試験センター。解説は過去問AIが独自に作成したもので、同センターとは関係ありません。過去問題には、その後の法改正等により現時点では問題として成立していないものが含まれる場合があります。
            </p>
          )}
          {code === "kaigo" && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {parsed.year === 2021 ? "第34回（試験日 令和4年1月30日）" : parsed.year === 2022 ? "第35回（試験日 令和5年1月29日）" : parsed.year === 2023 ? "第36回" : parsed.year === 2024 ? "第37回（試験日 令和7年1月26日）" : "第38回（試験日 令和8年1月25日）"}の全125問です。出典は公益財団法人社会福祉振興・試験センター。解説は過去問AIが独自に作成したもので、公益財団法人社会福祉振興・試験センターとは関係ありません。過去問題には、その後の法改正等により現時点では問題として成立していないものが含まれる場合があります。
            </p>
          )}
          {code === "civil2" && parsed.year === 2025 && parsed.season === "october" && (
            <p className="mt-2 text-sm text-muted-foreground">
              令和7年度10月実施分の全66問を収録しています。
            </p>
          )}
          {code === "kankoji2" && (
            <p className="mt-2 text-sm text-muted-foreground">
              全52問を収録。No.49〜52は本試験どおり「適当でないもの」を二つとも選ぶと正解です。
            </p>
          )}
          {code === "zoen2" && (
            <p className="mt-2 text-sm text-muted-foreground">
              公式の全40問を、問題文・正答・図表・全選択肢の解説とともに掲載しています。実試験では40問が全て必須です。No.37〜40は正答を全て選びます。
            </p>
          )}
          {code === "zoen1" && (
            <p className="mt-2 text-sm text-muted-foreground">
              公式の問題A36問・問題B29問から{pool.length}問を掲載しています。実試験ではA・Bとも全問必須で、問題B No.24〜29は正解番号を全て選びます。
            </p>
          )}
          {code === "tsushin2" && (
            <p className="mt-2 text-sm text-muted-foreground">
              公式の全65問から{pool.length}問を掲載しています。実試験では設問群ごとの条件に従い40問を解答します。
            </p>
          )}
          {code === "tsushin1" && (
            <p className="mt-2 text-sm text-muted-foreground">
              公式の問題A55問・問題B35問から{pool.length}問を掲載しています。実試験では問題AのNo.1〜19から14問、No.20〜47から14問、No.48〜55から5問を選びます。問題BのNo.1〜2とNo.31〜35は必須、No.3〜16から8問、No.17〜30から12問を選びます。この演習は本試験の問題数を再現していません。
            </p>
          )}
          {code === "tohan" && parsed.season === "kansai" && (
            <p className="mt-2 text-sm text-muted-foreground">
              令和{parsed.year - 2018}年度試験 全{pool.length}問です。出典は関西広域連合の公式問題・正答。選択肢は原本と同じ番号(1)〜(5)で表示しています。
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {[...sessionMap.entries()].map(([session, items]) => {
              const answer = sessionAnswerSource(items);
              const label = `${practiceSessionCoverageLabel(items)} ${items.length}問`;
              return <Badge key={session} variant="outline">{answer
                ? <a href={answer.href} className="underline">{label}・{answer.label}</a>
                : label}</Badge>;
            })}
            {commonOnly && <p className="w-full text-muted-foreground">{examLabel(code)}の学習に使える共通の午前I問題です。この一覧には午前IIの問題は含まれません。</p>}
          </div>
        </header>

        {practiceLinks.length > 0 && <EditionPracticeLinks title="出題範囲を選ぶ" links={practiceLinks} />}
        {code !== "ip" && <section aria-label="クイズを始める" className="mb-4">
          <div className="grid gap-2 sm:grid-cols-2">
            {code === "ishi" && sessionMap.size === 6 ? (
              <Button asChild variant="gradient" size="lg" className="w-full min-h-12 sm:col-span-2">
                <Link href={`/quiz?mode=year&scope=edition&exam=ishi&year=${parsed.year}&season=${parsed.season}&order=1&returnTo=${encodeURIComponent(`/${exam}/${yearSeason}`)}`}>
                  A〜Fを通して解く
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : null}
            {[...sessionMap.entries()].filter(([, items]) => items.some(usesYearQuiz)).map(([session, items]) => (
              <Button key={session} asChild variant="gradient" size="lg" className="w-full min-h-12 min-w-11 h-auto whitespace-normal py-2.5">
                <ReferralPracticeLink qualification={histLabel} referralHref={referralPracticeHref(items, `/${exam}/${yearSeason}`)} href={`/quiz?mode=year&exam=${exam}&year=${parsed.year}&season=${parsed.season}&session=${session}&order=1&returnTo=${encodeURIComponent(`/${exam}/${yearSeason}`)}`}>
                  {practiceSessionCoverageLabel(items)}を解く
                  <ChevronRight className="h-4 w-4" />
                </ReferralPracticeLink>
              </Button>
            ))}
          </div>
        </section>}

        {code === "st" && parsed.year === 2009 && parsed.season === "autumn" && (
          <aside aria-label="午前Ⅱ 問23の別教材" className="mb-8 rounded-2xl border border-border bg-card px-4 py-3 text-sm">
            <Link
              href="/st/past-papers/notes/st-2009a-am2-q23"
              className="inline-flex min-h-11 min-w-11 items-center font-medium text-primary underline underline-offset-4"
            >
              午前Ⅱ 問23：注記付き・非採点教材
            </Link>
            <p className="text-xs leading-relaxed text-muted-foreground">
              通常の採点問題とは別に、留保を確認しながら学べます。
            </p>
          </aside>
        )}

        {scoringNotes.length > 0 && (
          <aside aria-label="公式採点のお知らせ" className="mb-4 rounded-xl border border-border px-4 py-3 text-sm">
            <h2 className="font-semibold">公式採点で全員正解となった問題</h2>
            <ul className="flex flex-wrap gap-x-4">
              {scoringNotes.map(q => (
                <li key={q.id}>
                  <Link href={questionPagePath(q)} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">
                    {q.subject && questionFormatCopy(q.subject)} 問{q.qNumber}の解説
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
        <VideoExplanations videos={videos} />
        <div id={EDITION_QUESTION_LIST_ID} className="scroll-mt-20">
          {code === "ip" ? (
            <IpYearQuestionList groups={sessionGroups} edition={yearSeason} qualification={histLabel} categories={groupByCategory(pool)} />
          ) : (
            <QuestionListWithFilter groups={sessionGroups} exam={code} showSectionNavigation={!!civil2Sections || subjectSections || code === "civil1" || code === "zoen1" || code === "tsushin1"} />
          )}
        </div>
        <details className="rounded-xl border border-border px-4 text-sm">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold">問題別の解説</summary>
          <QuestionDiscoveryLinks variant="exam_year">
            {sessionGroups.map(({ id, session, label: sessionLabel, items }) => (
              <section key={id ?? session} className="pb-4">
                <h2 className="mb-2 font-medium">{questionFormatCopy(sessionLabel ?? displayQuestionGroupLabel(session, code))}</h2>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
                  {items.map((item) => item.explanationHref && (
                    <li key={item.id}>
                      <Link href={item.explanationHref} prefetch={false} className="inline-flex min-h-11 items-center underline">
                        {item.questionLabel ?? ('問' + item.qNumber)}の解説を見る
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </QuestionDiscoveryLinks>
        </details>
      </div>
    </main>
  );
}
