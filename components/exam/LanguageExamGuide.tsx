import Link from "@/components/navigation/IntentLink";
import type { ExamCode } from "@/lib/questions/types";
import { languageReviewTopics, type LanguageGuide } from "@/lib/seo/language-exam-guides";
import { editionSessionAnchor } from "@/lib/seo/edition-practice";
import { mergedTopic } from "@/lib/seo/topic-destinations";
import type { CategoryItem } from "./ExamBrowseTabs";

interface Props {
  exam: ExamCode;
  guide: LanguageGuide;
  categories: CategoryItem[];
}

function reviewHref(exam: ExamCode, category: string, names: string[]) {
  if (names.length === 1 && !mergedTopic(exam, category)) {
    return `/${exam}/topic/${encodeURIComponent(category)}`;
  }
  const query = new URLSearchParams({ mode: "topic", exam, returnTo: `/${exam}` });
  if (names.length > 1) query.set("categoryGroup", names.join(","));
  else query.set("category", category);
  return `/quiz?${query}`;
}

export function LanguageExamGuide({ exam, guide, categories }: Props) {
  const unit = exam.startsWith("jlpt") ? "大問" : "問";
  return (
    <section id="topics" aria-labelledby="language-guide-heading" className="scroll-mt-20 space-y-4 rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed">
      <div>
        <h2 id="language-guide-heading" className="mb-2 text-lg font-bold">試験概要と過去問の学び方</h2>
        <p>{guide.overview}</p>
        <a href={guide.source.href} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">
          {guide.source.label}
        </a>
      </div>
      <div>
        <h3 className="mb-1 font-semibold">出題分野と問題数</h3>
        <p>{guide.distribution}</p>
        {exam === "jlpt" && (
          <nav aria-label="2018年版をレベル別に解く" className="mt-2 grid grid-cols-4 gap-2">
            {(["mondai-a", "mondai-b", "mondai-c", "mondai-d"] as const).map((session, index) => (
              <Link
                key={session}
                href={`/jlpt/2018-published#${editionSessionAnchor(session)}`}
                prefetch={false}
                className="flex min-h-11 items-center justify-center rounded-lg border border-border font-semibold text-primary hover:border-primary"
              >
                N{index + 1}
              </Link>
            ))}
          </nav>
        )}
      </div>
      <div>
        <h3 className="mb-1 font-semibold">勉強の順番</h3>
        <ol className="list-decimal space-y-2 pl-5">
          {guide.steps.map(step => <li key={step}>{step}</li>)}
        </ol>
        <Link prefetch={false} href={guide.related.href} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">
          {guide.related.label}
        </Link>
      </div>
      <div>
        <h3 className="mb-2 font-semibold">収録問題を分野別に復習</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {languageReviewTopics(exam, categories).map(({ category, count, names }) => (
            <li key={category}>
              <Link href={reviewHref(exam, category, names)} prefetch={false} className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 hover:border-primary">
                <span className="font-medium text-primary">{category}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{count}{unit}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
