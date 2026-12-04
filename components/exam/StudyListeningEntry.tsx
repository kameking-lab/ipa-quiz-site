"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { z } from "zod";
import { Headphones, Pause, Play, RotateCcw, SkipForward, X } from "lucide-react";
import Link from "@/components/navigation/IntentLink";
import { listeningEpisode, type ListeningEpisode } from "@/mobile/shared/listening";
import { loadStudyFlags, questionAt, studyListening, supportsStudyListening, type ListeningState } from "@/mobile/src/study-listening";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { posthogCapture } from "@/lib/posthog";

const episodesResponse = z.object({ episodes: z.array(listeningEpisode) });
const playbackResponse = z.object({ url: z.url({ protocol: /^https$/ }), full: z.boolean() });
const playbackEndpoint = "/api/mobile/listening";
const speeds = [0.8, 1, 1.2, 1.5];
const controlClass = "inline-flex min-h-11 flex-wrap items-center justify-center gap-2 rounded-xl border border-border px-3 py-2";

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function StudyListeningEntry({ exam }: { exam: string }) {
  const [episodes, setEpisodes] = useState<ListeningEpisode[]>([]);
  const [selected, setSelected] = useState("");
  const [state, setState] = useState<ListeningState | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [opened, setOpened] = useState(false);
  const [pending, setPending] = useState(false);
  const [member, setMember] = useState(false);
  const [message, setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const playRequest = useRef<AbortController | null>(null);
  const episode = episodes.find(row => row.id === selected) ?? episodes.find(row => row.id === state?.id) ?? episodes[0];
  const active = state?.id === episode?.id ? state : null;

  useEffect(() => {
    if (!supportsStudyListening()) return;
    const controller = new AbortController();
    let enabled = true;
    const update = async () => {
      if (document.hidden || !navigator.onLine) return;
      const flags = await loadStudyFlags(controller.signal);
      if (controller.signal.aborted) return;
      if (!flags.listening) {
        if (enabled) { setEpisodes([]); setOpened(false); }
        enabled = false;
        return;
      }
      const response = await fetch(`${playbackEndpoint}?exam=${encodeURIComponent(exam)}`, { cache: "no-store", signal: controller.signal });
      if (!response.ok) return;
      const list = episodesResponse.parse(await response.json()).episodes;
      if (!controller.signal.aborted) { enabled = true; setEpisodes(list); }
    };
    const refresh = () => { void update().catch(() => {}); };
    const listener = studyListening.addListener("change", setState);
    void studyListening.state().then(value => { if (!controller.signal.aborted) setState(value); }).catch(() => {});
    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("online", refresh);
    const timer = window.setInterval(refresh, 30_000);
    return () => {
      controller.abort();
      playRequest.current?.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("online", refresh);
      void listener.then(handle => handle.remove()).catch(() => {});
    };
  }, [exam]);

  const id = episode?.id;
  useEffect(() => {
    if (!id) return;
    let current = true;
    void studyListening.position({ id }).then(position => { if (current) setSeconds(position.seconds); }).catch(() => {});
    return () => { current = false; };
  }, [id, opened]);

  useEffect(() => {
    if (opened && dialog.current && !dialog.current.open) dialog.current.showModal();
    if (!opened) return;
    const controller = new AbortController();
    void fetch("/api/mobile/entitlement", { cache: "no-store", signal: controller.signal }).then(response =>
      response.ok ? response.json() as Promise<{ entitlement?: { entitled?: boolean } }> : null
    ).then(value => { if (!controller.signal.aborted) setMember(value?.entitlement?.entitled === true); }).catch(() => {});
    return () => controller.abort();
  }, [opened]);

  if (!episode) return null;
  const progress = active?.seconds ?? seconds;
  const duration = active?.full ? episode.duration : episode.sampleDuration;
  const atSampleEnd = !member && episode.chapters.length > 10 && (active?.ended && !active.full ||
    !active && progress >= episode.sampleDuration && progress < episode.duration - 0.5);
  const question = questionAt(episode.chapters, progress);
  const status = active?.failed ? active.online ? "再生できませんでした。もう一度お試しください。" : "オフラインです。接続が戻ったら再開できます。" :
    active?.waiting ? "読み込み中…" : active?.ended ? "再生が終わりました" : "";

  async function start(restart = false) {
    if (!episode || playRequest.current) return;
    const controller = new AbortController();
    playRequest.current = controller;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch(`${playbackEndpoint}?id=${encodeURIComponent(episode.id)}`, {
        method: "POST", cache: "no-store", signal: controller.signal,
      });
      if (!response.ok) throw new Error("playback_unavailable");
      const { url, full } = playbackResponse.parse(await response.json());
      const chapters = (full ? episode.chapters : episode.chapters.slice(0, 10)).map(chapter => chapter.start);
      const limitedDuration = full ? episode.duration : episode.sampleDuration;
      if (!controller.signal.aborted) {
        setState(await studyListening.open({ id: episode.id, title: episode.title, edition: episode.edition,
          url, full, chapters, duration: limitedDuration, restart }));
        posthogCapture("study_listening_started", { exam, episode: episode.id, full });
      }
    } catch {
      if (!controller.signal.aborted) setMessage(navigator.onLine ? "再生できませんでした。もう一度お試しください。" : "オフラインです。接続が戻ったら再開できます。");
    } finally {
      playRequest.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  function control(command: "play" | "pause" | "back" | "next" | "speed", speed?: number) {
    if (!episode) return;
    void studyListening.control({ id: episode.id, command, speed }).then(setState)
      .catch(() => setMessage("操作できませんでした。もう一度お試しください。"));
  }

  function close(event?: SyntheticEvent<HTMLDialogElement>) {
    event?.preventDefault();
    setOpened(false);
  }

  return <>
    <button type="button" className="mt-3 flex min-h-11 w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-border px-4 py-2 text-left font-medium hover:bg-accent"
      onClick={() => { setMessage(""); setMember(false); setOpened(true); }}>
      <Headphones className="size-5 shrink-0" aria-hidden="true" />
      <span>聞き流し</span>
      <span className="text-muted-foreground">{progress > 1 && progress < episode.duration - 1 && question ? `問${question}の続きから` : `${episode.edition}　${Math.ceil(episode.duration / 60)}分`}</span>
    </button>
    {opened && <dialog ref={dialog} onCancel={close} aria-labelledby="study-listening-title" data-native-banner-exclude
      className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-xl backdrop:bg-black/60 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="study-listening-title" className="text-xl font-bold">聞き流し</h2>
        <button onClick={() => close()} aria-label="閉じる" className="grid min-h-11 min-w-11 place-items-center rounded-xl hover:bg-accent"><X aria-hidden="true" /></button>
      </div>
      <p className="mt-2 font-semibold">{episode.title}</p>
      {episodes.length > 1 ?
        <select aria-label="出題回" className="mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-3" value={episode.id}
          onChange={event => { setSelected(event.target.value); setSeconds(0); setMessage(""); }}>
          {episodes.map(row => <option key={row.id} value={row.id}>{row.edition}　{Math.ceil(row.duration / 60)}分</option>)}
        </select> : <p className="mt-1 text-muted-foreground">{episode.edition}</p>}
      {atSampleEnd ? <div className="mt-6 space-y-3">
        <p role="status">無料の10問を聞き終えました</p>
        <Link href="/billing" data-keep-click-in-app data-monthly-plan onClick={() => {
          close();
          posthogCapture("study_listening_upgrade_clicked", { exam, episode: episode.id });
        }}
          className="flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">続きを聞く　月額{PLAN_OFFER.priceYen}円</Link>
        <button className="min-h-11 underline underline-offset-4" disabled={pending} onClick={() => void start(true)}>最初から聞く</button>
      </div> : <div className="mt-6 space-y-4">
        <div className="flex flex-wrap justify-between gap-2">
          <span className="font-semibold">{question ? `問${question}` : ""}</span>
          <span className="tabular-nums text-muted-foreground">{clock(Math.min(progress, duration))} / {clock(duration)}</span>
        </div>
        <progress aria-label="再生位置" value={Math.min(progress, duration)} max={duration} className="h-2 w-full accent-primary" />
        <div className="flex flex-wrap gap-2">
          <button className={`${controlClass} grow bg-primary font-semibold text-primary-foreground`} disabled={pending}
            onClick={() => active?.playing || active?.waiting ? control("pause") : active && !active.failed && !active.ended ? control("play") : void start()}>
            {active?.playing || active?.waiting ? <><Pause className="size-4" aria-hidden="true" />一時停止</> : <><Play className="size-4" aria-hidden="true" />再生</>}
          </button>
          <button className={controlClass} disabled={!active || active.ended || active.failed} onClick={() => control("back")}><RotateCcw className="size-4" aria-hidden="true" />15秒戻る</button>
          <button className={controlClass} disabled={!active || active.ended || active.failed || !episode.chapters.some(chapter => chapter.start > progress + 0.5 && chapter.start < duration)}
            onClick={() => control("next")}><SkipForward className="size-4" aria-hidden="true" />次の問題</button>
        </div>
        <label className="flex flex-wrap items-center gap-2">再生速度
          <select className="min-h-11 rounded-xl border border-border bg-background px-3" value={active?.speed ?? 1} disabled={!active} onChange={event => control("speed", Number(event.target.value))}>
            {speeds.map(speed => <option key={speed} value={speed}>{speed}倍</option>)}
          </select>
        </label>
      </div>}
      {(message || status) && <p role="status" className="mt-3 text-muted-foreground">{message || status}</p>}
    </dialog>}
  </>;
}
