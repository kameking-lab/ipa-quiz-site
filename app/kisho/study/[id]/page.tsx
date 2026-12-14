import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { questionPageExamPool } from "@/lib/questions/question-page-data";
import { kishoPracticalSearchMetadata } from "@/lib/seo/kisho-practical";
import { questionPagePath } from "@/lib/seo/question-url";
import { notFound } from 'next/navigation';
import { KishoStudyReader } from '@/components/kisho/KishoStudyReader';
import { KISHO_STUDY_QUESTIONS } from '@/lib/kisho-study';

export function generateStaticParams() { return KISHO_STUDY_QUESTIONS.map(q => ({ id: q.raw.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  if (strictContentGateEnabled()) return {};
  const { id } = await params;
  const item = KISHO_STUDY_QUESTIONS.find(q => q.raw.id === id);
  if (!item) return {};
  if (item.raw.type !== "multiple-choice") return kishoPracticalSearchMetadata(item) ?? {};
  const published = questionPageExamPool("kisho").find(q => q.id === id && isPracticeReadyQuestion(q));
  return published ? { alternates: { canonical: questionPagePath(published) } } : {};
}

export default async function KishoStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!KISHO_STUDY_QUESTIONS.some(q => q.raw.id === id)) notFound();
  return <><nav className="p-4"><Link className="underline" href="/kisho">気象予報士の回・科目一覧へ</Link></nav><KishoStudyReader key={id} initialQuestionId={id} /></>;
}
