import type { ReactNode } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import Link from "@/components/navigation/IntentLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PracticeListProps {
  exam: string;
  title: string;
  summary: string;
  total: number;
  extra?: ReactNode;
  sessions?: ReactNode;
  children: ReactNode;
}

export function PracticeList({ exam, title, summary, total, extra, sessions, children }: PracticeListProps) {
  return (
    <main data-native-banner-page className="p3-page mx-auto w-full max-w-3xl flex-1 px-4 pt-2 pb-8 sm:px-6 sm:pt-6">
      <Button asChild variant="ghost" className="-ml-3 mb-2 min-h-11 px-3 text-muted-foreground">
        <Link href={`/${exam}`}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          試験ページに戻る
        </Link>
      </Button>
      <header className="mb-4 space-y-3 sm:mb-6">
        <h1 className="text-2xl leading-snug font-bold tracking-tight text-balance text-foreground sm:text-3xl">
          {title}
        </h1>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{summary}</Badge>
          <Badge variant="outline">合計 {total.toLocaleString("ja-JP")} 問</Badge>
          {extra}
        </div>
        {sessions}
      </header>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">{children}</div>
    </main>
  );
}

interface PracticeLinkProps {
  href: string;
  title: string;
  count: string;
  children?: ReactNode;
}

export function PracticeLink({ href, title, count, children }: PracticeLinkProps) {
  return (
    <Link
      prefetch={false}
      href={href}
      className="study-focus flex min-h-16 items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-3 text-card-foreground transition-colors hover:border-primary active:bg-primary-soft"
    >
      <span className="min-w-0 flex-1 wrap-anywhere">
        <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <span className="text-base leading-snug font-semibold">{title}</span>
          <Badge variant="soft" className="shrink-0 font-semibold tabular-nums">{count}</Badge>
        </span>
        {children}
      </span>
      <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-primary" />
    </Link>
  );
}
