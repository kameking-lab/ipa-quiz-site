import type { Question } from "@/lib/questions/types";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { QuickActionId } from "@/lib/ai/prompts";
import { buildRAGDirective } from "@/lib/ai/prompts";
import { captureException } from "@/lib/monitoring/sentry";
import { ragEnabled, ragMinScore, runRAG } from "@/lib/copilot/rag";
import { buildCitationFooter, buildRAGContextBlock } from "@/lib/copilot/citations";
import type { RAGResult } from "@/lib/copilot/types";
import type { QuestionFilter } from "@/lib/copilot/retriever";
import { buildCitationMetas, encodeCitationsHeader } from "@/lib/copilot/citation-meta";
import { encodeRelatedHeader, findRelatedQuestions, matchesQuestionTopic } from "@/lib/copilot/related";
import { buildQuestionDoc } from "@/lib/copilot/corpus-docs";
import { getCopilotSource, type CopilotSource } from "@/lib/copilot/source";

export interface RAGPipelineInput {
  question: Question;
  messages: { role: "user" | "assistant"; content: string }[];
  quickAction?: QuickActionId;
  /** Only opt in when the same prompt includes the complete buildQuestionContext(question). */
  questionContextIncluded?: boolean;
  /** 問題データと索引の入手口（省略時は getCopilotSource()）。 */
  source?: CopilotSource;
  /** 現在の問題はルートで確認済み。他の問題は明示的に許可されたものだけ使う。 */
  loadQuestionAccess?: () => Promise<(id: string) => boolean>;
}

export interface RAGPipelineOutput {
  ragResult: RAGResult;
  ragDirective: string | null;
  ragContextBlock: string;
  citationFooter: string;
  citationsHeader: string;
  relatedHeader: string;
  hasGrounding: boolean;
}

const EMPTY: RAGPipelineOutput = {
  ragResult: { passages: [], topScore: 0, rerankerUsed: "none" },
  ragDirective: null,
  ragContextBlock: "",
  citationFooter: "",
  citationsHeader: "",
  relatedHeader: "",
  hasGrounding: false,
};

const CURRENT_QUESTION_REFERENCE =
  "この引用番号は、上の「現在の問題」にある公開問題の問題文・選択肢・正答・サイト掲載解説を指します。" +
  "ユーザーの回答や学習者プロフィールは出典に含みません。掲載解説は公式見解とは限りません。";

/**
 * Run the full RAG pipeline: retrieval → grounding decision → citation header + related-question header.
 * Any failure is captured and the call returns the empty fallback so the copilot keeps working without grounding.
 */
export async function runCopilotRAGPipeline(
  input: RAGPipelineInput,
): Promise<RAGPipelineOutput> {
  const { question, messages, quickAction, questionContextIncluded = false } = input;

  if (!ragEnabled()) return EMPTY;

  const lastUserMsg =
    [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  if (!lastUserMsg) return EMPTY;

  let ragResult: RAGResult = EMPTY.ragResult;
  let source: CopilotSource;
  const permitted = new Map([[question.id, question]]);
  let allowed: ((id: string) => boolean) | undefined;
  const canUseQuestion: QuestionFilter = (docId, exam) => {
    if (exam !== question.exam || !docId.startsWith("q:")) return false;
    const id = docId.slice(2);
    if (permitted.has(id)) return true;
    if (allowed?.(id) !== true) return false;
    const candidate = source.getQuestion(id);
    if (!candidate || candidate.id !== id || candidate.exam !== question.exam ||
        !isPracticeReadyQuestion(candidate)) return false;
    permitted.set(id, candidate);
    return true;
  };
  try {
    source = input.source ?? (await getCopilotSource());
    ragResult = await runRAG({
      userMessage: lastUserMsg,
      question,
      quickAction,
      source,
      loadQuestionFilter: async () => {
        allowed = await input.loadQuestionAccess?.();
        return canUseQuestion;
      },
    });
  } catch (err) {
    await captureException(err, {
      route: "/api/copilot",
      extra: { phase: "rag" },
    });
    return EMPTY;
  }

  // 検索を実行し、しきい値が 0 なら、閲覧中の問題だけでも出典にできる。
  const passesThreshold = ragResult.topScore >= ragMinScore();
  if (!passesThreshold || (!ragResult.passages.length && !ragResult.retrievalEmpty)) {
    return { ...EMPTY, ragResult };
  }

  // Retrieval candidates are not yet answer citations. Exclude unrelated
  // qualification/question context before it reaches the model.
  ragResult = {
    ...ragResult,
    passages: ragResult.passages.filter(({doc}) => doc.kind === "glossary" ||
      (doc.meta.exam === question.exam && matchesQuestionTopic({category: doc.meta.category ?? "", topicTags: doc.meta.topicTags ?? []}, question.category, question.topicTags, question.question, doc.text))),
  };

  // Give the current problem its own citation. Otherwise the model can attach
  // another problem's citation to facts found only in the current explanation.
  let questionContextDoc: ReturnType<typeof buildQuestionDoc> | undefined;
  if (!question.needsReview && question.explanation.trim()) {
    const currentDoc = buildQuestionDoc(question);
    questionContextDoc = currentDoc;
    ragResult = {
      ...ragResult,
      passages: [
        { doc: currentDoc, score: ragResult.topScore, rerankScore: ragResult.topScore },
        ...ragResult.passages.filter((passage) => passage.doc.id !== currentDoc.id),
      ],
    };
  }

  if (ragResult.passages.length === 0) return { ...EMPTY, ragResult };

  const ragDirective = buildRAGDirective(ragResult.passages.length);
  // Reuse the full question context only for the document created above.
  // Keep original documents intact for citation metadata, snippets and links.
  const promptPassages = questionContextIncluded && questionContextDoc
    ? ragResult.passages.map((passage) => {
      if (passage.doc !== questionContextDoc || passage.doc.text.length <= CURRENT_QUESTION_REFERENCE.length) return passage;
      return {
        ...passage,
        doc: {
          ...passage.doc,
          text: CURRENT_QUESTION_REFERENCE,
        },
      };
    })
    : ragResult.passages;
  const ragContextBlock = buildRAGContextBlock(promptPassages);
  const citationFooter = buildCitationFooter(ragResult.passages);

  const citationMetas = buildCitationMetas(ragResult.passages, id => permitted.get(id));
  const citationsHeader = encodeCitationsHeader(citationMetas);

  let relatedHeader = "";
  try {
    const excluded = new Set(ragResult.passages.map((p) => p.doc.id));
    const related = await findRelatedQuestions({
      userMessage: lastUserMsg,
      currentQuestionId: question.id,
      currentExam: question.exam,
      currentCategory: question.category,
      currentTopicTags: question.topicTags,
      currentQuestionText: question.question,
      excludeDocIds: excluded,
      limit: 4,
      source: { getQuestion: id => permitted.get(id), index: () => source.index() },
      canUseQuestion,
    });
    relatedHeader = encodeRelatedHeader(related);
  } catch (relErr) {
    await captureException(relErr, {
      route: "/api/copilot",
      extra: { phase: "related" },
    });
  }

  return {
    ragResult,
    ragDirective,
    ragContextBlock,
    citationFooter,
    citationsHeader,
    relatedHeader,
    hasGrounding: true,
  };
}
