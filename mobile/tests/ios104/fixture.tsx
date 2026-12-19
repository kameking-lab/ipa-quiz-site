import { registerPlugin } from "@capacitor/core";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { StudyListeningEntry } from "@/components/exam/StudyListeningEntry";
import { PracticeBreak } from "@/components/quiz/PracticeBreak";
import { FreePracticeReminder } from "@/components/quiz/FreePracticeReminder";
import { ExamListeningLink } from "@/components/youtube/ExamListeningLink";
import { handleNativeExternalLink } from "../../src/external-link";
import { correctAnswerFeedback } from "../../src/study-listening";
import "../../src/native.css";

const demo = {
  id: "ios104-test",
  exam: "fixture",
  title: "ファイナンシャル・プランニング技能検定2級",
  edition: "2025年度",
  duration: 60,
  sampleDuration: 28,
  sample: "https://fixture.public.blob.vercel-storage.com/ios-audio/ios104-test.sample.m4a",
  chapters: Array.from({ length: 16 }, (_, i) => ({ question: i + 1, start: 3 + i * 2.5 })),
};
const simulator = registerPlugin<{
  showAd(): Promise<{ dismissed: boolean; showPlanHint: boolean }>;
  advanceAdDay(): Promise<void>;
  purchase(): Promise<{ member: boolean }>;
  member(): Promise<{ member: boolean }>;
  network(input: { online: boolean }): Promise<void>;
  pending(): Promise<{ body?: string; date?: string }>;
}>("Ios104Simulation");
const screenshot = new URL(location.href).searchParams.has("screenshot");
const actualFetch = window.fetch.bind(window);
if (new URL(location.href).searchParams.has("lookupProbe")) {
  const status = document.createElement("p");
  status.textContent = "Lookup CORS: pending";
  document.body.prepend(status);
  void actualFetch("https://itunes.apple.com/lookup?bundleId=jp.kakomon-ai.app&country=jp", {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(12_000),
  }).then(async (response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    status.textContent = Array.isArray(data.results) ? "Lookup CORS: readable" : "Lookup CORS: invalid body";
  }).catch(() => { status.textContent = "Lookup CORS: unavailable"; });
}
window.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input), location.href);
  if (url.pathname === "/api/mobile/study-features") {
    return Response.json({ listening: true, interstitial: true, reminder: true });
  }
  if (url.pathname === "/api/mobile/listening") {
    if (init?.method !== "POST") return Response.json({ episodes: [demo] });
    const member = !screenshot && (await simulator.member()).member;
    return Response.json({
      full: member,
      url: member ? "https://fixture.private.blob.vercel-storage.com/ios-audio/ios104-test.full.m4a" : demo.sample,
    });
  }
  if (url.pathname === "/api/mobile/entitlement") {
    return Response.json({ entitlement: { entitled: !screenshot && (await simulator.member()).member } });
  }
  if (url.protocol === "https:" && url.hostname !== location.hostname) return new Response(null, { status: 404 });
  return actualFetch(input, init);
};

const button = "min-h-11 rounded-xl border border-border px-4 py-2 text-left font-medium";
const cta = "min-h-12 w-full rounded-xl bg-primary px-4 py-2 text-balance font-semibold text-primary-foreground";
const completedPractice = "ios104-qa-practice-completed";
const views = { home: "資格を選ぶ", exam: "資格", quiz: "演習", result: "結果", limit: "上限", member: "会員" };
type View = keyof typeof views;

