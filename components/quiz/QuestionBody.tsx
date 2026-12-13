/**
 * 問題本文を、インラインのパイプテーブル (`a | b` + `---|---`) を HTML <table>
 * へ変換しつつ段落を `<p>` でレンダリングする。
 *
 * 既存の問題データ (12,000+) には PDF パース由来でパイプ形式のテーブルが
 * 平文として残っているものが含まれる。`hasImage:false` の図表参照問題の
 * 多くはこのパターンに該当する。
 */

import type { ReactElement } from "react";

type Block =
  | { kind: "p"; text: string }
  | { kind: "code"; text: string }
  | { kind: "table"; header: string[]; rows: string[][] };

// 区切り行 (`---|---` や `| :--- | ---: |`)。標準的な Markdown テーブルは
// 前後にパイプを付ける (`|---|---|`) ため、先頭/末尾の任意パイプも許容する。
// これが無いと PDF 由来の前後パイプ付きテーブルが平文段落に化けて描画される。
const TABLE_SEPARATOR_RE = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;

function splitCells(line: string): string[] {
  // Trim leading/trailing pipe so "| a | b |" -> ["a", "b"].
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|")) s = s.slice(0, -1);
  return s.split("|").map((c) => c.trim());
}

function looksLikePipeRow(line: string): boolean {
  return line.includes("|");
}

/**
 * 1 ブロック分のパイプテーブルを構築する。失敗したら null。
 * 仕様: 1行目=ヘッダ、2行目=`---|---` 形式の区切り、3行目以降=データ。
 */
function tryConsumeTable(
  lines: string[],
  start: number,
): { block: Block; nextIndex: number } | null {
  if (start + 1 >= lines.length) return null;
  const headerLine = lines[start];
  const sepLine = lines[start + 1];
  if (!looksLikePipeRow(headerLine)) return null;
  // 単列表は | 見出し | / | --- | のように明示する。通常の --- は表にしない。
  if (!looksLikePipeRow(sepLine)) return null;
  if (!TABLE_SEPARATOR_RE.test(sepLine)) return null;

  const header = splitCells(headerLine);
  const rows: string[][] = [];
  let i = start + 2;
  while (i < lines.length && lines[i].trim() !== "" && looksLikePipeRow(lines[i])) {
    rows.push(splitCells(lines[i]));
    i += 1;
  }
  if (rows.length === 0) return null;

  return { block: { kind: "table", header, rows }, nextIndex: i };
}

export function parseQuestionBlocks(text: string): Block[] {
  const lines = text.split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      i += 1;
      continue;
    }
    const fence = line.trim().match(/^(`{3,}|~{3,})[\w+-]*\s*$/);
    if (fence) {
      const marker = fence[1];
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !new RegExp(`^${marker[0]}{${marker.length},}\\s*$`).test(lines[i].trim())) {
        code.push(lines[i]);
        i += 1;
      }
      blocks.push({ kind: "code", text: code.join("\n") });
      if (i < lines.length) i += 1;
      continue;
    }
    const tableAttempt = tryConsumeTable(lines, i);
    if (tableAttempt) {
      blocks.push(tableAttempt.block);
      i = tableAttempt.nextIndex;
      continue;
    }
    blocks.push({ kind: "p", text: line });
    i += 1;
  }
  return blocks;
}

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
