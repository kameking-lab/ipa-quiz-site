import { SITE_DESCRIPTION as description } from "@/lib/seo/config";
import { withCanonicalSocialMetadata } from "@/lib/seo/page-metadata";
import type { Metadata } from "next";
import { HomePace } from "@/components/home/pace/HomePace";
import { HomeStudyRoom } from "@/components/home/pace/HomeStudyRoom";
import { QualificationDirectory } from "@/components/home/pace/QualificationDirectory";
import { planCatalogKeys } from "@/lib/study-plan/catalog-keys";
import { JsonLd } from "@/components/seo/JsonLd";
import { japanDate } from "@/lib/home/featured-exams";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { groupHomeDirectory } from "@/lib/home/grouped-directory";
import { CAFE_POSE_FILES } from "@/lib/home/study-room-cafe-mascots";
import { buildOrgNode, buildWebsiteNode } from "@/lib/seo/structured-data";
import styles from "./HomePage.module.css";
import { HomeAppPromo } from "@/components/app-store/HomeAppPromo";

const title = "資格の公開過去問と学習用解説 — 過去問AI";
export const metadata: Metadata = withCanonicalSocialMetadata({
  title, description,
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
});

export const revalidate = 300;

export default function HomePage() {
  const domains = getHomeDirectory();

  return (
    <main data-native-banner-page className={`${styles.home} p3-page p3-home study-column flex-1`}>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [buildWebsiteNode(description), buildOrgNode()] }} />
      <HomePace domains={domains} planExamKeys={planCatalogKeys()} initialDate={japanDate(new Date())} directory={
        <details id="home-qualification-directory">
          <summary className="study-focus min-h-12 cursor-pointer py-3 text-sm underline underline-offset-4 hover:text-primary">資格・区分一覧</summary>
          <div className="mt-2"><QualificationDirectory domains={groupHomeDirectory(domains)} compactMarkup /></div>
        </details>
      }>
        <HomeStudyRoom poseFiles={CAFE_POSE_FILES} />
      </HomePace>
      <HomeAppPromo className="print:hidden mt-4" />
    </main>
  );
}
