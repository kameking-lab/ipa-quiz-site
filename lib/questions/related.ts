import { AP_TOPIC_GROUPS, AP_GROUP_EXAMS } from "./category-pool";
import { isPracticeReadyQuestion } from "./filter";
import type { ExamCode, Question } from "./types";

/** 共通カリキュラム横断学習が成立する午前知識問題のセッション。 */
const MORNING_KNOWLEDGE_SESSIONS = new Set(["am", "am1", "am2", "kamoku-a"]);

export type CrossExamCandidate = Pick<Question, "id" | "exam" | "session" | "type" | "year" | "category" | "topicTags">;

function isMorningKnowledge(q: CrossExamCandidate): boolean {
  return (q.type === "multiple-choice" || q.type === "numeric" || q.type === "ordering") && MORNING_KNOWLEDGE_SESSIONS.has(q.session);
}

/** Keep in-place practice in the same qualification, subject and answer format. */
export function getPracticeRelatedQuestions(current: Question, pool: Question[], limit = 3): Question[] {
  const tags = new Set(current.topicTags.filter(isSubjectTopicTag));
  return pool.filter((q) => q.id !== current.id && q.exam === current.exam &&
    q.session === current.session && q.category === current.category && q.type === current.type &&
    isPracticeReadyQuestion(q))
    .map((q) => ({ q, shared: q.topicTags.filter((tag) => tags.has(tag)).length }))
    .sort((a, b) => b.shared - a.shared || b.q.year - a.q.year || a.q.qNumber - b.q.qNumber)
    .slice(0, limit).map(({ q }) => q);
}

/**
 * クロスリンク先として安全な問題か（404/noindex 先を作らない）。
 * needsReview は /q ページで notFound()（404）、プレースホルダ解説は noindex。
 * 関連問題レールはこれらを除外し、回答可能・indexable な問題のみへリンクする。
 */
export function isLinkableTarget(q: Question): boolean {
  return isPracticeReadyQuestion(q);
}

/**
 * 同一試験区分・同一分野の関連問題（共通の論点が多い順に limit 件）。
 * リンク可能な対象のみ（needsReview=404 / プレースホルダ=noindex を除外）。
 * 除外を slice の前に適用することで、空いた枠は実問題で補充される。
 */
export function getSameExamRelatedQuestions(
  current: Question,
  examPool: Question[],
  limit: number,
  excludeIds?: ReadonlySet<string>,
  canLink = isLinkableTarget,
): Question[] {
  const tags = new Set(current.topicTags.filter(isSubjectTopicTag));
  const candidates = examPool
    .filter(
      (x) =>
        x.exam === current.exam &&
        x.id !== current.id &&
        x.category === current.category &&
        !excludeIds?.has(x.id) &&
        canLink(x),
    )
    .map(question => ({
      question,
      shared: new Set(question.topicTags.filter(tag => tags.has(tag))).size,
    }))
    .sort((a, b) => b.shared - a.shared || b.question.year - a.question.year ||
      a.question.id.localeCompare(b.question.id, "en"));
  const selected = candidates.slice(0, limit).map(({ question }) => question);

  // 5枠のうち最後の1枠で同分野をID順に一周させ、古い回やタグの少ない問題にもリンクする。
  if (limit >= 5 && candidates.length > limit) {
    let first: Question | undefined;
    let successor: Question | undefined;
    for (const { question } of candidates) {
      if (!first || question.id < first.id) first = question;
      if (question.id > current.id && (!successor || question.id < successor.id)) successor = question;
    }
    const target = successor ?? first;
    if (target && !selected.includes(target)) selected[limit - 1] = target;
  }
  return selected;
}

/**
 * 同一回（年度・季・セッション）の前後にある、演習できる問題。
 */
export function getSessionNeighbors(
  current: Question,
  examPool: Question[],
): { prev: Question | null; next: Question | null } {
  const sessionPool = examPool
    .filter(
      (x) =>
        x.year === current.year &&
        x.season === current.season &&
        x.session === current.session &&
        isPracticeReadyQuestion(x),
    )
    .sort((a, b) => a.qNumber - b.qNumber || (a.part ?? "").localeCompare(b.part ?? ""));
  const idx = sessionPool.findIndex((x) => x.id === current.id);
  return {
    prev: idx > 0 ? sessionPool[idx - 1] : null,
    next: idx >= 0 && idx < sessionPool.length - 1 ? sessionPool[idx + 1] : null,
  };
}

