import { questionFormatCopy } from "@/lib/questions/format-copy";
import styles from "./finder.module.css";
import { CHUSHO_SECONDARY_ORIGINAL_COUNT } from "@/lib/chusho-secondary/data";
import { HomeQualificationFinder } from "@/components/home/landing/HomeQualificationFinder";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { isPriorityQualification, prioritizeQualifications } from "@/lib/home/qualification-priority";
import type { Metadata } from "next";
import Link from "@/components/navigation/SiteLink";
import { ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { kishoQuestionCounts } from "@/lib/seo/kisho-practical";
import { fp2May2026CoverageLabel } from "@/data/questions/fp2";
import { FP2_PRACTICAL_EDITIONS, getPracticalEdition } from "@/lib/fp2/practical";
import { FP3_PRACTICAL_EDITIONS, getPracticalEdition as getFp3PracticalEdition } from "@/lib/fp3/practical";
import { QUALIFICATION_CATALOG } from "@/lib/qualifications/catalog";
import { getPublishedQualificationGroups } from "@/lib/qualifications/published-groups";
import { groupQualifications, qualificationGroupLabel, qualificationGroupPath } from "@/lib/qualifications/groups";
import { NATIVE_QUESTIONS } from "@/lib/denken2/native";
import { DENKEN1_PUBLISHED_ORIGINAL_COUNT } from "@/lib/denken1/native";

export const metadata: Metadata = {
  title: "FP・電気・施工管理・不動産・福祉などの公式公開過去問",
  description: "公開中の資格について、年度・科目別に公式資料を参照し、正答や独自解答例と学習用解説を使って演習できます。資格ごとの収録数は一覧で確認できます。",
  alternates: { canonical: "/qualifications" },
};

const published = QUALIFICATION_CATALOG.filter((item) => item.status === "live");
const coverageRows = groupQualifications(prioritizeQualifications(published, item => item.examCode ?? item.slug), item => item.examCode ?? item.slug);
const questionCounts: Record<string, number> = Object.fromEntries(
  published.map((item) => [item.slug, item.slug === "chusho-secondary" ? CHUSHO_SECONDARY_ORIGINAL_COUNT : item.examCode ? getQuestionsByExamStrict(item.examCode).length : 0]),
);
const fp2PracticalCount = FP2_PRACTICAL_EDITIONS.reduce(
  (sum, edition) => sum + (getPracticalEdition(edition)?.questions.length ?? 0), 0,
);
const fp3PracticalCount = FP3_PRACTICAL_EDITIONS.reduce(
  (sum, edition) => sum + (getFp3PracticalEdition(edition)?.questions.length ?? 0), 0,
);
const kisho = kishoQuestionCounts(getQuestionsByExamStrict("kisho"));

export default function QualificationsPage() {
  const groups = new Map(getPublishedQualificationGroups().map(({ group, children }) => [group.slug, children.length]));
  return (
    <main data-native-banner-page className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">その他資格の過去問</h1>
      </header>

      <div className={styles.finder}>
      <HomeQualificationFinder domains={getHomeDirectory()} directoryHref="#qualification-coverage" showDirectoryLink={false} />
      </div>
      <details id="qualification-coverage" className="group mt-6 rounded-2xl border border-border bg-card p-4">
        <summary className="scroll-mt-20 min-h-11 cursor-pointer py-3 text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">資格ごとの収録範囲・公式資料を見る</summary>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {coverageRows.map(row => {
          if ("group" in row) {
            const { group } = row;
            const count = groups.get(group.slug);
            return count ? <Link key={group.slug} href={qualificationGroupPath(group.slug)} prefetch={false} className="flex min-h-11 items-center rounded-2xl border border-border bg-card p-5 font-bold shadow-sm hover:bg-muted">
              {qualificationGroupLabel(group, count)}
            </Link> : null;
          }
          const { item } = row;
          return (
          <article key={item.slug} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold">{item.examCode && questionCounts[item.slug] > 0 && isPriorityQualification(item.examCode)
                ? <Link href={`/${item.examCode}`} prefetch={false} className="hover:underline">{item.shortName}</Link>
                : item.shortName}</h2>
              <Badge variant="outline">{item.slug === "kisho" ? `学科${kisho.academic}問・実技${kisho.practical}問` : item.slug === "fp2" ? `学科 ${questionCounts.fp2}問・実技 ${fp2PracticalCount}問` : item.slug === "fp3" ? `学科 ${questionCounts.fp3}問・実技 ${fp3PracticalCount}問` : item.slug === "denken2" ? `収録 ${questionCounts.denken2 / 5 + NATIVE_QUESTIONS.length}原問` : item.slug === "denken1" ? `収録 ${DENKEN1_PUBLISHED_ORIGINAL_COUNT}原問` : `収録 ${questionCounts[item.slug]}問`}</Badge>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{item.fullName}。{questionFormatCopy(item.reuseSummary)}</p>
            {item.slug === "fp2" && <><p className="text-sm text-muted-foreground">2024・2025年の学科240問と2026年5月公表の学科{fp2May2026CoverageLabel()}、実技は2024～2026年の{FP2_PRACTICAL_EDITIONS.length}セット{fp2PracticalCount}問を収録。</p></>}
            {item.slug === "fp3" && <p className="mb-4 text-sm text-muted-foreground">2024～2026年の学科180問・実技60問を収録。各年の公式問題と正答を確認できます。</p>}
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
              <a href={item.officialQuestionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4">
                {item.slug === "chusho-secondary" ? "公式問題" : "公式問題・正答"}<ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>
          );
        })}
        </div>
      </details>

      <p className="mt-8 rounded-xl border border-border bg-muted/30 p-4 text-xs leading-relaxed text-muted-foreground">
        解説は学習支援用に作成したもので、試験実施機関による公式解説ではありません。各問題画面から出典団体の公式資料を確認できます。中小企業診断士二次の解答例は当サイトの独自作成です。
      </p>
    </main>
  );
}
