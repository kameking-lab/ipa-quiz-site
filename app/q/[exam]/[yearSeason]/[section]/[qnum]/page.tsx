import { ViewTracker } from "@/components/analytics/ViewTracker";
import { RelatedQuestionResources } from "@/components/analytics/QuestionDiscoveryLinks";
import { questionFormatCopy } from "@/lib/questions/format-copy";
import { questionSearchGraph } from "@/lib/seo/search-breadcrumbs";
import { isReferenceOnlyQuestionId } from "@/lib/questions/assessment";
import { isSelfReviewedDescriptiveQuestion } from "@/lib/questions/descriptive";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { BILLING_SAMPLE_ID } from "@/lib/billing/sample";
import { practiceGateEnabled, scheduledPracticeGateStart } from "@/lib/billing/practice-access";
import { FixedQuestionNextLink } from "@/components/quiz/ExplanationContinuation";
import { QuestionPracticeGate } from "@/components/quiz/QuestionPracticeGate";
import { ContentPage } from "@/mobile/server/ContentPage";
import { displayQuestionExplanation, questionExplanationParts } from "@/lib/questions/explanation-display";
import { questionTopicContinuation } from "@/lib/questions/question-topic-practice";
import { questionSourceEdition, questionSourceExam } from "@/lib/questions/source-label";
import { QuestionWeakMark } from "@/components/quiz/WeakMark";
import { QuestionFigures } from "@/components/quiz/QuestionFigures";
import { hasUnrenderableContent } from "@/lib/questions/content-quality";
import type { Metadata } from "next";
import Link from "@/components/navigation/SiteLink";
import { notFound, redirect } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import { questionPageCanonicalPath, questionPageCrossExam, questionPageExamPool, questionPageImageSizes } from "@/lib/questions/question-page-data";
import { getRelatedBlogPosts } from "@/lib/blog/related-content";
import { isPlaceholderExplanation, isPracticeReadyQuestion } from "@/lib/questions/filter";
import {
  getSameExamOtherYears,
  getSameExamRelatedQuestions,
  getSessionNeighbors,
} from "@/lib/questions/related";
import type { ExamCode, Question } from "@/lib/questions/types";
import { questionNumberForLearner } from "@/lib/questions/display";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";
import {
  findQuestionByRoute,
  parseQuestionNumberSegment,
  questionPagePath,
  type QuestionRouteParams,
} from "@/lib/seo/question-url";
import { paperQuestionPath } from "@/lib/seo/question-paper";
import { hasExamTopicPage, mergedTopic } from "@/lib/seo/topic-destinations";
import { questionBreadcrumbItems, sessionLabel } from "@/lib/seo/question-jsonld";
import { questionHeadingContext, questionHeadingDetail, questionSnippet, questionTitle, questionSocialTitle } from "@/lib/seo/question-meta";
import { questionSearchText, safeSearchLabel, searchCategory, searchExcerpt } from "@/lib/seo/question-search-text";
import { hasCuratedLearningRelations } from "@/lib/term-relations/curated-origins";
import { QuestionPageAnswerCard, QuestionPageExplanation } from "@/components/quiz/QuestionAnswerCard";
import { OfflineStudyLink } from "@/components/offline/RememberOfflineQuestion";
import { offlineQuestionLink, questionAssets } from "@/lib/pwa/offline-questions";
import { DescriptiveAnswerCard } from "@/components/quiz/DescriptiveAnswerCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { QuestionVideoExplanation } from "@/components/youtube/VideoExplanations";
import { P3Mascot, questionHeroClassName } from "@/components/ui/P3Mascot";
import { Badge } from "@/components/ui/badge";
import { QuestionBody } from "@/components/quiz/QuestionBody";
import { QuestionChoiceExplanations } from "@/components/quiz/QuestionChoiceExplanations";
import { QuestionSourcePresentation, QuestionSupplementaryExplanation } from "@/components/quiz/QuestionSourcePresentation";
import { AppStorePromo } from "@/components/app-store/AppStorePromo";
import { AiTransparencyDisclaimer } from "@/components/quiz/AiTransparencyDisclaimer";
import { AfternoonEssayHint } from "@/components/quiz/AfternoonEssayHint";
import { KamokuBStudyHint } from "@/components/quiz/KamokuBStudyHint";
import { CategoryStudyTip } from "@/components/quiz/CategoryStudyTip";
import { topicTagToSlug } from "@/lib/seo/topic-names";
import styles from "./QuestionPage.module.css";
import { questionShareImage } from "@/lib/sharing/links";

