import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { notFound } from "next/navigation";
import { ScheduleDates } from "@/components/exam/ScheduleDates";
import { isExamPublished } from "@/lib/qualifications/catalog";
import { DENKO2_2026_SKILL } from "@/lib/denko2/skill-entry";
import { DENKO2_2026_SKILL_PROBLEMS, DENKO2_SKILL_PROBLEMS } from "@/lib/denko2/skills";

export function generateMetadata(): Metadata {
  return {
    title: "第二種電気工事士 技能試験 2026年度の候補問題13問",
    description: "第二種電気工事士の2026年度の技能試験候補No.1〜13。上期の公表問題で問題図、施工条件、公式の完成例と自己点検を確認できます。",
    alternates: { canonical: "/denko2/skill" },
    robots: isExamPublished("denko2") ? undefined : { index: false, follow: false },
  };
}

function SkillProblemLinks({ problems }: { problems: readonly { id: string; number: number }[] }) {
  return <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
    {problems.map((problem) => <Link key={problem.id} href={`/denko2/skill/${problem.id}`} className="rounded-xl border border-slate-300 bg-white px-3 py-4 text-center font-semibold text-slate-950 hover:border-blue-600 hover:bg-blue-50">No.{problem.number}</Link>)}
  </div>;
}

export default function Denko2SkillIndex() {
  if (!isExamPublished("denko2")) notFound();
  const current = DENKO2_2026_SKILL;
  const dates = [...new Set(DENKO2_SKILL_PROBLEMS.map((problem) => problem.date))]
    .filter((date) => date !== current.practiceDate).sort((a, b) => b.localeCompare(a));
  return (
    <main data-native-banner-page className="mx-auto max-w-5xl px-4 py-8">
      <Link className="text-sm text-blue-700 hover:underline" href="/denko2">← 第二種電気工事士へ</Link>
      <h1 className="mt-4 text-3xl font-bold">技能試験の公表問題</h1>
      <section id={current.id} className="mt-6 scroll-mt-20 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-slate-950" aria-labelledby="candidate-problems-heading">
        <h2 id="candidate-problems-heading" className="text-xl font-bold">{current.title}</h2>
        <p className="mt-2 text-sm">下期の技能試験 <ScheduleDates start={current.date} end={current.alternateDate} alternative /></p>
        <p id={`date-${current.practiceDate}`} className="mt-2 scroll-mt-24 text-sm text-slate-700">
          候補問題は上期・下期共通。各番号で上期の問題図・施工条件・完成例・自己点検を確認できます。
        </p>
        <SkillProblemLinks problems={DENKO2_2026_SKILL_PROBLEMS} />
        <div className="mt-2 flex flex-wrap gap-x-4 text-sm text-blue-700">
          <a className="inline-flex min-h-11 items-center underline" href={current.candidatesUrl}>公式の候補問題</a>
          <a className="inline-flex min-h-11 items-center underline" href={current.scheduleUrl}>公式の試験日程</a>
        </div>
      </section>
      <h2 className="mt-10 text-xl font-bold">過去の試験日から探す</h2>
      <nav aria-label="試験日を選ぶ" className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {dates.map((date) => {
          const first = DENKO2_SKILL_PROBLEMS.find((problem) => problem.date === date)!;
          return <a key={date} href={`#date-${date}`} className="rounded-xl border border-slate-300 bg-white p-3 font-semibold text-slate-900 hover:border-blue-600 hover:bg-blue-50">
            {first.season === "first" ? "上期" : "下期"}・<ScheduleDates start={date} />
            <span className="block text-xs font-normal text-slate-600">13問題</span>
          </a>;
        })}
      </nav>
      {dates.map((date) => {
        const problems = DENKO2_SKILL_PROBLEMS.filter((problem) => problem.date === date);
        return (
          <section key={date} id={`date-${date}`} className="mt-10 scroll-mt-6">
            <h3 className="text-xl font-bold">{problems[0].season === "first" ? "上期" : "下期"}・<ScheduleDates start={date} /></h3>
            <SkillProblemLinks problems={problems} />
          </section>
        );
      })}
    </main>
  );
}
