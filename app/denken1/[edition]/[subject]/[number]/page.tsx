import { electricalQuestionMetadata } from "@/lib/electrical/paper-metadata";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { ContentPage } from "@/mobile/server/ContentPage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NativeReader } from "@/components/denken2/NativeReader";
import { denken1NativeQuestionPath, getDenken1NativePart, getDenken1NativeQuestion } from "@/lib/denken1/native";

export const dynamicParams = true;
// The subject indexes link to these originals, which are cached on first access.
export function generateStaticParams() {
  return [];
}
type Props = { params: Promise<{ edition: string; subject: string; number: string }> };
function resolve(edition: string, subject: string, number: string) {
  const year = Number(edition.slice(0, 4));
  if (edition !== `${year}-primary` || !/^q[1-7]$/.test(number)) return undefined;
  return getDenken1NativeQuestion(year, subject, Number(number.slice(1)));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { edition, subject, number } = await params;
  const q = resolve(edition, subject, number);
  return q ? electricalQuestionMetadata(
    "電験一種", `${q.year}年度 一次試験`, q, denken1NativeQuestionPath(q.year, q.subject, q.number),
  ) : { title: "問題が見つかりません", robots: { index: false } };
}
export default async function Page({ params }: Props) {
  const { edition, subject, number } = await params;
  const q = resolve(edition, subject, number);
  if (!q) notFound();
  const part = getDenken1NativePart(q.year, q.subject);
  if (!part) notFound();
  if (strictContentGateEnabled()) {
    return <ContentPage path={denken1NativeQuestionPath(q.year, q.subject, q.number)} />;
  }
  return <NativeReader question={q} readerConfig={{
    examName: "電験一種", examPath: "/denken1",
    sourceAnswerUrl: part.sourceAnswerUrl, sourceIndexUrl: part.sourceIndexUrl,
    lawReferenceDate: q.subject === "law" ? `${q.year}-04-01` : undefined,
  }} />;
}