// Every question page renders on its first request and is then cached (ISR)
// until the next deployment / revalidate window. dynamicParams=true lets the
// route resolve params that were not prerendered; the page handler validates
// them and falls back to notFound() for genuinely bad URLs, so the reachable
// set is still exactly "questions that exist". The sitemap advertises every
// indexable question independently of this list (lib/seo/sitemap-pagination).
//
// Build time: prerendering ~10k question pages at build took ~4-5 min of the
// 17-23 min Vercel build (plus the output/upload of every generated file).
// Rendering on demand moves that work to the first visit (a few hundred ms).
export const dynamicParams = true;
// The corpus ships with the deployment, but a scheduled practice gate can
// change which answers are public during its lifetime.
export const revalidate = 604800;

export async function generateStaticParams(): Promise<QuestionRouteParams[]> {
  return [];
}

// Keep metadata conservative if the billing configuration cannot be read.
function questionPracticeGate(): boolean | undefined {
  try { return practiceGateEnabled(); } catch { return undefined; }
}

function hasPublicAnswer(q: Question, gate: boolean | undefined): boolean {
  return gate === false || (gate === true && q.id === BILLING_SAMPLE_ID);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<QuestionRouteParams>;
}): Promise<Metadata> {
  if(strictContentGateEnabled())return {title:"問題・教材の演習",description:"ログインしてウェブ・アプリ共通の無料1日10問、または有料会員の演習を利用できます。",robots:{index:false,follow:true}};
  const p = await params;
  const q = findQuestionByRoute(questionPageExamPool(p.exam as ExamCode), p);
  if (!q) {
    return { title: "問題が見つかりません", robots: { index: false, follow: false } };
  }
  const title = questionTitle(q);
  const description = questionSnippet(q, hasPublicAnswer(q, questionPracticeGate()));
  const canonical = questionPageCanonicalPath(q);
  const indexable = isPracticeReadyQuestion(q);
  const socialTitle = questionSocialTitle(q);
  const image = questionShareImage(socialTitle);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      type: "article",
      siteName: SITE_NAME,
      locale: "ja_JP",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

function findFallbackQuestion(p: QuestionRouteParams, examPool: Question[]): Question | undefined {
  const yearSeasonMatch = /^(\d{4})-(spring|autumn|cbt|published|first|second|round1|round2|early|may|september|january|october|late|annual|july|primary|kansai|march)$/.exec(p.yearSeason);
  if (!yearSeasonMatch) return undefined;
  const year = Number(yearSeasonMatch[1]);
  const segment = parseQuestionNumberSegment(p.exam, p.qnum);
  if (!segment) return undefined;

  return examPool.find(
    (q) =>
      q.exam === p.exam &&
      q.year === year &&
      q.season === yearSeasonMatch[2] &&
      q.session === p.section &&
      q.qNumber === segment.qNumber &&
      q.part === segment.part,
  );
}

// 年度と問番号（例: 令和6年度 問26）。関連問題の一覧で先頭に出す。
function shortQuestionLabel(question: Question) {
  const edition = questionSourceEdition(question).split("（", 1)[0];
  const printedNumber = questionNumberForLearner(question);
  // Some printed labels include the full subject name before the number.
  const number = printedNumber.length <= 12 ? printedNumber :
    printedNumber.match(/(?:第[0-9０-９]+問|大?問[0-9０-９]+)(?:\s*[(（][0-9０-９a-zａ-ｚぁ-んァ-ヶ]+[)）])?/iu)?.[0] ??
    questionNumberForLearner({ qNumber: question.qNumber, part: question.part });
  return `${edition} ${number}`;
}

// 他試験の問題は級・区分を先に出す。今の試験と共通の名前（例: 機械保全技能士）は省く。
function otherExamLabel(current: Question, other: Question) {
  const mine = questionSourceExam(current);
  const theirs = questionSourceExam(other);
  if (mine === theirs) return "";
  const shared = mine.split(" ")[0];
  return mine.includes(" ") && theirs.startsWith(shared + " ") ? theirs.slice(shared.length + 1) : theirs;
}

export default async function QuestionPage({
  params,
}: {
  params: Promise<QuestionRouteParams>;
}) {
  if (strictContentGateEnabled()) { const gatedParams=await params; return <ContentPage path={`/q/${gatedParams.exam}/${gatedParams.yearSeason}/${gatedParams.section}/${gatedParams.qnum}`}/>; }

  const p = await params;
  const examPool = questionPageExamPool(p.exam as ExamCode);
  const q = findQuestionByRoute(examPool, p);
  if (!q) {
    const fallback = findFallbackQuestion(p, examPool);
    if (fallback) redirect(questionPagePath(fallback));
    // No question and no fallback: this URL points at nothing real.
    // Return a real 404 so search engines drop the URL instead of treating
    // the 200-with-"準備中" shell as a near-duplicate of the homepage.
    notFound();
  }
  // Keep detail pages, paper listings and the interactive player on the same
  // quality boundary. A listed question must also be readable and playable.
  const practiceReady = isPracticeReadyQuestion(q);
  if (!practiceReady && !(isReferenceOnlyQuestionId(q.id) && !q.needsReview && !hasUnrenderableContent(q))) notFound();

  const imageSizes = await questionPageImageSizes(q);
  const questionNumber = questionNumberForLearner(q);
  const questionContext = questionHeadingContext(q);
  const edition = questionSourceEdition(q);
  const showRealExplanation = !isPlaceholderExplanation(q);

  // 分野見出しリンクは /[exam]/topic/[category] へ張るが、そのページは
  // サイトマップに載る分野だけにリンクする。統合済みの分野は文字で表示する。
  const categoryLabel = searchCategory(q);
  const topicPageExists = Boolean(categoryLabel) && hasExamTopicPage(q.exam, q.category) &&
    (practiceReady || examPool.some(candidate => candidate.category === q.category && isPracticeReadyQuestion(candidate)));
  const categoryHref = `/${q.exam}/topic/${encodeURIComponent(q.category)}`;
  const topicLinks = new Map<string, string>();
  // Reference-only questions do not contribute their tags to the topic index.
  const findTopic = !practiceReady && q.topicTags.length > 0
    ? (await import("@/lib/seo/topics")).findTopicBySlug
    : undefined;
  const visibleTags = q.topicTags.filter(tag => safeSearchLabel(q, tag));
  for (const tag of visibleTags.slice(0, 3)) {
    const slug = topicTagToSlug(tag);
    if (!slug) continue;
    const destination = mergedTopic("topics", slug);
    if (!destination && !practiceReady && !findTopic?.(slug)) continue;
    const href = destination ?? `/topics/${encodeURIComponent(slug)}`;
    if (href === categoryHref || topicLinks.has(href)) continue;
    topicLinks.set(href, tag);
  }

  // Keep sequential navigation in the selected exam's paper, including the
  // exam-specific views of shared papers.
  const { prev, next } = getSessionNeighbors(q, examPool);

  // Give the best matches to the other-year list before filling the general
  // related list. Both lists render links in the initial HTML.
  const excluded = new Set<string>();
  if (prev) excluded.add(prev.id);
  if (next) excluded.add(next.id);
  const canonicalPath = questionPageCanonicalPath(q);
  const canLink = (candidate: Question) => isPracticeReadyQuestion(candidate) &&
    questionPagePath(candidate) !== canonicalPath && questionPageCanonicalPath(candidate) === questionPagePath(candidate);
  const otherYearsSameCategory = getSameExamOtherYears(q, examPool, 5, excluded, canLink);
  for (const question of otherYearsSameCategory) excluded.add(question.id);
  const related = getSameExamRelatedQuestions(q, examPool, 5, excluded, canLink);

  // Cross-exam discovery trail. With topicTags populated this ranks by shared
  // tags; while tags are unset corpus-wide it falls back to the IPA common-skill
  // category groups (AP/FE/IP/SG shared curriculum) so the rail still seeds
  // cross-exam internal links from /q instead of staying empty. Indexable
  // targets only — never links to needsReview (404) or placeholder pages.
  const relatedPaths = new Set([canonicalPath, ...related.map(questionPagePath), ...otherYearsSameCategory.map(questionPagePath)]);
  const { questions: crossExamCandidates, mode: crossExamMode } = questionPageCrossExam(q, 5);
  const crossExamByTopic = crossExamCandidates.filter(candidate => {
    const path = questionPageCanonicalPath(candidate);
    if (relatedPaths.has(path)) return false;
    relatedPaths.add(path);
    return true;
  });

  const relatedBlogPosts = getRelatedBlogPosts(q.exam, 4, [q.category, ...q.topicTags]);
  const learningOrigin = { kind: "question", id: q.id } as const;
  const LearningLinks = hasCuratedLearningRelations(learningOrigin)
    ? (await import("@/components/term-relations/CurrentLearningLinks")).CurrentLearningLinks
    : null;

  // Structured-data identities follow rel=canonical. The visible page, links,
  // breadcrumbs and quiz return target continue to use q, preserving the exam
  // context in which the visitor opened this shared morning-I question.
  const canonicalPageUrlAbs = `${SITE_BASE_URL}${canonicalPath}`;
  const requestedPageUrlAbs = `${SITE_BASE_URL}${paperQuestionPath(q)}`;

  const breadcrumbItems = questionBreadcrumbItems(q, requestedPageUrlAbs);
  const nextHref = next ? paperQuestionPath(next) : breadcrumbItems[2].href;
  const nextLabel = next ? "次の問題へ" : "年度の問題一覧へ戻る";
  const gateEnabled = questionPracticeGate();
  const jsonLd = questionSearchGraph(breadcrumbItems, canonicalPageUrlAbs, gateEnabled === true && !hasPublicAnswer(q, gateEnabled));
  const hasAnswerCard = (q.type === "native-b" || q.type === "numeric" || q.choices) && !hasUnrenderableContent(q);

  const topic = questionTopicContinuation(q, examPool);
  const topicQuestion = examPool.find(question => question.id === topic.questionId);
  const topicQuestionPath = topicQuestion ? questionPageCanonicalPath(topicQuestion) : undefined;
  const inlineRelatedPaths = new Set<string>();
  const relatedQuestions = [];
  for (const question of [...related, ...otherYearsSameCategory]) {
    const href = questionPagePath(question);
    if (href === topicQuestionPath || inlineRelatedPaths.has(href)) continue;
    inlineRelatedPaths.add(href);
    relatedQuestions.push({
      href,
      label: shortQuestionLabel(question),
      excerpt: searchExcerpt(questionFormatCopy(questionSearchText(question)), 40),
    });
    if (relatedQuestions.length === 3) break;
  }
  const destinations = {
    nextHref, nextQuestionId: next?.id, topic, relatedQuestions,
  };
  const showAnswerResult = hasAnswerCard && !isReferenceOnlyQuestionId(q.id);
  const { reason, body } = showAnswerResult
    ? questionExplanationParts(q)
    : { reason: undefined, body: displayQuestionExplanation(q, q.explanation) };

  const explanation = (
    <>
      {showRealExplanation ? (
        body && <div className="selectable-content mt-3 text-base leading-[1.85]">
          <QuestionBody text={body} linkReferences />
        </div>
      ) : (
        <div className="flex items-start gap-2.5 rounded-lg bg-warning-soft p-4 text-sm text-warning-soft-foreground">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>解説は準備中です。AI コパイロットに詳しい解説を依頼してください。</span>
        </div>
      )}
      <QuestionSupplementaryExplanation question={q} />
    </>
  );
  const explanationSupplement = (
    <>
      <QuestionVideoExplanation question={{ id: q.id, qNumber: q.qNumber }} />
      <QuestionSourcePresentation question={q} phase="after" includeExplanation={false} />
      <AppStorePromo className="print:hidden mt-4" />
    </>
  );
  const selfReviewed = isSelfReviewedDescriptiveQuestion(q);
  const source = !selfReviewed && <AiTransparencyDisclaimer question={q} />;

  return (
    <>
      {prev && (
        <link rel="prev" href={`${SITE_BASE_URL}${paperQuestionPath(prev)}`} />
      )}
      {next && (
        <link rel="next" href={`${SITE_BASE_URL}${paperQuestionPath(next)}`} />
      )}
    <main data-offline-assets={practiceReady ? questionAssets(q) : undefined} data-study-presence-exam={q.exam} className={`${styles.questionPage} p3-page p3-question study-column`}>
      <JsonLd data={jsonLd} />
      {/* Without JavaScript the answer card cannot reveal the explanation, so show it. */}
      <noscript><style>{"#explanation{display:block!important}"}</style></noscript>
      <ViewTracker key={`view-${q.id}`} event="question_page_viewed" props={{ exam: q.exam, questionId: q.id, layout_variant: "compact_question_v1" }} />

      {/* Breadcrumb — no viewport prefetch: rarely clicked, and each prefetch
          downloads another page's RSC payload on every question view. */}
      <nav
        aria-label="パンくずリスト"
        className="mb-1 overflow-x-auto text-xs text-muted-foreground"
      >
        <ol className="flex w-max items-center gap-1.5 whitespace-nowrap">
          <li>
            <Link
              href={breadcrumbItems[0].href}
              prefetch={false}
              className="inline-flex min-h-8 items-center px-1 underline underline-offset-4 transition hover:text-foreground sm:min-h-11"
            >
              {breadcrumbItems[0].name}
            </Link>
          </li>
          <li aria-hidden="true" className="text-border">
            /
          </li>
          <li>
            <Link
              href={breadcrumbItems[1].href}
              prefetch={false}
              className="inline-flex min-h-8 items-center px-1 underline underline-offset-4 transition hover:text-foreground sm:min-h-11"
            >
              {breadcrumbItems[1].name}
            </Link>
          </li>
          <li aria-hidden="true" className="text-border">
            /
          </li>
          <li>
            <Link
              href={breadcrumbItems[2].href}
              prefetch={false}
              className="inline-flex min-h-8 items-center px-1 underline underline-offset-4 transition hover:text-foreground sm:min-h-11"
            >
              {breadcrumbItems[2].name}
            </Link>
          </li>
          <li aria-hidden="true" className="text-border">
            /
          </li>
          <li aria-current="page" className="font-medium text-foreground">
            {breadcrumbItems[3].name}
          </li>
        </ol>
      </nav>

      {/* One block from the heading through the question, choices and explanation,
          so the AdSense "Excluded areas" setting keeps in-page ads out of it by this id. */}
      <div id="question-answer-area">
      {/* Header */}
      <header className={`${questionHeroClassName} p3-question-hero mb-2 sm:mb-3`} data-auto-ad-keep-clear="question-hero">
        <div className="min-w-0 self-center">
        <h1 className="inline font-semibold">
          <Badge>{edition}</Badge>{" "}
          <Badge>{questionContext.slice(edition.length).trim()}</Badge>{" "}
          <br /><span className="study-title mt-1">{questionNumber}</span>
          <span className="sr-only"> {questionHeadingDetail(q)}</span>
        </h1>
        {categoryLabel && <Badge className="ml-2 align-middle">{categoryLabel}</Badge>}
        {(q.explanationCoverage === "official-summary" || q.isCalculation) && (
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            {q.explanationCoverage === "official-summary" && <Badge variant="outline">公式正答と一般解説</Badge>}
            {q.isCalculation && <Badge variant="warn">計算</Badge>}
          </div>
        )}
        </div>
        <P3Mascot exam={q.exam} />
      </header>

      {/* Figure-bearing notice — text-only fallback hint */}
      {hasUnrenderableContent(q) && (
        <aside
          aria-label="図表に関する注釈"
          className="mb-3 flex items-start gap-2 rounded-xl border border-amber-300/70 bg-amber-50 p-2.5 text-[13px] leading-relaxed text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="flex flex-wrap items-baseline gap-x-2">
            <p>
              この問題の図表は原典でご覧ください。このページでは採点しません。
            </p>
            <a href="#question-source" className="inline-flex min-h-8 items-center font-semibold underline">原典で図表を見る</a>
          </div>
        </aside>
      )}

      {/* Question, answer and explanation: past the shared daily free 10 a person
          sees the limit screen here instead (crawlers keep the full text; the
          part is declared paywalled in JSON-LD — flexible sampling). */}
      <QuestionPracticeGate
        key={q.id}
        id={q.id}
        exam={q.exam}
        enabled={gateEnabled ?? false}
        startsAt={gateEnabled === false ? scheduledPracticeGateStart() : undefined}
        offlineLink={practiceReady ? offlineQuestionLink(q) : undefined}
        reserveHeight
      >
      <section
        aria-label="問題文"
        data-auto-ad-keep-clear="question-body"
        className="p3-listed selectable-content flow-root px-4 py-3 text-[17px] leading-[1.85] wrap-anywhere text-foreground sm:p-5"
      >
        {hasAnswerCard && q.type !== "descriptive" && q.type !== "essay" && <QuestionWeakMark id={q.id} exam={q.exam} compact />}
        {q.lawReferenceDate && (
          <p className="mb-3 text-sm font-medium text-muted-foreground">
            法令基準日: {q.lawReferenceDate}（この日の制度で解答）
          </p>
        )}
        <QuestionSourcePresentation question={q} phase="before" compactSource />
        <QuestionBody text={q.question} />
        {q.questionAudioUrl ? (
          <audio key={q.id} src={q.questionAudioUrl} controls preload="none" aria-label="聞き取り音声" className="my-3 w-full" />
        ) : null}
        <QuestionFigures question={q} imageSizes={imageSizes} />
      </section>

      {/* Choices + solve-in-place. The choice text ships in the prerendered
          HTML via ChoiceButton (crawlable / readable with JS off); hydration
          adds the grading interaction so a search visitor can answer right here
          instead of hopping to /quiz (致命傷⑤). */}
      {hasAnswerCard && (
        <section aria-label={q.type === "native-b" ? "五つの空欄と解答" : q.type === "numeric" ? "数値記入と解答" : "選択肢と解答"} className="mt-3" data-auto-ad-keep-clear="question-choices">
          <h2 className="mb-1.5 text-lg font-bold">{q.type === "native-b" ? "五つの空欄" : q.type === "numeric" ? "数値記入" : "選択肢"}</h2>
          <QuestionPageAnswerCard key={q.id} question={q} imageSizes={imageSizes} explanation={explanation} explanationSupplement={explanationSupplement}
            source={source} reason={reason} destinations={destinations} />
        </section>
      )}

      {selfReviewed && (
        <div className="mt-5">
          <DescriptiveAnswerCard question={{ ...q, figureDimensions: imageSizes }} showExplanation={false} />
        </div>
      )}

      {!hasAnswerCard && <>
        <QuestionPageExplanation destinations={destinations} questionId={q.id} exam={q.exam} supplement={explanationSupplement}>
          <QuestionChoiceExplanations question={q} showChoiceText />
          {explanation}
        </QuestionPageExplanation>
        {source}
      </>}
      </QuestionPracticeGate>
      </div>

      <RelatedQuestionResources>
        {/* 分野とタグは小さく1行に。分野名と同じタグは「全試験」として分野の隣に置き、リンク先は残す。 */}
        {(topicPageExists || topicLinks.size > 0) && <ul aria-label="分野とタグ" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 text-xs whitespace-nowrap [scrollbar-width:none]">
          {(() => {
            const tags = [...topicLinks].map(([href, tag]) => ({ href, label: questionFormatCopy(tag, { question: q }) }));
            const same = topicPageExists ? tags.find(tag => tag.label === categoryLabel) : undefined;
            return <>
              {topicPageExists && <li className="flex shrink-0 items-stretch overflow-hidden rounded-full border border-primary/40">
                <Link href={categoryHref} prefetch={false} className="flex min-h-8 items-center px-3 font-semibold text-primary hover:bg-primary-soft">{categoryLabel}</Link>
                {same && <Link href={same.href} prefetch={false} className="flex min-h-8 items-center border-l border-primary/40 px-2.5 text-muted-foreground hover:bg-muted">全試験</Link>}
              </li>}
              {tags.filter(tag => tag !== same).map(({ href, label }) => (
                <li key={href} className="shrink-0"><Link href={href} prefetch={false} className="flex min-h-8 items-center rounded-full border border-hairline px-3 text-muted-foreground hover:bg-muted">#{label}</Link></li>
              ))}
            </>;
          })()}
        </ul>}
        {categoryLabel && <CategoryStudyTip category={q.category} exam={q.exam} topicTags={visibleTags} hasTopicPage={topicPageExists} />}
        <AfternoonEssayHint exam={q.exam} />
        <KamokuBStudyHint exam={q.exam} session={q.session} />
        {LearningLinks && <LearningLinks origin={learningOrigin} headingId="question-learning-links" excludeHrefs={inlineRelatedPaths} />}
        {[
          { title: "関連する問題", questions: related },
          { title: crossExamMode === "topic" ? "他試験の同テーマ問題" : "他試験区分の同分野問題", questions: crossExamByTopic },
          { title: categoryLabel ? '他年度の「' + categoryLabel + '」問題' : '他年度の問題', questions: otherYearsSameCategory },
        ].map(({ title, questions }) => ({
          title, questions: questions.filter(question => !inlineRelatedPaths.has(questionPageCanonicalPath(question))),
        })).map(({ title, questions }) => questions.length > 0 && (
          <section key={title}>
            <h3 className="mb-1 text-[13px] font-semibold text-muted-foreground">{title}</h3>
            {/* 1件1行。年度と問番号（他試験は級・区分も）を先に、問題文は1行で切る。全文は HTML に残す。 */}
            <ul className="divide-y divide-hairline border-t border-hairline">
              {questions.map((r) => {
                const exam = otherExamLabel(q, r);
                return <li key={r.id}>
                  <Link href={questionPageCanonicalPath(r)} prefetch={false} className="flex min-h-11 items-center gap-2 py-2 hover:bg-muted">
                    <span className="shrink-0 font-semibold text-primary">{exam && <>{exam} </>}{shortQuestionLabel(r)}{r.session !== q.session && <> {sessionLabel(r.session, r.exam)}</>}</span>
                    <span className="min-w-0 truncate text-muted-foreground">{searchExcerpt(questionFormatCopy(questionSearchText(r)), 80)}</span>
                  </Link>
                </li>;
              })}
            </ul>
          </section>
        ))}
        {relatedBlogPosts.length > 0 && (
          <section>
            <h3 className="mb-1 text-[13px] font-semibold text-muted-foreground">{questionSourceExam(q)} の学習ガイド</h3>
            <ul className="divide-y divide-hairline border-t border-hairline">
              {relatedBlogPosts.map((post) => (
                <li key={post.slug}><Link href={'/blog/' + post.slug} prefetch={false} className="flex min-h-11 items-center py-2 text-primary hover:bg-muted"><span className="min-w-0 truncate">{post.title}</span></Link></li>
              ))}
            </ul>
          </section>
        )}
      </RelatedQuestionResources>

      <nav aria-label="問題ナビ" className={`${styles.navigation} fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-card print:hidden`}>
        <div className="mx-auto flex w-full max-w-[44rem] items-center gap-2 px-4 py-2">
          {prev && <OfflineStudyLink href={paperQuestionPath(prev)} previous className="study-focus flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-1 rounded-xl border border-input px-2.5 text-sm hover:bg-muted">
            <ArrowLeft aria-hidden="true" className="size-4 shrink-0" /> 前の問題へ
          </OfflineStudyLink>}
          <FixedQuestionNextLink nextHref={nextHref} nextQuestionId={destinations.nextQuestionId} questionId={q.id} exam={q.exam} className={`${styles.next} study-focus study-press flex min-w-0 flex-1 items-center justify-between gap-2 px-4 py-2 text-base font-bold`}>
            {nextLabel}<ArrowRight aria-hidden="true" className="size-5 shrink-0" />
          </FixedQuestionNextLink>
        </div>
      </nav>

      {/* Print-only attribution */}
      <div className="print-only hidden mt-10 border-t border-gray-300 pt-4 text-[10pt] text-gray-600">
        <p>過去問AI（https://www.kakomon-ai.jp{questionPagePath(q)}）より印刷</p>
        <p className="mt-1">{questionFormatCopy(q.sourceAttribution ?? "出典: IPA 情報処理技術者試験")}</p>
      </div>

    </main>
    </>
  );
}
