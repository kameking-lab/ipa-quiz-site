import { describe, expect, it } from "vitest";
import { listeningEpisode } from "../shared/listening";
import { nextFreePracticeReminder, sameReminderDay } from "../shared/study-reminder-plan";
import { listeningQuestionLabel } from "../src/study-listening";

const episode = {
  id: "test-episode",
  exam: "fp2",
  title: "試験",
  edition: "2025年度",
  duration: 240,
  sampleDuration: 119.95,
  sample: "https://samples.public.blob.vercel-storage.com/ios-audio/test-episode.sample.m4a",
  chapters: Array.from({ length: 12 }, (_, i) => ({ question: i + 1, start: 20 + 10 * i })),
};

describe("listening boundaries", () => {
  it("accepts a free track ending before question 11 and rejects a track crossing that boundary", () => {
    expect(listeningEpisode.safeParse(episode).success).toBe(true);
    expect(listeningEpisode.safeParse({ ...episode, sampleDuration: 121 }).success).toBe(false);
  });

  it("rejects unordered chapters and private URLs in the public catalog", () => {
    expect(listeningEpisode.safeParse({ ...episode, chapters: [...episode.chapters].reverse() }).success).toBe(false);
    expect(listeningEpisode.safeParse({ ...episode, sample: episode.sample.replace("public", "private") }).success).toBe(false);
  });

  it("keeps published question labels even when their numbering is non-consecutive", () => {
    const chapters = [{ question: 21, start: 2 }, { question: 27, start: 40 }];
    expect(listeningQuestionLabel(chapters, 0)).toBe("問21");
    expect(listeningQuestionLabel(chapters, 39.99)).toBe("問21");
    expect(listeningQuestionLabel(chapters, 40)).toBe("問27");
    expect(listeningQuestionLabel([...chapters, { question: 21, start: 80 }], 80)).toBe("問21（収録3問目）");
  });
});

describe("tomorrow's free practice reminder", () => {
  it.each([[22, 0, 8, 0], [7, 59, 8, 0], [8, 5, 8, 5], [21, 59, 21, 59]])(
    "schedules %d:%d tomorrow at %d:%d", (hour, minute, nextHour, nextMinute) => {
      const now = new Date(2099, 11, 31, hour, minute);
      const next = nextFreePracticeReminder(now);
      expect(next).toEqual(new Date(2100, 0, 1, nextHour, nextMinute));
      expect(sameReminderDay(now, next)).toBe(false);
    });
});
