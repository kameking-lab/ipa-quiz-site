import { buildIpaArchiveIndex } from "./build-ipa-archive-index";
import { prepareQuestionContentDates } from "./build-question-content-dates";
import { createHash } from "node:crypto";
import { createReadStream, existsSync, lstatSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pipeline } from "node:stream/promises";
import { createGunzip, gzipSync } from "node:zlib";
import { serialize } from "node:v8";
import { ALL_QUESTIONS, QUESTIONS_BY_EXAM } from "@/data/questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { buildTopicRedirects } from "@/lib/seo/build-topic-redirects";
import { getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import { openQuestionCorpus, QUESTION_CORPUS_DIR, STATIC_CORPUS_FILE, type QuestionCorpusManifest } from "@/lib/questions/corpus-files";
import { QUESTION_PAGE_INDEX_FILE, type QuestionPageIndex } from "@/lib/questions/question-page-index";
import { getQuestionCanonicalRepresentative, questionRedirects } from "@/lib/seo/question-canonical";
import { questionPagePath } from "@/lib/seo/question-url";
import type { ExamCode, Question } from "@/lib/questions/types";
import { createQuestionFigureIndex } from "@/lib/questions/question-figure-dimensions";

function summarizePool(questions: Question[]) {
  const hash = createHash("sha256");
  for (const question of questions) hash.update(JSON.stringify(question)).update("\n");
  return { count: questions.length, hash: hash.digest("hex") };
}

type PoolSummary = ReturnType<typeof summarizePool>;

function verifyPool(questions: Question[], expected: PoolSummary, label: string) {
  const actual = summarizePool(questions);
  if (actual.count !== expected.count || actual.hash !== expected.hash) {
    throw new Error(`Question corpus count, order or content mismatch: ${label}`);
  }
}

async function main() {
  const root = resolve(process.cwd());
  const dir = resolve(root, QUESTION_CORPUS_DIR);
  if (dirname(dir) !== join(root, "generated") || (existsSync(dir) && lstatSync(dir).isSymbolicLink())) {
    throw new Error("Unexpected question corpus output directory");
  }
  const writeContentDates = prepareQuestionContentDates(ALL_QUESTIONS);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const manifest: QuestionCorpusManifest = { version: 1, staticExams: {}, lazyExams: {} };
  const addFigureDimensions = createQuestionFigureIndex(root);
  const written = new Set<string>();
  let bytes = 0;
  function store(questions: Question[], filename?: string) {
    // Build and runtime both use Node 22. The standard V8 wire format avoids
    // allocating a corpus-sized UTF-16 JSON string on a cold server.
    const payload = serialize(questions);
    const payloadHash = createHash("sha256").update(payload).digest("hex");
    const file = filename ?? `${payloadHash}.v8.gz`;
    if (!written.has(file)) {
      const compressed = gzipSync(payload, { level: 6 });
      writeFileSync(join(dir, file), compressed);
      bytes += compressed.length;
      written.add(file);
    }
    return { entry: { file, count: questions.length }, payloadHash };
  }
  const pageIndex: QuestionPageIndex = { canonicalPaths: new Map(), canonicalIds: new Map(), candidates: [] };
  const staticQuestions: Question[] = [];
  const staticPools = new Map<ExamCode, PoolSummary>();
  for (const exam of Object.keys(QUESTIONS_BY_EXAM) as ExamCode[]) {
    const questions = QUESTIONS_BY_EXAM[exam]!;
    const withDimensions = await addFigureDimensions(questions);
    staticPools.set(exam, summarizePool(withDimensions));
    manifest.staticExams[exam] = store(withDimensions).entry;
    staticQuestions.push(...withDimensions);
    for (const [offset, question] of questions.entries()) {
      const { id, exam: questionExam, session, type, year, category, topicTags } = question;
      if (questionExam !== exam) throw new Error(`Question ${id} is in the wrong static exam pool: ${exam}`);
      const canonical = getQuestionCanonicalRepresentative(ALL_QUESTIONS, question);
      if (canonical.id !== id) {
        pageIndex.canonicalPaths.set(id, questionPagePath(canonical));
        pageIndex.canonicalIds.set(id, canonical.id);
      } else if (isPracticeReadyQuestion(question)) {
        pageIndex.candidates.push({ id, exam: questionExam, offset, session, type, year, category, topicTags });
      }
    }
  }
  const pageIndexBytes = gzipSync(serialize(pageIndex), { level: 6 });
  writeFileSync(join(root, QUESTION_PAGE_INDEX_FILE), pageIndexBytes);
  bytes += pageIndexBytes.length;
  const snapshot = store(staticQuestions, STATIC_CORPUS_FILE);
  manifest.staticCorpus = snapshot.entry;
  staticQuestions.length = 0;
  const lazyPools = new Map<ExamCode, PoolSummary>();
  for (const exam of getRegisteredExamCodes()) {
    const questions = await addFigureDimensions(await getQuestionsForExam(exam));
    lazyPools.set(exam, summarizePool(questions));
    manifest.lazyExams[exam] = store(questions).entry;
  }
  const manifestPath = join(dir, "manifest.json");
  writeFileSync(manifestPath, JSON.stringify(manifest));
  const corpus = openQuestionCorpus(root);
  if (JSON.stringify(corpus.staticCodes()) !== JSON.stringify([...staticPools.keys()]) ||
      JSON.stringify(corpus.lazyCodes()) !== JSON.stringify([...lazyPools.keys()])) {
    throw new Error("Question corpus exam codes or order mismatch");
  }
  // Read each pool through a fresh loader so its file cache can be released.
  for (const [exam, expected] of staticPools) {
    verifyPool(openQuestionCorpus(root).staticExamFile(exam), expected, `static/${exam}`);
  }
  for (const [exam, expected] of lazyPools) {
    verifyPool(openQuestionCorpus(root).lazyExam(exam), expected, `lazy/${exam}`);
  }
  // The runtime snapshot is a single V8 payload. Verify its ordered bytes
  // without deserializing and retaining the entire corpus again.
  const { staticCorpus } = JSON.parse(readFileSync(manifestPath, "utf8")) as QuestionCorpusManifest;
  if (staticCorpus?.file !== STATIC_CORPUS_FILE || staticCorpus.count !== snapshot.entry.count) {
    throw new Error("Question corpus snapshot entry mismatch");
  }
  const snapshotHash = createHash("sha256");
  await pipeline(createReadStream(join(dir, staticCorpus.file)), createGunzip(), async (chunks) => {
    for await (const chunk of chunks) snapshotHash.update(chunk);
  });
  if (snapshotHash.digest("hex") !== snapshot.payloadHash) {
    throw new Error("Question corpus snapshot content mismatch");
  }
  // Keep the small archive routing table in sync with the corpus used by this deployment.
  const redirects = questionRedirects(ALL_QUESTIONS);
  writeFileSync(join(root, "lib/seo/question-redirects.generated.json"), JSON.stringify(redirects, null, 2) + "\n");
  const archive = buildIpaArchiveIndex(ALL_QUESTIONS);
  const lines = Object.entries(archive).map(([paper, rules]) => `  ${JSON.stringify(paper)}: ${JSON.stringify(rules)}`);
  writeFileSync(join(root, "lib/seo/ipa-archive-index.json"), "{\n" + lines.join(",\n") + "\n}\n");
  const topicRedirectsPath = join(root, "lib/seo/topic-redirects.generated.json");
  const publishedTopicRedirects: Record<string, string[]> = JSON.parse(readFileSync(topicRedirectsPath, "utf8"));
  const groups = buildTopicRedirects(ALL_QUESTIONS.filter(isPracticeReadyQuestion), publishedTopicRedirects);
  // One destination per line keeps the checked-in development snapshot reviewable.
  const rows = Object.entries(groups).map(([path, names]) => `  ${JSON.stringify(path)}: ${JSON.stringify(names)}`);
  writeFileSync(topicRedirectsPath, `{\n${rows.join(",\n")}\n}\n`);
  writeContentDates();
  console.log(`[question-corpus] Verified ${ALL_QUESTIONS.length} questions, ${staticPools.size} static / ${lazyPools.size} lazy exams, ${written.size} files, ${(bytes / 1024 / 1024).toFixed(1)} MiB.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
