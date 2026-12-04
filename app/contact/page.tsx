import { socialImageUrl } from "@/lib/seo/og-image";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "./ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";

const CONTACT_OG_URL = socialImageUrl({
  type: "default",
  title: "お問い合わせ",
  subtitle: "教育貢献プロジェクト",
  body: "改善要望・バグ報告・教育機関活用ご相談・メディア対応。すべての投稿に目を通します。",
});

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "改善要望・バグ報告・教育機関での活用ご相談・企業活用・メディア対応など、過去問 AI へのお問い合わせはこちらから。すべての投稿に目を通し、原則 3 営業日以内に返信します。",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "お問い合わせ | 過去問AI",
    description:
      "改善要望・バグ報告・教育機関活用ご相談・メディア対応。すべての投稿に目を通し、原則 3 営業日以内に返信します。",
    url: `${SITE_BASE_URL}/contact`,
    type: "website",
    siteName: SITE_NAME,
    locale: "ja_JP",
    images: [{ url: CONTACT_OG_URL, width: 1200, height: 630, alt: "お問い合わせ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "お問い合わせ | 過去問AI",
    description:
      "改善要望・バグ報告・教育機関活用ご相談・メディア対応。すべての投稿に目を通し、原則 3 営業日以内に返信します。",
    images: [CONTACT_OG_URL],
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ site?: string | string[] }>;
}) {
  const { site } = await searchParams;
  const isTsugino = site === "tsugino";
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
            name: "お問い合わせ",
            item: `${SITE_BASE_URL}/contact`,
          },
        ],
      },
    ],
  };
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-16 pt-8 sm:px-6">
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
            お問い合わせ
          </li>
        </ol>
      </nav>
      <header className="mb-6">
        <Badge variant="success">教育貢献プロジェクト</Badge>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">お問い合わせ</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          改善要望・質問・教育機関での活用ご相談・取材ご依頼など、お気軽にお寄せください。
          すべての投稿に目を通します。
        </p>
      </header>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">先にご確認いただきたいページ</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-1 text-sm">
            <li>
              ・利用方法・解説の精度等：
              <Link href="/faq" className="ml-1 underline hover:text-zinc-900 dark:hover:text-zinc-50">
                よくある質問
              </Link>
            </li>
            <li>
              ・プロジェクトの考え方：
              <Link href="/about" className="ml-1 underline hover:text-zinc-900 dark:hover:text-zinc-50">
                /about
              </Link>
            </li>
          </ul>
        </CardContent>
      </Card>

      <section id="legacy-benefits" className="mb-6 scroll-mt-20 rounded-2xl border border-border p-5" aria-labelledby="legacy-benefits-title">
        <h2 id="legacy-benefits-title" className="font-semibold">以前に案内された特典について</h2>
        <p className="mt-2 text-sm leading-7">紹介・学割の受付やクーポンの新規発行は終了しました。以前に個別案内を受けた特典については、下のフォームから案内内容をお知らせください。学生証などの証明書類は送らないでください。</p>
        <p className="mt-2 text-sm"><Link href="/billing" className="underline">現在の料金・既存契約の確認はこちら</Link>。</p>
      </section>

      <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
        「次の資格」と「過去問AI」は同じ kameking-lab が運営しています。次の資格への質問・不具合報告・訂正依頼は、種別「次の資格について」で受け付けます。
        {isTsugino ? "このリンクでは「次の資格について」を初期選択しています。" : null}
        返信が必要な場合は、任意のメールアドレス欄にご記入ください。原則3営業日以内を目安に返信しますが、内容により確認に時間がかかる場合があります。
      </p>
      <ContactForm key={isTsugino ? "tsugino" : "default"} initialCategory={isTsugino ? "tsugino" : "improvement"} />

      <p className="mt-8 text-xs text-zinc-500 dark:text-zinc-400">
        ※ いただいた個人情報は、お問い合わせ対応のためにのみ利用します。詳細は{" "}
        <Link href="/privacy" className="underline hover:text-zinc-700 dark:hover:text-zinc-300">
          プライバシーポリシー
        </Link>{" "}
        をご覧ください。
      </p>
    </main>
  );
}
