# pol20 台本点検

2026年12月2日

`cx/old09-20261201` の `4cdc42c6e` を起点に、`cx/old10-20261201` の `8ceeee017` を統合した。対象は46ユニットの既存台本1,165問。640問を修正した。既存の保留記録には、台本がない1,074問がある。同一の保留問IDの重複1件は集計から除いた。

## 修正した型

- **問い直し（484問）**。FPの実技で文の途中から始まる問いを、人物、取引、求める値が分かる文にした。○×問題では、問い直しだけでどの主張を判定するか分かるようにした。不適切な記述を選ぶ問いは、原文と一致するように発話と選択方向を点検した。
- **選択肢の振り返りと理由（494問）**。○×は判定する内容から説明し、個数問題はどの記述を数えるかと、選択肢の個数が外れる理由を示した。複数肢に共通する発話は対象の番号や記号を言い、対応を `covered_by` からたどれることを確認した。
- **英字・記号の読み（56問）**。ヤコビ行列の変数 `g` は「ジー」、船の横移動を表す `sway` は「スウェイ」とした。銀行の外貨売買レートなどは、読みと使う場面を `symbols` に記録した。
- **発話の分断**。英語句の途中の空白や、語と語の間に残った不自然な区切りを直した。「燃料電池システムは」のように引用が主語で終わる説明では、選択肢の判断に必要な部分まで言い直した。
- **計算・まとめ**。途中式と固定表示する条件の数値を確認し、10問のスライドを更新した。36問のまとめに、公式や法律の条件を次の問題でも見分けるための観点を入れた。

修正件数は同じ問を複数の型に数える場合がある。

## 検査

- 全台本の正答ラベルを `origin/main` の `data/questions` と照合した。対象問IDに該当する `corrections` の補正はなかった。FP2・FP3の実技73問は日本FP協会の模範解答PDFとも照合した。
- マージ直後の版と比較し、問題文、選択肢、公式正答、題名、出題中の発話、正解発表、発話IDが一致することを確認した。全肢の解説と発話参照、問い直しの長さ、発話に残った英字・演算記号の候補、計算スライドの固定数値を検査した。
- 各ユニットの `check.json` の `a4Review` に件数と検査結果を記録した。検査範囲は台本データまで。保留理由は各ユニットの `manifest.json` に記録されている。

## ユニット別

| ユニット | 点検 | 修正 | 台本のない保留 |
| --- | ---: | ---: | ---: |
| `fp1-2025-september-gakka-full` | 50 | 28 | 0 |
| `fp1-2026-january-gakka-full` | 50 | 27 | 0 |
| `fp1-2026-may-gakka-full` | 50 | 26 | 0 |
| `fp2-2024s-gakka-full` | 60 | 42 | 0 |
| `fp2-2025j-practical-full` | 18 | 18 | 22 |
| `fp2-2025p-practical-full` | 15 | 14 | 25 |
| `fp3-2024p-all-full` | 80 | 53 | 0 |
| `fp3-2025p-all-full` | 80 | 56 | 29 |
| `fraise1-2023e-gakka-full` | 50 | 26 | 0 |
| `fraise2-2023e-gakka-full` | 50 | 28 | 0 |
| `fraise3-2023e-gakka-full` | 30 | 30 | 0 |
| `fujin-kodomofuku1-2023e-gakka-full` | 50 | 25 | 0 |
| `fujin-kodomofuku1-2024e-gakka-full` | 50 | 25 | 0 |
| `fujin-kodomofuku2-2023e-gakka-full` | 50 | 26 | 0 |
| `fujin-kodomofuku2-2024e-gakka-full` | 50 | 25 | 0 |
| `futsu-senban3-2025e-gakka-full` | 30 | 30 | 0 |
| `g-kentei-2022c-round02-gakka-full` | 1 | 1 | 0 |
| `g-kentei-2022c-round03-gakka-full` | 2 | 2 | 0 |
| `g-kentei-2023c-round04-gakka-full` | 1 | 1 | 0 |
| `gas-hei-2025a-all-full` | 58 | 25 | 0 |
| `gas-kou-2025a-all-full` | 58 | 55 | 0 |
| `gas-otsu-2025a-all-full` | 58 | 20 | 0 |
| `general1-2022-march-all-full` | 7 | 6 | 119 |
| `general1-2023-march-all-full` | 0 | 0 | 36 |
| `general1-2026-march-all-full` | 15 | 0 | 125 |
| `general2-2022-september-all-full` | 7 | 3 | 163 |
| `general2-2023-march-all-full` | 0 | 0 | 25 |
| `general2-2026-march-all-full` | 16 | 2 | 124 |
| `general3-2026-march-all-full` | 13 | 1 | 57 |
| `gengo-chokakushi-2023a-am-full` | 1 | 1 | 0 |
| `gengo-chokakushi-2025a-am-full` | 1 | 1 | 0 |
| `gengo-chokakushi-2026a-am-full` | 2 | 2 | 2 |
| `gesuido-3shu-2023a-gakka-full` | 0 | 0 | 60 |
| `gesuido-3shu-2025a-gakka-full` | 60 | 5 | 0 |
| `gijutsushi1-kensetsu-2022a-senmon-full` | 0 | 0 | 35 |
| `gijutsushi1-kensetsu-2023a-senmon-full` | 0 | 0 | 35 |
| `gijutsushi1-kensetsu-2024a-senmon-full` | 0 | 0 | 35 |
| `gijutsushi1-kikai-2022a-kikai-full` | 0 | 0 | 35 |
| `gijutsushi1-kikai-2023a-kikai-full` | 0 | 0 | 35 |
| `gijutsushi1-kikai-2024a-all-full` | 52 | 19 | 27 |
| `gijutsushi1-kiso-2022a-kiso-full` | 0 | 0 | 30 |
| `gijutsushi1-kiso-2023a-kiso-full` | 0 | 0 | 30 |
| `gijutsushi1-kiso-2024a-kiso-full` | 30 | 13 | 0 |
| `gijutsushi1-tekisei-2022a-ippan-full` | 2 | 0 | 13 |
| `gijutsushi1-tekisei-2023a-ippan-full` | 3 | 0 | 12 |
| `gijutsushi1-tekisei-2024a-ippan-full` | 15 | 4 | 0 |
| **合計** | **1,165** | **640** | **1,074** |
