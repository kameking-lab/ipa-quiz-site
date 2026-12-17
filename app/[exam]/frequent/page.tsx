import type { Metadata } from "next";
import Link from "@/components/navigation/SiteLink";
import { notFound } from "next/navigation";
import { FrequencyRankingList } from "@/components/frequency/FrequencyRankingList";
import { Button } from "@/components/ui/button";
import { frequencyRankingPath, frequentPracticePath } from "@/lib/frequency/config";
import { frequencyRankingExams, getFrequencyRanking } from "@/lib/frequency/ranking";
import { getPublishedFrequency } from "@/lib/frequency/data";
import { getOrdinaryFrequencyMode } from "@/lib/frequency/pool";
import type { ExamCode } from "@/lib/questions/types";
import { entryExamName } from "@/lib/seo/exam-entry-copy";

export const dynamic = "force-static";
export const dynamicParams = false;

type Props = { params: Promise<{ exam: string }> };

export function generateStaticParams() {
  return frequencyRankingExams().map(exam => ({ exam }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam } = await params;
  const rows = getFrequencyRanking(exam);
  const source = getPublishedFrequency(exam);
  if (!rows.length || !source) notFound();
  const name = entryExamName(exam as ExamCode);
  const { y, s } = source.data;
  const firstYear = Math.min(...s.map(([year]) => year).filter(year => year >= y - 4 && year <= y));
  return {
    title: `${name}の頻出論点・問題ランキング`,
    description: `${name}の${firstYear}〜${y}年度の過去問から、くり返し出題された${rows.length}論点を掲載。出題回数と代表問題を確認できます。`,
    alternates: { canonical: frequencyRankingPath(exam) },
  };
}

export default async function FrequencyRankingPage({ params }: Props) {
  const { exam } = await params;
  const rows = getFrequencyRanking(exam);
  if (!rows.length) notFound();
  const name = entryExamName(exam as ExamCode);
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 sm:px-6">
      <nav aria-label="パンくずリスト" className="text-sm">
        <Link href={`/${exam}`} className="study-focus text-primary underline underline-offset-4">{name}</Link>
      </nav>
      <header className="space-y-3">
        <h1 className="study-title text-balance">{name}の頻出論点・問題ランキング</h1>
        {getOrdinaryFrequencyMode(exam as ExamCode) && <Button asChild variant="gradient" size="lg">
          <Link href={frequentPracticePath(exam)} prefetch={false}>頻出順に解く</Link>
        </Button>}
      </header>
      <section aria-label="頻出論点"><FrequencyRankingList exam={exam} rows={rows} /></section>
    </main>
  );
}
