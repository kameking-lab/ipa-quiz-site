import { questionSitemapChunks } from "@/lib/seo/question-sitemap-chunks";
import { describe, expect, it, vi } from "vitest";
import type { Metadata } from "next";

import { ALL_QUESTIONS } from "@/data/questions";
import { generateMetadata as editionMetadata } from "@/app/[exam]/[yearSeason]/page";
import { generateMetadata as frequencyMetadata } from "@/app/[exam]/frequent/page";
import { generateMetadata as categoryMetadata } from "@/app/[exam]/topic/[topicSlug]/page";
import { generateMetadata as questionMetadata } from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { generateMetadata as topicMetadata } from "@/app/topics/[slug]/page";
import { generateMetadata as denko2SkillMetadata, generateStaticParams as denko2SkillParams } from "@/app/denko2/skill/[id]/page";
import { DENKO2_SKILL_PROBLEMS } from "@/lib/denko2/skills";
import { loadExamPaper } from "@/lib/exam-library-papers";
import { getAllBlogSummaries } from "@/data/blog";
import { hasFrequencyRankingPage } from "@/lib/frequency/ranking";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { ipaArchiveDestination } from "@/lib/seo/ipa-archive";
import { legacyExamPath } from "@/lib/seo/legacy-exam-path";
import { findQuestionByRoute, parseQuestionYearSeason } from "@/lib/seo/question-url";
import { findTopicByAnySlug } from "@/lib/seo/topics";
import {
  ESSAY_EXAM_CODES,
  findEssayQuestion,
  getAllEssayQuestions,
} from "@/lib/essay/load";
import type { EssayExamCode } from "@/lib/essay/load";
import { SITE_BASE_URL } from "@/lib/seo/config";
import {
  prioritySitemaps,
  renderExamsSitemapXml,
  renderFpPracticalSitemapXml,
  renderBlogSitemapXml,
  renderBooksSitemapXml,
  renderMainSitemapXml,
  renderQuestionsSitemapChunkXml,
  renderTopicsSitemapXml,
} from "@/lib/seo/sitemap-xml";
import { getPracticalEdition as getFp2PracticalEdition } from "@/lib/fp2/practical";
import { getPracticalEdition as getFp3PracticalEdition } from "@/lib/fp3/practical";
import { KISHO_STUDY_QUESTIONS } from "@/lib/kisho-study";
import type { ExamCode } from "@/lib/questions/types";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { GONE_PATHS } from "@/middleware";
import nextConfig from "@/next.config";

function locs(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].replace(SITE_BASE_URL, ""),
  );
}

const priorityPaths = [...prioritySitemaps().values()].flatMap(locs);
const priorityNonQuestionPaths = priorityPaths.filter(path => !path.startsWith("/q/"));

const blogSlugs = new Set(getAllBlogSummaries().map((p) => p.slug));

/**
 * Resolvability of a data-driven sitemap URL against the SAME logic its page
 * uses to decide notFound(). Static app routes are not data-driven and are out
 * of scope here (they are hand-maintained). Phase 12: GSC reported a large 404
 * count from earlier sitemaps; this guards against the generator ever emitting
 * a URL that the route would 404.
 */
