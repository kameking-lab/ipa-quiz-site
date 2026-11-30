import rows from "@/data/youtube/videos.json";
import { catalogSchemaWithQuestions, youtubeCatalogSchema } from "@/lib/youtube/schema";

async function main() {
  const videos = youtubeCatalogSchema.parse(rows);
  if (videos.length > 0) {
    const { ALL_QUESTIONS } = await import("@/data/questions");
    catalogSchemaWithQuestions(ALL_QUESTIONS).parse(videos);
  }
  console.log(`YouTube 動画台帳: ${videos.length}件を検証しました。`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
