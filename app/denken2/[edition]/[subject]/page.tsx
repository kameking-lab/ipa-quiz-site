import { electricalSubjectMetadata, electricalSubjectNames } from "@/lib/electrical/paper-metadata";
import { ElectricalPaperTrail } from "@/components/denken2/ElectricalPaperTrail";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { notFound } from "next/navigation";
import {
  NATIVE_QUESTIONS, getNativeSubjectQuestions, nativeQuestionPath, nativeSubjectPath,
  type NativeSubject,
} from "@/lib/denken2/native";

export const dynamicParams = false;
export const generateStaticParams = () => [...new Set(NATIVE_QUESTIONS.map(q => `${q.year}:${q.subject}`))]
  .map(key => { const [year, subject] = key.split(":"); return { edition: `${year}-primary`, subject }; });
type Props = { params: Promise<{ edition: string; subject: string }> };
function resolve(edition: string, subject: string): { year: number; subject: NativeSubject } | null {
  const year = Number(edition.slice(0, 4));
  if (edition !== `${year}-primary`) return null;
  if (subject !== "theory" && subject !== "power" && subject !== "machine" && subject !== "law") return null;
  if (!getNativeSubjectQuestions(year, subject).length) return null;
  return { year, subject };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const parsed = resolve((await params).edition, (await params).subject);
  const questions = parsed ? getNativeSubjectQuestions(parsed.year, parsed.subject) : [];
  return parsed ? electricalSubjectMetadata(
    "電験二種", `${parsed.year}年度 一次試験`, parsed.subject, questions.length, nativeSubjectPath(parsed.year, parsed.subject),
  ) : { title: "問題が見つかりません", robots: { index: false } };
}
export default async function Page({ params }: Props) {
  const parsed = resolve((await params).edition, (await params).subject);
  if (!parsed) notFound();
  const questions = getNativeSubjectQuestions(parsed.year, parsed.subject);
  const fields = questions.reduce((sum, q) => sum + (q.year === 2026 && q.subject === "machine" && q.number === 7 ? 10 : 5), 0);
  return <main data-native-banner-page className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
    <ElectricalPaperTrail exam="電験二種" examPath="/denken2" paper={`${parsed.year}年度 一次試験 ${electricalSubjectNames[parsed.subject]}`} paperPath={nativeSubjectPath(parsed.year, parsed.subject)} />
    <Link href="/denken2" className="text-primary underline">← 電験二種へ戻る</Link>
    <h1 className="mt-6 text-2xl font-bold sm:text-3xl">電験二種 {parsed.year}年度 一次試験 {electricalSubjectNames[parsed.subject]}</h1>
    <p className="mt-3 leading-8">公式問題から全{questions.length}原問・{fields}回答欄を収録しています。{parsed.subject === "theory" || parsed.subject === "machine" ? "問7と問8は選択問題で、実際の試験ではいずれか一方を解答します。" : "未収録の原問は公開範囲に含めていません。"}各問の図・数式・表は公式原本画像を併記します。</p>
    <ol className="mt-7 divide-y divide-border">{questions.map(q =>
      <li key={q.id}><Link href={nativeQuestionPath(q.year, q.subject, q.number)}
        className="block min-h-14 py-4 text-primary underline">問{q.number} {q.topic}（{q.year === 2026 && q.subject === "machine" && q.number === 7 ? "定義5欄＋単位5欄" : "5欄"}）</Link></li>)}</ol>
  </main>;
}
