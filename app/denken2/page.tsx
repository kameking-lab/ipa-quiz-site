import { ExamQuestionLinks } from "@/components/seo/ExamQuestionLinks";
import { NextExamSchedule } from "@/components/exam/NextExamSchedule";
import { ExamListeningLink } from "@/components/youtube/ExamListeningLink";
import { withCanonicalSocialMetadata } from "@/lib/seo/page-metadata";
import { TsuginoWelcome } from "@/components/analytics/TsuginoWelcome";
import { referralPracticeHref } from "@/lib/questions/referral-practice";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { ArrowRight, BookOpenCheck } from "lucide-react";
import { SECONDARY_QUESTIONS, SECONDARY_YEARS } from "@/lib/denken2/secondary";
import { DENKEN2_QUESTIONS } from "@/data/questions/denken2";
import { ExamYearArchiveLinks } from "@/components/seo/ExamYearArchiveLinks";
import type { Session } from "@/lib/questions/types";
import { NATIVE_QUESTIONS, getNativeEdition, getNativeSubjectQuestions, nativeSubjectPath } from "@/lib/denken2/native";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { examCoverageYears, examYearCoverageLabel } from "@/lib/seo/exam-year-coverage";

const years = examCoverageYears(
  DENKEN2_QUESTIONS.filter(isPracticeReadyQuestion),
  [...NATIVE_QUESTIONS, ...SECONDARY_QUESTIONS].map(q => q.year),
);

const searchMetadata = {
  title: "電験二種（第二種電気主任技術者）過去問｜一次・二次の問題と解説",
  description: `電験二種の過去問を${years.length}年度分収録。一次は理論・電力・機械・法規の正答と解説、二次は${SECONDARY_QUESTIONS.length}原問の公式標準解答と記述の解説を掲載しています。問題の図や数式も確認できます。`,
};
const socialMetadata = withCanonicalSocialMetadata({
  ...searchMetadata,
  alternates: { canonical: "/denken2" },
});

export const metadata: Metadata = { ...socialMetadata, title: { absolute: searchMetadata.title } };

const YEAR = 2026;
const SEASON = "primary";
const RETURN_TO = "/denken2";
const OTHER_NATIVE_YEARS = [...new Set(NATIVE_QUESTIONS.filter(q => q.year !== 2025 && q.year !== YEAR).map(q => q.year))]
  .sort((a, b) => b - a);
const NATIVE_SUBJECT_NAMES = { theory: "理論", power: "電力", machine: "機械", law: "法規" } as const;

const SUBJECTS: { session: Session; name: string; description: string }[] = [
  { session: "denryoku", name: "電力", description: "発電・変電・送配電・電力系統" },
  { session: "houki", name: "法規", description: "電気事業法・電気設備技術基準・系統運用" },
];