/** セッション末尾や共通問題の手前から、同じ回の正規ページへつなぐ。 */
export function getEditionContinuation(
  current: Question,
  examPool: Question[],
  isCanonical: (question: Question) => boolean,
): Question | undefined {
  const paper = examPool.filter(x => x.exam === current.exam && x.year === current.year &&
    x.season === current.season && isCanonical(x) && isPracticeReadyQuestion(x));
  const groups = Map.groupBy(paper, x => x.session);
  const ordered = [...groups.values()].flatMap(items =>
    items.sort((a, b) => a.qNumber - b.qNumber || (a.part ?? "").localeCompare(b.part ?? "")));
  const index = ordered.findIndex(x => x.id === current.id);
  if (index < 0 || ordered.length < 2) return;
  // 最後の区分から最初の区分へ。単一区分は年度一覧への導線を維持する。
  return ordered[index + 1] ?? (groups.size > 1 ? ordered[0] : undefined);
}

/**
 * 同一試験区分・同一分野で他年度の問題（年度ごと 1 問・論点一致を優先）。
 * 年度をまたぐ内部リンクの動線を作る。リンク可能な対象のみ。
 * `excludeIds` に渡した問題（例: 同じページの「関連する問題」レールで既に
 * 表示済みの問題）は飛ばし、その年度は次の問題で補充する。これにより同一
 * ページの 2 レールに同じ問題が二重リンクされる冗長を避け、より多くの相異な
 * る問題へ内部リンクを張る。
 */
export function getSameExamOtherYears(
  current: Question,
  examPool: Question[],
  limit: number,
  excludeIds?: ReadonlySet<string>,
  canLink = isLinkableTarget,
): Question[] {
  const tags = new Set(current.topicTags.filter(isSubjectTopicTag));
  const byYear = new Map<number, { question: Question; shared: number }>();
  for (const question of examPool) {
    if (question.exam !== current.exam || question.category !== current.category || question.year === current.year || excludeIds?.has(question.id)) continue;
    const previous = byYear.get(question.year);
    const shared = question.topicTags.reduce((count, tag) => count + Number(tags.has(tag)), 0);
    if ((!previous || shared > previous.shared) && canLink(question)) {
      byYear.set(question.year, { question, shared });
    }
  }
  return [...byYear.values()]
    .sort((a, b) => b.shared - a.shared || b.question.year - a.question.year)
    .slice(0, limit)
    .map(({ question }) => question);
}

export type CrossExamMode = "topic" | "category";

export interface CrossExamRelated<T = Question> {
  questions: T[];
  mode: CrossExamMode;
}

/** Subject names must actually occur on at least one of the displayed targets. */
export function getSharedSubjectTopics(current: Question, related: readonly Question[]): string[] {
  const targetTags = new Set(related.flatMap((q) => q.topicTags.filter(isSubjectTopicTag)));
  return [...new Set(current.topicTags.filter((tag) => isSubjectTopicTag(tag) && targetTags.has(tag)))];
}

/**
 * トピックタグを共有する他試験区分の過去問を、共有タグ数の多い順に返す。
 * 単純な filter().slice() は ALL_QUESTIONS 配列順の先頭を採るため、タグを 1 本
 * しか共有しない関連の薄い問題が複数タグ共有の問題を押し出す relevance-leak が
 * 起きる。共有タグ数の降順（同点は配列順を保つ安定ソート）で採る。
 */
