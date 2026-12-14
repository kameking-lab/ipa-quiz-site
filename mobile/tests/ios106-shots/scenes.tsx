import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { QuizFromUrl } from "@/app/quiz/QuizFromUrl";
import { QUIZ_POOL_PATH } from "@/lib/questions/quiz-pool-index";
import { projectQuizPool } from "@/lib/questions/quiz-pool-build";
import DashboardPage from "@/app/account/dashboard/page";
import ReviewPage from "@/app/review/page";
import { episode } from "./listening";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { NativeAppHost } from "@/components/NativeAppHost";
import { NativePullRefresh } from "@/components/NativePullRefresh";
import { AccountNavigationProvider } from "@/components/account/AccountNavigation";
import { SyncSessionObservationProvider } from "@/lib/sync/session-observation";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { IP_QUESTIONS_2022_CBT_AM as questions } from "@/data/questions/ip/by-year/2022-cbt-am";
import { createHistoryStore, type HistoryEntry } from "@/lib/storage/history";
import { syncHeatmapWithHistory } from "@/lib/motivation/heatmap";
import { applyStudyDay, EMPTY_STREAK, jstDateString } from "@/lib/streak/core";
import { readStreak, resetStreak } from "@/lib/streak/storage";
import { LS_KEYS as storageKeys } from "@/lib/storage/keys";
import "../../src/native.css";
import "@/app/p3.css";
import "@/app/ui-motion.css";

// lib/streak/storage.ts keeps the streak key private.
const LS_KEYS = { ...storageKeys, streak: "ipa-quiz:streak:v1" };
const question = questions.find(q => q.id === "ip-2022cbt-am-q59")!;
// Editorial examples grounded in this question, never a provider transcript.
const examples = [
  ["中央値はどうして20じゃなくて40なの？",
    "**中央値は、順番で決まります。** 小さい順に並べた9個の数を、両端から4個ずつ消してみましょう。\n\n10、20、20、20、**40**、50、100、440、2000\n\n真ん中に残る5番目の **40** が中央値です。20は3回出てくるので、最も出現回数が多い「最頻値」です。"],
  ["じゃあ、2000がもっと大きくなったら？",
    "**中央値は40のまま** です。最後の数が大きくなっても、5番目の位置は変わりません。\n\n一方、**平均値は大きくなります**。たとえば2000を2900に変えると、合計が900増えます。9個で割ると、平均値は100増えて300から400になります。"],
];
const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function waitFor<T extends HTMLElement = HTMLElement>(selector: string) {
  for (let i = 0; i < 150; i++) {
    const node = document.querySelector<T>(selector);
    if (node && node.getClientRects().length) return node;
    await pause(100);
  }
  throw new Error(selector);
}

function studyRecord() {
  const entries: HistoryEntry[] = [];
  const now = Date.now();
  const noon = Date.parse(jstDateString(new Date(now)) + "T12:00:00+09:00");
  for (let day = 83; day >= 0; day--) {
    const count = day && (day * 17 % 23 < 5 || day % 7 === 1) ? 0 : 1 + day * 7 % 10;
    for (let i = 0; i < count; i++) {
      const q = questions[entries.length % questions.length];
      if (typeof q.answer !== "string") throw new Error("Expected a single answer for " + q.id);
      const selected = entries.length % 5 === 0 ? (q.answer === "ア" ? "イ" : "ア") : q.answer;
      const at = day === 0 ? now : noon - day * 86400000 + i * 60000;
      entries.push({ id: q.id, selected, correct: selected === q.answer, at });
    }
  }
  localStorage.setItem(LS_KEYS.history, JSON.stringify({ entries, starredIds: [] }));
  const days = Object.keys(syncHeatmapWithHistory(entries)).sort();
  const streak = days.reduce(applyStudyDay, EMPTY_STREAK);
  localStorage.setItem(LS_KEYS.streak, JSON.stringify(streak));
  const saved = readStreak();
  if (days.length !== 57 || entries.length !== 313 || saved.currentStreak !== 1 || saved.longestStreak !== 5) {
    throw new Error("Check the calendar and streak");
  }
}

// Mirror the visible shell in app/layout.tsx. The route controls which nav appears.
function renderPage(url: string, page: ReactNode) {
  history.replaceState(null, "", url);
  document.documentElement.classList.add("p3-web");
  document.body.className = "min-h-[100dvh] antialiased";
  createRoot(document.getElementById("root")!).render(
    <SyncSessionObservationProvider>
      <AccountNavigationProvider>
        <div className="flex min-h-[100dvh] flex-col overflow-x-clip">
          <div className="print:hidden">
            <NativeAppHost />
            <NativePullRefresh />
            <SiteHeader />
          </div>
          <div id="main-content" tabIndex={-1}
            className="mobile-bottom-nav-reserve flex flex-1 flex-col overflow-x-clip outline-none">
            {page}
          </div>
        </div>
        <MobileBottomNav />
      </AccountNavigationProvider>
    </SyncSessionObservationProvider>
  );
}

