"use client";


import * as React from "react";
import Link from "@/components/navigation/IntentLink";
import { WifiOff, BookmarkCheck, History } from "lucide-react";
import { createHistoryStore } from "@/lib/storage/history";
import { getAllBookmarks } from "@/lib/storage/bookmarks";
import { readOfflineQuestions, saveOfflineQuestions } from "@/lib/storage/offline-questions";
import type { OfflineQuestionLink } from "@/lib/pwa/offline-questions";
import { readLastQuestion } from "@/lib/storage/last-question";
import { groupQualifications, qualificationGroupLabel } from "@/lib/qualifications/groups";
import { paperQuestionPath } from "@/lib/seo/question-paper";

export function OfflineHome({ bootstrap }: { bootstrap: string }) {
  const root = React.useRef<HTMLDivElement>(null);
  const [online, setOnline] = React.useState(true);
  const [bookmarked, setBookmarked] = React.useState<OfflineQuestionLink[]>([]);
  const [recent, setRecent] = React.useState<OfflineQuestionLink[]>([]);
  const [lastHref, setLastHref] = React.useState<string | null>(null);

  React.useEffect(() => {
    root.current?.setAttribute("data-offline-ready", "");
    for (const element of root.current?.querySelectorAll("[data-offline-saved]") ?? []) element.replaceChildren();
    const history = createHistoryStore();
    let pending: AbortController | undefined;

    function refresh() {
      pending?.abort();
      setOnline(navigator.onLine);
      const saved = readOfflineQuestions();
      const last = readLastQuestion();
      const stars = [...new Set([...history.getStarredIds(), ...getAllBookmarks().map(row => row.questionId)])];
      const visited = [...saved.values()].filter(row => row.viewedAt).sort((a, b) => b.viewedAt! - a.viewedAt!);
      const previous = [...visited.map(row => ({ id: row.id, at: row.viewedAt! })), ...history.getAllEntries()]
        .sort((a, b) => b.at - a.at);
      const recentIds = [...new Set(previous.map(row => row.id))];
      const links = (ids: string[], limit: number) => ids.flatMap(id => saved.get(id) ?? []).slice(0, limit);
      const updateLists = () => {
        setBookmarked(links(stars, 30));
        setRecent(links(recentIds, 20));
      };
      setLastHref(last ? paperQuestionPath(last) : null);
      updateLists();

      const missing = [...new Set([...stars.slice(0, 30), ...recentIds.slice(0, 20)])].filter(id => !saved.has(id));
      if (!navigator.onLine || !missing.length) return;
      const controller = new AbortController();
      pending = controller;
      void fetch("/api/questions/meta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: missing, includeOffline: true }),
        signal: controller.signal,
      }).then(async response => {
        if (!response.ok) return;
        const { meta } = await response.json() as { meta: { offline?: OfflineQuestionLink }[] };
        if (controller.signal.aborted) return;
        const restored = meta.flatMap(row => row.offline ?? []);
        saveOfflineQuestions(restored);
        for (const link of restored) saved.set(link.id, link);
        updateLists();
      }).catch(() => { /* Keep the already saved labels. */ });
    }

    refresh();
    window.addEventListener("online", refresh);
    window.addEventListener("offline", refresh);
    return () => {
      pending?.abort();
      window.removeEventListener("online", refresh);
      window.removeEventListener("offline", refresh);
    };
  }, []);

  return (
    <div ref={root} className="space-y-6" suppressHydrationWarning>
      <header className="space-y-2">
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
            online
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
              : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
          }`}
        >
          <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
          <span data-offline-status suppressHydrationWarning>{online ? "オンラインに復帰しました" : "オフラインモード"}</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
          オフライン演習
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          ネットワーク接続がなくても、ブックマーク済みの問題と最近開いた問題は引き続き演習できます。
          AI コパイロットはオンライン復帰後に利用可能になります。
        </p>
      </header>
      <div data-offline-saved data-offline-saved-last className="empty:hidden [&_a]:underline"
        suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "" }} />

      {lastHref ? (
        <section
          aria-labelledby="offline-resume-heading"
          className="rounded-2xl border border-border bg-card p-4"
        >
          <h2
            id="offline-resume-heading"
            className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50"
          >
            続きから
          </h2>
          <Link
            href={lastHref}
            className="block rounded-lg bg-primary px-4 py-2.5 text-center text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            最後の問題に戻る
          </Link>
        </section>
      ) : null}

      <section aria-labelledby="offline-bookmarks-heading">
        <h2
          id="offline-bookmarks-heading"
          className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50"
        >
          <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
          ブックマーク（<span data-offline-bookmark-count suppressHydrationWarning>{bookmarked.length}</span>件）
        </h2>
        <ul data-offline-saved data-offline-saved-stars className="mb-2 space-y-2 text-sm empty:hidden [&_a]:underline [&:not(:empty)+p]:hidden"
          suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "" }} />
        {bookmarked.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            ブックマークした問題はまだありません。オンライン中に各問題の「★」を押すとここに表示されます。
          </p>
        ) : (
          <OfflineQuestionList items={bookmarked} />
        )}
      </section>

      <section aria-labelledby="offline-recent-heading">
        <h2
          id="offline-recent-heading"
          className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50"
        >
          <History className="h-4 w-4" aria-hidden="true" />
          最近開いた問題
        </h2>
        <ul data-offline-saved data-offline-saved-recent className="mb-2 space-y-2 text-sm empty:hidden [&_a]:underline [&:not(:empty)+p]:hidden"
          suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "" }} />
        {recent.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            まだ閲覧履歴がありません。
          </p>
        ) : (
          <OfflineQuestionList items={recent} />
        )}
      </section>

      <section
        aria-labelledby="offline-tip-heading"
        className="rounded-2xl border border-dashed border-border bg-muted/30 p-4"
      >
        <h2
          id="offline-tip-heading"
          className="mb-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50"
        >
          オフライン演習のヒント
        </h2>
        <ul className="ml-4 list-disc space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          <li>
            一度開いた問題はキャッシュされ、再アクセス時にネットワークなしでも表示できます。
          </li>
          <li>
            AI 解説の生成にはネットワーク接続が必要です。オフライン時は既存の静的解説のみ閲覧できます。
          </li>
          <li>
            学習履歴・ブックマークはローカルに保存されているため、オフラインでも更新されます。
          </li>
        </ul>
      </section>
      <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
    </div>
  );
}

function OfflineQuestionList({ items }: { items: OfflineQuestionLink[] }) {
  return <ul className="divide-y divide-border rounded-2xl border border-border">
    {groupQualifications(items, item => item.exam).map(row => {
      if ("item" in row) return <li key={row.item.id}><OfflineQuestion item={row.item} /></li>;
      const { group, children } = row;
      const regions = new Map<string, { label: string; questions: OfflineQuestionLink[] }>();
      for (const { item, label } of children) {
        const region = regions.get(item.exam) ?? { label, questions: [] };
        region.questions.push(item);
        regions.set(item.exam, region);
      }
      return <li key={group.slug}><details className="px-4">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">{qualificationGroupLabel(group, regions.size)}</summary>
        {[...regions].map(([exam, { label, questions }]) => <details key={exam} className="border-t border-border pl-3">
          <summary className="min-h-11 cursor-pointer py-3 text-sm">{label}（{questions.length}問）</summary>
          <ul className="divide-y divide-border">{questions.map(item => <li key={item.id}><OfflineQuestion item={item} /></li>)}</ul>
        </details>)}
      </details></li>;
    })}
  </ul>;
}

function OfflineQuestion({ item }: { item: OfflineQuestionLink }) {
  return <Link href={item.href} className="block px-4 py-3 text-sm hover:bg-muted/50">{item.label}</Link>;
}