export default function Denken2Page() {
  const launchQuestions = DENKEN2_QUESTIONS.filter(q => q.year === YEAR && q.season === SEASON);
  const examDate = launchQuestions[0]?.examDate;
  const total = launchQuestions.length;
  const native2026 = getNativeEdition(2026);
  const native2025 = getNativeEdition(2025);
  const native2025Total = NATIVE_QUESTIONS.filter(q => q.year === 2025).length;
  const native2025TheoryAndMachine = native2025?.questions.length ?? 0;
  const native2025PowerAndLaw = native2025Total - native2025TheoryAndMachine;
  const originalCount2026 = total / 5 + (native2026?.questions.length ?? 0);
  return (
    <main data-native-banner-page className="mx-auto max-w-5xl px-4 pb-20 pt-8 sm:pt-12">
      <TsuginoWelcome href={referralPracticeHref(launchQuestions, "/denken2")} qualification="電験二種" />
      <div className="mb-6">
        <Link href="/qualifications" className="text-sm font-medium text-primary hover:underline">← 資格一覧へ戻る</Link>
      </div>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">電験二種 一次・二次試験の過去問</h1>
      <p className="mt-2 font-medium">{examYearCoverageLabel(years)}</p>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        令和8年度（{examDate ? examDate.replaceAll("-", "/") : "2026/08/30"}実施）の一次試験から、電力・法規の14原問・70空欄と、理論・機械の16原問・85回答欄を収録しています。計{originalCount2026}原問です。
        電力・法規は空欄ごとの演習、理論・機械は原問単位の演習で、公式問題の図・数式・正答を確認できます。
      </p>

      <ExamListeningLink exam="denken2" />
      <section aria-labelledby="denken2-subjects" className="mt-8">
        <h2 id="denken2-subjects" className="text-xl font-bold">令和8年度 一次試験の科目を選ぶ</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {SUBJECTS.map(({ session, name, description }) => {
            const count = launchQuestions.filter(q => q.session === session).length;
            const href = `/quiz?${new URLSearchParams({ mode: "year", exam: "denken2", year: String(YEAR), season: SEASON, session, order: "1", returnTo: RETURN_TO }).toString()}`;
            return (
              <Link key={session} href={href} className="group flex min-h-36 items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40">
                <div>
                  <span className="inline-flex items-center gap-2 text-xl font-bold"><BookOpenCheck className="h-5 w-5 text-primary" aria-hidden="true" />{name}</span>
                  <p className="mt-2 text-sm text-muted-foreground">{description}</p>
                  <p className="mt-2 text-sm font-semibold text-primary">令和8年度・{count}空欄（7問）</p>
                  <span className="mt-2 inline-block text-sm font-bold text-primary">{name}を解く</span>
                </div>
                <ArrowRight className="h-6 w-6 shrink-0 text-primary transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>
      <section aria-labelledby="denken2-native-subjects" className="mt-9">
        <h2 id="denken2-native-subjects" className="text-xl font-bold">令和8年度 理論・機械の原問を解く</h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">各科目8原問。5欄ずつ、機械問7は定義5欄と単位5欄を原本の3表とともに掲載しています。</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(["theory", "machine"] as const).map(subject => {
            const questions = getNativeSubjectQuestions(2026, subject);
            const name = subject === "theory" ? "理論" : "機械";
            const fields = subject === "theory" ? 40 : 45;
            return <Link key={subject} href={nativeSubjectPath(2026, subject)}
              className="flex min-h-32 items-center justify-between rounded-2xl border border-border bg-card p-5 shadow-sm hover:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40">
              <span><span className="block text-xl font-bold">{name}</span><span className="mt-2 block text-sm text-muted-foreground">{questions.length}原問・{fields}回答欄</span></span>
              <ArrowRight className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            </Link>;
          })}
        </div>
      </section>
      <section aria-labelledby="denken2-secondary" className="mt-8 rounded-2xl border border-primary/30 bg-card p-5 sm:p-6">
        <h2 id="denken2-secondary" className="text-xl font-bold">二次試験 {SECONDARY_YEARS.join("・")}年度</h2>
        <p className="mt-3 leading-7 text-muted-foreground">電力・管理各6問、機械・制御各4問、計{SECONDARY_QUESTIONS.length}原問。図・波形を含む公式標準解答と全小問の解説を読み、記述式の解答を練習できます。</p>
        <Link href="/denken2/secondary" className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40">二次試験の全{SECONDARY_QUESTIONS.length}問を見る<ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
      </section>

      <NextExamSchedule exam="denken2" />
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        2025年度は理論・機械の{native2025TheoryAndMachine}原問、電力・法規の{native2025PowerAndLaw}原問を収録しています。問7と問8が選択問題の科目は、両原問を掲載していますが、本試験では一方だけ解答します。
      </p>
      <section aria-labelledby="denken2-native-2025" className="mt-9">
        <h2 id="denken2-native-2025" className="text-xl font-bold">2025年度 理論・機械の原問を解く</h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">各科目8原問・40回答欄。機械問8は空欄ごとに別の5肢解答群を使います。</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(["theory", "machine"] as const).map(subject => {
            const questions = getNativeSubjectQuestions(2025, subject);
            const name = subject === "theory" ? "理論" : "機械";
            return <Link key={subject} href={nativeSubjectPath(2025, subject)}
              className="flex min-h-32 items-center justify-between rounded-2xl border border-border bg-card p-5 shadow-sm hover:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40">
              <span><span className="block text-xl font-bold">{name}</span><span className="mt-2 block text-sm text-muted-foreground">{questions.length}原問・40回答欄</span></span>
              <ArrowRight className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            </Link>;
          })}
        </div>
      </section>
      <section aria-labelledby="denken2-native-2025-power-law" className="mt-9">
        <h2 id="denken2-native-2025-power-law" className="text-xl font-bold">2025年度 電力・法規の原問を解く</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(["power", "law"] as const).map(subject => {
            const questions = getNativeSubjectQuestions(2025, subject);
            const name = subject === "power" ? "電力" : "法規";
            return <Link key={subject} href={nativeSubjectPath(2025, subject)}
              className="flex min-h-32 items-center justify-between rounded-2xl border border-border bg-card p-5 shadow-sm hover:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40">
              <span><span className="block text-xl font-bold">{name}</span><span className="mt-2 block text-sm text-muted-foreground">{questions.length}原問・{questions.length * 5}回答欄</span></span>
              <ArrowRight className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            </Link>;
          })}
        </div>
      </section>
      <section aria-labelledby="denken2-native-history" className="mt-9">
        <h2 id="denken2-native-history" className="text-xl font-bold">一次試験の原問を年度・科目から選ぶ</h2>
        <ul className="mt-4 space-y-3">
          {OTHER_NATIVE_YEARS.map(year => (
            <li key={year} className="flex flex-wrap items-center gap-x-4">
              <span className="font-bold">{year}年度</span>
              {(Object.keys(NATIVE_SUBJECT_NAMES) as Array<keyof typeof NATIVE_SUBJECT_NAMES>).map(subject => {
                const count = getNativeSubjectQuestions(year, subject).length;
                return count > 0 ? (
                  <Link key={subject} href={nativeSubjectPath(year, subject)} className="inline-flex min-h-11 items-center text-primary underline">
                    {NATIVE_SUBJECT_NAMES[subject]}（{count}原問）
                  </Link>
                ) : null;
              })}
            </li>
          ))}
        </ul>
      </section>
      <ExamQuestionLinks exam="denken2" />
      <ExamYearArchiveLinks exam="denken2" />
      <p className="mt-7 text-sm leading-relaxed text-muted-foreground">
        問題・正答の出典：一般財団法人 電気技術者試験センター「第二種電気主任技術者試験」。
      </p>
    </main>
  );
}