function isResolvable(path: string): boolean {
  const kishoStudy = /^\/kisho\/study\/([^/]+)$/.exec(path);
  if (kishoStudy) return KISHO_STUDY_QUESTIONS.some(({ raw }) => raw.id === kishoStudy[1]);

  const practical = /^\/(fp2|fp3)\/practical(?:\/(\d{6}))?(?:\/(\d+))?$/.exec(path);
  if (practical) {
    const [, exam, edition, number] = practical;
    if (!edition) return true;
    const data = exam === "fp2" ? getFp2PracticalEdition(edition) : getFp3PracticalEdition(edition);
    if (!data) return false;
    return !number || data.questions.some((question) => question.number === Number(number));
  }
  const safetyExam = /^\/e-learning\/exams\/([^/]+)$/.exec(path);
  if (safetyExam) return Boolean(loadExamPaper(safetyExam[1])?.length);
  // /q/{exam}/{year-season}/{section}/{qnum}
  const q = /^\/q\/([^/]+)\/([^/]+)\/([^/]+)\/([^/]+)$/.exec(path);
  if (q) {
    const found = findQuestionByRoute(ALL_QUESTIONS, {
      exam: q[1],
      yearSeason: q[2],
      section: q[3],
      qnum: q[4],
    });
    return Boolean(found && isPracticeReadyQuestion(found) && !legacyExamPath(path));
  }
  // /{exam}/{year-season}
  const ys = /^\/([a-z0-9-]+)\/(\d{4}-[a-z0-9]+)$/.exec(path);
  if (ys && parseQuestionYearSeason(ys[2])) {
    const [, exam, key] = ys;
    return getQuestionsByExamStrict(exam as ExamCode).some(
      (x) => `${x.year}-${x.season}` === key && !legacyExamPath(path),
    );
  }
  // /{exam}/topic/{category}
  const cat = /^\/([a-z0-9-]+)\/topic\/(.+)$/.exec(path);
  if (cat) {
    const [, exam] = cat;
    const category = decodeURIComponent(cat[2]);
    return getQuestionsByExamStrict(exam as ExamCode).some((x) => x.category === category);
  }
  const frequency = /^\/([a-z0-9-]+)\/frequent$/.exec(path);
  if (frequency) return hasFrequencyRankingPage(frequency[1]);
  // /{exam}
  const exam = /^\/([a-z]{2})$/.exec(path);
  if (exam) return getQuestionsByExamStrict(exam[1] as ExamCode).length > 0;
  // /topics/{slug}
  const topic = /^\/topics\/(.+)$/.exec(path);
  if (topic) return Boolean(findTopicByAnySlug(decodeURIComponent(topic[1])));
  // /blog/{slug}
  const blog = /^\/blog\/(.+)$/.exec(path);
  if (blog) return blogSlugs.has(decodeURIComponent(blog[1]));
  // /essay/{exam}/{id} — mirrors app/essay/[exam]/[questionId]/page.tsx notFound()
  const essay = /^\/essay\/([a-z]{2})\/(.+)$/.exec(path);
  if (essay) {
    const [, exam, id] = essay;
    if (!ESSAY_EXAM_CODES.includes(exam as EssayExamCode)) return false;
    const q = findEssayQuestion(decodeURIComponent(id));
    return Boolean(q && q.exam === exam);
  }
  // Anything else (static app routes, /recommended-books*) is out of scope.
  return true;
}

