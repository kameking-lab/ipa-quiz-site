import { EXAM_CONFIGS } from "@/lib/exam-config";
import { socialImageUrl } from "@/lib/seo/og-image";
import { GlossaryFinder } from "@/components/glossary/GlossaryFinder";
import { CurrentLearningLinks } from "@/components/term-relations/CurrentLearningLinks";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { BookA } from "lucide-react";

import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { GLOSSARY, GLOSSARY_CATEGORY_LABELS } from "@/data/glossary";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";
import { topicLinkHref } from "@/lib/seo/topics";

const OG_IMAGE = (() => {
  const params = new URLSearchParams({
    type: "glossary",
    title: "資格試験の用語集",
    subtitle: "IT・宅建・FP・労働衛生・電気・危険物",
    body: "用語の意味と試験のポイントを過去問で確認。",
  });
  return socialImageUrl(params);
})();

export const metadata: Metadata = {
  title: "資格試験の頻出用語集 — IT・宅建・FP・社労士ほか",
  description:
    "ITパスポート・基本情報・情報セキュリティマネジメント・応用情報・宅建・FP・社労士・衛生管理者・電験三種・危険物乙4の用語を検索。定義と試験での見分け方を過去問で確認できます。",
  alternates: { canonical: "/glossary" },
  openGraph: {
    title: "資格試験の用語集 | 過去問AI",
    description:
      "IT・宅建・FP・社労士・衛生管理者・電験三種・危険物乙4の頻出用語を過去問とともに解説。",
    url: "/glossary",
    type: "website",
    siteName: SITE_NAME,
    locale: "ja_JP",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "資格試験の用語集" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "資格試験の用語集 | 過去問AI",
    description:
      "IT・宅建・FP・社労士・衛生管理者・電験三種・危険物乙4の頻出用語を過去問とともに解説。",
    images: [OG_IMAGE],
  },
};

export default function GlossaryPage() {
  const sorted = [...GLOSSARY].sort((a, b) =>
    a.reading.localeCompare(b.reading, "ja"),
  );

  const grouped = new Map<string, typeof sorted>();
  for (const t of sorted) {
    const arr = grouped.get(t.category) ?? [];
    arr.push(t);
    grouped.set(t.category, arr);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTermSet",
        "@id": `${SITE_BASE_URL}/glossary#termset`,
        name: "資格試験の頻出用語集",
        url: `${SITE_BASE_URL}/glossary`,
        inLanguage: "ja",
        hasDefinedTerm: sorted.map((t) => ({
          "@type": "DefinedTerm",
          name: t.term,
          description: t.short,
          inDefinedTermSet: { "@id": `${SITE_BASE_URL}/glossary#termset` },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL },
          { "@type": "ListItem", position: 2, name: "用語集", item: `${SITE_BASE_URL}/glossary` },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="inline-block py-1.5 hover:text-foreground hover:underline">
              ホーム
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            用語集
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <Badge variant="soft" className="mb-3">
          <BookA className="h-3 w-3" />
          用語集
        </Badge>
        <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          資格試験の頻出用語集
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          IT・宅建・FP・社労士・衛生管理者・電験三種・危険物乙4の試験に出る{sorted.length}語を解説します。出題例の資格名を選ぶと、その用語が登場する過去問を開けます。
        </p>
      </header>

      <GlossaryFinder groups={[...grouped.entries()].map(([cat, items]) => ({
        id: `g-${cat}`,
        label: GLOSSARY_CATEGORY_LABELS[cat as keyof typeof GLOSSARY_CATEGORY_LABELS],
        terms: items.map((t) => ({
          term: t.term, reading: t.reading, english: t.english,
          content: (
                <div
                  key={t.term}
                  id={`term-${encodeURIComponent(t.term)}`}
                  className="scroll-mt-20 rounded-2xl border border-border bg-card p-4 sm:p-5"
                >
                  <dt className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="text-base font-bold text-foreground">
                      {t.term}
                    </span>
                    {t.english && (
                      <span className="text-[11px] text-muted-foreground">
                        {t.english}
                      </span>
                    )}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-card-foreground">
                    {t.short}
                  </dd>
                  <dd className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {t.detail}
                  </dd>
                  <dd className="mt-3 text-sm">
                    <CurrentLearningLinks origin={{kind: "glossary", id: t.term}} placement="glossary-examples" headingId={`learning-${encodeURIComponent(t.term)}`} />
                  </dd>
                  {t.examples && (
                    <dd className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-muted-foreground">出題例</span>
                      {t.examples.map(({ exam, href }) => (
                        <Link
                          key={exam}
                          href={href}
                          className="rounded-md border border-border px-2 py-1.5 text-primary hover:underline"
                        >
                          {EXAM_CONFIGS[exam].nameFull}
                        </Link>
                      ))}
                    </dd>
                  )}
                  {t.relatedTopics && t.relatedTopics.length > 0 && (
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {t.relatedTopics.map((r) => (
                        <Link
                          key={r}
                          href={topicLinkHref(r)}
                          className="inline-flex items-center rounded-full border border-border bg-background px-2 py-0.5 text-[10px] text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                        >
                          #{r}
                        </Link>
                      ))}
                    </dd>
                  )}
                </div>
          ),
        })),
      }))} />
    </main>
  );
}
