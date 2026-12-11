import { buildIpaArchiveIndex } from "./build-ipa-archive-index";
import { prepareQuestionContentDates } from "./build-question-content-dates";
import { createHash } from "node:crypto";
import { existsSync, lstatSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { serialize } from "node:v8";
import { ALL_QUESTIONS, QUESTIONS_BY_EXAM } from "@/data/questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { buildTopicRedirects } from "@/lib/seo/build-topic-redirects";
import { getAllQuestionsLazy, getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import { openQuestionCorpus, QUESTION_CORPUS_DIR, STATIC_CORPUS_FILE, type QuestionCorpusManifest } from "@/lib/questions/corpus-files";
import { QUESTION_PAGE_INDEX_FILE, type QuestionPageIndex } from "@/lib/questions/question-page-index";
import { getQuestionCanonicalRepresentative } from "@/lib/seo/question-canonical";
import { questionPagePath } from "@/lib/seo/question-url";
import type { ExamCode, Question } from "@/lib/questions/types";
import { createQuestionFigureIndex } from "./question-figure-dimensions";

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
    const file = filename ?? `${createHash("sha256").update(payload).digest("hex")}.v8.gz`;
    if (!written.has(file)) {
      const compressed = gzipSync(payload, { level: 6 });
      writeFileSync(join(dir, file), compressed);
      if (!gunzipSync(readFileSync(join(dir, file))).equals(payload)) {
        throw new Error(`Question corpus write mismatch: ${file}`);
      }
      bytes += compressed.length;
      written.add(file);
    }
    return { file, count: questions.length };
  }
  const pageIndex: QuestionPageIndex = { canonicalPaths: new Map(), candidates: [] };
  const staticQuestions: Question[] = [];
  for (const [exam, questions] of Object.entries(QUESTIONS_BY_EXAM)) {
    const withDimensions = await addFigureDimensions(questions);
    manifest.staticExams[exam as ExamCode] = store(withDimensions);
    staticQuestions.push(...withDimensions);
    for (const [offset, question] of questions.entries()) {
      const { id, exam: questionExam, session, type, year, category, topicTags } = question;
      if (questionExam !== exam) throw new Error(`Question ${id} is in the wrong static exam pool: ${exam}`);
      const canonical = getQuestionCanonicalRepresentative(ALL_QUESTIONS, question);
      if (canonical !== question) pageIndex.canonicalPaths.set(id, questionPagePath(canonical));
      if (isPracticeReadyQuestion(question)) {
        pageIndex.candidates.push({ id, exam: questionExam, offset, session, type, year, category, topicTags });
      }
    }
  }
  const pageIndexBytes = gzipSync(serialize(pageIndex), { level: 6 });
  writeFileSync(join(root, QUESTION_PAGE_INDEX_FILE), pageIndexBytes);
  bytes += pageIndexBytes.length;
  manifest.staticCorpus = store(staticQuestions, STATIC_CORPUS_FILE);
  const lazy = new Map<ExamCode, Question[]>();
  for (const exam of getRegisteredExamCodes()) {
    const questions = await addFigureDimensions(await getQuestionsForExam(exam));
    lazy.set(exam, questions);
    manifest.lazyExams[exam] = store(questions);
  }
  writeFileSync(join(dir, "manifest.json"), JSON.stringify(manifest));
  // Keep the small archive routing table in sync with the corpus used by this deployment.
  const archive = buildIpaArchiveIndex(ALL_QUESTIONS);
  const lines = Object.entries(archive).map(([paper, rules]) => `  ${JSON.stringify(paper)}: ${JSON.stringify(rules)}`);
  writeFileSync(join(root, "lib/seo/ipa-archive-index.json"), "{\n" + lines.join(",\n") + "\n}\n");
  const restored = openQuestionCorpus();
  function same(actual: Question[], expected: Question[], label: string) {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(`Question corpus mismatch: ${label}`);
  }
  same(restored.staticCodes().flatMap(restored.staticExam), staticQuestions, "static order and content");
  for (const [exam, questions] of lazy) same(restored.lazyExam(exam), questions, exam);
  same(restored.lazyCodes().flatMap(restored.lazyExam),
    await addFigureDimensions(await getAllQuestionsLazy()), "lazy order and content");
  const groups = buildTopicRedirects(ALL_QUESTIONS.filter(isPracticeReadyQuestion));
  // One destination per line keeps the checked-in development snapshot reviewable.
  const rows = Object.entries(groups).map(([path, names]) => `  ${JSON.stringify(path)}: ${JSON.stringify(names)}`);
  writeFileSync(join(root, "lib/seo/topic-redirects.generated.json"), `{\n${rows.join(",\n")}\n}\n`);
  writeContentDates();
  console.log(`[question-corpus] Verified ${ALL_QUESTIONS.length} questions, ${restored.staticCodes().length} static / ${restored.lazyCodes().length} lazy exams, ${written.size} files, ${(bytes / 1024 / 1024).toFixed(1)} MiB.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