function byTopicTags<T extends CrossExamCandidate>(
  current: CrossExamCandidate,
  allQuestions: T[],
  limit: number,
  canLink: (question: T) => boolean,
): T[] {
  const tagSet = new Set(current.topicTags.filter(isSubjectTopicTag));
  if (tagSet.size === 0) return [];
  return allQuestions
    .filter(
      (x) =>
        x.id !== current.id &&
        x.exam !== current.exam &&
        x.topicTags.some((t) => tagSet.has(t)) &&
        canLink(x),
    )
    .map((x) => ({
      q: x,
      shared: x.topicTags.reduce((n, t) => (tagSet.has(t) ? n + 1 : n), 0),
    }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map((s) => s.q);
}

/**
 * 共通カリキュラム(AP/FE/IP/SG)で同じ分野グループに属する他試験区分の午前知識
 * 問題を、各区分 1 問ずつ（新しい年度優先）返す。topicTag が未付与でも IPA
 * 共通キャリア・スキルフレームワーク上の同義分野（例: AP「経営戦略」≒ FE/IP
 * 「ストラテジ」）で横断クロスリンクを張り、/q 面の内部リンク網を補強する。
 * 高度試験など共通カリキュラム外の区分は対象外（空を返す）。
 */
function byCategoryGroup<T extends CrossExamCandidate>(
  current: CrossExamCandidate,
  allQuestions: T[],
  limit: number,
  canLink: (question: T) => boolean,
): T[] {
  if (!AP_GROUP_EXAMS.includes(current.exam)) return [];
  if (!isMorningKnowledge(current)) return [];

  const group = AP_TOPIC_GROUPS.find((g) =>
    (g.byExam[current.exam] ?? []).includes(current.category),
  );
  if (!group) return [];

  // 各「他試験区分 → その区分でこのグループに属する category 集合」を引けるよう索引化。
  const otherExamCats = new Map<ExamCode, Set<string>>();
  for (const [examCode, cats] of Object.entries(group.byExam) as Array<
    [ExamCode, string[]]
  >) {
    if (examCode === current.exam) continue;
    otherExamCats.set(examCode, new Set(cats));
  }
  if (otherExamCats.size === 0) return [];

  // 各他区分から最新年度の代表 1 問を採り、特定区分が枠を独占しないようにする。
  const repByExam = new Map<ExamCode, T>();
  for (const x of allQuestions) {
    if (x.exam === current.exam || x.id === current.id) continue;
    const cats = otherExamCats.get(x.exam);
    if (!cats?.has(x.category) || !isMorningKnowledge(x) || !canLink(x)) continue;
    const cur = repByExam.get(x.exam);
    if (!cur || x.year > cur.year) repByExam.set(x.exam, x);
  }

  return [...repByExam.values()]
    .sort((a, b) => b.year - a.year)
    .slice(0, limit);
}

/**
 * /q ページの「他試験区分の関連問題」レール用。topicTag があればトピック精密
 * マッチ（mode:"topic"）、無ければ共通カリキュラムの同分野グループで代替
 * （mode:"category"）。どちらも該当しなければ空。
 */
export function getCrossExamRelatedQuestions(
  current: Question,
  allQuestions: Question[],
  limit: number,
): CrossExamRelated {
  return selectCrossExamRelatedQuestions(current, allQuestions, limit, isLinkableTarget);
}

/** The generated question-page index has already applied the linkability check. */
export function selectCrossExamRelatedQuestions<T extends CrossExamCandidate>(
  current: CrossExamCandidate,
  candidates: T[],
  limit: number,
  canLink: (question: T) => boolean = () => true,
): CrossExamRelated<T> {
  if (current.topicTags.some(isSubjectTopicTag)) {
    return { questions: byTopicTags(current, candidates, limit, canLink), mode: "topic" };
  }
  return {
    questions: byCategoryGroup(current, candidates, limit, canLink),
    mode: "category",
  };
}

/** Edition, session and figure markers do not establish a shared subject. */
export function isSubjectTopicTag(tag: string): boolean {
  const value = tag.trim();
  return value.length > 0 && !/^(?:第\s*\d+\s*回|(?:令和|平成|昭和|20)\d+.*(?:年|年度)|必須(?:問題)?|必修(?:問題)?|一般(?:問題)?|状況設定(?:問題)?|午前[ⅠⅡIＩ]*|午後[ⅠⅡIＩ]*|科目[ABＡＢ]|図(?:版)?\s*\d*|別冊(?:No\.?)?\s*\d*|写真\s*\d*|選択式|択一式|正誤判定|公式公開問題)$/i.test(value);
}