function Fixture() {
  const [view, setView] = useState<View>(screenshot ? "exam" : "home");
  const [answered, setAnswered] = useState(false);
  const [question, setQuestion] = useState(1);
  const [status, setStatus] = useState("");
  const [online, setOnline] = useState(true);
  const [textScale] = useState(() => new URL(location.href).searchParams.get("textScale"));

  useEffect(() => {
    document.documentElement.classList.add("native-app");
    const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    if (textScale === "max") document.documentElement.style.fontSize = "200%";
    const followLink = (event: MouseEvent) => {
      const anchor = (event.target as Element)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      const url = new URL(anchor.href);
      const siteOrigin = new URL(location.href).origin;
      if (url.origin === siteOrigin && url.pathname === "/billing") {
        event.preventDefault();
        void purchase();
      } else if (!screenshot) {
        handleNativeExternalLink(event, url, siteOrigin, () => setStatus("リンクを開けませんでした"));
      }
    };
    document.addEventListener("click", followLink, true);
    return () => document.removeEventListener("click", followLink, true);
  }, [textScale]);

  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  async function purchase() {
    try {
      const result = await simulator.purchase();
      if (result.member) setView("member");
    } catch {
      setStatus("StoreKitテストを開始できませんでした");
    }
  }

  return <>
    <div className="border-b border-border bg-card px-4 py-3 text-lg font-bold">過去問AI</div>
    <main className="mx-auto max-w-lg space-y-4 px-4 py-6">
      {view === "home" && <>
        <h1 className="text-2xl font-bold">{views.home}</h1>
        <button className={button} onClick={() => setView("exam")}>FP2級</button>
      </>}
      {view === "exam" && <>
        <header className="rounded-2xl bg-muted p-4">
          <h1 className="text-2xl font-bold">FP2級</h1>
          <p className="mt-1 text-muted-foreground">過去問・解説</p>
        </header>
        <button className={cta} onClick={() => {
          setQuestion(1);
          setView(localStorage.getItem(completedPractice) ? "limit" : "quiz");
        }}>今すぐ解く</button>
        <StudyListeningEntry exam="fixture" />
        <ExamListeningLink exam="fp2" />
      </>}
      {view === "quiz" && <>
        <h1 className="text-2xl font-bold">{`問${question}`}</h1>
        <p>解答操作の確認</p>
        {!answered ? <button className={button} onClick={() => {
          correctAnswerFeedback(true);
          setAnswered(true);
        }}>解答する</button> : <>
          <p role="status">正解</p>
          <button className={cta} onClick={() => {
            if (question === 10) {
              localStorage.setItem(completedPractice, "true");
              setView("result");
            } else setQuestion(question + 1);
            setAnswered(false);
          }}>{question === 10 ? "結果を見る" : "次の問題"}</button>
        </>}
      </>}
      {view === "result" && <><PracticeBreak
        ads={{
          preload: async () => true,
          show: () => simulator.showAd().catch(error => { setStatus(String(error)); return { dismissed: false }; }),
        }}
        correct={10} onContinue={() => setView("limit")} backHref="#" backLabel="終了" />
      </>}
      {view === "limit" && <>
        <h1 className="text-2xl font-bold">今日の無料10問はここまで</h1>
        <button className={cta} onClick={() => void purchase()}>月額プランを開く</button>
        <FreePracticeReminder />
        <button className={button} onClick={() => setView("exam")}>資格に戻る</button>
        <button className={button} onClick={() => setView("result")}>結果に戻る</button>
        <button className={button} onClick={() => void simulator.advanceAdDay().then(() => setStatus("翌日に変更しました"))}>翌日に進める</button>
      </>}
      {view === "member" && <>
        <h1 className="text-2xl font-bold">月額プラン利用中</h1>
        <button className={button} onClick={() => setView("exam")}>資格に戻る</button>
      </>}
      {!screenshot && view === "limit" &&
        <button className={button} onClick={() => void simulator.pending().then(result => setStatus(
          result.body && result.date ? `${result.body} ${result.date}` : "通知予約なし"
        ))}>通知予約を確認</button>}
      {!screenshot && view === "exam" && <>
        <button className={button} onClick={() => void simulator.network({ online: !online }).then(() => {
          setOnline(!online);
          setStatus(online ? "オフライン" : "オンライン");
        })}>{online ? "接続を切る" : "接続を戻す"}</button>
        <button className={button} onClick={() => void simulator.member().then(result => {
          if (result.member) setView("member");
          else setStatus("無料会員");
        })}>会員状態を確認</button>
      </>}
      {status && <p role="status">{status}</p>}
    </main>
  </>;
}

createRoot(document.getElementById("root")!).render(<Fixture />);