function openQuiz() {
  // Supply the same preloaded index as app/quiz/pool-bootstrap.ts.
  const index = projectQuizPool(questions);
  const request = { value: index, promise: Promise.resolve(index) };
  window.__quizPoolRequests = new Map([
    [QUIZ_POOL_PATH + "/shots/ip.year-2022", request],
    [QUIZ_POOL_PATH + "/shots/ip", request],
  ]);
  renderPage("/quiz?exam=ip&mode=year&year=2022&season=cbt&session=am&order=1&question=" + question.id,
    <QuizFromUrl revision="shots" billingGateEnabled />);
}

async function show(scene: string) {
  // Load both local variable fonts before measuring any scroll targets.
  const rootStyle = getComputedStyle(document.documentElement);
  for (const variable of ["--font-geist-sans", "--font-geist-mono"]) {
    const family = rootStyle.getPropertyValue(variable).trim();
    if (!family || !(await document.fonts.load(`700 16px ${family}`, "313")).length) {
      throw new Error("Missing screenshot font: " + variable);
    }
  }
  // No pass-through, even for unknown endpoints. Never contact the site or AI.
  navigator.sendBeacon = () => false;
  window.fetch = async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input), location.href);
    if (scene === "02-listening" && url.pathname === "/api/mobile/listening" &&
        url.searchParams.get("exam") === episode.exam && !init?.method) {
      return Response.json({ episodes: [episode] });
    }
    if (url.pathname === "/api/auth/session") return Response.json(null);
    if (url.pathname === "/api/billing/question" && init?.method === "POST" &&
        JSON.parse(String(init.body)).id === question.id) {
      const freeDaily = PLAN_OFFER.freeDaily;
      return Response.json({ question, access: {
        kind: "guest", remaining: freeDaily - 1, freeDaily,
        resetAt: new Date(Date.now() + 86400000).toISOString(), retryAfter: null,
      } });
    }
    if (url.pathname === "/api/study-plan/catalog/ip") return Response.json({ questions });
    if (url.pathname === "/api/questions/meta") return Response.json({ meta: questions });
    if (scene === "03-ai" && url.pathname === "/api/copilot" && init?.method === "POST") {
      const request = JSON.parse(String(init.body));
      const reply = examples.find(([prompt]) => request.messages.at(-1).content === prompt)?.[1];
      if (request.question.id === question.id && reply) {
        return new Response(reply, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
      }
    }
    return new Response(null, { status: 404 });
  };
  const store = createHistoryStore();
  store.reset();
  resetStreak();
  localStorage.removeItem(LS_KEYS.studyDays);
  if (scene === "02-listening") {
    const { default: ExamTopPage } = await import("@/app/[exam]/page");
    renderPage("/" + episode.exam, await ExamTopPage({ params: Promise.resolve({ exam: episode.exam }) }));
    const hero = await waitFor(".p3-exam-hero");
    const practice = await waitFor('main a[href*="exam=fp2&session=gakka"]');
    if (!hero.querySelector("h1")?.innerText.includes("2級FP技能検定") || !practice.innerText.includes("学科を解く")) {
      throw new Error("Missing FP2 exam page");
    }
    // Keep the qualification name above the modal, below the sticky header.
    window.scrollBy(0, hero.getBoundingClientRect().top - innerHeight * .15);
    (await waitFor("main header button:has(.lucide-headphones)")).click();
    await waitFor('dialog[open] [aria-label="一時停止"]');
    (document.activeElement as HTMLElement)?.blur();
  } else if (scene === "04-free" || scene === "07-catalog") {
    await import("../../src/main");
    const title = await waitFor("main[data-mobile-ready=true] #pick-title");
    await waitFor(".native-pick");
    if (scene === "07-catalog") {
      const search = await waitFor<HTMLInputElement>('input[aria-label="資格名で探す"]');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(search, "情報");
      search.dispatchEvent(new Event("input", { bubbles: true }));
      await pause(650);
      window.scrollBy(0, title.getBoundingClientRect().top - 84);
    }
  } else {
    if (scene === "06-record") {
      studyRecord();
      renderPage("/account/dashboard", <DashboardPage />);
      await waitFor("#overview svg");
    } else if (scene === "05-review") {
      for (const index of [2, 16, 58]) {
        const q = questions[index];
        store.record({ id: q.id, selected: q.answer === "ウ" ? "イ" : "ウ", correct: false, at: Date.now() });
      }
      store.toggleStar(questions[82].id);
      renderPage("/review?mode=weak&exam=ip",
        await ReviewPage({ searchParams: Promise.resolve({ mode: "weak", exam: "ip" }) }));
      await waitFor(".p3-listed li");
    } else if (scene === "01-explanation" || scene === "03-ai") {
      if (question.answer !== "エ" || !question.choiceExplanations?.["ウ"]?.includes("5番目の40")) throw new Error("Review question and example");
      openQuiz();
      (await waitFor('[role="radio"]:nth-child(4)')).click();
      await waitFor('[data-outcome="correct"]');
      await pause(550);
      if (scene === "01-explanation") {
        const selected = await waitFor('[role="radio"][aria-checked=true]');
        window.scrollBy(0, selected.getBoundingClientRect().top - 118);
      } else {
        (await waitFor(".p3-followup summary")).click();
        const field = await waitFor<HTMLTextAreaElement>("[data-copilot-sheet] textarea");
        field.blur();
        (await waitFor('[aria-label="全画面で表示"]')).click();
        await waitFor("[data-copilot-sheet][aria-modal=true]");
        for (const [i, [prompt]] of examples.entries()) {
          Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(field, prompt);
          field.dispatchEvent(new Event("input", { bubbles: true }));
          (await waitFor("[data-copilot-sheet] button[type=submit]:enabled")).click();
          await waitFor(`[role="log"] > :nth-child(${2 * i + 2}) p[role=note]`);
        }
        (await waitFor('button[aria-label="クイックアクション"]')).click();
        await waitFor('[role=group][aria-label="クイックアクション"]');
        (document.activeElement as HTMLElement)?.blur();
        (await waitFor('[role="log"]')).scrollTop = 0;
      }
    } else throw new Error("Unknown screenshot scene");
  }
  await document.fonts.ready;
  await pause(2200);
  if (scene === "05-review" || scene === "06-record") {
    const header = await waitFor(".site-header");
    const anchor = scene === "06-record" ? await waitFor("main h1") : header;
    const gap = scene === "06-record" ? 15 : 0;
    window.scrollBy(0, anchor.getBoundingClientRect().top - parseFloat(getComputedStyle(header).top) - gap);
    await pause(300);
    if (scene === "06-record") {
      const overview = await waitFor("#overview");
      const nav = await waitFor(".mobile-bottom-nav");
      if (overview.getBoundingClientRect().bottom > nav.getBoundingClientRect().top) {
        throw new Error("Calendar obscured by bottom navigation");
      }
    }
  }
  const text = document.body.innerText;
  for (const image of document.images) {
    const rect = image.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < innerHeight && rect.width) await image.decode();
  }
  const visible = (selector: string) => {
    const element = document.querySelector(selector);
    if (!element) return false;
    const box = element.getBoundingClientRect();
    return box.width > 0 && box.height > 0 && box.top >= 0 && box.bottom <= innerHeight + 1 &&
      element.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
  };
  if (document.querySelector(".animate-spin, [aria-busy=true], ins.adsbygoogle, [role=alert], .native-notice") ||
      /読み込めません|読み込み中|準備中|接続できません/.test(text) ||
      (scene === "02-listening" && (!text.includes(episode.title) || !text.includes("問5") ||
        !visible('dialog[open] [aria-label="再生位置"]') || !visible('dialog[open] [aria-label="再生速度"]'))) ||
      (scene === "04-free" && (!visible(".native-home-hero .p3-scene-muted") || !visible(".native-pick") ||
        !text.includes(`ログイン不要で1日${PLAN_OFFER.freeDaily}問（全資格共通`))) ||
      (scene === "01-explanation" && (!text.includes("選択肢ごとの解説") ||
        !visible('[data-outcome="correct"]') || !visible('nav[aria-label="問題の移動"]') || !visible(".p3-followup summary") ||
        document.querySelector(".mobile-bottom-nav"))) ||
      (["05-review", "06-record"].includes(scene) && !visible(".mobile-bottom-nav")) ||
      (scene === "05-review" && (!visible(".site-header") || !text.includes("苦手4問をまとめて解く"))) ||
      (scene === "06-record" && (!visible("main h1") || !text.includes("学習カレンダー") || !text.includes("最長5日"))) ||
      (scene === "03-ai" && !text.includes("300から400")) ||
      (scene === "07-catalog" && (!text.includes("検索結果") || !text.includes("基本情報技術者") ||
        !visible(".native-exam")))) throw new Error("Check scene content");
  document.documentElement.dataset.ready = scene;
}

const html = document.documentElement;
function start() {
  const scene = html.dataset.scene;
  if (!scene) return;
  void show(scene).catch(error => { console.error(error); html.dataset.failed = scene; });
}
if (html.dataset.scene) start();
else new MutationObserver(start).observe(html, { attributes: true, attributeFilter: ["data-scene"] });
