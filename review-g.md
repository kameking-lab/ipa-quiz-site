# pol27 台本点検

作業ブランチは `cx/pol27-20261202`。入力は `cx/old23-20261201` と `cx/old24-20261201`。

49 unit の台本 1,606 問を点検し、723 問を修正した。既存の収録保留は1問。

| 修正内容 | 問数 |
| --- | ---: |
| 問い直し | 265 |
| 選択肢の振り返り | 263 |
| 英字の読み | 124 |
| 分断 | 256 |
| まとめの判断軸 | 53 |

複数の修正を行った問は各項目に数えた。

- 問い直しでは、例えば道路を作る設問で、岩の除去と舗装の費用、左上と右下を縦横につなぐ条件、最小費用を求めることを明示した。
- 選択肢の解説では、まる・ばつを先に読み、途切れていた記述は判定に効く部分を言い直した。同じ計算で複数の候補を除ける場面では、まとめて除ける理由を発話に入れた。
- 航空機の識別名や略語は、耳でひとまとまりに聞こえる読み方を `symbols` に記録した。小数や桁区切りも、音声で値が分断される箇所を直した。
- まとめでは、例えば減価償却について、代金を払った年と、買った費用を帳簿に配る年を分けて考えるという判断の手順を残した。

全台本について、公式正答ラベルを既存の公式正答確認記録と `origin/main` の問題データと照合した。必須発話、本文と全選択肢の参照、解説の `covered_by`、スライドの発話参照と計算用の `pinned_numbers`、問い直しの長さを静的検査した。結果は unit ごとの `check.json` に記録した。

国家総合職（大卒程度）2024年基礎能力の問21では、元台本の問題文の読み上げと解説スライドに「B消費電力は7」が残る。公式条件は線分 BP＝7。G の編集対象である問い直しと解説では「ビーから交点ピーまでは7」と明示した。

## unit 別の点検数

| unit | 点検 | 修正 |
| --- | ---: | ---: |
| `kogai-17-2022a-gakka-full` | 20 | 6 |
| `kogai-17-2023a-gakka-full` | 20 | 3 |
| `kogai-17-2024a-gakka-full` | 20 | 4 |
| `kogai-18-2022a-gakka-full` | 20 | 2 |
| `kogai-18-2023a-gakka-full` | 20 | 1 |
| `kogai-18-2024a-gakka-full` | 20 | 3 |
| `kogai-large-water-2022a-gakka-full` | 10 | 2 |
| `kogai-large-water-2023a-gakka-full` | 10 | 1 |
| `kogai-large-water-2024a-gakka-full` | 10 | 2 |
| `kogai-taiki-gairon-2022a-gakka-full` | 10 | 0 |
| `kogai-taiki-gairon-2023a-gakka-full` | 10 | 0 |
| `kogai-taiki-gairon-2024a-gakka-full` | 10 | 0 |
| `kogai-taiki-tokuron-2022a-gakka-full` | 15 | 2 |
| `kogai-taiki-tokuron-2023a-gakka-full` | 15 | 3 |
| `kogai-taiki-tokuron-2024a-gakka-full` | 15 | 2 |
| `kogai-taiki-yugai-2022a-gakka-full` | 10 | 0 |
| `kogai-taiki-yugai-2023a-gakka-full` | 9 | 0 |
| `kogai-taiki-yugai-2024a-gakka-full` | 10 | 1 |
| `kogyo-hoso1-2023l-gakka-full` | 50 | 41 |
| `kogyo-hoso2-2023l-gakka-full` | 50 | 41 |
| `kojo-bankin1-2023e-gakka-full` | 50 | 2 |
| `kojo-bankin1-2024e-gakka-full` | 50 | 4 |
| `kojo-bankin2-2023e-gakka-full` | 50 | 3 |
| `kojo-bankin2-2024e-gakka-full` | 50 | 4 |
| `kojo-bankin3-2023e-gakka-full` | 30 | 3 |
| `kojo-bankin3-2024e-gakka-full` | 30 | 3 |
| `kokka-ippan-dai-2024a-kiso-full` | 29 | 26 |
| `kokka-ippan-dai-2024a-senmon-butsuri-full` | 37 | 17 |
| `kokka-ippan-dai-2024a-senmon-digital-full` | 44 | 24 |
| `kokka-ippan-kou-2023a-kiso-full` | 34 | 19 |
| `kokka-ippan-kou-2023a-tekisei-full` | 120 | 120 |
| `kokka-ippan-kou-2024a-kiso-full` | 39 | 22 |
| `kokka-sogo-dai-2024a-kiso-full` | 30 | 29 |
| `kokka-sogo-dai-2025a-kiso-full` | 28 | 10 |
| `kokka-sogo-kyoyo-2023a-kiso-i-full` | 16 | 11 |
| `kokka-sogo-kyoyo-2023a-kiso-ii-full` | 30 | 16 |
| `kokka-sogo-kyoyo-2024a-kiso-i-full` | 24 | 24 |
| `koku-toku-2022-june-all-full` | 24 | 9 |
| `koku-toku-2022-october-all-full` | 24 | 11 |
| `koku-toku-2023-february-all-full` | 24 | 10 |
| `kokuzei-senmonkan-2024a-all-full` | 107 | 94 |
| `kokuzei-senmonkan-2025a-all-full` | 96 | 38 |
| `kouku-kanseikan-2024a-all-full` | 87 | 23 |
| `kouku-kanseikan-2025a-all-full` | 84 | 17 |
| `kounin-2022-round1-gakka-full` | 5 | 0 |
| `kounin-2022-round2-gakka-full` | 5 | 0 |
| `kounin-2023-round1-gakka-full` | 5 | 0 |
| `kuukiatsu-kumitate1-2023l-gakka-full` | 50 | 35 |
| `kuukiatsu-kumitate1-2024l-gakka-full` | 50 | 35 |
