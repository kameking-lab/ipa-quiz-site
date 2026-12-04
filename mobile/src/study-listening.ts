import { Capacitor, registerPlugin, type PluginListenerHandle } from "@capacitor/core";
import { IOS_STUDY_FEATURES_PATH, studyFlags, studyFlagsOff } from "../shared/listening";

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
};

export const studyListening = registerPlugin<{
  position(input: { id: string }): Promise<{ seconds: number }>;
  state(): Promise<ListeningState>;
  open(input: { id: string; url: string; full: boolean; title: string; edition: string; duration: number; chapters: number[]; restart: boolean }): Promise<ListeningState>;
  control(input: { id: string; command: "play" | "pause" | "back" | "next" | "speed"; speed?: number }): Promise<ListeningState>;
  stop(): Promise<void>;
  clearSaved(): Promise<void>;
  haptic(): Promise<void>;
  addListener(event: "change", listener: (state: ListeningState) => void): Promise<PluginListenerHandle>;
}>("StudyListening");

export function supportsStudyListening() {
  return Capacitor.getPlatform() === "ios" && Capacitor.isPluginAvailable("StudyListening");
}

export async function loadStudyFlags(signal?: AbortSignal) {
  const controller = new AbortController();
  const cancel = () => controller.abort();
  const timer = window.setTimeout(cancel, 3300);
  if (signal?.aborted) cancel();
  else signal?.addEventListener("abort", cancel, { once: true });
  try {
    const response = await fetch(IOS_STUDY_FEATURES_PATH, {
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

export function questionAt(chapters: readonly { question: number; start: number }[], seconds: number) {
  for (let index = chapters.length - 1; index >= 0; index -= 1) {
    if (chapters[index].start <= seconds) return chapters[index].question;
  }
  return chapters[0]?.question;
}

export function correctAnswerFeedback(correct: boolean) {
  if (correct && supportsStudyListening()) void studyListening.haptic().catch(() => {});
}
