import { createWriteStream } from "node:fs";
import { mkdir, mkdtemp, realpath, rename, rmdir, unlink, writeFile } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { parseArgs } from "node:util";
import { assignSittings, loadPublicCorpus, type FrequencyQuestion } from "./corpus";
import { combineScores, jaccard, jaccardFromCounts, prepareQuestionText } from "./scoring";

const minimumScore = 0.15;
const sampleLimit = 15;
const sampleEdges = [0.15, 0.30, 0.45, 0.60, 0.75, 0.90, 1.00];
const sampleBands = sampleEdges.slice(0, -1).map((low, i) => ({ low, high: sampleEdges[i + 1] }));

type Prepared = FrequencyQuestion & ReturnType<typeof prepareQuestionText>;
type Postings = Map<string, number[]>;
type Pair = ReturnType<typeof makePair>;
interface Sample {
  pair: Pair;
  a: Prepared;
  b: Prepared;
}

function makePair(a: Prepared, b: Prepared, scores: TextPairScores) {
  const describe = ({ question, sitting, answer, stem }: Prepared) => ({
    id: question.id,
    sitting,
    answerStatus: answer.status,
    hasStemText: stem.size > 0,
    hasFigure: question.hasImage || Boolean(question.imageUrls?.length || Object.keys(question.choiceImageUrls ?? {}).length),
  });
  return {
    session: a.question.session,
    a: describe(a),
    b: describe(b),
    ...scores,
    stemOnly: scores.answerScore === null,
  };
}

function addToIndex(index: Postings, grams: Set<string>, position: number) {
  for (const gram of grams) {
    const posting = index.get(gram);
    if (posting) posting.push(position);
    else index.set(gram, [position]);
  }
}

class Distribution {
  readonly histogram = Array<number>(20).fill(0);
  readonly samples = sampleBands.map(() => [] as Sample[]);
  readonly bandCounts = sampleBands.map(() => 0);
  eligiblePairs = 0;
  indexedPairs = 0;
  retainedPairs = 0;
  exactStemPairs = 0;
  private seed = 7;

  addSample(sample: Sample) {
    const band = sampleBands.findIndex(({ high }, i) => sample.pair.combinedScore < high || i === sampleBands.length - 1);
    const count = ++this.bandCounts[band];
    const selected = this.samples[band];
    if (selected.length < sampleLimit) {
      selected.push(sample);
      return;
    }
    // Reservoir sampling with a fixed seed keeps runs reproducible and covers
    // the whole corpus, independent of the order in which the bands fill.
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
    const index = Math.floor(this.seed / 2 ** 32 * count);
    if (index < sampleLimit) selected[index] = sample;
  }
}

export interface TextPairScores {
  questionScore: number;
  answerScore: number | null;
  combinedScore: number;
  choicesScore: number | null;
}

function* scoreSession(questions: Prepared[], result?: Distribution, from = -Infinity) {
  questions.sort((a, b) => a.sitting.year - b.sitting.year ||
    a.sitting.id.localeCompare(b.sitting.id) || a.question.id.localeCompare(b.question.id));
  const stems: Postings = new Map();
  const answers: Postings = new Map();
  const stemOverlap = new Uint32Array(questions.length);
  const answerOverlap = new Uint32Array(questions.length);
  const candidates: number[] = [];
  let sittingStart = 0;

  for (const [position, a] of questions.entries()) {
    if (position > 0 && a.sitting.id !== questions[position - 1].sitting.id) sittingStart = position;
    if (a.sitting.year < from) {
      addToIndex(stems, a.stem, position);
      addToIndex(answers, a.answer.grams, position);
      continue;
    }
    if (result) result.eligiblePairs += sittingStart;

    function accumulate(index: Postings, grams: Set<string>, overlaps: Uint32Array) {
      for (const gram of grams) {
        const posting = index.get(gram);
        if (!posting) continue;
        for (const other of posting) {
          if (other >= sittingStart) break;
          if (stemOverlap[other] === 0 && answerOverlap[other] === 0) candidates.push(other);
          overlaps[other]++;
        }
      }
    }

    accumulate(stems, a.stem, stemOverlap);
    accumulate(answers, a.answer.grams, answerOverlap);
    // Pairs absent from both indexes have exactly zero composite similarity.
    if (result) {
      result.indexedPairs += candidates.length;
      result.histogram[0] += sittingStart - candidates.length;
    }

    for (const other of candidates) {
      const b = questions[other];
      const questionScore = jaccardFromCounts(stemOverlap[other], a.stem.size, b.stem.size);
      const answerScore = a.answer.grams.size && b.answer.grams.size
        ? jaccardFromCounts(answerOverlap[other], a.answer.grams.size, b.answer.grams.size)
        : null;
      stemOverlap[other] = 0;
      answerOverlap[other] = 0;
      const combinedScore = combineScores(questionScore, answerScore);
      if (result) {
        result.histogram[Math.min(19, Math.floor(combinedScore * 20))]++;
        if (questionScore === 1) result.exactStemPairs++;
      }
      if (combinedScore < minimumScore) continue;

      yield { a: b, b: a, scores: {
        questionScore, answerScore, combinedScore,
        choicesScore: a.choices.size && b.choices.size ? jaccard(a.choices, b.choices) : null,
      } };
    }
    candidates.length = 0;
    addToIndex(stems, a.stem, position);
    addToIndex(answers, a.answer.grams, position);
  }
}

