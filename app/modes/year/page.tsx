import { getIpPracticeQuestions, ipEditionLabel, IpYearPractice } from "@/components/exam/IpYearPractice";
import { PracticeLink, PracticeList } from "../PracticeList";
import Link from "@/components/navigation/IntentLink";
import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import type { Metadata } from "next";
import { ALL_QUESTIONS } from "@/data/questions";
import { examLabel, formatYearSeason } from "@/lib/utils";
import type { ExamCode, Season, Session } from "@/lib/questions/types";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { questionPracticeSessionLabel } from "@/lib/questions/practice-session";
import { countByExam, examMetaDescription, getQuestionsByExamStrict, groupByYearSeason } from "@/lib/seo/exam-meta";
import { editionLinkLabel } from "@/lib/seo/entry-edition";
import { kishoPracticalRoundLinks } from "@/lib/seo/kisho-practical";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { allowsAnnualQuiz, requiresAnnualQuiz } from "@/lib/questions/annual-quiz";
import { answerInputIssue } from "@/lib/questions/answer-input";

const DEFAULT_EXAM: ExamCode = "ap";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}): Promise<Metadata> {
  const { exam } = await searchParams;
  const code: ExamCode = isExamCode(exam) ? exam : DEFAULT_EXAM;
  const count = countByExam(code);
  const title = `${examLabel(code)} 年度別出題`;
  const description = examMetaDescription(code, count, "year");
  const canonical =
    code === DEFAULT_EXAM ? "/modes/year" : `/modes/year?exam=${code}`;
  return {
    title,
    description,
    alternates: { canonical },
  };
}

const VALID_EXAMS = ALL_QUIZ_EXAM_CODES;

function isExamCode(s: unknown): s is ExamCode {
  return typeof s === "string" && (VALID_EXAMS as string[]).includes(s);
}

interface YearGroup {
  year: number;
  season: Season;
  session: Session;
  count: number;
  sessionLabels: Set<string>;
  sourceLabel?: string;
  examDate?: string;
}

export default async function YearModePage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}) {
  const params = await searchParams;
  const exam: ExamCode = isExamCode(params.exam) ? params.exam : DEFAULT_EXAM;
  const label = examLabel(exam);
  const annualOnly = requiresAnnualQuiz(exam);
  const supportsAfternoonPractice = exam === "kyoin-okinawa" || exam === "chosashi";

  const questions = exam === "ip" ? getIpPracticeQuestions() : ALL_QUESTIONS.filter(q =>
    q.exam === exam && (exam !== "ap" || (q.session === "am" && isPracticeReadyQuestion(q))),
  );
  const publicQuestions = exam === "ap" || exam === "ip" ? questions : getQuestionsByExamStrict(exam);
  const editions = exam === "ip" ? [] : groupByYearSeason(publicQuestions, { includeExamDate: true });
  const practicalRounds = exam === "kisho" ? kishoPracticalRoundLinks(publicQuestions) : [];
  const groups = new Map<string, YearGroup>();
  for (const q of questions) {
    if (annualOnly && (!allowsAnnualQuiz(exam, String(q.year), q.season, q.session) ||
        answerInputIssue(q) || !isPracticeReadyQuestion(q))) continue;
    if (q.session === "pm1" || q.session === "pm2") continue;
    if (q.session === "pm" && (!supportsAfternoonPractice || answerInputIssue(q) || !isPracticeReadyQuestion(q))) continue;
    const key = `${q.year}-${q.season}-${q.session}`;
    const existing = groups.get(key);
    if (existing) {
      existing.count++;
      existing.sessionLabels.add(questionPracticeSessionLabel(q));
      existing.examDate ??= q.examDate;
    } else
      groups.set(key, {
        year: q.year,
        season: q.season,
        session: q.session,
        count: 1,
        sessionLabels: new Set([questionPracticeSessionLabel(q)]),
        examDate: q.examDate,
        sourceLabel: exam === "ip" ? ipEditionLabel([q])
          : exam === "eisei1" || exam === "eisei2" ? questionSourceEdition(q) : undefined,
      });
  }
  const items = [...groups.values()].sort(
    (a, b) =>
      b.year - a.year ||
      a.season.localeCompare(b.season) ||
      a.session.localeCompare(b.session),
  );
  const total = items.reduce((acc, it) => acc + it.count, 0);

  return (
    <PracticeList exam={exam} title={`${label} 年度別出題`} summary={`${items.length} 期分`} total={total}>
      {(editions.length > 0 || practicalRounds.length > 0) && (
        <details className="col-span-full rounded-xl border border-border px-4">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">年度・回ごとの問題と解説</summary>
          <ul className="flex flex-wrap gap-x-4 pb-2 text-sm">
            {editions.map(({ key, label, examDate }) => (
              <li key={key}>
                <Link href={`/${exam}/${key}`} prefetch={false} className="inline-flex min-h-11 items-center text-primary underline">{editionLinkLabel(label, examDate)}</Link>
              </li>
            ))}
            {practicalRounds.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} prefetch={false} className="inline-flex min-h-11 items-center text-primary underline">{label}</Link>
              </li>
            ))}
          </ul>
        </details>
      )}
      {exam === "ip" && <div className="col-span-full"><IpYearPractice pool={questions} /></div>}
      {items.length === 0 && (
        <div className="col-span-full rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          {label}の年度別データはまだ収録されていません。
        </div>
      )}
      {items.map((item, idx) => (
        <PracticeLink
          key={`${item.year}-${item.season}-${item.session}`}
          href={`/quiz?mode=year&exam=${exam}&year=${item.year}&season=${item.season}&session=${item.session}&order=1`}
          title={editionLinkLabel(item.sourceLabel ?? formatYearSeason(item.year, item.season, exam), item.examDate)}
          count={`収録 ${item.count} 問`}
        >
          <span className="mt-1 flex gap-2 text-sm leading-relaxed text-muted-foreground">
            <span className="tabular-nums">#{String(idx + 1).padStart(2, "0")}</span>
            <span>{label} {[...item.sessionLabels].join("・")}</span>
          </span>
        </PracticeLink>
      ))}
    </PracticeList>
  );
}
