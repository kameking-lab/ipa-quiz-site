import { socialImageUrl } from "@/lib/seo/og-image";
import { AI_ACCESS_DESCRIPTION, AI_COUNTING_DESCRIPTION, BROWSER_AUDIO_DESCRIPTION, LEGACY_AI_COPY, aiAccessClaimsEnabled } from "@/lib/ai/quota-copy";
import { AI_QUOTA_COPY } from "@/lib/constants/ai-quota";
import Link from "@/components/navigation/IntentLink";
import type { Metadata } from "next";
import { HISTORY_PRIVACY_COPY, AI_RATE_LIMIT_PRIVACY_COPY } from "@/lib/privacy/disclosure";
import { ShareButtons } from "@/components/ShareButtons";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";
import { buildOrgNode, buildWebPageNode } from "@/lib/seo/structured-data";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { ExamPlanSummary } from "@/components/billing/MonthlyOffer";

const PAGE_URL = `${SITE_BASE_URL}/about`;
const monthlyPrice = PLAN_OFFER.priceYen.toLocaleString("ja-JP");
const PAGE_DESCRIPTION =
  "過去問AIは、IPA・FP・電気・医療・福祉・不動産等の公開過去問を資格ごとに学べるサービスです。各問題に公式出典を表示し、無料の学習機能と月額プランを提供しています。";

const ABOUT_OG_URL = socialImageUrl({
  type: "home",
  title: "過去問AIについて",
  subtitle: "教育貢献プロジェクト",
  body: "資格別の過去問・復習と、無料枠・月額プランを提供。",
});

