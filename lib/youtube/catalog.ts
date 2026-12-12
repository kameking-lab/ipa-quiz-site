import "server-only";
import rows from "@/data/youtube/videos.json";
import listening from "@/data/youtube/listening-videos.json";
import { youtubeCatalogSchema, youtubeListeningCatalogSchema } from "./schema";
import type { Question } from "@/lib/questions/types";
import type { YoutubeVideo } from "./schema";

const videos = youtubeCatalogSchema.parse(rows)
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
const listeningVideos = youtubeListeningCatalogSchema.parse(listening.published)
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
const listeningByExam = Map.groupBy(listeningVideos, (video) => video.examCode);
const listeningByPaper = Map.groupBy(listeningVideos, (video) => video.libraryPaperId);
const latestByQuestion = new Map<string, YoutubeVideo>();
for (const video of videos) {
  for (const id of video.questionIds) {
    if (!latestByQuestion.has(id)) latestByQuestion.set(id, video);
  }
}

export function findQuestionVideo(question: Pick<Question, "id" | "qNumber">) {
  const video = latestByQuestion.get(question.id);
  if (!video) return undefined;

  const startSec = video.chapters?.find((chapter) => chapter.qNumber === question.qNumber)?.startSec;
  return { video, startSec };
}

export function listEditionVideos(examCode: string, year: number, periodCode: string): YoutubeVideo[] {
  return videos.filter((video) =>
    video.examCode === examCode && video.year === year && video.periodCode === periodCode
  ).sort((a, b) => a.sessionCode.localeCompare(b.sessionCode) || a.from - b.from);
}

export function listLatestExamVideos(examCode: string): YoutubeVideo[] {
  return videos.filter((video) => video.examCode === examCode).slice(0, 3);
}

export function listExamListeningVideos(examCode: string) {
  return listeningByExam.get(examCode) ?? [];
}

export function listEditionListeningVideos(examCode: string, year: number, periodCode: string) {
  return listExamListeningVideos(examCode).filter((video) =>
    !video.libraryPaperId && video.year === year && video.periodCode === periodCode
  );
}

export function listLibraryPaperListeningVideos(paperId: string) {
  return listeningByPaper.get(paperId) ?? [];
}
