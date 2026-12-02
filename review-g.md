# pol23 の A4 点検結果

42 unit の読み上げ台本 2,279 問を点検し、892 問を修正した。保留 216 問は各 manifest の記録に従い、点検問数には含めていない。

対象ブランチは `cx/old15-20261201`（`0a5081a765`）と `cx/old16-20261201`（`b738e1c142`）。照合に使った問題データは `origin/main` の `9a33db917c`。各 unit の修正問と検査結果は `check.json` の `a4Review` に記録した。

## 修正した型

| 修正内容 | 問数 |
| --- | ---: |
| 問い直し | 695 |
| 選択肢の振り返り | 488 |
| 英字の読み | 130 |
| 分断 | 34 |
| 計算の条件と途中式 | 4 |

1問に複数の修正を含む場合は、該当する各行に数えた。

- 問い直しに設問の対象、比較条件、選ぶ向きと個数を戻した。管理業務主任者の個数問題では、問の形式も `count` に合わせた。
- 選択肢の記号と判断に効く語句を言い直し、誤りを選ぶ問では記述の正誤と選ぶ番号を分けた。不動産鑑定士の鑑定理論6問では、連結した英文の解説を各肢の日本語の理由に書き直した。 [鑑定評価基準](https://www.mlit.go.jp/common/001043585.pdf)・[運用上の留意事項](https://www.mlit.go.jp/common/001204077.pdf)・[公式正答](https://www.mlit.go.jp/totikensangyo/kanteishi/content/001889655.pdf)
- 英字は略語や人名の読みを `symbols` に記録し、外国語の併記で生じていた重複や、専門語の途中の読点を直した。
- 計算の説明では代入する条件、演算の理由、単位を順に示した。鋼管の質量、経常利益、利息制限法の元本合算に途中式と `pinned_numbers` を補った。

## 台本の検査

- 全台本で出典IDと正答を `origin/main` の問題データと照合し、各肢の `covered_by` と発話IDが対応することを確認した。
- 取り込み時点と比較し、公式原文、選択肢、正答、ならびに G が保護する読み上げ発話と既存の発話IDが一致することを確認した。
- 検査の対象は台本JSON。音声合成、字幕と動画の表示時間、書き出した画面での検査は制作工程に残る。
- 保護対象の発話には、読みの確認が必要な既存箇所が30件あった。対象は下記に記録した。

| unit | 点検 | 修正 | 保留 |
| --- | ---: | ---: | ---: |
| `kagu1-2023e-gakka-full` | 50 | 28 | 0 |
| `kagu1-2024e-gakka-full` | 50 | 27 | 0 |
| `kagu2-2023e-gakka-full` | 50 | 27 | 0 |
| `kagu2-2024e-gakka-full` | 50 | 27 | 0 |
| `kagu3-2023l-gakka-full` | 30 | 30 | 0 |
| `kagu3-2024l-gakka-full` | 30 | 30 | 0 |
| `kai-toku2-2022-february-all-full` | 24 | 3 | 0 |
| `kai-toku2-2022-october-all-full` | 24 | 2 | 0 |
| `kai-toku3-2022-october-all-full` | 30 | 30 | 0 |
| `kaigo-2023a-gakka-full` | 125 | 22 | 0 |
| `kaigo-2024a-gakka-full` | 125 | 20 | 0 |
| `kaijo-hoan-gakko-2025a-kiso-special-full` | 40 | 13 | 0 |
| `kaijo-hoan-gakko-2025a-gakka-eigo-full` | 13 | 11 | 0 |
| `kaijo-hoan-gakko-2025a-gakka-sugaku-full` | 13 | 12 | 0 |
| `kaikeishi-2024-round2-all-full` | 84 | 8 | 0 |
| `kaikeishi-2025-round2-all-full` | 40 | 2 | 0 |
| `kaikeishi-2026-round1-all-full` | 93 | 20 | 0 |
| `kangoshi-2022a-pm-full` | 119 | 15 | 0 |
| `kangoshi-2023a-am-full` | 120 | 15 | 0 |
| `kangoshi-2023a-pm-full` | 119 | 21 | 1 |
| `kanken-4-2023-february-gakka-full` | 40 | 30 | 80 |
| `kanken-4-2023-june-gakka-full` | 2 | 2 | 6 |
| `kanken-4-2024-february-gakka-full` | 40 | 30 | 80 |
| `kankoji2-2025l-gakka-full` | 52 | 8 | 0 |
| `kanri-2022a-gakka-full` | 50 | 25 | 0 |
| `kanri-2023a-gakka-full` | 50 | 24 | 0 |
| `kanri-2024a-gakka-full` | 50 | 21 | 0 |
| `kanteishi-2024a-riron-full` | 40 | 15 | 0 |
| `kanteishi-2025a-all-full` | 80 | 16 | 0 |
| `kashikin-2023a-gakka-full` | 50 | 23 | 0 |
| `kashikin-2024a-gakka-full` | 50 | 15 | 0 |
| `kashikin-2025a-gakka-full` | 50 | 19 | 0 |
| `katawaku1-2023l-gakka-full` | 50 | 28 | 0 |
| `katawaku2-2023l-gakka-full` | 50 | 31 | 0 |
| `katawaku2-2024l-gakka-full` | 50 | 28 | 0 |
| `katawaku3-2023l-gakka-full` | 30 | 30 | 0 |
| `katawaku3-2024l-gakka-full` | 30 | 30 | 0 |
| `katei-hoiku-2024-first-gakka-full` | 62 | 24 | 16 |
| `katei-hoiku-2024s-gakka-full` | 62 | 24 | 17 |
| `katei-hoiku-2025-first-gakka-full` | 62 | 52 | 16 |
| `kawarabuki1-2024l-gakka-full` | 50 | 28 | 0 |
| `kawarabuki2-2024l-gakka-full` | 50 | 26 | 0 |

## 保護対象の発話で検出した候補

表の罫線、長く連結した英字、空欄エーを「単位はアンペア」と読む箇所を検出した。節 G の差分検査では取り込み時点の発話との一致を確認した。

| 問題ID | 発話の役割 | 発話ID |
| --- | --- | --- |
| `kaikeishi-2026-I-kanri-q16` | `choice` | `05-choice`、`06-choice`、`07-choice`、`08-choice`、`09-choice`、`10-choice` |
| `kaikeishi-2026-I-kanri-q16` | `reveal` | `12-reveal` |
| `kaikeishi-2026-I-zaimu-q19` | `choice` | `05-choice`、`06-choice`、`07-choice`、`08-choice`、`09-choice`、`10-choice` |
| `kaikeishi-2026-I-zaimu-q19` | `reveal` | `12-reveal` |
| `kaikeishi-2026-I-zaimu-q20` | `choice` | `05-choice`、`06-choice`、`07-choice`、`08-choice`、`09-choice`、`10-choice` |
| `kaikeishi-2026-I-zaimu-q20` | `reveal` | `12-reveal` |
| `kanri-2022-annual-gakka-q14` | `prompt` | `prompt-3` |
| `kanri-2023-annual-gakka-q11` | `prompt` | `prompt-2` |
| `kanri-2024-annual-gakka-q10` | `prompt` | `prompt-2` |
| `kanri-2024-annual-gakka-q17` | `choice` | `choice-3`、`choice-4`、`choice-5`、`choice-6` |
| `kanri-2024-annual-gakka-q17` | `prompt` | `prompt-2` |
| `kanri-2024-annual-gakka-q17` | `reveal` | `reveal-8` |
