import { JsonLd } from "@/components/seo/JsonLd";
import type { ExamCode } from "@/lib/questions/types";
import { EXAM_TOP_GUIDES } from "@/lib/seo/exam-top-guide";
import { ExamStudyGuideLink } from "./ExamStudyGuideLink";

export function ExamStudyGuide({ exam, hasQuestions }: { exam: ExamCode; hasQuestions: boolean }) {
  const guide = EXAM_TOP_GUIDES[exam];
  if (!guide) return null;
  const faq = guide.faq.filter(item => hasQuestions || !item.requiresQuestions);

  return (
    <section aria-labelledby="exam-guide-heading" className="mb-8 space-y-4 rounded-2xl border border-border bg-card p-5">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map(({ question, answer, link }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: link ? `${answer} ${link.label}` : answer },
        })),
      }} />
      <h2 id="exam-guide-heading" className="text-lg font-bold">{hasQuestions ? "試験概要と過去問の学び方" : "試験概要"}</h2>
      <p className="text-sm leading-relaxed">{guide.overview}</p>
      <div>
        <h3 className="font-semibold">出題分野と配点</h3>
        <p className="mt-1 text-sm leading-relaxed">{guide.scoring}</p>
      </div>
      {hasQuestions && <div>
        <h3 className="font-semibold">過去問AIでの進め方</h3>
        <p className="mt-1 text-sm leading-relaxed">{guide.study}</p>
        <ExamStudyGuideLink exam={exam} href={guide.studyLink.href} destination="study">
          {guide.studyLink.label}
        </ExamStudyGuideLink>
      </div>}
      <div>
        <h3 className="font-semibold">よくある質問</h3>
        <dl className="mt-2 space-y-3 text-sm leading-relaxed">
          {faq.map(({ question, answer, link }) => (
            <div key={question}>
              <dt className="font-medium">{question}</dt>
              <dd>{answer}{link && <>{" "}<ExamStudyGuideLink exam={exam} href={link.href} destination="source">{link.label}</ExamStudyGuideLink></>}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ul aria-label="試験ガイドの出典" className="space-y-1 text-sm">
        {guide.sources.map(({ href, label }) => (
          <li key={href}>
            <ExamStudyGuideLink exam={exam} href={href} destination="source">{label}</ExamStudyGuideLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