function excerpt(text: string): string {
  const chars = Array.from(text.trim());
  const shortened = chars.length > 300 ? chars.slice(0, 299).join("") + "…" : chars.join("");
  return shortened.split(/\r?\n/u).map(line => `> ${line}`).join("\n");
}

function renderSamples(exam: string, result: Distribution): string {
  const lines = [`# ${exam} 類似ペアの抜き取り`, "", "各帯から固定シードで最大15ペア。本文・正解は各300文字まで。", ""];
  for (const [i, { low, high }] of sampleBands.entries()) {
    const selected = result.samples[i].sort((a, b) => a.pair.combinedScore - b.pair.combinedScore);
    lines.push(`## ${low.toFixed(2)}–${high.toFixed(2)}（${selected.length} / ${result.bandCounts[i]}ペア）`, "");
    for (const { pair, a, b } of selected) {
      const score = (value: number | null) => value?.toFixed(3) ?? "比較不可";
      lines.push(`### 合成 ${score(pair.combinedScore)} / 本文 ${score(pair.questionScore)} / 正解 ${score(pair.answerScore)} / 全選択肢 ${score(pair.choicesScore)}`, "");
      for (const item of [a, b]) {
        const q = item.question;
        lines.push(
          `**${q.id} — ${item.sitting.label} / ${q.session}**`,
          "",
          excerpt(item.stemText || q.question || "（本文なし）"),
          "",
          `正解（${item.answer.status}）`,
          "",
          excerpt(item.answer.text || "（正解本文なし）"),
          "",
        );
      }
    }
  }
  return lines.join("\n");
}

function renderDistribution(exam: string, session: string, questions: Prepared[], result: Distribution, seconds: number): string {
  const statuses = new Map<string, number>();
  for (const q of questions) statuses.set(q.answer.status, (statuses.get(q.answer.status) ?? 0) + 1);
  return [
    `# ${exam} の合成スコア分布`,
    "",
    `- 科目 ${session}`,
    `- 問題数 ${questions.length}（実施回が特定できる問題 ${questions.filter(q => q.sitting.kind === "sitting").length}、本文を比較できない問題 ${questions.filter(q => q.stem.size === 0).length}）`,
    `- 正解の比較可否 ${[...statuses].sort(([a], [b]) => a.localeCompare(b)).map(([status, count]) => `${status} ${count}問`).join("、")}`,
    `- 異なる実施回・同一科目のペア ${result.eligiblePairs}`,
    `- 本文または比較可能な正解に共通グラムがあるペア ${result.indexedPairs}`,
    `- 保存ペア（合成 0.15 以上） ${result.retainedPairs}`,
    `- 正規化した本文のグラム集合が一致するペア ${result.exactStemPairs}`,
    `- データ読込・計算・ペア書出し ${seconds.toFixed(2)} 秒`,
    "",
    "全収録年度が比較対象。実施回が分からない公表版、同じ回、別科目のペアは対象外。",
    "文字3-gramのJaccard係数を使用。3文字未満は正規化した全文を1要素として扱う。",
    "合成は本文90%・正解10%。片方でも正解を比較できなければ本文のみ。全選択肢は参考値。",
    "区間は下端を含み、上端を含まない。最終区間は1.00を含む。",
    "",
    "| 合成スコア | 件数 |",
    "| --- | ---: |",
    ...result.histogram.map((count, i) => `| ${(i / 20).toFixed(2)}–${((i + 1) / 20).toFixed(2)} | ${count} |`),
    "",
  ].join("\n");
}

