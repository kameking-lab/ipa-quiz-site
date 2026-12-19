// Replace just the player bridge in the isolated screenshot build. No audio requests.
import audio from "@/data/mobile/listening-audio.json";
import { listeningEpisode } from "../../shared/listening";
import type { ListeningState } from "../../src/study-listening";
export { correctAnswerFeedback, listeningQuestionLabel, loadStudyFlags } from "../../src/study-listening";

export const episode = listeningEpisode.parse(audio.find(row => row.id === "fp2-2025j-gakka-full"));
const seconds = Math.floor(episode.chapters[4].start) + 15;
const playing: ListeningState = {
  id: episode.id, seconds, speed: 1, seekable: true, playing: true, waiting: false,
  ended: false, failed: false, online: true, full: false,
};
export const supportsStudyListening = () => document.documentElement.dataset.scene === "02-listening";
export const studyListening = {
  state: async () => playing,
  position: async () => ({ seconds }),
  addListener: async () => ({ remove() {} }),
  async stop() {},
};
