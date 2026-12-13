import { getIpPracticeQuestions, ipEditionLabel, IpYearPractice } from "@/components/exam/IpYearPractice";
import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ALL_QUESTIONS } from "@/data/questions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { examLabel, formatYearSeason } from "@/lib/utils";
import type { ExamCode, Season, Session } from "@/lib/questions/types";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { questionPracticeSessionLabel } from "@/lib/questions/practice-session";
import { countByExam, examMetaDescription } from "@/lib/seo/exam-meta";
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

  const questions = exam === "ip" ? getIpPracticeQuestions() : ALL_QUESTIONS;
  const groups = new Map<string, YearGroup>();
  for (const q of questions) {
    if (q.exam !== exam) continue;
    if (annualOnly && (!allowsAnnualQuiz(exam, String(q.year), q.season, q.session) ||
        answerInputIssue(q) || !isPracticeReadyQuestion(q))) continue;
    if (q.session === "pm" || q.session === "pm1" || q.session === "pm2") continue;
    if (exam === "ap" && (q.session !== "am" || !isPracticeReadyQuestion(q))) continue;
    const key = `${q.year}-${q.season}-${q.session}`;
    const existing = groups.get(key);
    if (existing) {
      existing.count++;
      existing.sessionLabels.add(questionPracticeSessionLabel(q));
    } else
      groups.set(key, {
        year: q.year,
        season: q.season,
        session: q.session,
        count: 1,
        sessionLabels: new Set([questionPracticeSessionLabel(q)]),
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
    <main data-native-banner-page className="relative flex-1">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-spotlight"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid opacity-30 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000_30%,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-3xl px-4 pb-20 pt-6 sm:px-6 sm:pt-10">
        <Button asChild variant="ghost" size="sm" className="mb-4 min-h-11 min-w-11 h-auto whitespace-normal py-2.5">
          <Link href={`/${exam}`}>
            <ArrowLeft className="h-4 w-4" />
            試験ページに戻る
          </Link>
        </Button>

        <header className="mb-8 animate-fade-in">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {label} 年度別出題
          </h1>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <Badge variant="outline">{items.length} 期分</Badge>
            <Badge variant="outline">合計 {total.toLocaleString("ja-JP")} 問</Badge>
          </div>
        </header>

        {exam === "ip" && <IpYearPractice pool={questions} />}

        {items.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
            {label}の年度別データはまだ収録されていません。
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {items.map((item, idx) => (
              <Link
                prefetch={false}
                key={`${item.year}-${item.season}-${item.session}`}
                href={`/quiz?mode=year&exam=${exam}&year=${item.year}&season=${item.season}&session=${item.session}&order=1`}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      #{String(idx + 1).padStart(2, "0")}
                    </div>
                    <div className="text-base font-semibold text-foreground">
                      {label} {[...item.sessionLabels].join("・")}
                    </div>
                    <div className="mt-1 text-lg font-bold text-primary">
                      {item.sourceLabel ?? (exam === "riku-tech1" && item.season === "july" ? `${item.year}年7月試験` : formatYearSeason(item.year, item.season, exam))}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      収録 {item.count} 問
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
