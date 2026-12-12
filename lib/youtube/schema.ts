import { z } from "zod";
import { QUESTION_SEASONS, type Question } from "@/lib/questions/types";

const questionNumber = z.int().positive();
const chapterSchema = z.strictObject({
  startSec: z.int().nonnegative(),
  label: z.string().trim().min(1),
  qNumber: questionNumber.optional(),
});

const videoFields = {
  youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
  channelHandle: z.string().regex(/^@[^\s/?#@]+$/u),
  examCode: z.string().regex(/^[a-z0-9-]+$/),
  year: z.int().min(1900).max(9999),
  periodCode: z.enum(QUESTION_SEASONS),
  sessionCode: z.string().regex(/^[A-Za-z0-9-]+$/),
  title: z.string().trim().min(1),
  publishedAt: z.iso.datetime({ offset: true }),
};

export const youtubeListeningVideoSchema = z.strictObject({
  ...videoFields,
  libraryPaperId: z.string().regex(/^[a-z0-9-]+$/i).optional(),
});

export type YoutubeListeningVideo = z.infer<typeof youtubeListeningVideoSchema>;

const videoSchema = z.strictObject({
  ...videoFields,
  from: questionNumber,
  to: questionNumber,
  questionIds: z.array(z.string().trim().min(1)).nonempty(),
  durationSec: z.int().positive(),
  chapters: z.array(chapterSchema).optional(),
}).superRefine((video, ctx) => {
  if (video.to < video.from) {
    ctx.addIssue({ code: "custom", path: ["to"], message: "to must be at least from" });
  }
  if (new Set(video.questionIds).size !== video.questionIds.length) {
    ctx.addIssue({ code: "custom", path: ["questionIds"], message: "Duplicate question IDs" });
  }

  let previousStart = -1;
  const chapterQuestions = new Set<number>();
  for (const [index, chapter] of (video.chapters ?? []).entries()) {
    if (chapter.startSec <= previousStart || chapter.startSec >= video.durationSec) {
      ctx.addIssue({ code: "custom", path: ["chapters", index, "startSec"], message: "Chapter starts must increase and precede the end of the video" });
    }
    previousStart = chapter.startSec;
    if (chapter.qNumber === undefined) continue;
    if (chapter.qNumber < video.from || chapter.qNumber > video.to || chapterQuestions.has(chapter.qNumber)) {
      ctx.addIssue({ code: "custom", path: ["chapters", index, "qNumber"], message: "Expected a distinct question number in the video range" });
    }
    chapterQuestions.add(chapter.qNumber);
  }
});

export type YoutubeVideo = z.infer<typeof videoSchema>;

function checkUniqueYoutubeIds(videos: { youtubeId: string }[], ctx: z.RefinementCtx) {
  const ids = new Set<string>();
  for (const [index, video] of videos.entries()) {
    if (ids.has(video.youtubeId)) {
      ctx.addIssue({ code: "custom", path: [index, "youtubeId"], message: "Duplicate YouTube ID" });
    }
    ids.add(video.youtubeId);
  }
}

export const youtubeCatalogSchema = z.array(videoSchema).superRefine(checkUniqueYoutubeIds);
export const youtubeListeningCatalogSchema = z.array(youtubeListeningVideoSchema).superRefine(checkUniqueYoutubeIds);

type QuestionReference = Pick<Question, "id" | "exam" | "year" | "season" | "session" | "qNumber">;

export function catalogSchemaWithQuestions(questions: readonly QuestionReference[]) {
  const byId = new Map(questions.map((question) => [question.id, question]));

  return youtubeCatalogSchema.superRefine((videos, ctx) => {
    for (const [index, video] of videos.entries()) {
      const numbers = new Set<number>();
      for (const [idIndex, id] of video.questionIds.entries()) {
        const q = byId.get(id);
        if (!q || q.exam !== video.examCode || q.year !== video.year ||
            q.season !== video.periodCode || q.session !== video.sessionCode ||
            q.qNumber < video.from || q.qNumber > video.to) {
          ctx.addIssue({
            code: "custom",
            path: [index, "questionIds", idIndex],
            message: `No published question ${id} in the listed exam, period, session and range`,
          });
        } else {
          numbers.add(q.qNumber);
        }
      }
      if (numbers.size !== video.to - video.from + 1) {
        ctx.addIssue({ code: "custom", path: [index, "questionIds"], message: "Question IDs must cover the full from–to range" });
      }
    }
  });
}
