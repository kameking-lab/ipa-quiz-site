import type { ExamCode } from "@/lib/questions/types";

/** RAG コーパスに乗る最小単位。 */
export interface CorpusDoc {
  /** ユニークな doc ID。`q:` プレフィックスは Question、`g:` は GlossaryTerm。 */
  id: string;
  kind: "question" | "glossary";
  /** UI 表示用の短いタイトル。例: "AP 2023 秋 問15 / トランザクション" */
  title: string;
  /** 出典として表示する URL。 */
  url: string;
  /** BM25 で検索対象になる本文（タイトル + 本文 + 解説 + タグを統合）。 */
  text: string;
  /**
   * text.length（ビルド時に作った文書だけが持つ）。本文は使うときに組み立てるので、
   * 長さだけ要る場面（リランクの長文ペナルティ）で本文を読まずに済ませる。
   */
  textLength?: number;
  /** リランク・フィルタで使うメタ情報。 */
  meta: {
    exam?: ExamCode;
    category?: string;
    topicTags?: string[];
    year?: number;
  };
}

/** retriever が返す候補。 */
export interface RetrievalCandidate {
  doc: CorpusDoc;
  /** BM25 スコア。 */
  score: number;
}

/** reranker 出力。元の BM25 score とは別軸の rerankScore を持つ。 */
export interface RerankedCandidate extends RetrievalCandidate {
  rerankScore: number;
}

/** rag.ts の最終出力。route.ts はこれを使ってプロンプトを組み立てる。 */
export interface RAGResult {
  /** 検索を省略した場合と、検索して採用できる候補がなかった場合を区別する。 */
  retrievalEmpty?: boolean;
  /** Model-context candidates (top-N); answer citations are resolved after generation. */
  passages: RerankedCandidate[];
  /** BM25 top-1 score。citation 表示しきい値判定に使う。 */
  topScore: number;
  /** どのリランカーが動いたか。eval ログ用。 */
  rerankerUsed: "deterministic" | "llm" | "none";
}
