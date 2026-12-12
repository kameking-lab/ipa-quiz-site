import { createElement } from "react";

function Fraction({ numerator, denominator }: { numerator: string; denominator: string }) {
  return createElement("math", { "aria-hidden": true },
    createElement("mfrac", null,
      createElement("mn", null, numerator),
      createElement("mn", null, denominator),
    ),
  );
}

/** A site-created learning aid, shown only after the existing reveal control. */
export function CircuitEquivalentGuide() {
  return <section aria-label="等価回路の学習補助" className="my-4 rounded-xl border border-border p-4">
    <h3 className="font-semibold">等価回路の学習補助</h3>
    <p className="mt-2">以下はサイト作成の補助図で、原図ではありません。同じ起電力・同じ向きの4枝をまとめています。</p>
    <div className="mt-3 min-w-0 rounded-lg border border-border bg-muted/40 p-3 text-sm leading-7 [overflow-wrap:anywhere]">
      <p className="font-semibold">要点</p>
      <p>同じ向き・同じ起電力の電池を並列にすると、起電力は 9 V のまま。内部抵抗は r ÷ 4 = 0.025 Ω。</p>
    </div>
    <svg viewBox="0 0 420 160" role="img" aria-label="等価回路。9 Vの電源と合成内部抵抗0.025オーム、負荷抵抗0.5オームが直列。" className="mt-3 h-auto w-full max-w-lg bg-white text-black">
      <g fill="none" stroke="currentColor" strokeWidth="3"><path d="M50 80 V30 H130 M190 30 H260 M320 30 H370 V130 H50 V100"/><rect x="130" y="20" width="60" height="20"/><rect x="260" y="20" width="60" height="20"/><path d="M35 80 H65 M42 100 H58"/></g>
      <g fill="currentColor" fontSize="14"><text x="115" y="16">r/4 = 0.025 Ω</text><text x="260" y="16">R = 0.5 Ω</text><text x="70" y="100">E = 9 V</text><text x="19" y="75">+</text><text x="19" y="112">−</text></g>
    </svg>
    <p className="mt-4 font-semibold">詳説</p>
    <ol className="mt-3 list-decimal space-y-2 pl-5">
      <li>同じ向き・同じ起電力の電池を並列にすると、起電力は 9 V のまま。内部抵抗は r ÷ 4 = 0.025 Ω。</li>
      <li>全抵抗は 0.025 + 0.5 = 0.525 Ω。</li>
      <li>電流は I = 9 ÷ 0.525 = <Fraction numerator="120" denominator="7" />（120 ÷ 7）A。</li>
      <li>負荷の電力は P = I²R = <Fraction numerator="7200" denominator="49" />（7200 ÷ 49）W ≈ 146.94 W。最も近い値は (5) 147 W。</li>
    </ol>
    <p className="mt-4">内部抵抗を0 Ωと仮定した場合でも、負荷電力は最大 9² ÷ 0.5 = 162 W です。</p>
    <div className="mt-2 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm leading-7">
        <caption className="text-left font-semibold">選択肢と計算結果の比較</caption>
        <thead><tr><th scope="col">選択肢</th><th scope="col">値</th><th scope="col">比較</th></tr></thead>
        <tbody>
          <tr><th scope="row">1</th><td>820 W</td><td>上限 162 W を超える</td></tr>
          <tr><th scope="row">2</th><td>4 050 W</td><td>上限 162 W を超える</td></tr>
          <tr><th scope="row">3</th><td>253 W</td><td>上限 162 W を超える</td></tr>
          <tr><th scope="row">4</th><td>50 W</td><td>計算結果約 146.94 W と異なる</td></tr>
          <tr><th scope="row">5</th><td>147 W</td><td>計算結果約 146.94 W に最も近い（正解）</td></tr>
        </tbody>
      </table>
    </div>
  </section>;
}
