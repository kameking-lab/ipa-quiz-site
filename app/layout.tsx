import type { Metadata, Viewport } from "next";
import { PurchaseJourney } from "@/components/analytics/PurchaseJourney";
import { ActivityTracker } from "@/components/analytics/ActivityTracker";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "@/components/navigation/SiteLink";
import { SourceRelationshipFooter } from "@/components/question-provenance/SourceRelationshipFooter";
import { HomeFooterNavigation } from "@/components/HomeFooterNavigation";
import "./globals.css";
import "./p3-landscape.css";
import "./p3-weather.css";
import "./p3-events.css";
import "./p3.css";
import "./ui-motion.css";
import { examFullMonthEnabled } from "@/lib/billing/subscription/config";
import { ThemeProvider, THEME_BOOTSTRAP_SCRIPT } from "@/components/theme-provider";
import { SiteHeader } from "@/components/SiteHeader";
import { AccountNavigationProvider } from "@/components/account/AccountNavigation";
import { SyncSessionObservationProvider } from "@/lib/sync/session-observation";
import { NativeAppHost } from "@/components/NativeAppHost";
import { NativePullRefresh } from "@/components/NativePullRefresh";
import { HOME_SCENE_BOOTSTRAP_SCRIPT } from "@/lib/home/home-scene";
import { HOME_EVENT_LAYOUT_BOOTSTRAP_SCRIPT } from "@/lib/home/home-event-layout";
import { HOME_STUDY_LAYOUT_BOOTSTRAP_SCRIPT } from "@/lib/home/home-study-layout";
import { NATIVE_APP_BOOTSTRAP_SCRIPT } from "@/lib/native-app-bootstrap";
import { NativeAdPrivacy } from "@/components/ads/NativeAdPrivacy";
import { WebAutoAds } from "@/components/ads/WebAutoAds";
import { WEB_ADSENSE_CLIENT } from "@/lib/ads/web-ads";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";
import { MobileInstallProvider } from "@/components/pwa/MobileInstallProvider";
import { DeferredLayoutWidgets } from "@/components/DeferredLayoutWidgets";
import { OnboardingTour } from "@/components/onboarding/OnboardingTour";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { VercelAnalyticsWithPrivacy } from "@/components/analytics/VercelAnalyticsWithPrivacy";
import { Suspense } from "react";
import { PostHogProvider } from "@/components/PostHogProvider";
import { StudyPresence } from "@/components/StudyPresence";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { SITE_BASE_URL } from "@/lib/seo/config";
import { FeedbackAccountClaim } from "@/components/quiz/FeedbackAccountClaim";
import { appStoreItunesMetadata } from "@/lib/app-store";
import { AppStorePromo } from "@/components/app-store/AppStorePromo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  // The Japanese LCP heading uses a system font. Discover this Latin font
  // through CSS instead of competing with render-blocking styles site-wide.
  preload: false,
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const BASE_URL = SITE_BASE_URL;

const ROOT_DESCRIPTION = `IPA・FP・電気・医療・福祉・不動産等の資格の公開過去問と学習用解説。資格・実施回ごとに公式出典を確認し、無料で演習・復習を進められます。`;

