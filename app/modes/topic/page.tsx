import { getIpPracticeQuestions, IpYearPractice } from "@/components/exam/IpYearPractice";
import { Badge } from "@/components/ui/badge";
import { PracticeLink, PracticeList } from "../PracticeList";
import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { defaultPracticeSession, parsePracticeSession, practiceCategoryLabel, PRACTICE_SESSIONS } from "@/lib/questions/practice-session";
import { PracticeSessionTabs } from "@/components/quiz/PracticeSessionTabs";
import type { Metadata } from "next";
import { ALL_QUESTIONS } from "@/data/questions";
import { examLabel } from "@/lib/utils";
import type { ExamCode } from "@/lib/questions/types";
import { countByExam, examMetaDescription } from "@/lib/seo/exam-meta";
import {
  countApTopicGroups,
  resolveApTopicGroup,
} from "@/lib/questions/category-pool";

const DEFAULT_EXAM: ExamCode = "ap";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string; session?: string }>;
}): Promise<Metadata> {
  const { exam } = await searchParams;
  const code: ExamCode = isExamCode(exam) ? exam : DEFAULT_EXAM;
  const count = countByExam(code);
  const title = `${examLabel(code)} 分野別出題`;
  const description = examMetaDescription(code, count, "topic");
  const canonical =
    code === DEFAULT_EXAM ? "/modes/topic" : `/modes/topic?exam=${code}`;
  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: false, follow: true },
  };
}

const VALID_EXAMS = ALL_QUIZ_EXAM_CODES;

function isExamCode(s: unknown): s is ExamCode {
  return typeof s === "string" && (VALID_EXAMS as string[]).includes(s);
}

export default async function TopicModePage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string; session?: string }>;
}) {
  const params = await searchParams;
  const exam: ExamCode = isExamCode(params.exam) ? params.exam : DEFAULT_EXAM;
  const label = examLabel(exam);
  const questions = exam === "ip" ? getIpPracticeQuestions() : ALL_QUESTIONS;
  const session = exam === "ip" ? "am" : parsePracticeSession(params.session) ?? defaultPracticeSession(exam);
  const sessions = PRACTICE_SESSIONS.filter((s) => questions.some((q) => q.exam === exam && q.session === s));

  // AP は AP+FE+IP+SG を横断して分野プール（合計 4,980+問）。
  const isApPool = exam === "ap";
  const apGroups = isApPool ? countApTopicGroups(ALL_QUESTIONS) : [];

  const byCategory = new Map<string, { count: number; tags: Set<string> }>();
  if (!isApPool) {
    for (const q of questions) {
      if (q.exam !== exam || q.session !== session) continue;
      const entry = byCategory.get(q.category) ?? { count: 0, tags: new Set() };
      entry.count += 1;
      for (const t of q.topicTags) entry.tags.add(t);
      byCategory.set(q.category, entry);
    }
  }
  const items = isApPool
    ? []
    : [...byCategory.entries()].sort((a, b) => b[1].count - a[1].count);
  const total = isApPool
    ? apGroups.reduce((s, g) => s + g.count, 0)
    : items.reduce((acc, [, v]) => acc + v.count, 0);
  const categoryCount = isApPool ? apGroups.length : items.length;

  return (
    <PracticeList
      exam={exam}
      title={`${label} 分野別出題`}
      summary={`${categoryCount} 分野`}
      total={total}
      extra={isApPool && <Badge variant="soft">AP+FE+IP+SG 横断</Badge>}
      sessions={!isApPool && <PracticeSessionTabs className="max-w-none px-0 pt-0 sm:px-0" sessions={[...sessions]} selected={session} />}
    >
      {exam === "ip" && <div className="col-span-full"><IpYearPractice pool={questions} /></div>}
      {isApPool ? apGroups.map((g) => {
        const resolved = resolveApTopicGroup(g.label);
        const qs = new URLSearchParams({
          mode: "topic",
          examGroup: g.examGroup.join(","),
          categoryGroup: (resolved?.categories ?? [g.label]).join(","),
        });
        return (
          <PracticeLink key={g.label} href={`/quiz?${qs.toString()}`} title={g.label} count={`${g.count.toLocaleString("ja-JP")}問`}>
            <TopicTags tags={(Object.entries(g.byExam) as Array<[ExamCode, number]>)
              .sort((a, b) => b[1] - a[1])
              .map(([code, n]) => `${code.toUpperCase()} ${n}`)} />
          </PracticeLink>
        );
      }) : items.length === 0 ? (
        <div className="col-span-full rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          {label}の分野別データはまだ収録されていません。
        </div>
      ) : items.map(([category, v]) => (
        <PracticeLink
          key={category}
          href={`/quiz?mode=topic&exam=${exam}&category=${encodeURIComponent(category)}&session=${session}&returnTo=${encodeURIComponent(`/modes/topic?exam=${exam}&session=${session}`)}`}
          title={practiceCategoryLabel(category, exam)}
          count={`${v.count}問`}
        >
          <TopicTags tags={[...v.tags].slice(0, 4).map(tag => `#${tag}`)} />
        </PracticeLink>
      ))}
    </PracticeList>
  );
}

function TopicTags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <span className="mt-2 flex flex-wrap gap-1.5">
      {tags.map(tag => <Badge key={tag} className="rounded-md px-1.5 text-muted-foreground">{tag}</Badge>)}
    </span>
  );
}
