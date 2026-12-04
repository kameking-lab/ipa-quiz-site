import Link from "@/components/navigation/IntentLink";
import type { EditionPracticeLink } from "@/lib/seo/edition-practice";

export function EditionPracticeLinks({ links, title, href }: { links: readonly EditionPracticeLink[]; title: string; href?: string }) {
  if (!links.length) return null;
  return <section className="my-3 rounded-xl border border-border bg-card px-3 py-2" aria-label={title}>
    <h2 className="text-sm font-semibold">
      {href ? <Link href={href} prefetch={false} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">{title}</Link> : title}
    </h2>
    <ul className="flex flex-wrap gap-x-4 gap-y-0.5">
      {links.map(({ href: target, label, count }) => <li key={target}>
        <Link href={target} prefetch={false} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-primary underline underline-offset-4">
          {label}{count !== undefined && <span className="text-xs tabular-nums text-muted-foreground">{count}問</span>}
        </Link>
      </li>)}
    </ul>
  </section>;
}
