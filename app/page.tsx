import { SITE_DESCRIPTION as description, SITE_NAME } from "@/lib/seo/config";
import { withCanonicalSocialMetadata } from "@/lib/seo/page-metadata";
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

const domains = getHomeDirectory();
const totalQuestions = domains.reduce((sum, domain) => sum + domain.totalQuestions, 0);
const count = totalQuestions >= 10_000 ? `${Math.floor(totalQuestions / 10_000)}万問以上` : "";
const title = `${SITE_NAME}｜資格の過去問${count}を解説つきで無料で始める`;
export const metadata: Metadata = withCanonicalSocialMetadata({
  title, description,
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
});

export const revalidate = 300;

export default function HomePage() {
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
