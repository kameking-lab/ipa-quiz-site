import { Capacitor, registerPlugin, type Plugin } from "@capacitor/core";
import { IOS_STUDY_FEATURES_PATH, studyFlags, studyFlagsOff } from "../shared/listening";

export type ListeningSleepTimer = "off" | "15" | "30" | "60" | "chapter";

export type ListeningState = {
  id?: string;
  seconds: number;
  speed: number;
  playing: boolean;
  waiting: boolean;
  ended: boolean;
  failed: boolean;
  online: boolean;
  full: boolean;
  seekable?: boolean;
  sleepTimer?: ListeningSleepTimer;
};

export type PlaybackCommand =
  | { command: "play" | "pause" | "back" | "next" }
  | { command: "speed"; speed: number }
  | { command: "seek"; seconds: number }
  | { command: "sleep"; timer: ListeningSleepTimer };

interface StudyListeningBridge extends Plugin {
  position(input: { id: string }): Promise<{ seconds: number }>;
  state(): Promise<ListeningState>;
  open(input: { id: string; url: string; full: boolean; title: string; edition: string; duration: number; chapters: number[]; restart: boolean }): Promise<ListeningState>;
  control(input: { id: string } & PlaybackCommand): Promise<ListeningState>;
  stop(): Promise<void>;
  clearSaved(): Promise<void>;
  haptic(): Promise<void>;
}

export const studyListening = registerPlugin<StudyListeningBridge>("StudyListening");

export function supportsStudyListening() {
  return Capacitor.getPlatform() === "ios" && Capacitor.isPluginAvailable("StudyListening");
}

export async function loadStudyFlags(signal?: AbortSignal, feature?: "interstitial") {
  const controller = new AbortController();
  const cancel = () => controller.abort();
  const timer = window.setTimeout(cancel, 3300);
  if (signal?.aborted) cancel();
  else signal?.addEventListener("abort", cancel, { once: true });
  try {
    const path = feature === "interstitial" ? `${IOS_STUDY_FEATURES_PATH}?for=interstitial` : IOS_STUDY_FEATURES_PATH;
    const response = await fetch(path, {
      cache: "no-store",
      signal: controller.signal,
    });
    return response.ok ? studyFlags.parse(await response.json()) : studyFlagsOff;
  } catch {
    return studyFlagsOff;
  } finally {
    window.clearTimeout(timer);
    signal?.removeEventListener("abort", cancel);
  }
}

export function listeningQuestionLabel(chapters: readonly { question: number; start: number }[], seconds: number) {
  let index = chapters.length - 1;
  while (index > 0 && chapters[index].start > seconds) index -= 1;
  const number = chapters[index]?.question;
  if (number === undefined) return "";
  const repeated = chapters.some((chapter, otherIndex) => index !== otherIndex && chapter.question === number);
  return repeated ? `問${number}（収録${index + 1}問目）` : `問${number}`;
}

export function correctAnswerFeedback(correct: boolean) {
  if (correct && supportsStudyListening()) void studyListening.haptic().catch(() => {});
}
