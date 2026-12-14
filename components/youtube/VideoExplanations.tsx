import { ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Question } from "@/lib/questions/types";
import { findQuestionVideo } from "@/lib/youtube/catalog";
import { buildListeningVideoObject, buildVideoObject, youtubeWatchUrl } from "@/lib/youtube/presentation";
import type { YoutubeListeningVideo, YoutubeVideo } from "@/lib/youtube/schema";
import { YoutubePlayer } from "./YoutubePlayer";

type DisplayVideo = YoutubeVideo | YoutubeListeningVideo;

function VideoCard({ video, startSec }: { video: DisplayVideo; startSec?: number }) {
  return (
    <Card className="min-w-0 space-y-2 p-3">
      <p className="break-words text-sm font-semibold">{video.title}</p>
      <YoutubePlayer youtubeId={video.youtubeId} title={video.title} startSec={startSec} />
      <Button asChild variant="outline" size="sm" className="min-h-11">
        <a href={youtubeWatchUrl(video.youtubeId, startSec)} target="_blank" rel="noopener noreferrer">
          YouTubeで見る
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </Button>
    </Card>
  );
}

function VideoJsonLd({ videos }: { videos: readonly DisplayVideo[] }) {
  const graph = videos.map((video) => "from" in video ? buildVideoObject(video) : buildListeningVideoObject(video));
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />;
}

export function QuestionVideoExplanation({ question }: { question: Pick<Question, "id" | "qNumber"> }) {
  const match = findQuestionVideo(question);
  if (!match) return null;

  const { video, startSec } = match;
  return (
    <div className="mt-4 max-w-2xl space-y-2">
      <h3 className="text-base font-semibold">
        この問題の動画解説{startSec !== undefined && `（問${question.qNumber} から再生）`}
      </h3>
      <VideoJsonLd videos={[video]} />
      <VideoCard key={`${video.youtubeId}:${question.id}`} video={video} startSec={startSec} />
    </div>
  );
}

export function VideoExplanations({ videos }: { videos: readonly DisplayVideo[] }) {
  if (videos.length === 0) return null;

  return (
    <section aria-label="動画解説" className="mb-6 space-y-3">
      <h2 className="text-lg font-bold">動画解説</h2>
      <VideoJsonLd videos={videos} />
      <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {videos.map((video) => (
          <li key={video.youtubeId}><VideoCard video={video} /></li>
        ))}
      </ul>
    </section>
  );
}
