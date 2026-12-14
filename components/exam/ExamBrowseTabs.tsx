import { languageExamGuides } from "@/lib/seo/language-exam-guides";
import { LanguageExamGuide } from "./LanguageExamGuide";
import { Fragment } from "react";
import Link from "@/components/navigation/IntentLink";
import { YearProgress, YearProgressProvider } from "./YearProgress";
import { ChevronRight } from "lucide-react";
import type { ExamCode } from "@/lib/questions/types";
import { isMockExamCode } from "@/lib/mock-exam/config";
import { practiceCategoryLabel } from "@/lib/questions/practice-session";

export interface YearItem {
  key: string;
  label: string;
  count: number;
  coverage?: string;
  missingSpecialist?: boolean;
  progressGroups?: Record<string, string[]>;
}

export interface CategoryItem {
  category: string;
  count: number;
}

interface Props {
  exam: ExamCode;
  years: YearItem[];
  categories: CategoryItem[];
}

export function ExamYearLink({ exam, item: g }: { exam: ExamCode; item: YearItem }) {
  return (
    <li>
      <Link prefetch={false} href={`/${exam}/${g.key}`}
        className="study-focus study-press relative flex min-h-16 items-center justify-between gap-3 rounded-2xl bg-card px-4 pt-3 pb-4 shadow-paper hover:bg-primary-soft">
        <span className="min-w-0 font-semibold">
          {g.label}
          {g.coverage && <span className="mt-1 block text-[13px] font-normal text-muted-foreground">{g.coverage}</span>}
          {g.missingSpecialist && <span className="mt-1 block text-[13px] font-normal text-warning-soft-foreground">午前IIは未収録</span>}
        </span>
        <span className="flex shrink-0 items-center gap-2 text-[13px] text-primary">
          <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold">{g.count}問</span>
          <ChevronRight aria-hidden="true" className="size-4" />
        </span>
        {g.progressGroups && <YearProgress groups={g.progressGroups} label={g.label} count={g.count} />}
      </Link>
    </li>
  );
}

export function ExamBrowseTabs({ exam, years, categories }: Props) {
  const guide = languageExamGuides[exam];
  const YearList = years.some(year => year.progressGroups) ? YearProgressProvider : Fragment;
  return (
    <div className="space-y-4">
      <section id="years" aria-label="年度別の過去問" className="scroll-mt-20">
        {years.length === 0 ? (
          <p className="rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
            年度データがまだ登録されていません。
          </p>
        ) : (
          <YearList>
            <ul className="grid gap-3 sm:grid-cols-2">{years.slice(0, 4).map((item) => <ExamYearLink key={item.key} item={item} exam={exam} />)}</ul>
            {years.length > 4 && <details className="group mt-3 rounded-xl border border-border"><summary className="flex min-h-12 cursor-pointer items-center justify-between px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">以前の年度・回も見る（残り{years.length - 4}件）<ChevronRight aria-hidden="true" className="h-4 w-4 transition group-open:rotate-90" /></summary><ul className="grid gap-2 p-3 pt-0 sm:grid-cols-2">{years.slice(4).map((item) => <ExamYearLink key={item.key} item={item} exam={exam} />)}</ul></details>}
          </YearList>
        )}
      </section>
      {guide && categories.length > 0 ? (
        <LanguageExamGuide exam={exam} guide={guide} categories={categories} />
      ) : <details id="topics" className="scroll-mt-20 rounded-xl border border-border px-3">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">分野別の過去問</summary>
        {categories.length === 0 ? (
          <p className="rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
            上の年度一覧から、この資格の収録問題を確認できます。
          </p>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {categories.map((c) => (
              <li key={c.category}>
                <Link
                  href={`/${exam}/topic/${encodeURIComponent(c.category)}`}
                  prefetch={false}
                  className="group study-press flex min-h-16 items-center justify-between gap-3 rounded-2xl bg-card p-4 text-base shadow-paper hover:bg-primary-soft"
                >
                  <span className="min-w-0 break-words font-medium text-foreground">{practiceCategoryLabel(c.category, exam)}</span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-muted px-2 py-0.5 font-semibold">
                      {c.count}問
                    </span>
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </details>}
      {isMockExamCode(exam) && (
        <details id="mock" className="scroll-mt-20 rounded-xl border border-border px-3">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">模試</summary>
          <Link href={'/mock-exam?exam=' + exam} className="inline-flex min-h-11 items-center underline">{exam === "sg" ? "科目A 演習" : "本番想定 模試"}</Link>
        </details>
      )}
    </div>
  );
}
