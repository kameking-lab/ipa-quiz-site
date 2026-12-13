import { FREE_PRACTICE_DESCRIPTION } from "@/lib/billing/practice-copy";
import { socialImageUrl } from "@/lib/seo/og-image";
import type { Metadata } from "next";
import { HISTORY_PRIVACY_COPY, AI_RATE_LIMIT_PRIVACY_COPY } from "@/lib/privacy/disclosure";
import Link from "@/components/navigation/IntentLink";
import { AMAZON_ASSOCIATE_DISCLOSURE } from "@/data/recommended-books";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { StatsCharts } from "./StatsCharts";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_BASE_URL, SITE_NAME } from "@/lib/seo/config";
import { buildWebPageNode } from "@/lib/seo/structured-data";

const TRANSPARENCY_OG_URL = socialImageUrl({
  type: "default",
  title: "運営の透明性レポート",
  subtitle: "運営方針と公開指標",
  body: "運営方針・利用指標・AI の使い方を公開。",
});

export const metadata: Metadata = {
  title: "運営の透明性レポート",
  description:
    "過去問 AI の運営方針・利用指標・AI の使い方・アフィリエイト方針を公開しています。",
  alternates: { canonical: "/transparency" },
  openGraph: {
    title: "運営の透明性レポート | 過去問AI",
    description:
      "運営方針・利用指標・AI の使い方を公開しています。",
    url: `${SITE_BASE_URL}/transparency`,
    type: "website",
    siteName: SITE_NAME,
    locale: "ja_JP",
    images: [{ url: TRANSPARENCY_OG_URL, width: 1200, height: 630, alt: "運営の透明性レポート" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "運営の透明性レポート | 過去問AI",
    description:
      "運営方針・利用指標・AI の使い方を公開しています。",
    images: [TRANSPARENCY_OG_URL],
  },
};

const EXAM_LABEL: Record<string, string> = {
  ip: "IT パスポート",
  sg: "情報セキュリティ M",
  fe: "基本情報",
  ap: "応用情報",
  st: "ストラテジスト",
  sa: "システムアーキテクト",
  pm: "プロジェクト M",
  nw: "ネットワーク",
  db: "データベース",
  es: "エンベデッド",
  sc: "情報処理安全確保",
  sm: "サービス M",
  au: "システム監査",
};

interface MonthlySeries {
  month: string;
  users: number;
  aiCalls: number;
}

async function fetchPostHogMetrics(): Promise<MonthlySeries[]> {
  const apiKey = process.env.POSTHOG_API_KEY;
  const projectId = process.env.POSTHOG_PROJECT_ID;
  const host = process.env.POSTHOG_HOST ?? "https://us.posthog.com";
  if (!apiKey || !projectId) return [];

  try {
    const url = `${host}/api/projects/${projectId}/insights/trend/?events=${encodeURIComponent(
      JSON.stringify([
        { id: "page_view", math: "dau" },
        { id: "ai_query_sent", math: "total" },
      ]),
    )}&date_from=-150d&interval=month`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${apiKey}` },
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      result?: Array<{ data?: number[]; labels?: string[] }>;
    };
    const usersSeries = data.result?.[0]?.data ?? [];
    const aiSeries = data.result?.[1]?.data ?? [];
    const labels = data.result?.[0]?.labels ?? [];
    return labels.flatMap((label, i) => Number.isFinite(usersSeries[i]) && Number.isFinite(aiSeries[i]) ? [{
      month: label,
      users: usersSeries[i]!,
      aiCalls: aiSeries[i]!,
    }] : []);
  } catch {
    return [];
  }
}

const REPORTS = [
  {
    month: "2026-10",
    highlights: [
      "収録問題の独自解説と公式資料の役割を整理",
      "任意ログインによる履歴同期とIP制限用データの保存期限を説明",
      "重複する学習記事を資格別の具体的な過去問解法へ統合",
    ],
  },
];

export const revalidate = 0;

export default async function TransparencyPage() {
  const domains = getHomeDirectory();
  const total = domains.reduce((sum, domain) => sum + domain.totalQuestions, 0);
  const qualificationCount = domains.reduce((sum, domain) => sum + domain.qualificationCount, 0);
  const byExam = Object.entries(QUESTIONS_BY_EXAM)
    .map(([code, list]) => ({
      exam: code,
      label: EXAM_LABEL[code] ?? code.toUpperCase(),
      count: list?.length ?? 0,
    }))
    .filter((e) => e.count > 0)
    .sort((a, b) => b.count - a.count);
  const monthlySeries = await fetchPostHogMetrics();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageNode(
        `${SITE_BASE_URL}/transparency`,
        "運営の透明性レポート — 過去問AI",
        "過去問 AI の運営方針・コスト・意思決定を��次で公開しています。教育貢献プロジェクトとしての透明性レポート。",
      ),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "運営の透明性レポート",
            item: `${SITE_BASE_URL}/transparency`,
          },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-8 sm:px-6">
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
            運営の透明性レポート
          </li>
        </ol>
      </nav>
      <header className="mb-6">
        <Badge variant="success">教育貢献プロジェクト</Badge>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">運営の透明性レポート</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          運営方針・利用指標・AI の使い方を公開しています。
        </p>
        <Link
          href="/stats"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition hover:bg-muted"
        >
          リアルタイム公開ダッシュボード /stats を見る →
        </Link>
      </header>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">運営方針（不変項目）</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>
              <strong>無料の学習機能と月額プランを提供する。</strong>
              受験生の経済状況に関わらず、最善の対策ツールを使えるようにします。
            </li>
            <li>
              <strong>シェア・フィードバックと月額プランで運営を支える。</strong>
              原紙と保存済みの学習履歴は無料で閲覧できます。{FREE_PRACTICE_DESCRIPTION}月額プランは税込980円です。{aiAccessClaimsEnabled() ? AI_ACCESS_DESCRIPTION : LEGACY_AI_COPY}
            </li>
            <li>
              <strong>意思決定を公開する。</strong>
              問題データの取り扱い・AI モデルの選定・運営費の使い道を本ページで月次公開します。
            </li>
            <li>
              <strong>個人情報は必要最小限に。</strong>
              {HISTORY_PRIVACY_COPY} {AI_RATE_LIMIT_PRIVACY_COPY}
            </li>
          </ul>
        </CardContent>
      </Card>

      <h2 className="mb-3 text-lg font-semibold">月次レポート</h2>
      <div className="space-y-4">
        {REPORTS.map((r) => (
          <Card key={r.month}>
            <CardHeader>
              <CardTitle className="text-base">{r.month} 月次レポート</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-zinc-900 dark:text-zinc-50">主なアップデート</p>
                <ul className="mt-1 list-disc pl-5 text-zinc-700 dark:text-zinc-300">
                  {r.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <section id="ai-policy" className="mt-10 scroll-mt-20">
        <h2 className="mb-3 text-lg font-semibold">AI 利用範囲と責任分界</h2>
        <Card>
          <CardContent className="space-y-3 pt-4 text-sm text-zinc-700 dark:text-zinc-300">
            <p>
              過去問 AI でのコンテンツ種別ごとの AI の使い方です。
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>AI コパイロット（問題解説・質問応答）</strong>：
                生成AIがリアルタイムで応答します。誤りを含むことがあります。
              </li>
              <li>
                <strong>業種別合格答案サンプル（essays）</strong>：
                AI が生成した参考答案です。IPA 公式の合格答案ではありません。
              </li>
              <li>
                <strong>ブログ記事</strong>：
                運営者が作成・編集した記事です。AI 支援を利用した場合は記事内に明示します。
              </li>
            </ul>
            <p>
              誤情報を発見された場合は{" "}
              <Link href="/contact" className="underline hover:text-foreground">
                お問い合わせフォーム
              </Link>
              よりご報告ください。確認次第、訂正または削除します。
            </p>
          </CardContent>
        </Card>
      </section>

      <section id="static-explanations" className="mt-10 scroll-mt-20">
        <h2 className="mb-3 text-lg font-semibold">収録問題の解説と訂正</h2>
        <Card>
          <CardContent className="space-y-4 pt-4 text-sm leading-relaxed">
            <p>公式問題・図版・公式正答を出典として、AIの支援を用いて学習用の独自解説を作成しています。</p>
            <p>誤りは<Link href="/contact?type=error" className="underline">訂正窓口</Link>へ問題URL・番号・相違点を添えてお知らせください。公式問題・最新の正答訂正と照らして直し、訂正した解説には更新日を付けます。</p>
          </CardContent>
        </Card>
      </section>

      <section id="metrics" className="mt-10 scroll-mt-20">
        <h2 className="mb-3 text-lg font-semibold">公開メトリクス</h2>
        <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
          収録問題数・利用状況などの運営実態を公開しています。
        </p>
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <MetricCard label="公開中の問題数" value={total.toLocaleString("ja-JP")} sub="ホーム掲載資格・区分の合計" />
          <MetricCard label="資格・区分" value={qualificationCount.toLocaleString("ja-JP")} sub="ホームと同じ公開範囲" />
          <MetricCard label="利用料" value="無料枠 / 月額980円" sub="月額は税込・毎月自動更新。詳細は /billing" />
          <MetricCard label="運営スタイル" value="kameking-lab（公開運営ハンドル）" sub="教育貢献" />
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">試験区分別の収録問題数・月次利用状況</CardTitle>
          </CardHeader>
          <CardContent>
            {monthlySeries.length > 0 ? (
              <StatsCharts byExam={byExam} monthlySeries={monthlySeries} />
            ) : (
              <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                <p>
                  リアルタイムの月次利用状況は <Link href="/stats" className="underline hover:text-foreground">公開ダッシュボード /stats</Link> で見られます。
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <section id="affiliate" className="mt-10 scroll-mt-20">
        <h2 className="mb-3 text-lg font-semibold">アフィリエイトリンクの使用箇所</h2>
        <Card>
          <CardContent className="space-y-3 pt-4 text-sm text-zinc-700 dark:text-zinc-300">
            <p>
              本サービスでは以下のページの一部にアフィリエイトリンクを使用しています。{AMAZON_ASSOCIATE_DISCLOSURE}
              すべてのアフィリエイトリンクには <code className="rounded bg-zinc-100 px-1 text-xs dark:bg-zinc-800">rel=&quot;sponsored&quot;</code> 属性を付与し、リンク近くに「PR」と明示しています。
            </p>
            <p>
              Amazonの紹介タグ付きリンクは、ITパスポートの推薦書一覧・試験トップ・2011年度秋期の午前問1に掲載しています。
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>/recommended-books/[試験区分]</strong> — 書籍カードの「Amazonで見る」「楽天で見る」ボタン（Amazon 商品リンク / 楽天 <code className="rounded bg-zinc-100 px-1 text-xs dark:bg-zinc-800">hb.afl.rakuten.co.jp</code> 経由）
              </li>
              <li>
                <strong>/[試験区分]（試験区分別トップページ）</strong> — おすすめ参考書一覧の「Amazon →」ボタン（Amazon 商品リンク）
              </li>
              <li>
                <strong>クイズ解説ページ内 InlineBookHint</strong> — 問題解説下部の参考書ヒント「Amazon で見る」リンク（Amazon 商品リンク）
              </li>
            </ul>
            <p>
              紹介する書籍の選定はアフィリエイト報酬の有無に関係なく、受験者にとっての学習効果を優先しています。
              アフィリエイト収入は教育コンテンツの維持・改善に充てています。
              詳細は{" "}
              <Link href="/privacy#8" className="underline hover:text-foreground">
                プライバシーポリシー Section 8
              </Link>
              {" "}もご覧ください。
            </p>
          </CardContent>
        </Card>
      </section>

      <p className="mt-8 text-center text-xs text-zinc-500 dark:text-zinc-400">
        運営者情報は <Link href="/operator" className="underline hover:text-zinc-700 dark:hover:text-zinc-300">/operator</Link>。
      </p>
    </main>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="text-xs text-zinc-500 dark:text-zinc-400">{label}</div>
        <div className="mt-1 text-2xl font-bold tracking-tight">{value}</div>
        {sub && <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">{sub}</div>}
      </CardContent>
    </Card>
  );
}
import { AI_ACCESS_DESCRIPTION, LEGACY_AI_COPY, aiAccessClaimsEnabled } from "@/lib/ai/quota-copy";
