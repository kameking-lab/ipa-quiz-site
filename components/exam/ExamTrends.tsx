import type { ExamCode } from "@/lib/questions/types";
import { practiceCategoryLabel } from "@/lib/questions/practice-session";
import type { examTrends } from "@/lib/seo/exam-trends";

type Trends = ReturnType<typeof examTrends>;

function amount({ count, percent }: Trends["images"]) {
  const ratio = count > 0 && percent === 0 ? "0.1%未満" : `${percent}%`;
  return `${count}問（${ratio}）`;
}

export function ExamTrends({ exam, trends }: { exam: ExamCode; trends: Trends }) {
  const { total, categories, tags, changes, editions, images, calculations } = trends;
  if (!total) return null;
  const label = (category: string) => practiceCategoryLabel(category, exam);
  const first = categories[0];
  const tied = categories.filter(c => c.count === first.count).length;
  const summary = tied > 1
    ? `「${label(first.category)}」を含む${tied}分野が各${amount(first)}で同率最多です。`
    : `最も多い分野は「${label(first.category)}」で、${amount(first)}です。`;

  return (
    <section aria-labelledby="exam-trends" className="mb-8 space-y-3 rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed">
      <h2 id="exam-trends" className="text-lg font-bold">出題傾向（収録データの集計）</h2>
      <p>集計対象は下記の公開演習問題{total}問です。{summary}</p>
      <p className="text-muted-foreground">収録分の集計のため、公式の出題範囲や配分とは異なる場合があります。</p>
      <details>
        <summary className="cursor-pointer font-semibold">収録年度・回と問題数</summary>
        <ul className="mt-2 divide-y divide-border">
          {editions.map(e => <li key={e.key} className="flex justify-between gap-2 py-1">
            <span>{e.label}</span><span className="shrink-0">{e.count}問</span>
          </li>)}
        </ul>
      </details>
      <div className="max-h-80 overflow-auto">
        <table className="w-full text-left tabular-nums">
          <caption className="sr-only">分野別の収録数と全体比（問題数順）</caption>
          <thead className="sticky top-0 bg-card">
            <tr><th scope="col">分野</th><th scope="col" className="text-right">問題数（全体比）</th><th scope="col" className="text-right">例題</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {categories.map(row => (
              <tr key={row.category}>
                <th scope="row" className="py-2 font-normal">
                  <a className="text-primary underline" href={row.href}>{label(row.category)}</a>
                </th>
                <td className="whitespace-nowrap text-right">{amount(row)}</td>
                <td className="whitespace-nowrap pl-2 text-right">
                  <a className="text-primary underline" href={row.question} aria-label={label(row.category) + "の例題を解く"}>解く</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>画像付きの問題は{amount(images)}です。
        {calculations && <>計算問題の印が付いた問題は{amount(calculations)}です。</>}
      </p>
      {tags.length > 0 && <details>
        <summary className="cursor-pointer font-semibold">頻出タグ上位{Math.min(tags.length, 10)}件</summary>
        <p className="text-muted-foreground">全{total}問に占める割合です。1問に複数のタグが付く場合があります。</p>
        <ol>{tags.slice(0, 10).map(row => <li key={row.tag}>{row.tag}　{amount(row)}</li>)}</ol>
      </details>}
      {changes.length > 0 && <details>
        <summary className="cursor-pointer font-semibold">年度ごとの分野別増減</summary>
        <p className="text-muted-foreground">前の収録年との問題数の差です。収録した回数や問題数にも左右されます。</p>
        <dl>{changes.map(({ from, to, differences }, index) => (
          <div key={index} className="mt-2">
            <dt className="font-medium">{from} → {to}</dt>
            <dd>{differences.map(({ category, delta }) =>
              `${label(category)} ${delta > 0 ? "+" : ""}${delta}問`).join("、") || "増減なし"}</dd>
          </div>
        ))}</dl>
      </details>}
    </section>
  );
}