export const metadata: Metadata = {
  title: "過去問 AI プロジェクトについて",
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "過去問 AI プロジェクトについて",
    description:
      "資格別の公開過去問・独自解説・学習履歴、無料枠と月額プランを提供。出典と運営方針を公開しています。",
    url: `${SITE_BASE_URL}/about`,
    type: "website",
    siteName: "過去問AI",
    locale: "ja_JP",
    images: [{ url: ABOUT_OG_URL, width: 1200, height: 630, alt: "過去問 AI プロジェクトについて" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "過去問 AI プロジェクトについて",
    description:
      "資格別の公開過去問・独自解説・学習履歴、無料枠と月額プランを提供。出典と運営方針を公開しています。",
    images: [ABOUT_OG_URL],
  },
};

export const revalidate = 0;

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageNode(PAGE_URL, `${SITE_NAME} について`, PAGE_DESCRIPTION),
      buildOrgNode(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL },
          { "@type": "ListItem", position: 2, name: `${SITE_NAME} について`, item: PAGE_URL },
        ],
      },
    ],
  };
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-12 pt-6 sm:px-6">
      <JsonLd data={jsonLd} />
      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="inline-flex min-h-11 min-w-11 items-center py-1.5 hover:text-foreground hover:underline">
              ホーム
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {SITE_NAME} について
          </li>
        </ol>
      </nav>
      <h1 className="mb-4 text-2xl font-bold leading-snug">過去問AIについて</h1>

      <section className="mb-8 space-y-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        <p>
          過去問AIは、IPAの情報処理技術者試験に加え、FP・電気・医療・福祉・不動産等の公開過去問を、
          <strong>誰もが平等に学べる場</strong>として公開している教育貢献プロジェクトです。
        </p>
        <p>
          個別問題・原紙・保存済み履歴の閲覧と復習は<strong>無料</strong>です。
          連続演習には無料枠と月額プランがあり、学習機会を広げながら運営を継続することを目指しています。
        </p>
      </section>

      <h2 className="mb-2 text-lg font-semibold">運営について</h2>
      <section className="mb-8 space-y-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        <p>
          本プロジェクトの公開運営ハンドルは<strong>kameking-lab</strong>です。
          運営状況は<Link href="/transparency" className="underline">透明性レポート</Link>で公開しています。
        </p>
      </section>

      <h2 id="attribution" className="mb-2 scroll-mt-20 text-lg font-semibold">出典・著作権</h2>
      <section className="mb-8 space-y-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        <p>
          当サイトに掲載している問題文・選択肢・模範解答等の一次情報は、IPA が公式サイトで
          公開している過去問題 PDF を原典としています。各問の解説末尾から原典 PDF へリンクしています。
        </p>
        <p>
          本サイトはフッターおよび各問の解説内に「出典: IPA 情報処理技術者試験」を明示しています。
          試験制度については
          <a
            className="underline"
            href="https://www.ipa.go.jp/shiken/faq.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            IPA 公式サイトのよくある質問
          </a>
          もご確認ください。
        </p>
        <p>
          解説本文・AI による応答・本サイト独自の UI・タグ付けデータなどは、IPA の著作権とは独立した
          本サイト運営者の著作物です。無断転載を禁じます。
        </p>
        <p>
          FP技能検定・電気主任技術者試験・電気工事士試験・施工管理技術検定などの問題は、各試験実施団体が公表した問題を出典を明記して掲載しています。
          各問には問題PDFと公式正答へのリンクがあります。
        </p>
        <p>ホームの天気表示は、<a className="underline" href="https://www.jma.go.jp/bosai/forecast/" rel="noreferrer">気象庁ホームページの天気予報</a>を4種類に加工して作成しています。</p>
      </section>

      <h2 className="mb-2 text-lg font-semibold">AI コパイロットについて</h2>
      <section className="mb-8 space-y-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        <p>
          AI コパイロットは生成 AI で応答します。誤りを含むことがあるため、重要な点は公式資料でご確認ください。
        </p>
        <p>
          {aiAccessClaimsEnabled() ? <>{AI_ACCESS_DESCRIPTION} {AI_COUNTING_DESCRIPTION}</> : LEGACY_AI_COPY} {BROWSER_AUDIO_DESCRIPTION}
        </p>
      </section>

      <h2 className="mb-2 text-lg font-semibold">解説・コンテンツの作り方</h2>
      <section className="mb-8 space-y-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>収録問題の解説</strong>：公式問題・正答をもとに、AI の支援を用いて作成した独自解説です。</li>
          <li><strong>業種別の論述例（essays）</strong>：AI が生成した参考答案です。IPA 公式の合格答案ではありません。</li>
          <li><strong>ブログ記事</strong>：運営者が作成・編集した記事です。AI 支援を利用した記事は記事内に明示します。</li>
        </ul>
        <p>
          誤りを見つけた場合は
          <Link href="/contact?type=error" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">
            お問い合わせフォーム
          </Link>
          からお知らせください。確認して訂正します。
        </p>
      </section>

      <h2 className="mb-2 text-lg font-semibold">料金について</h2>
      <section className="mb-8 space-y-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        <p>
          過去問AI は IPA 情報処理技術者試験の学習機会を広げることを目的とした
          <strong>教育貢献プロジェクト</strong>として運営されています。
          個別問題・原紙・保存済み履歴の閲覧と復習は無料です。連続演習はログインなしでも1日{PLAN_OFFER.freeDaily}問まで無料で、日本時間0時に更新されます。履歴の同期などは無料ログインで利用できます。
        </p>
        <p>
          有料プランでは対象の演習を回数制限なく利用できます。
          {aiAccessClaimsEnabled() && <> {AI_QUOTA_COPY}</>}
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>月額（毎月更新）</strong>は、対象の方なら初回{PLAN_OFFER.trialDays}日間無料です。無料期間後は月額{monthlyPrice}円（税込）で毎月自動更新します。いつでも解約できます。</li>
          <li><strong>試験日まで</strong>は、無料体験なしで申込時に{monthlyPrice}円（税込）をお支払いいただきます。<ExamPlanSummary />試験日までに更新日を迎える場合も同額です。</li>
        </ul>
        <p>受付状況や詳しい内容は<Link href="/billing" className="underline">料金・プランの案内</Link>をご覧ください。</p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          返金・解約の条件と販売者情報の開示（ご請求があれば遅滞なく開示）は
          <Link href="/billing/terms" className="underline">月額プランの条件</Link>をご確認ください。法令上の権利は制限しません。
        </p>
      </section>

      <h2 className="mb-2 text-lg font-semibold">プライバシー</h2>
      <section className="mb-8 space-y-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        <p>
          Web 版では、無料でご利用の方に Google AdSense の広告を配信することがあります。有料会員には Web 広告を表示しません。
          広告配信に使う Cookie については<Link href="/privacy" className="underline">プライバシーポリシー</Link>をご覧ください。
        </p>
        <p>
          {HISTORY_PRIVACY_COPY}
        </p>
        <p>
          {AI_RATE_LIMIT_PRIVACY_COPY}
        </p>
        <p>
          AI コパイロット機能では、質問文・直近の会話履歴・該当問題のコンテキストなどが AI API に送信されます。
        </p>
        <p>
          アカウントの氏名・メールアドレスを問題コンテキストに自動付加しません。
          ただし、質問や会話履歴に含めた個人情報は送信されるため、氏名・メールアドレスなどは質問に入力しないでください。
        </p>
      </section>

      <h2 className="mb-2 text-lg font-semibold">関連ページ</h2>
      <section className="mb-6 grid gap-2 sm:grid-cols-2">
        {[
          ["/about#support", "応援する"],
          ["/contact", "お問い合わせ"],
          ["/transparency#metrics", "公開メトリクス"],
          ["/transparency", "運営の透明性レポート"],
          ["/operator", "運営者情報"],
        ].map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className="flex min-h-12 items-center rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 hover:border-sky-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-sky-700 dark:hover:text-zinc-50"
          >
            {label}
          </Link>
        ))}
      </section>

      <h2 id="support" className="mb-3 mt-10 scroll-mt-20 text-lg font-semibold">サイトを紹介する</h2>
      <section className="mb-8">
        <ShareButtons url={`${SITE_BASE_URL}/`} text="資格の過去問を学べる「過去問AI」" />
      </section>

      <h2 className="mb-2 text-lg font-semibold">お問い合わせ</h2>
      <section className="space-y-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        <p>
          改善要望・不具合報告・教育機関での活用に関するご相談は、
          <Link className="underline" href="/contact">
            お問い合わせフォーム
          </Link>
          からお寄せください。すべての投稿に目を通します。
        </p>
      </section>
    </main>
  );
}
