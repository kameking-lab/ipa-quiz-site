import { z } from "zod";

export const IOS_STUDY_FEATURES_PATH = "/api/mobile/study-features";
export const listeningId = z.string().regex(/^[a-z0-9][a-z0-9-]{0,99}$/);
export const listeningChapter = z.object({ question: z.number().int().positive(), start: z.number().min(0).max(28800) });
export const listeningEpisode = z.object({
  id: listeningId,
  exam: listeningId,
  title: z.string().min(1).max(100),
  edition: z.string().min(1).max(60),
  duration: z.number().positive().max(28800),
  sampleDuration: z.number().positive().max(28800),
  chapters: z.array(listeningChapter).min(1).max(300),
  sample: z.url({ protocol: /^https$/ }).refine(value => {
    const url = new URL(value);
    return /^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/.test(url.host) &&
      !url.username && !url.password && !url.search && !url.hash;
  }),
}).refine(({ duration, sampleDuration, chapters }) =>
  chapters.every(({ start }, index) => start < duration && (index === 0 || start > chapters[index - 1].start)) &&
  chapters[Math.min(chapters.length, 10) - 1].start < sampleDuration &&
  sampleDuration <= duration && (!chapters[10] || sampleDuration <= chapters[10].start));

export type ListeningEpisode = z.infer<typeof listeningEpisode>;
export const studyFlags = z.object({ listening: z.boolean(), interstitial: z.boolean(), reminder: z.boolean() });
export type StudyFlags = z.infer<typeof studyFlags>;
export const studyFlagsOn: StudyFlags = { listening: true, interstitial: true, reminder: true };
export const studyFlagsOff: StudyFlags = { listening: false, interstitial: false, reminder: false };
