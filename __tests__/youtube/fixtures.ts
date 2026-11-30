import type { YoutubeVideo } from "@/lib/youtube/schema";
import type { Question } from "@/lib/questions/types";

export const questions = Array.from({ length: 20 }, (_, index) => ({
  id: `ap-2025a-am-q${index + 1}`,
  exam: "ap",
  year: 2025,
  season: "autumn",
  session: "am",
  qNumber: index + 1,
} satisfies Pick<Question, "id" | "exam" | "year" | "season" | "session" | "qNumber">));

export const firstVideo = {
  youtubeId: "TestVideo01",
  channelHandle: "@kakomon-example",
  examCode: "ap",
  year: 2025,
  periodCode: "autumn",
  sessionCode: "am",
  from: 1,
  to: 10,
  questionIds: questions.slice(0, 10).map((q) => q.id),
  title: "応用情報技術者試験 2025年度秋期 午前 問1〜10",
  publishedAt: "2026-11-30T10:00:00+09:00",
  durationSec: 735,
  chapters: [
    { startSec: 0, label: "問1", qNumber: 1 },
    { startSec: 73, label: "問2", qNumber: 2 },
    { startSec: 720, label: "振り返り" },
  ],
} satisfies YoutubeVideo;

export const secondVideo = {
  ...firstVideo,
  youtubeId: "TestVideo02",
  from: 11,
  to: 20,
  questionIds: questions.slice(10).map((q) => q.id),
  title: "応用情報技術者試験 2025年度秋期 午前 問11〜20",
  publishedAt: "2026-11-30T02:00:00Z",
  chapters: undefined,
} satisfies YoutubeVideo;
