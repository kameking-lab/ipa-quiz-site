import { describe, expect, it, vi } from "vitest";
import { catalogSchemaWithQuestions, youtubeCatalogSchema } from "@/lib/youtube/schema";
import { buildVideoObject } from "@/lib/youtube/presentation";
import { findQuestionVideo, listEditionVideos, listLatestExamVideos } from "@/lib/youtube/catalog";
import { firstVideo, questions, secondVideo } from "./fixtures";

vi.mock("@/data/youtube/videos.json", async () => {
  const { firstVideo, secondVideo } = await import("./fixtures");
  return {
    default: [
      { ...firstVideo, youtubeId: "TestVideo00", publishedAt: "2026-11-29T00:00:00Z" },
      firstVideo,
      secondVideo,
      { ...firstVideo, youtubeId: "TestVideo03", year: 2024, periodCode: "spring", questionIds: ["ap-2024h-am-q1"] },
      { ...firstVideo, youtubeId: "TestVideo04", examCode: "sc", questionIds: ["sc-2025a-am2-q1"] },
    ],
  };
});

describe("YouTube catalog validation", () => {
  const schema = catalogSchemaWithQuestions(questions);

  it("accepts an empty catalog and complete question ranges with or without chapters", () => {
    expect(schema.parse([])).toEqual([]);
    expect(schema.parse([firstVideo, secondVideo])).toHaveLength(2);
  });

  it.each([
    { youtubeId: "bad/id" },
    { publishedAt: "2026-11-30" },
    { to: 8 },
    { questionIds: [...firstVideo.questionIds, firstVideo.questionIds[0]] },
    { chapters: [{ startSec: 735, label: "範囲外" }] },
    { chapters: [{ startSec: 10, label: "後" }, { startSec: 0, label: "先" }] },
    { chapters: [{ startSec: 0, label: "範囲外", qNumber: 11 }] },
  ])("rejects an invalid row (%o)", (change) => {
    expect(schema.safeParse([{ ...firstVideo, ...change }]).success).toBe(false);
  });

  it("rejects duplicate YouTube IDs", () => {
    expect(youtubeCatalogSchema.safeParse([firstVideo, firstVideo]).success).toBe(false);
  });

  it.each([
    { questionIds: [...firstVideo.questionIds.slice(0, -1), "missing"] },
    { questionIds: firstVideo.questionIds.slice(0, -1) },
    { sessionCode: "pm" },
  ])("rejects references outside the published edition, session or complete range (%o)", (change) => {
    const result = schema.safeParse([{ ...firstVideo, ...change }]);
    expect(result.error?.issues[0]?.path.slice(0, 2)).toEqual([0, "questionIds"]);
  });
});

describe("YouTube catalog lookups", () => {
  it("finds the latest matching video, preserving zero and leaving absent chapters unset", () => {
    expect(findQuestionVideo(questions[0])).toMatchObject({ video: { youtubeId: firstVideo.youtubeId }, startSec: 0 });
    expect(findQuestionVideo(questions[1])?.startSec).toBe(73);
    expect(findQuestionVideo(questions[2])?.startSec).toBeUndefined();
    expect(findQuestionVideo({ id: "missing", qNumber: 2 })).toBeUndefined();
  });

  it("filters the edition and returns the three latest qualification videos by instant", () => {
    expect(listEditionVideos("ap", 2025, "autumn").map((video) => video.from)).toEqual([1, 1, 11]);
    expect(listEditionVideos("ap", 2025, "spring")).toEqual([]);
    expect(listLatestExamVideos("ap").map((video) => video.youtubeId)).toEqual([
      "TestVideo02", "TestVideo01", "TestVideo03",
    ]);
  });
});

describe("VideoObject", () => {
  it("uses ISO duration, a static thumbnail, the privacy-enhanced player and chapter boundaries", () => {
    expect(buildVideoObject(firstVideo)).toEqual({
      "@type": "VideoObject",
      name: firstVideo.title,
      description: expect.stringContaining("問1〜10"),
      thumbnailUrl: "https://i.ytimg.com/vi/TestVideo01/mqdefault.jpg",
      uploadDate: firstVideo.publishedAt,
      duration: "PT12M15S",
      embedUrl: "https://www.youtube-nocookie.com/embed/TestVideo01",
      contentUrl: "https://www.youtube.com/watch?v=TestVideo01",
      hasPart: [
        { "@type": "Clip", name: "問1", startOffset: 0, endOffset: 73, url: "https://www.youtube.com/watch?v=TestVideo01&t=0s" },
        { "@type": "Clip", name: "問2", startOffset: 73, endOffset: 720, url: "https://www.youtube.com/watch?v=TestVideo01&t=73s" },
        { "@type": "Clip", name: "振り返り", startOffset: 720, endOffset: 735, url: "https://www.youtube.com/watch?v=TestVideo01&t=720s" },
      ],
    });
    const withoutChapters = buildVideoObject({ ...secondVideo, durationSec: 3600 });
    expect(withoutChapters.duration).toBe("PT1H");
    expect(withoutChapters).not.toHaveProperty("hasPart");
  });
});
