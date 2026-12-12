/**
 * node --import tsx scripts/audit-ipa-written-coverage.ts [--json]
 *
 * 登録済みのIPA午後・科目Bについて、問題から確認した設問・枝問を照合する。
 * 設問構成が未確認の大問と、解答例から分かる参考件数は別に示す。
 * 文章の正確さや図版の中身は原本との目視照合が必要。
 */
import { execFile } from "node:child_process";
import { statSync } from "node:fs";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { AP_QUESTIONS } from "@/data/questions/ap";
import { AU_QUESTIONS } from "@/data/questions/au";
import { DB_QUESTIONS } from "@/data/questions/db";
import { ES_QUESTIONS } from "@/data/questions/es";
import { FE_QUESTIONS } from "@/data/questions/fe";
import { NW_QUESTIONS } from "@/data/questions/nw";
import { PM_QUESTIONS } from "@/data/questions/pm";
import { publishedQuestions } from "@/data/questions/published";
import { SA_QUESTIONS } from "@/data/questions/sa";
import { SC_QUESTIONS } from "@/data/questions/sc";
import { SG_QUESTIONS } from "@/data/questions/sg";
import { SM_QUESTIONS } from "@/data/questions/sm";
import { ST_QUESTIONS } from "@/data/questions/st";
import { inspectIpaWrittenCoverage } from "./lib/ipa-written-coverage";

const exams = {
  ap: AP_QUESTIONS, sc: SC_QUESTIONS, nw: NW_QUESTIONS, db: DB_QUESTIONS,
  es: ES_QUESTIONS, sa: SA_QUESTIONS, st: ST_QUESTIONS, pm: PM_QUESTIONS,
  sm: SM_QUESTIONS, au: AU_QUESTIONS, fe: FE_QUESTIONS, sg: SG_QUESTIONS,
};

const sessions = new Set(["pm", "pm1", "pm2", "kamoku-b"]);
function publicImagePath(url: string): string | undefined {
  if (/^\/(?!\/)[\w./-]+\.(?:webp|png|jpe?g|gif|svg)$/i.test(url) && !url.split("/").includes("..")) {
    return `public${url}`;
  }
}

async function main() {
  const groups = Object.entries(exams).map(([exam, questions]) => ({
    exam,
    questions: publishedQuestions(questions.filter((q) => q.license === "IPA-public" && sessions.has(q.session)))
      .sort((a, b) => b.year - a.year || a.season.localeCompare(b.season) ||
        a.session.localeCompare(b.session) || a.qNumber - b.qNumber),
  }));
  const assets = new Set(groups.flatMap(({ questions }) => questions.flatMap((q) => q.answerImageUrls ?? []))
    .map(publicImagePath).filter((path) => path !== undefined));
  // sparse checkout で省かれた画像だけは Git のインデックスで確認する。
  const { stdout } = await promisify(execFile)("git", ["ls-files", "-t", "-z", "--", ...assets], { encoding: "utf8" });
  const sparsePublicFiles = new Set(stdout.split("\0").filter((entry) => entry.startsWith("S ")).map((entry) => entry.slice(2)));
  function imageExists(url: string): boolean {
    const file = publicImagePath(url);
    return !!file && (statSync(resolve(file), { throwIfNoEntry: false })?.isFile() === true || sparsePublicFiles.has(file));
  }
  const details = groups.map(({ exam, questions }) => {
    const rows = questions.map((question) => inspectIpaWrittenCoverage(question, imageExists));
    return {
      exam,
      大問: rows.length,
      解答例欠落: rows.filter((q) => q.missingAnswer).length,
      解答欄欠落: rows.reduce((sum, q) => sum + q.missingAnswerParts.length, 0),
      解答画像確認待ち: rows.reduce((sum, q) => sum + q.imageAnswerParts.length, 0),
      出題趣旨対象: rows.filter((q) => q.intent).length,
      出題趣旨欠落: rows.filter((q) => q.missingIntent).length,
      大問解説欠落: rows.filter((q) => q.missingExplanation).length,
      解説対応未確認: rows.reduce((sum, q) => sum + q.unmarked.length, 0),
      解説対応未確認_参考: rows.reduce((sum, q) => sum + q.provisional.length, 0),
      設問構成未確認: rows.filter((q) => q.layoutSource === "unknown" || q.layoutSource === "range").length,
      画像欠落: rows.reduce((sum, q) => sum + q.missingImages.length, 0),
      レビュー保留: rows.filter((q) => q.needsReview).length,
      rows,
    };
  });
  if (process.argv.includes("--json")) {
    console.log(JSON.stringify(details, null, 2));
  } else {
    console.table(details, [
      "exam", "大問", "解答例欠落", "解答欄欠落", "解答画像確認待ち", "出題趣旨対象", "出題趣旨欠落",
      "大問解説欠落", "解説対応未確認", "解説対応未確認_参考", "設問構成未確認", "画像欠落", "レビュー保留",
    ]);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
