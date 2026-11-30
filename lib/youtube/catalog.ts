import "server-only";
import rows from "@/data/youtube/videos.json";
import { youtubeCatalogSchema } from "./schema";
import type { Question } from "@/lib/questions/types";
import type { QuestionVideoMatch, YoutubeVideo } from "./schema";

const videos = youtubeCatalogSchema.parse(rows)
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
const latestByQuestion = new Map<string, YoutubeVideo>();
for (const video of videos) {
  for (const id of video.questionIds) {
    if (!latestByQuestion.has(id)) latestByQuestion.set(id, video);
  }
}

export function findQuestionVideo(question: Pick<Question, "id" | "qNumber">): QuestionVideoMatch | undefined {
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
