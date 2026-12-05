import { questionFormatCopy } from "@/lib/questions/format-copy";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";
import type { Element, Root, RootContent } from "hast";
import { SiteAnchor } from "@/components/navigation/SiteLink";

// Match only the existing site-authored article notice; quotations retain their style.
const articleNotices = new Set([
  "試験要項の最新情報は必ず IPA 公式ページ で確認してください。",
  "免除の正式な条件・申請手続き・最新情報は必ず IPA 公式ページ で確認してください。",
  "本記事は 過去問AI が独自にまとめた学習ガイドです。試験要項の最新情報は必ず IPA 公式ページ で確認してください。",
  "本記事は 過去問AI が独自にまとめた学習ガイドです。免除の正式な条件・申請手続き・最新情報は必ず IPA 公式ページ で確認してください。",
]);
function nodeText(node: RootContent): string {
  if (node.type === "text") return node.value;
  return "children" in node ? node.children.map(nodeText).join("") : "";
}
function isArticleNotice(node?: Element): boolean {
  return !!node && articleNotices.has(node.children.map(nodeText).join("").trim());
}

function formatArticleText() {
  return (tree: Root) => {
    const visit = (node: Root | RootContent) => {
      if (node.type === "element" && (node.tagName === "code" || node.tagName === "pre")) return;
      if (node.type === "text") node.value = questionFormatCopy(node.value);
      if ("children" in node) node.children.forEach(visit);
    };
    visit(tree);
  };
}

export function BlogMarkdown({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-none text-[15px] leading-relaxed text-zinc-800 dark:text-zinc-100",
        className,
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[formatArticleText]}
        components={{
          // The page owns the title. Body sections keep their native hierarchy.
          h1: ({ ...p }) => (
            <h2
              className="mt-10 mb-3 border-l-4 border-sky-500 pl-3 text-xl font-bold text-zinc-900 dark:text-zinc-50 sm:text-2xl"
              {...p}
            />
          ),
          h2: ({ ...p }) => (
            <h2
              className="mt-8 mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50"
              {...p}
            />
          ),
          h3: ({ ...p }) => (
            <h3
              className="mt-6 mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-50"
              {...p}
            />
          ),
          h4: ({ ...p }) => (
            <h4
              className="mt-4 mb-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-50"
              {...p}
            />
          ),
          p: ({ ...p }) => <p className="my-3 leading-7" {...p} />,
          ul: ({ ...p }) => (
            <ul className="my-3 list-disc space-y-1 pl-6 marker:text-zinc-400" {...p} />
          ),
          ol: ({ ...p }) => (
            <ol className="my-3 list-decimal space-y-1 pl-6 marker:text-zinc-500" {...p} />
          ),
          li: ({ ...p }) => <li className="leading-7" {...p} />,
          strong: ({ ...p }) => (
            <strong className="font-semibold text-zinc-900 dark:text-zinc-50" {...p} />
          ),
          em: ({ ...p }) => <em className="italic" {...p} />,
          a: ({ href, ...p }) => {
            delete p.node;
            const isInternal = href?.startsWith("/");
            return (
              <SiteAnchor
                href={href}
                className="text-sky-700 underline underline-offset-2 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
                {...(isInternal
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                {...p}
              />
            );
          },
          code: ({ className: c, children, ...p }) => {
            const inline = !c;
            return inline ? (
              <code
                className="rounded bg-zinc-200/70 px-1.5 py-0.5 font-mono text-[13px] dark:bg-zinc-800"
                {...p}
              >
                {children}
              </code>
            ) : (
              <code className={cn("font-mono text-[13px]", c)} {...p}>
                {children}
              </code>
            );
          },
          pre: ({ ...p }) => (
            <pre
              className="my-4 overflow-x-auto rounded-xl bg-zinc-900 p-4 text-[13px] text-zinc-100"
              {...p}
            />
          ),
          blockquote: ({ node, ...p }) => (
            <blockquote
              data-article-notice={isArticleNotice(node) ? "true" : undefined}
              className={cn("my-4 rounded-r-md border-l-4 border-sky-300 bg-sky-50/60 py-2 pl-4 text-zinc-700 dark:border-sky-700 dark:bg-sky-950/30 dark:text-zinc-300", isArticleNotice(node) ? "not-italic" : "italic")}
              {...p}
            />
          ),
          table: ({ ...p }) => (
            <div className="my-4 overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-sm" {...p} />
            </div>
          ),
          th: ({ ...p }) => (
            <th
              scope="col"
              className="border border-zinc-300 bg-zinc-100 px-3 py-2 font-semibold dark:border-zinc-700 dark:bg-zinc-800"
              {...p}
            />
          ),
          td: ({ ...p }) => (
            <td
              className="border border-zinc-200 px-3 py-2 dark:border-zinc-800"
              {...p}
            />
          ),
        }}
      >
        {children.replace(/^\s*# [^\r\n]+\r?\n/, "")}
      </ReactMarkdown>
    </div>
  );
}