async function scratchDirectory(path: string) {
  const root = await realpath(process.cwd());
  const outsideProject = (destination: string) => {
    const fromRoot = relative(root, destination);
    return fromRoot === ".." || fromRoot.startsWith(".." + sep) || isAbsolute(fromRoot);
  };
  if (!outsideProject(resolve(path))) throw new Error("作業ツリー外の一時ディレクトリを指定してください。");
  await mkdir(path, { recursive: true });
  const scratch = await realpath(path);
  if (!outsideProject(scratch)) throw new Error("作業ツリー外の一時ディレクトリを指定してください。");
  return scratch;
}

function* scoredPairs(questions: Prepared[], from: number, result?: Distribution) {
  const bySession = new Map<string, Prepared[]>();
  for (const q of questions) {
    if (q.sitting.kind !== "sitting") continue;
    const section = bySession.get(q.question.session) ?? [];
    section.push(q);
    bySession.set(q.question.session, section);
  }
  for (const section of bySession.values()) yield* scoreSession(section, result, from);
}

function* pairLines(questions: Prepared[], result: Distribution) {
  let lines = "";
  for (const { a, b, scores } of scoredPairs(questions, -Infinity, result)) {
    const pair = makePair(a, b, scores);
    result.retainedPairs++;
    result.addSample({ pair, a, b });
    lines += JSON.stringify(pair) + "\n";
    if (lines.length >= 64 * 1024) {
      yield lines;
      lines = "";
    }
  }
  if (lines) yield lines;
}

export function similarityScores(rows: readonly FrequencyQuestion[], from: number) {
  return scoredPairs(rows.map(item => ({ ...item, ...prepareQuestionText(item.question) })), from);
}

export function similarityPairLines(rows: readonly FrequencyQuestion[]) {
  const questions = rows.map(item => ({ ...item, ...prepareQuestionText(item.question) }));
  return pairLines(questions, new Distribution());
}

async function main() {
  const started = performance.now();
  const { positionals: [exam, extra], values } = parseArgs({
    allowPositionals: true,
    options: { scratch: { type: "string" }, session: { type: "string" } },
  });
  if (!exam || extra || !values.scratch) throw new Error("使い方: similarity.ts <exam> --scratch <dir> [--session <session>]");
  const { exams, questionsFor } = await loadPublicCorpus();
  const code = exams.find(code => code === exam);
  if (!code) throw new Error("公開資格の exam コードを指定してください。");

  const questions = assignSittings(code, questionsFor(code))
    .filter(item => values.session === undefined || item.question.session === values.session)
    .map(item => ({ ...item, ...prepareQuestionText(item.question) }));
  if (!questions.length) throw new Error("指定された科目に収録問題がありません。");
  const output = await scratchDirectory(values.scratch);
  const dir = join(output, exam);
  await mkdir(dir, { recursive: true });
  if (await realpath(dir) !== dir) throw new Error("資格別の一時ディレクトリにシンボリックリンクは使えません。");
  const temporary = await mkdtemp(join(dir, ".frequency-"));
  const files = ["pairs.jsonl", "dist.md", "samples.md"];
  const result = new Distribution();
  try {
    await pipeline(Readable.from(pairLines(questions, result)), createWriteStream(join(temporary, files[0])));
    const seconds = (performance.now() - started) / 1000;
    await writeFile(join(temporary, files[1]), renderDistribution(exam, values.session ?? "全科目", questions, result, seconds));
    await writeFile(join(temporary, files[2]), renderSamples(exam, result));
    for (const file of files) await rename(join(temporary, file), join(dir, file));
    console.log(`${exam}: ${questions.length}問、${result.eligiblePairs}ペア中${result.retainedPairs}ペア保存、${seconds.toFixed(2)}秒。`);
  } finally {
    for (const file of files) {
      await unlink(join(temporary, file)).catch((error: NodeJS.ErrnoException) => {
        if (error.code !== "ENOENT") throw error;
      });
    }
    await rmdir(temporary);
  }
}

if (require.main === module) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}
