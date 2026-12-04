import { ExternalLink } from "lucide-react";
import { questionReferenceLabel } from "@/lib/questions/reference-label";
import { questionSourceLinks } from "@/lib/questions/source-link";
import type { Question } from "@/lib/questions/types";

export function AiTransparencyDisclaimer({ question }: { question: Question }) {
  const { question: source, answer, listingArchive } = questionSourceLinks(question);
  const references = [...new Set(question.officialReferenceUrls)].filter(url =>
    url !== source?.href && url !== question.sourcePdfUrl && url !== answer?.href && url !== question.sourceAnswerUrl &&
    url !== listingArchive?.href,
  );
  if (!source && !answer && !listingArchive && references.length === 0 && !question.sourceAttribution) return null;

  return (
    <div id="question-source" role="group" aria-label="出典" className="mt-4 scroll-mt-20 text-xs text-muted-foreground">
      {source && <a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium underline underline-offset-4">
        {source.label}
        <ExternalLink className="h-3 w-3" aria-hidden="true" />
      </a>}
      {question.sourceAttribution && <p>{question.sourceAttribution}</p>}
      {(answer || listingArchive || references.length > 0) && (
        <details className="mt-2">
          <summary className="min-h-11 cursor-pointer py-3">出典の詳細</summary>
          <ul className="space-y-2">
            {answer && (
              <li>
                <a href={answer.href} target="_blank" rel="noopener noreferrer" className="underline">
                  {answer.label}
                </a>
              </li>
            )}
            {listingArchive && (
              <li>
                <a href={listingArchive.href} target="_blank" rel="noopener noreferrer" className="underline">
                  {listingArchive.label}
                </a>
              </li>
            )}
            {references.map((url) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
                  {questionReferenceLabel(question, url)}
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
