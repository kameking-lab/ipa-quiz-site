import { lstatSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { basename, dirname, isAbsolute, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { descriptionLinksTsv, resolvePublishedVideos } from "./lib/published-youtube";

async function main() {
  const [input, requestedOutput, ...extra] = process.argv.slice(2);
  if (!input || !requestedOutput || extra.length) {
    throw new Error("使い方: pnpm exec tsx --tsconfig scripts/tsconfig.question-corpus.json scripts/generate-youtube-description-links.ts <公開済み動画.tsv> <リポジトリ外の出力.tsv>");
  }
  const output = join(realpathSync(dirname(requestedOutput)), basename(requestedOutput));
  const repo = realpathSync(fileURLToPath(new URL("..", import.meta.url)));
  const fromRepo = relative(repo, output);
  if (!isAbsolute(fromRepo) && fromRepo !== ".." && !fromRepo.startsWith(`..${sep}`)) {
    throw new Error("出力先にはリポジトリ外のファイルを指定してください");
  }
  const outputInfo = lstatSync(output, { throwIfNoEntry: false });
  const sourcePath = realpathSync(input);
  if (sourcePath === output || (outputInfo && (!outputInfo.isFile() || outputInfo.nlink > 1))) {
    throw new Error("出力先には入力と異なる通常のファイルを指定してください");
  }

  const { youtubeSiteRoutes } = await import("./lib/youtube-site-routes");
  const { linked, skipped } = resolvePublishedVideos(readFileSync(sourcePath, "utf8"), youtubeSiteRoutes());
  writeFileSync(output, descriptionLinksTsv(linked));
  const fallback = linked.filter(({ destination }) => destination === "qualification");
  for (const { unitId, video } of fallback) {
    console.log(`${unitId}: ${video.libraryPaperId ?? `${video.year}-${video.periodCode}`} の回ページがないため資格ページを使用`);
  }
  for (const { unitId, reason } of skipped) console.error(`${unitId}: ${reason}`);
  console.log(`出力 ${linked.length}本（回ページ ${linked.length - fallback.length}本、資格ページ ${fallback.length}本）、対象外 ${skipped.length}本`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
