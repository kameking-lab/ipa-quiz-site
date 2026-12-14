import "server-only";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { notFound } from "next/navigation";
import { materialGroups } from "../shared/material-source";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { findQuestionByRoute, questionPagePath } from "@/lib/seo/question-url";
import { getSessionNeighbors } from "@/lib/questions/related";
import { questionBreadcrumbItems } from "@/lib/seo/question-jsonld";
import { questionTopicContinuation } from "@/lib/questions/question-topic-practice";
import type { ExamCode } from "@/lib/questions/types";
import { loadExamPaper } from "@/lib/exam-library-papers";
import { findExamEntry } from "@/lib/exam-library-catalog";
import { examSourcePdfUrl, isScorableQuestion } from "@/lib/exam-library-model";
import { AuthorizedContent } from "../shared/AuthorizedContent";
import { QuestionVideoExplanation, VideoExplanations } from "@/components/youtube/VideoExplanations";
import { listLibraryPaperListeningVideos } from "@/lib/youtube/catalog";

/** Only IDs, titles, public navigation and video metadata cross RSC. */
export async function ContentPage({path,initialId,initialView}:{path:string;initialId?:string;initialView?:"question"|"summary"}) {
  const allowFeedback = !strictContentGateEnabled();
  if(path.startsWith("/q/")) {
    const [, ,exam,yearSeason,section,qnum]=path.split("/");
    const pool = await getQuestionsForExam(exam as ExamCode);
    const q = findQuestionByRoute(pool, {exam,yearSeason,section,qnum});
    if(!q)notFound();
    const { next } = getSessionNeighbors(q, pool);
    const explanationDestinations = {
      nextHref: next ? questionPagePath(next) : questionBreadcrumbItems(q, path)[2].href,
      nextQuestionId: next?.id,
      topic: questionTopicContinuation(q, pool),
    };
    return <AuthorizedContent key={q.id} allowFeedback={allowFeedback} explanationDestinations={explanationDestinations}
      items={[{id:q.id,title:`${exam.toUpperCase()} 問${q.qNumber}`}]}
      explanationVideo={<QuestionVideoExplanation question={{id:q.id,qNumber:q.qNumber}} />} />;
  }
  if(/^\/e-learning\/exams\/[^/]+$/.test(path)) {
    const paper=path.split("/").pop()!,qs=loadExamPaper(paper);
    if(!qs?.length)notFound();
    const entry=findExamEntry(paper);
    const validInitialId=qs.some(q=>q.id===initialId)?initialId:undefined;
    const paperIndex=qs.map(q=>({id:q.id,number:q.number,choiceCount:q.choiceCount,answerAuthority:q.answerAuthority,referenceOnly:q.referenceOnly,scorable:isScorableQuestion(q)}));
    const content = (
      <AuthorizedContent
        allowFeedback={allowFeedback}
        initialId={validInitialId}
        initialView={initialView}
        paper={paper}
        paperIndex={paperIndex}
        paperTitle={entry ? `${entry.subject} ${entry.label}` : paper}
        pdfUrl={entry ? examSourcePdfUrl(entry) : ""}
        indexUrl={entry?.indexUrl}
        items={qs.map(q => ({ id: q.id, title: `問${q.number}` }))}
      />
    );
    const videos = listLibraryPaperListeningVideos(paper);
    if (videos.length === 0) return content;

    return (
      <>
        {content}
        <div className="mx-auto w-full max-w-3xl px-4 py-3 sm:px-6">
          <VideoExplanations videos={videos} />
        </div>
      </>
    );
  }
  const materials = materialGroups().flatMap(group => group.items
    .filter(item => item.href === path || item.href.startsWith(path + "/"))
    .map(item => ({ id: item.id, title: item.title, exam: group.qualification })));
  if(!materials.length)notFound();
  return <AuthorizedContent allowFeedback={allowFeedback} material items={materials}/>;
}
