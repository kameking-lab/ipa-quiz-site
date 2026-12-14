import { matchingDenken3OriginalPath } from "@/lib/denken3/native";
import { ALL_QUESTIONS } from "@/data/questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { sharedPaperRepresentative } from "@/lib/seo/question-canonical";
import redirects from "./question-redirects.generated.json";
import { questionPagePath } from "./question-url";

export const SITEMAP_CHUNK_SIZE = 2000;

// Match the direct question route exactly. This is also the published/usable
// count source; the canonical-only sitemap subset is derived separately below.
export function getIndexableQuestions() {
  return ALL_QUESTIONS.filter(isPracticeReadyQuestion);
}

export function getSitemapQuestions() {
  // The corpus build already resolves repeats for middleware. Shared booklet
  // aliases stay playable without a redirect, so check their representative too.
  const repeatPaths = new Set(Object.keys(redirects));
  return getIndexableQuestions().filter((q) =>
    sharedPaperRepresentative(ALL_QUESTIONS, q).id === q.id &&
    !repeatPaths.has(questionPagePath(q)) &&
    !matchingDenken3OriginalPath(q),
  );
}
