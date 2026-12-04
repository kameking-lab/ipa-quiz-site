import type { Metadata } from "next";
import { HomePace } from "@/components/home/pace/HomePace";
import { HomeStudyRoom } from "@/components/home/pace/HomeStudyRoom";
import { planCatalogKeys } from "@/lib/study-plan/catalog-keys";
import { JsonLd } from "@/components/seo/JsonLd";
import { japanDate } from "@/lib/home/featured-exams";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { CAFE_POSE_FILES } from "@/lib/home/study-room-cafe-mascots";
import { buildOrgNode, buildWebsiteNode } from "@/lib/seo/structured-data";
import styles from "./HomePage.module.css";
import { HomeAppPromo } from "@/components/app-store/HomeAppPromo";

const title = "資格の公開過去問と学習用解説 — 過去問AI";
const description = "IPA・FP・電気・医療・福祉・不動産・安全衛生等の資格の公開過去問を無料で学習。資格と実施回から問題を選び、公式出典・正答と学習用解説を確認して演習・復習を進められます。";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { title, description, url: "/" },
  twitter: { title, description },
};

export const revalidate = 300;

export default function HomePage() {
  const domains = getHomeDirectory();

  return (
    <main data-native-banner-page className={`${styles.home} p3-page p3-home study-column flex-1`}>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [buildWebsiteNode(description), buildOrgNode()] }} />
      <HomePace domains={domains} planExamKeys={planCatalogKeys()} initialDate={japanDate(new Date())} showDirectory>
        <HomeStudyRoom poseFiles={CAFE_POSE_FILES} />
      </HomePace>
      <HomeAppPromo className="print:hidden mt-4" />
    </main>
  );
}
