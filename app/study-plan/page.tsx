import type { Metadata } from "next";
import { HomePace } from "@/components/home/pace/HomePace";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { planCatalogKeys } from "@/lib/study-plan/catalog-keys";
export const metadata: Metadata = {
  title: "学習計画を作成",
  description: "受験する資格と受験日を選び、過去問演習の学習計画を作成できます。試験までに取り組む1日あたりの問題数を確認できます。",
  alternates: { canonical: "/study-plan" },
};
export default function StudyPlanPage() {
  const domains = getHomeDirectory();
  return <main className="mx-auto w-full max-w-[640px] flex-1 px-4 py-6"><HomePace domains={domains} planExamKeys={planCatalogKeys()} createOnLoad /></main>;
}
