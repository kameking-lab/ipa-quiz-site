/**
 * 問題本文を、インラインのパイプテーブル (`a | b` + `---|---`) を HTML <table>
 * へ変換しつつ段落を `<p>` でレンダリングする。
 *
 * 既存の問題データ (12,000+) には PDF パース由来でパイプ形式のテーブルが
 * 平文として残っているものが含まれる。`hasImage:false` の図表参照問題の
 * 多くはこのパターンに該当する。
 */

import type { ReactElement } from "react";

import { parseQuestionBlocks } from "@/lib/questions/question-blocks";

export { parseQuestionBlocks } from "@/lib/questions/question-blocks";

// Deliberately treat angle brackets as literal exam text (BNF, HTML examples),
// while supporting the inline notation used in reviewed transcriptions.
/**
 * 公式問題のふりがな。社会福祉振興・試験センターの読み上げ用テキストと同じ
 * 「親文字｛よみ｝」表記で保持し、直前の漢字列を親文字としてルビ表示する。
 * 親文字の範囲は公式PDFのルビ位置と全件照合済み（scripts/sssc-welfare-extract.py）。
 */
export const RUBY_RE = /([㐀-鿿々〆豈-﫿]+)｛([^｝]+)｝/g;

function RubyText({ text }: { text: string }) {
  const nodes: (string | ReactElement)[] = [];
  let last = 0;
  for (const match of text.matchAll(RUBY_RE)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    nodes.push(
      <ruby key={index}>
        {match[1]}
        <rp>｛</rp>
        <rt className="text-[0.6em]">{match[2]}</rt>
        <rp>｝</rp>
      </ruby>,
    );
    last = index + match[0].length;
  }
  if (last === 0) return text;
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

const INLINE_FORMAT = /(`[^`]+`|\*\*[^*]+\*\*)/g;
const EXPLANATION_INLINE_FORMAT = /(`[^`]+`|\*\*[^*]+\*\*|(?<!!)\[[^\]\r\n]+\]\(https:\/\/[^\s()]+\))/g;
const REFERENCE_LINK = /^\[([^\]\r\n]+)\]\((https:\/\/[^\s()]+)\)$/;

export function QuestionInlineText({ text, linkReferences = false }: { text: string; linkReferences?: boolean }) {
  return text.split(linkReferences ? EXPLANATION_INLINE_FORMAT : INLINE_FORMAT).map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={i} className="rounded bg-muted px-1 font-mono">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    const reference = linkReferences && part.match(REFERENCE_LINK);
    if (reference) {
      try {
        const url = new URL(reference[2]);
        return <a key={i} href={url.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{reference[1]}</a>;
      } catch {
        return part;
      }
    }
    return part.includes("｛") ? <RubyText key={i} text={part} /> : part;
  });
}

export function QuestionBody({ text, linkReferences = false }: { text: string; linkReferences?: boolean }): ReactElement {
  const blocks = parseQuestionBlocks(text);
  return (
    <>
      {blocks.map((b, i) => {
        if (b.kind === "code") {
          return (
            <pre key={i} data-question-scroll-x className="my-3 overflow-x-auto rounded-lg bg-muted p-3 text-sm">
              <code>{b.text}</code>
            </pre>
          );
        }
        if (b.kind === "p") {
          return (
            <p key={i} className="mb-3 last:mb-0">
              <QuestionInlineText text={b.text} linkReferences={linkReferences} />
            </p>
          );
        }
        return (
          <div key={i} data-question-scroll-x className="my-3 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  {b.header.map((h, hi) => (
                    <th
                      key={hi}
                      scope="col"
                      className="border border-border bg-muted/50 px-3 py-2 text-left font-semibold"
                    >
                      <QuestionInlineText text={h} linkReferences={linkReferences} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="border border-border px-3 py-2 align-top"
                      >
                        <QuestionInlineText text={cell} linkReferences={linkReferences} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}