export const metadata: Metadata = {
  title: {
    default: "過去問AI — 資格の過去問演習",
    template: "%s | 過去問AI",
  },
  description: ROOT_DESCRIPTION,
  applicationName: "過去問AI",
  metadataBase: new URL(BASE_URL),
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    capable: true,
    title: "過去問AI",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/favicon.png?v=appicon-20261107", type: "image/png", sizes: "64x64" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "過去問AI — 資格の過去問演習",
    description: ROOT_DESCRIPTION,
    type: "website",
    locale: "ja_JP",
    siteName: "過去問AI",
    url: BASE_URL,
    images: [
      {
        url: `${BASE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "過去問AI — 資格の過去問演習",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "過去問AI — 資格の過去問演習",
    description: ROOT_DESCRIPTION,
    images: [`${BASE_URL}/opengraph-image`],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: {
      "msvalidate.01": process.env.BING_SITE_VERIFICATION ?? "",
    },
  },
  other: {
    "google-adsense-account": WEB_ADSENSE_CLIENT,
  },
  // Safari の Smart App Banner（WKWebView 内では表示されない）。
  itunes: appStoreItunesMetadata(),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4eee2" },
    { media: "(prefers-color-scheme: dark)", color: "#1e211b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} p3-web`}
      data-exam-end-legacy={examFullMonthEnabled() ? undefined : ""}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: HOME_SCENE_BOOTSTRAP_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: HOME_EVENT_LAYOUT_BOOTSTRAP_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: HOME_STUDY_LAYOUT_BOOTSTRAP_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: NATIVE_APP_BOOTSTRAP_SCRIPT }} />
        <link rel="dns-prefetch" href="https://us.i.posthog.com" />
        <link rel="preconnect" href="https://us.i.posthog.com" />
      </head>
      <body className="min-h-[100dvh] antialiased">
        {process.env.FEEDBACK_UNLOCK_ENABLED === "true" && <FeedbackAccountClaim />}
        <ThemeProvider>
          <MobileInstallProvider>
          <SyncSessionObservationProvider>
          <WebAutoAds />
          <StudyPresence />
          <PurchaseJourney />
          <ActivityTracker />
          {/* Skip link first in the DOM so a single Tab reaches it before any
              header/widget (WCAG 2.4.1 Bypass Blocks). Targets #main-content. */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
          >
            メインコンテンツへスキップ
          </a>
          <Suspense fallback={null}>
            <PostHogProvider />
          </Suspense>
          <ServiceWorkerRegistration />
          <div className="print:hidden">
            <DeferredLayoutWidgets />
            <OnboardingTour />
          </div>
          <VercelAnalyticsWithPrivacy />
          <AccountNavigationProvider>
          <div className="flex min-h-[100dvh] flex-col overflow-x-clip">
            <EmergencyBanner />
            <div className="print:hidden">
              <NativeAppHost />
              <Suspense fallback={null}><NativePullRefresh /></Suspense>
              <SiteHeader />
            </div>
            <div
              id="main-content"
              tabIndex={-1}
              className="mobile-bottom-nav-reserve flex flex-1 flex-col overflow-x-clip outline-none"
            >
              {children}
            </div>
            <footer className="site-footer mobile-bottom-nav-footer-reserve mt-auto border-t border-border bg-background/60 px-4 pt-8 text-xs text-muted-foreground">
              <div className="mx-auto max-w-5xl">
                <HomeFooterNavigation>
                <div className="native-app-hidden print:hidden grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
                  <nav aria-labelledby="footer-nav-exams">
                    <h3 id="footer-nav-exams" className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-foreground">
                      IPAの試験
                    </h3>
                    <ul className="space-y-0">
                      <li><Link prefetch={false} href="/ip" className="block py-2.5 hover:text-foreground">IP ITパスポート</Link></li>
                      <li><Link prefetch={false} href="/sg" className="block py-2.5 hover:text-foreground">SG 情報セキュリティ</Link></li>
                      <li><Link prefetch={false} href="/fe" className="block py-2.5 hover:text-foreground">FE 基本情報</Link></li>
                      <li><Link prefetch={false} href="/ap" className="block py-2.5 hover:text-foreground">AP 応用情報</Link></li>
                      <li><Link prefetch={false} href="/nw" className="block py-2.5 hover:text-foreground">NW ネットワーク</Link></li>
                      <li><Link prefetch={false} href="/sc" className="block py-2.5 hover:text-foreground">SC セキュリティ</Link></li>
                      <li><Link prefetch={false} href="/db" className="block py-2.5 hover:text-foreground">DB データベース</Link></li>
                      <li><Link prefetch={false} href="/ipa" className="block py-2.5 font-medium hover:text-foreground">IPAの全試験 →</Link></li>
                    </ul>
                  </nav>
                  <nav aria-labelledby="footer-nav-safety">
                    <h3 id="footer-nav-safety" className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-foreground">安全衛生の試験</h3>
                    <ul className="space-y-0">
                      <li><Link prefetch={false} href="/e-learning/exams#licenses" className="block py-2.5 hover:text-foreground">免許試験</Link></li>
                      <li><Link prefetch={false} href="/e-learning/exams#measurement" className="block py-2.5 hover:text-foreground">作業環境測定士</Link></li>
                      <li><Link prefetch={false} href="/e-learning/exams#safety-consultant" className="block py-2.5 hover:text-foreground">労働安全コンサルタント</Link></li>
                      <li><Link prefetch={false} href="/e-learning/exams#health-consultant" className="block py-2.5 hover:text-foreground">労働衛生コンサルタント</Link></li>
                      <li><Link prefetch={false} href="/e-learning/search" className="block py-2.5 hover:text-foreground">安全衛生の問題検索</Link></li>
                      <li><Link prefetch={false} href="/e-learning/progress" className="block py-2.5 hover:text-foreground">安全衛生の進捗・復習</Link></li>
                    </ul>
                  </nav>
                  <nav aria-labelledby="footer-nav-service">
                    <h3 id="footer-nav-service" className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-foreground">
                      サービス
                    </h3>
                    <ul className="space-y-0">
                      <li><Link prefetch={false} href="/essay" className="block py-2.5 hover:text-foreground">IPA 論文対策</Link></li>
                      <li><Link prefetch={false} href="/challenge" className="block py-2.5 hover:text-foreground">IPA デイリーチャレンジ</Link></li>
                      <li><Link prefetch={false} href="/mock-exam" className="block py-2.5 hover:text-foreground">IPA 模試モード</Link></li>
                      <li><Link href="/account/dashboard#mock-scores" prefetch={false} className="block py-2.5 hover:text-foreground">模試記録</Link></li>
                      <li><Link prefetch={false} href="/faq" className="block py-2.5 hover:text-foreground">FAQ</Link></li>
                      <li><Link prefetch={false} href="/why-kakomon-ai" className="block py-2.5 hover:text-foreground">過去問AIを選ぶ理由</Link></li>
                      <li><Link prefetch={false} href="/features" className="block py-2.5 hover:text-foreground">機能特集</Link></li>
                      <li><Link prefetch={false} href="/glossary" className="block py-2.5 hover:text-foreground">用語集</Link></li>
                      <li><Link prefetch={false} href="/keywords" className="block py-2.5 hover:text-foreground">学習トピック</Link></li>
                      <li><Link prefetch={false} href="/recommended-books" className="block py-2.5 hover:text-foreground">おすすめ問題集・参考書</Link></li>
                      <li><Link prefetch={false} href="/blog" className="block py-2.5 hover:text-foreground">ブログ</Link></li>
                      <li><Link prefetch={false} href="/sitemap" className="block py-2.5 hover:text-foreground">サイトマップ</Link></li>
                    </ul>
                  </nav>
                  <nav aria-labelledby="footer-nav-project">
                    <h3 id="footer-nav-project" className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-foreground">
                      プロジェクト
                    </h3>
                    <ul className="space-y-0">
                      <li><Link prefetch={false} href="/about" className="block py-2.5 hover:text-foreground">プロジェクトについて</Link></li>
                      <li><Link prefetch={false} href="/stats" className="block py-2.5 hover:text-foreground">公開ダッシュボード</Link></li>
                      <li><Link prefetch={false} href="/transparency" className="block py-2.5 hover:text-foreground">透明性レポート</Link></li>
                      <li><Link prefetch={false} href="/license" className="block py-2.5 hover:text-foreground">コンテンツ方針</Link></li>
                      <li><Link prefetch={false} href="/operator" className="block py-2.5 hover:text-foreground">運営者情報</Link></li>
                      <li><Link prefetch={false} href="/updates" className="block py-2.5 hover:text-foreground">更新履歴</Link></li>
                    </ul>
                  </nav>
                  <nav aria-labelledby="footer-nav-community">
                    <h3 id="footer-nav-community" className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-foreground">
                      コミュニティ
                    </h3>
                    <ul className="space-y-0">
                      <li><a href="https://tsugino-shikaku.jp/?utm_source=kakomon_ai&utm_medium=referral&utm_campaign=learning_network" target="_blank" rel="noopener noreferrer" className="block py-2.5 hover:text-foreground">日程・締切を探す・次の資格</a></li>

                      <li><Link prefetch={false} href="/contact" className="block py-2.5 hover:text-foreground">フィードバック</Link></li>
                      <li><Link prefetch={false} href="/community-guidelines" className="block py-2.5 hover:text-foreground">コミュニティガイドライン</Link></li>
                    </ul>
                  </nav>
                  <nav aria-labelledby="footer-nav-legal">
                    <h3 id="footer-nav-legal" className="mb-2.5 text-[11px] font-semibold uppercase tracking-wide text-foreground">
                      法的情報
                    </h3>
                    <ul className="space-y-0">
                      <li><Link prefetch={false} href="/terms" className="block py-2.5 hover:text-foreground">利用規約</Link></li>
                      <li><Link prefetch={false} href="/privacy" className="block py-2.5 hover:text-foreground">プライバシーポリシー</Link></li>
                      <li><NativeAdPrivacy /></li>
                      <li><Link prefetch={false} href="/operator" className="block py-2.5 hover:text-foreground">運営者情報・特商法</Link></li>
                      <li><Link prefetch={false} href="/about#attribution" className="block py-2.5 hover:text-foreground">公式問題の著作権・出典</Link></li>
                    </ul>
                  </nav>
                </div>

                </HomeFooterNavigation>

                <AppStorePromo className="print:hidden mt-4 flex justify-center" hideOnHome />
                <SourceRelationshipFooter />
              </div>
            </footer>
          </div>
          <MobileBottomNav />
          </AccountNavigationProvider>
          </SyncSessionObservationProvider>
          </MobileInstallProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
