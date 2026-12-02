import { withCanonicalSocialMetadata } from "@/lib/seo/page-metadata";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { ContentPage } from "@/mobile/server/ContentPage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PUBLISHED_SENTAKU, getSentakuQuestion, sentakuPath } from "@/lib/sharoushi/sentaku";
import { SentakuReader } from "../../_components/reader";
export const dynamicParams=false;
export const generateStaticParams=()=>PUBLISHED_SENTAKU.map(q=>({edition:String(q.year),number:String(q.questionNumber)}));
type Props={params:Promise<{edition:string;number:string}>};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { edition, number } = await params;
  const q = getSentakuQuestion(edition, number);
  if (!q) return { title: "問題が見つかりません", robots: { index: false } };
  return withCanonicalSocialMetadata({
    title: `社労士 第${q.examRound}回 選択式 問${q.questionNumber} ${q.subject}`,
    description: `${q.year}年度の社会保険労務士試験・選択式問${q.questionNumber}（${q.subject}）。原問の5空欄と語群、公式正答・独自解説を確認できます。法令基準日${q.lawAsOf}。`,
    alternates: { canonical: sentakuPath(q.year, q.questionNumber) },
  });
}
export default async function Page({params}:Props){
  if (strictContentGateEnabled()) { const gatedParams=await params; return <ContentPage path={`/sharoushi/sentaku/${gatedParams.edition}/${gatedParams.number}`}/>; }
const {edition,number}=await params;const q=getSentakuQuestion(edition,number);if(!q)notFound();return <SentakuReader question={q}/>;}