describe("sitemap data-driven URLs all resolve (no 404s emitted)", () => {
  it.each(["セキュリティ", "ネットワーク"])("indexes the dedicated IT Passport %s guide", async category => {
    const topicSlug = encodeURIComponent(category);
    const path = `/ip/topic/${topicSlug}`;
    const metadata = await categoryMetadata({ params: Promise.resolve({ exam: "ip", topicSlug }) });
    expect(locs(renderExamsSitemapXml())).toContain(path);
    expect(metadata.alternates?.canonical).toBe(path);
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(metadata.description).toContain(category);
  });

  it.each([false, true])("lists only canonical Denko 2 skills when the content gate is %s", async gated => {
    vi.stubEnv("WEB_STRICT_CONTENT_GATE", String(gated));
    try {
      const skillIndex = "/denko2/skill";
      const paths = locs(renderExamsSitemapXml());
      const listed = paths.filter(path => path.startsWith(`${skillIndex}/`));
      expect(paths).toContain(skillIndex);
      expect(denko2SkillParams().map(({ id }) => id)).toEqual(DENKO2_SKILL_PROBLEMS.map(({ id }) => id));

      const byPair = new Map<string, string[]>();
      for (const problem of DENKO2_SKILL_PROBLEMS) {
        const pair = `${problem.questionPdfSha256}:${problem.answerPdfSha256}`;
        byPair.set(pair, [...(byPair.get(pair) ?? []), problem.id]);
      }
      expect(byPair.size).toBe(130);
      expect(DENKO2_SKILL_PROBLEMS.length - byPair.size).toBe(91);
      const representatives: string[] = [];
      for (const ids of byPair.values()) {
        const canonical = `${skillIndex}/${ids.sort()[0]}`;
        representatives.push(canonical);
        for (const id of ids) {
          const metadata = await denko2SkillMetadata({ params: Promise.resolve({ id }) });
          expect(metadata.alternates?.canonical).toBe(canonical);
          expect(metadata.robots).toEqual(gated ? { index: false, follow: true } : undefined);
          expect(metadata.description).toBeTruthy();
        }
      }
      expect(listed.sort()).toEqual(gated ? [] : representatives.sort());
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("all safety exam papers in the main sitemap contain playable questions", () => {
    const paths = locs(renderMainSitemapXml()).filter((path) => path.startsWith("/e-learning/exams/"));
    expect(paths.length).toBeGreaterThan(0);
    expect(paths.filter((path) => !isResolvable(path))).toEqual([]);
  });
  it("every question URL resolves to a unique, indexable canonical page", async () => {
    const bad: string[] = [];
    const titles = new Map<string, string>();
    const descriptions = new Map<string, string>();
    const paths = new Set<string>();
    const batches = [
      priorityPaths.filter(path => path.startsWith("/q/")),
      ...questionSitemapChunks().map(({ id }) => locs(renderQuestionsSitemapChunkXml(id))),
    ];
    for (const batch of batches) {
      for (const p of batch) {
        if (!isResolvable(p) || ipaArchiveDestination(p) || paths.has(p)) {
          bad.push(p);
          continue;
        }
        paths.add(p);
        const [, , exam, yearSeason, section, qnum] = p.split("/");
        const metadata = await questionMetadata({ params: Promise.resolve({ exam, yearSeason, section, qnum }) });
        if (metadata.alternates?.canonical !== p ||
            typeof metadata.robots !== "object" || metadata.robots?.index !== true) bad.push(p);
        const title = typeof metadata.title === "string" ? metadata.title
          : metadata.title && "absolute" in metadata.title ? metadata.title.absolute : undefined;
        for (const [values, value] of [[titles, title], [descriptions, metadata.description]] as const) {
          if (!value) {
            bad.push(p);
            continue;
          }
          const previous = values.get(value);
          if (previous) bad.push(`${previous} = ${p}`);
          values.set(value, p);
        }
      }
    }
    expect(paths.size).toBeGreaterThan(100_000);
    expect(bad).toEqual([]);
  });

  it("every exam hub / year-season / category URL resolves", () => {
    const bad = [...locs(renderExamsSitemapXml()), ...priorityNonQuestionPaths].filter((p) => !isResolvable(p));
    expect(bad).toEqual([]);
  });

  it("lists every published year and sitting across the exam and priority sitemaps", () => {
    const paths = new Set([...locs(renderExamsSitemapXml()), ...priorityNonQuestionPaths]);
    const expected = new Set(ALL_QUESTIONS.filter(isPracticeReadyQuestion).map(q => `/${q.exam}/${q.year}-${q.season}`));
    expect(expected.size).toBeGreaterThan(0);
    expect([...expected].filter(path => !paths.has(path))).toEqual([]);
  });

  it("gives every published annual, topic, and frequency collection unique metadata and a self canonical", async () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const paths = [...locs(renderExamsSitemapXml()), ...locs(renderTopicsSitemapXml()), ...priorityNonQuestionPaths];
    for (const path of paths) {
      const [, segment, slug, detail] = path.split("/");
      let metadata: Metadata;
      if (segment === "topics" && slug) {
        metadata = await topicMetadata({ params: Promise.resolve({ slug: decodeURIComponent(slug) }) });
      } else if (slug === "topic" && detail) {
        metadata = await categoryMetadata({ params: Promise.resolve({ exam: segment, topicSlug: decodeURIComponent(detail) }) });
      } else if (slug === "frequent" && !detail) {
        metadata = await frequencyMetadata({ params: Promise.resolve({ exam: segment }) });
      } else if (slug && !detail && parseQuestionYearSeason(slug)) {
        metadata = await editionMetadata({ params: Promise.resolve({ exam: segment, yearSeason: slug }) });
      } else {
        continue;
      }
      expect(metadata.alternates?.canonical, path).toBe(path);
      const indexable = typeof metadata.robots === "string"
        ? !metadata.robots.includes("noindex")
        : metadata.robots?.index !== false;
      expect(indexable, path).toBe(true);
      const { title, description } = metadata;
      expect(title, path).toEqual(expect.any(String));
      expect(description, path).toEqual(expect.any(String));
      expect(titles.has(String(title)), path).toBe(false);
      expect(descriptions.has(String(description)), path).toBe(false);
      titles.add(String(title));
      descriptions.add(String(description));
    }
    expect(titles.size).toBeGreaterThan(6_000);
  });

  it("every FP practical hub, edition and question URL resolves", () => {
    const paths = locs(renderFpPracticalSitemapXml());
    expect(paths.length).toBeGreaterThan(0);
    expect(paths.filter((path) => !isResolvable(path))).toEqual([]);
  });

  it("every topic and blog URL resolves", () => {
    const bad = [
      ...locs(renderTopicsSitemapXml()),
      ...locs(renderBlogSitemapXml()),
    ].filter((p) => !isResolvable(p));
    expect(bad).toEqual([]);
  });

  it("main sitemap lists every flagship essay deep page, all resolvable", () => {
    const essayPaths = [...locs(renderMainSitemapXml()), ...priorityNonQuestionPaths].filter((p) =>
      /^\/essay\/[a-z]{2}\//.test(p),
    );
    // non-vacuous: one entry per real essay question (currently 12 across 5 exams)
    expect(essayPaths.length).toBe(getAllEssayQuestions().length);
    expect(essayPaths.length).toBeGreaterThan(0);
    expect(essayPaths.filter((p) => !isResolvable(p))).toEqual([]);
  });
});

/**
 * 静的・書籍ルートは isResolvable では out-of-scope（手動メンテ）。だが「sitemap は
 * 200 の URL のみを載せる」が崩れる典型は、後でそのページを 301（後継へ統合）または
 * 410（削除）したのに sitemap から外し忘れるケース。ここで sitemap が出す全 loc を
 * (a) middleware の GONE_PATHS（410）と (b) next.config の無条件 301 source に突き合わせ、
 * 矛盾したら CI を落とす。実測（本番ビルドへ curl）でも main+books 60件すべて 200 を確認済。
 */
describe("sitemap never lists a retired (301/410) URL", () => {
  const allSitemapPaths: string[] = [
    ...priorityNonQuestionPaths,
    ...locs(renderMainSitemapXml()),
    ...locs(renderExamsSitemapXml()),
    ...locs(renderFpPracticalSitemapXml()),
    ...locs(renderTopicsSitemapXml()),
    ...locs(renderBlogSitemapXml()),
    ...locs(renderBooksSitemapXml()),
  ];

  it("no sitemap URL is in middleware GONE_PATHS (410)", () => {
    const goneSet = new Set<string>(GONE_PATHS);
    const bad = allSitemapPaths.filter((p) => goneSet.has(p));
    expect(bad).toEqual([]);
  });

  it("no sitemap URL is an unconditional 301 redirect source", async () => {
    const rules = (await nextConfig.redirects?.()) ?? [];
    // 設定ロード自体が壊れて空配列だと検査が空振りするのでガードする。
    expect(rules.length).toBeGreaterThan(0);
    // 無条件（has/missing 条件の付かない）exact-source の 301 のみを対象にする。
    // 条件付き（例: /quiz は mode クエリ欠落時のみ転送）は対象外＝誤検知を避ける。
    const unconditionalSources = new Set(
      rules.filter((r) => !r.has && !r.missing).map((r) => r.source),
    );
    const bad = allSitemapPaths.filter((p) => unconditionalSources.has(p));
    expect(bad).toEqual([]);
  });
});
