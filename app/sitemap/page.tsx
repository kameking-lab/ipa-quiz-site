import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { getHomeDirectory, type HomeDirectoryItem } from "@/lib/home/home-directory";
import { groupHomeDirectory } from "@/lib/home/grouped-directory";
import { isIndexableCategoryCollection } from "@/lib/seo/collection-policy";
import { getAvailableExams, getQuestionsByExamStrict, groupByCategory, groupByYearSeason } from "@/lib/seo/exam-meta";
import { canonicalPresenceExam } from "@/lib/study-presence";
import { SITE_BASE_URL } from "@/lib/seo/config";
import type { ExamCode } from "@/lib/questions/types";

export const metadata: Metadata = {
  title: "サイトマップ",
  description: "過去問AIの全資格を、資格・年度・分野の順にたどれる一覧です。",
  alternates: { canonical: "/sitemap" },
};

const SITE_LINKS = [
  { href: "/about", label: "過去問AIについて" },
  { href: "/faq", label: "よくある質問" },
  { href: "/contact", label: "お問い合わせ" },
  { href: "/blog", label: "ブログ" },
  { href: "/terms", label: "利用規約" },
  { href: "/privacy", label: "プライバシーポリシー" },
  { href: "/operator", label: "運営者情報・特商法" },
  { href: "/license", label: "著作権・出典" },
] as const;

interface SitemapExam {
  code: ExamCode;
  years: { href: string; label: string }[];
  topics: { href: string; label: string }[];
}

/** Year and topic links use the same strict pool and index rule as sitemap.xml. */
function examLinks(key: string, available: ReadonlySet<string>): SitemapExam | null {
  if (!available.has(key)) return null;
  const code = key as ExamCode;
  const questions = getQuestionsByExamStrict(code);
  if (questions.length === 0) return null;
  return {
    code,
    years: groupByYearSeason(questions).map((g) => ({ href: `/${code}/${g.key}`, label: g.label })),
    topics: groupByCategory(questions)
      .filter((c) => isIndexableCategoryCollection(c.count))
      .map((c) => ({ href: `/${code}/topic/${encodeURIComponent(c.category)}`, label: c.category })),
  };
}

function QualificationRow({ item, available }: { item: HomeDirectoryItem; available: ReadonlySet<string> }) {
  const links = item.href === `/${item.key}` ? examLinks(item.key, available) : null;
  const heading = <Link href={item.href} prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-foreground hover:underline">
    {item.name}
  </Link>;
  // Group and library hubs add a hop. Reuse the existing sitemap row to
  // expose their year archives in HTML while keeping the directory collapsed.
  const members = item.children ?? (links ? [] : [item]);
  const extraYears = members.flatMap(member => {
    const code = canonicalPresenceExam(member.key) ?? member.key;
    if (!available.has(code)) return [];
    return groupByYearSeason(getQuestionsByExamStrict(code as ExamCode)).map(year => ({
      href: `/${code}/${year.key}`, label: `${member.name} ${year.label}`,
    }));
  });
  return (
    <li className="border-b border-border py-3 last:border-b-0">
      {extraYears.length ? <details>
        <summary className="cursor-pointer">{heading}</summary>
        <ul aria-label={`${item.name}の年度`} className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
          {extraYears.map(year => <li key={year.href}>
            <Link href={year.href} prefetch={false} className="inline-flex min-h-11 items-center text-sky-700 hover:underline dark:text-sky-400">{year.label}</Link>
          </li>)}
        </ul>
      </details> : heading}
      {links && links.years.length > 0 && (
        <ul aria-label={`${item.name}の年度`} className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
          {links.years.map((year) => (
            <li key={year.href}>
              <Link href={year.href} prefetch={false} className="inline-flex min-h-11 items-center text-sky-700 hover:underline dark:text-sky-400">
                {year.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {links && links.topics.length > 0 && (
        <details className="mt-1 text-sm">
          <summary className="inline-flex min-h-11 cursor-pointer items-center text-muted-foreground">分野（{links.topics.length}）</summary>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 pb-2">
            {links.topics.map((topic) => (
              <li key={topic.href}>
                <Link href={topic.href} prefetch={false} className="inline-flex min-h-11 items-center text-sky-700 hover:underline dark:text-sky-400">
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}
    </li>
  );
}

export default function HtmlSitemapPage() {
  const available = new Set<string>(getAvailableExams());
  const domains = groupHomeDirectory(getHomeDirectory()).filter((domain) => domain.featured.length + domain.compact.length > 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL },
      { "@type": "ListItem", position: 2, name: "サイトマップ", item: `${SITE_BASE_URL}/sitemap` },
    ],
  };

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <JsonLd data={jsonLd} />
      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">サイトマップ</h1>

      <nav aria-label="分野" className="mt-4 flex flex-wrap gap-2 text-sm">
        {domains.map((domain) => (
          <a key={domain.id} href={`#${domain.id}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-3 hover:bg-muted">
            {domain.title}
          </a>
        ))}
      </nav>

      {domains.map((domain) => (
        <section key={domain.id} id={domain.id} aria-labelledby={`${domain.id}-title`} className="mt-8 scroll-mt-20">
          <h2 id={`${domain.id}-title`} className="text-lg font-bold text-foreground">{domain.title}</h2>
          <ul>
            {[...domain.featured, ...domain.compact].map((item) => <QualificationRow key={item.key} item={item} available={available} />)}
          </ul>
        </section>
      ))}

      <section aria-labelledby="site-links-title" className="mt-10">
        <h2 id="site-links-title" className="text-lg font-bold text-foreground">サイトについて</h2>
        <ul className="mt-2 grid grid-cols-2 gap-x-4 text-sm sm:grid-cols-4">
          {SITE_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} prefetch={false} className="inline-flex min-h-11 items-center text-sky-700 hover:underline dark:text-sky-400">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
