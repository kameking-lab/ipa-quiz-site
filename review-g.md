# pol13 台本点検

対象は `cx/more05-20261201` と `cx/more06-20261201` をマージした46ユニットです。
マージの競合はありませんでした。

- 静的点検 1,746問
- 台本を修正 555問

## 修正した箇所

1問に複数の修正がある場合は、各項目に数えています。

| 観点 | 問数 | 修正例 |
| --- | ---: | --- |
| 問い直し | 192 | 気象予報士の設問で、記述の正誤を組み合わせて選ぶことを明示。 |
| 選択肢の振り返り・解説の対応 | 55 | 水道事業の区分では、受水槽の容量を読み直してから、除外の境目を説明。海上無線通信士のB問題20問では、選ばない候補にも発話の参照を追加。 |
| 英字・略語・記号の読み | 315 | 繊維強化プラスチックのFRPや通信規格のIPv6など、使われている意味と読みを `symbols` に記録。 |
| 発話の分断 | 121 | 「誤っ、ている」のような語中の区切りや、文末から続く余分な読点を修正。 |
| まとめ | 34 | 水蒸気圧と飽和水蒸気圧の比など、次の問題でも使える判断の手順を1文で示す。 |
| スライド | 3 | 相対湿度、地衡風の比較、延べ面積の上限で、条件の数値と途中式を画面に表示。 |

## 検証の範囲

- 全台本の必須項目、択一と複数空欄の正答、全選択肢の `source_ref` と解説の `covered_by`、問い直しの文字数、スライドの参照先を検査しました。
- 台本の出典、公式本文、公式正答、既存のセグメントIDと、Gで保護されている読み上げをマージ時点の版と照合しました。正答を `origin/main` の問題データに照合し、海上無線通信士1級2026年3月の95問は日本無線協会の公式正答表PDFにも照合しました。
- 全問を静的に点検し、個別に原文と解説を精読したのは修正候補です。合成音声や書き出した動画の検査は未実施です。

## 変更対象外の読み上げで見つかった箇所

| 問題ID | 対象 | 確認した内容 |
| --- | --- | --- |
| `kogai-04-2025-annual-gakka-q4` | 選択肢・正解発表 | 10の2乗の箇所が「102」と記述されている。 |
| `kogai-17-2025-annual-gakka-q03` | 問題文 | 「誤っ、ている」と語中で区切られている。 |
| `kokka-ippan-dai-2025-annual-senmon-digital-q15` | 選択肢・正解発表 | 質量と重力加速度の積を「ミリグラム」と記述している。 |

## ユニット別の件数

| ユニット | 点検 | 修正 |
| --- | ---: | ---: |
| `kisho-2023-second-all-full` | 30 | 30 |
| `kisho-2024-first-all-full` | 30 | 30 |
| `kisho-2024-second-all-full` | 30 | 30 |
| `kogai-01-2025a-gakka-full` | 15 | 4 |
| `kogai-04-2025a-gakka-full` | 15 | 3 |
| `kogai-06-2025a-gakka-full` | 10 | 2 |
| `kogai-07-2025a-gakka-full` | 10 | 2 |
| `kogai-08-2025a-gakka-full` | 25 | 2 |
| `kogai-09-2025a-gakka-full` | 15 | 2 |
| `kogai-11-2025a-gakka-full` | 25 | 2 |
| `kogai-12-2025a-gakka-full` | 30 | 3 |
| `kogai-13-2025a-gakka-full` | 10 | 2 |
| `kogai-14-2025a-gakka-full` | 15 | 7 |
| `kogai-15-2025a-gakka-full` | 25 | 4 |
| `kogai-16-2025a-gakka-full` | 10 | 4 |
| `kogai-17-2025a-gakka-full` | 20 | 2 |
| `kogai-18-2025a-gakka-full` | 20 | 1 |
| `kogai-large-water-2025a-gakka-full` | 10 | 2 |
| `kogai-taiki-gairon-2025a-gakka-full` | 10 | 2 |
| `kogai-taiki-tokuron-2025a-gakka-full` | 15 | 1 |
| `kogai-taiki-yugai-2025a-gakka-full` | 10 | 1 |
| `kokka-ippan-dai-2025a-kadai-taiou-full` | 120 | 7 |
| `kokka-ippan-dai-2025a-senmon-digital-full` | 44 | 44 |
| `kokka-ippan-dai-2025a-senmon-ringaku-full` | 40 | 4 |
| `kokka-ippan-kou-2024a-tekisei-full` | 120 | 5 |
| `kokka-sogo-kyoyo-2025f-kiso-i-full` | 24 | 14 |
| `kokka-sogo-kyoyo-2025f-kiso-ii-full` | 30 | 0 |
| `koku-toku-2025-october-all-full` | 24 | 8 |
| `koku-toku-2026-february-all-full` | 24 | 6 |
| `kyoka-plastic1-2023e-gakka-full` | 50 | 35 |
| `kyoka-plastic1-2024e-gakka-full` | 50 | 37 |
| `kyoka-plastic2-2023e-gakka-full` | 50 | 45 |
| `kyoka-plastic2-2024e-gakka-full` | 50 | 37 |
| `kyusui-2022a-gakka-full` | 60 | 8 |
| `kyusui-2023a-gakka-full` | 60 | 6 |
| `kyusui-2024a-gakka-full` | 60 | 5 |
| `land-special1-2026-february-all-full` | 36 | 7 |
| `land-special2-2021-october-all-full` | 24 | 2 |
| `land-special3-2021-october-all-full` | 24 | 5 |
| `maritime1-2026-march-all-full` | 95 | 39 |
| `mokuzo-kenchikushi-2021a-all-full` | 100 | 7 |
| `mokuzo-kenchikushi-2022a-all-full` | 100 | 3 |
| `multimedia-kentei-basic-2025l-gakka-full` | 40 | 16 |
| `multimedia-kentei-expert-2025l-gakka-full` | 41 | 29 |
| `pan-seizo1-2023l-gakka-full` | 50 | 25 |
| `pan-seizo1-2024l-gakka-full` | 50 | 25 |
