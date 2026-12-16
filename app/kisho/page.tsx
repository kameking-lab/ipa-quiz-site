import { ExamQuestionLinks } from "@/components/seo/ExamQuestionLinks";
import { QuestionDiscoveryLinks } from "@/components/analytics/QuestionDiscoveryLinks";
import Link from "@/components/navigation/IntentLink";
import { ExamListeningLink } from "@/components/youtube/ExamListeningLink";
import { NextExamSchedule } from "@/components/exam/NextExamSchedule";
import { getQuestionsByExamStrict, groupByYearSeason } from "@/lib/seo/exam-meta";
import { examCoverageYears, examYearCoverageLabel } from "@/lib/seo/exam-year-coverage";
import { editionLinkLabel } from "@/lib/seo/entry-edition";
import { isKishoPracticalQuestion, kishoPracticalRoundLinks, kishoQuestionCounts, KISHO_STUDY_ROUNDS, kishoStudyPath } from "@/lib/seo/kisho-practical";

const questions = getQuestionsByExamStrict("kisho");
const editions = groupByYearSeason(questions, { includeExamDate: true });
const practicalLinks = kishoPracticalRoundLinks(questions);
const { practical } = kishoQuestionCounts(questions);
const studyEditions = KISHO_STUDY_ROUNDS.map(({ year, season, fiscalYear, examDate }) =>
  ({ exam: "kisho" as const, year, season, fiscalYear, examDate }));
const studyRoundsByEdition = new Map(KISHO_STUDY_ROUNDS.map(round => [`${round.year}-${round.season}`, round]));
const coverageYears = examCoverageYears([...questions, ...studyEditions]);
const yearCoverage = examYearCoverageLabel(coverageYears);

export const metadata = {
  title: '気象予報士の過去問・解説',
  description: `気象予報士の過去問を${coverageYears.length}年度分収録。学科は選択肢ごとの解説、実技${practical}問は解答例と見比べて復習できます。`,
  alternates: { canonical: '/kisho' },
};
const subjects = { ippan: '学科一般', senmon: '学科専門', pm1: '実技1', pm2: '実技2' } as const;

export default function KishoPage() {
  return <main data-native-banner-page className="mx-auto max-w-4xl space-y-6 p-4">
    <Link href="/qualifications" className="underline">資格一覧へ</Link>
    <h1 className="text-2xl font-bold">気象予報士の過去問・解説</h1>
    {yearCoverage && <p>{yearCoverage}</p>}
    <p>学科は選択肢ごとに解説。実技{practical}問は、解答例と見比べて復習できます。</p>
    <ExamListeningLink exam="kisho" />
    <NextExamSchedule exam="kisho" />
    <nav aria-label="学科の過去問" className="flex flex-wrap gap-x-4 text-sm">
      {KISHO_STUDY_ROUNDS.flatMap(({ round, questions }) => (["ippan", "senmon"] as const)
        .filter(session => questions.some(q => q.raw.session === session))
        .map(session => <a className="inline-flex min-h-11 items-center underline" key={`${round}-${session}`} href={`#round-${round}-${session}`}>第{round}回 {subjects[session]}</a>))}
    </nav>
    <nav aria-label="年度・回ごとの過去問" className="flex flex-wrap gap-x-4 text-sm">
      {editions.map(({ key, label, examDate }) => {
        const studyRound = studyRoundsByEdition.get(key);
        const archiveLabel = studyRound ? editionLinkLabel(`第${studyRound.round}回`, studyRound.examDate) : editionLinkLabel(label, examDate);
        return <Link key={key} href={`/kisho/${key}`} prefetch={false} className="inline-flex min-h-11 items-center text-primary underline">{archiveLabel}</Link>;
      })}
    </nav>
    <nav aria-label="実技の過去問" className="flex flex-wrap gap-x-4 text-sm">
      {practicalLinks.map(({ href, label }) => (
        <Link className="inline-flex min-h-11 items-center underline" key={href} href={href} prefetch={false}>{label}</Link>
      ))}
    </nav>
    {KISHO_STUDY_ROUNDS.map(({ round, year, season, fiscalYear, examDate, questions }) => <section key={round} id={`round-${round}`} className="scroll-mt-16 space-y-4 rounded border p-4">
      <h2 className="text-xl font-bold">{editionLinkLabel(`第${round}回（${fiscalYear}年度第${season === "first" ? 1 : 2}回）`, examDate)}</h2>
      {Object.entries(subjects).map(([session, name]) => {
        const academic = session === "ippan" || session === "senmon";
        const items = questions.filter(q => q.raw.session === session && (academic || isKishoPracticalQuestion(q)));
        if (items.length === 0) return null;
        const links = items.map(({ raw }) =>
          <Link className="inline-flex min-h-11 items-center underline" key={raw.id} href={kishoStudyPath(raw.id)}>問{raw.qNumber}</Link>);
        return <div key={session} id={`round-${round}-${session}`} className="scroll-mt-16">
          <h3 className="font-semibold">{name}</h3>
          {academic ? <>
            <Link className="my-2 inline-block underline" href={`/quiz?mode=year&exam=kisho&year=${year}&season=${season}&session=${session}&order=1&returnTo=/kisho`}>通常の学科学習を始める</Link>
            <div className="flex flex-wrap gap-3">{links}</div>
          </> : <QuestionDiscoveryLinks variant="qualification_top" className="flex flex-wrap gap-3">{links}</QuestionDiscoveryLinks>}
        </div>;
      })}
    </section>)}
    <ExamQuestionLinks exam="kisho" />
    <p>出典：一般財団法人 気象業務支援センター 気象予報士試験問題・解答例。原典の画像化・表記整理を行っています。解説は学習用で、実施団体の公式解説ではありません。</p>
  </main>;
}
