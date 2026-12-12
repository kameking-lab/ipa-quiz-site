import rows from "@/data/youtube/videos.json";
import listeningRows from "@/data/youtube/listening-videos.json";
import { catalogSchemaWithQuestions, youtubeCatalogSchema, youtubeListeningCatalogSchema } from "@/lib/youtube/schema";
import { resolveListeningVideoDestination } from "./lib/published-youtube";

async function main() {
  const videos = youtubeCatalogSchema.parse(rows);
  if (videos.length > 0) {
    const { ALL_QUESTIONS } = await import("@/data/questions");
    catalogSchemaWithQuestions(ALL_QUESTIONS).parse(videos);
  }
  const listening = youtubeListeningCatalogSchema.parse(listeningRows.published);
  if (listening.length > 0) {
    const { youtubeSiteRoutes } = await import("./lib/youtube-site-routes");
    const routes = youtubeSiteRoutes();
    for (const video of listening) {
      const target = resolveListeningVideoDestination(video, routes);
      if ("reason" in target) throw new Error(`${video.youtubeId}: ${target.reason}`);
    }
  }
  console.log(`YouTube 動画台帳: 設問解説 ${videos.length}件、聞き流し ${listening.length}件を検証しました。`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
