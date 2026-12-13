import { electricalQuestionMetadata } from "@/lib/electrical/paper-metadata";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { ContentPage } from "@/mobile/server/ContentPage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NativeReader } from "@/components/denken2/NativeReader";
import { getNativeQuestion, nativeQuestionPath } from "@/lib/denken2/native";

export const dynamicParams = true;
// The subject indexes link to these originals, which are cached on first access.
export function generateStaticParams() {
  return [];
}
type Props = { params: Promise<{ edition: string; subject: string; number: string }> };
function resolve({ edition, subject, number }: Awaited<Props["params"]>) {
  const year = Number(edition.slice(0, 4));
  if (edition !== `${year}-primary` || !/^q[1-8]$/.test(number)) return null;
  return getNativeQuestion(year, subject, Number(number.slice(1))) ?? null;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const q = resolve(await params);
  if (!q) return { title: "問題が見つかりません", robots: { index: false } };
  return electricalQuestionMetadata(
    "電験二種", `${q.year}年度 一次試験`, q, nativeQuestionPath(q.year, q.subject, q.number),
  );
}
export default async function Page({ params }: Props) {
  const q = resolve(await params);
  if (!q) notFound();
  if (strictContentGateEnabled()) {
    return <ContentPage path={nativeQuestionPath(q.year, q.subject, q.number)} />;
  }
  return <NativeReader question={q} />;
}
