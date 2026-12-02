# pol16 台本点検

2026年12月2日。手順 G に従い旧年度台本の2ブランチを統合した。

- 作業指示は `ops/video-script-brief` の `3753a63d6`。
- 入力は `cx/old01-20261201` の `cc9c69d79` と `cx/old02-20261201` の `e7414e4f6`。
- 問題データは `origin/main` の `9a33db917`。統合直後との `data/questions` の差分は0件。

## 点検と修正

46ユニットの台本3,253問を機械点検し、874問を修正した。台本のなかった既存保留は549問で、うち88問は保留だけの2ユニットに属する。

| 修正内容 | 問数 |
| --- | ---: |
| 問い直し | 349 |
| 選択肢の振り返り・判断の軸 | 113 |
| 英字・略語の読み | 525 |
| 発話の分断・記号 | 33 |
| 計算条件・途中式 | 12 |

同じ問を複数の修正内容に数える場合がある。

- 問い直しでは、対象と条件を復元した。逆向きの設問や組合せ問題は、何を選ぶかまで発話に含めた。
- 選択肢の振り返りでは、選んだ番号が何を指すかを言い直した。まとめには、後の問題にも使える判断の観点を加えた。
- 英字・略語は、該当する `symbols` に表記と読みを入れた。単語として読む用語、別々の空欄ラベル、段階を表すローマ数字を識別した。
- 計算は単位と式の順を照合し、発話に対応する画面へ `pinned_numbers` と途中式を入れた。

## 検証

全台本で、マニフェストの問ID、原文への参照、選択肢の順序、正解発表のラベル、全肢の `covered_by`、画面表示の参照先を検査した。公式原文・公式正答・正解発表・問い直し以外の設問読み上げは統合直後との完全一致を確認した。問い直しは表示と発話の両方で60字以内。各 `check.json` の `pol16` に検査結果と変更した問を記録した。検証範囲は合成前の台本。

## 残っている確認候補

各 `check.json` に、判断の観点が薄いまとめ362問、共通の理由で対象の肢が明示されていない候補183問、手順 G で固定されている元の読み上げの読み違い2問を記録した。対象は合計547問。

- 第1級アマチュア無線2026年5月の法規問6では、元の選択肢読み上げが項目の区切りを分数にしている。問い直しと解説では各項目を分けて読んだ。
- 同じ回の法規問10では、元の条件読み上げにPDFの改行を句点として読む箇所がある。問い直しと解説では語が途中で切れないようにした。

## ユニット別

| ユニット | 点検 | 修正 | 既存保留 | 確認候補 |
| --- | ---: | ---: | ---: | ---: |
| [`ahaki-anma-2023a-all-full`](video-scripts/ahaki-anma-2023a-all-full/check.json) | 160 | 16 | 0 | 0 |
| [`ahaki-anma-2024a-all-full`](video-scripts/ahaki-anma-2024a-all-full/check.json) | 158 | 19 | 2 | 0 |
| [`ahaki-anma-2025a-all-full`](video-scripts/ahaki-anma-2025a-all-full/check.json) | 159 | 14 | 1 | 0 |
| [`ahaki-hari-kyu-2023a-all-full`](video-scripts/ahaki-hari-kyu-2023a-all-full/check.json) | 179 | 20 | 1 | 0 |
| [`ahaki-hari-kyu-2024a-all-full`](video-scripts/ahaki-hari-kyu-2024a-all-full/check.json) | 89 | 5 | 91 | 0 |
| [`ahaki-hari-kyu-2025a-all-full`](video-scripts/ahaki-hari-kyu-2025a-all-full/check.json) | 180 | 29 | 0 | 0 |
| [`aigan-kangoshi-2023a-all-full`](video-scripts/aigan-kangoshi-2023a-all-full/check.json) | 149 | 19 | 1 | 0 |
| [`aigan-kangoshi-2024a-all-full`](video-scripts/aigan-kangoshi-2024a-all-full/check.json) | 149 | 27 | 1 | 0 |
| [`aigan-kangoshi-2025a-all-full`](video-scripts/aigan-kangoshi-2025a-all-full/check.json) | 150 | 26 | 5 | 0 |
| [`amateur1-2025-november-all-full`](video-scripts/amateur1-2025-november-all-full/check.json) | 29 | 16 | 30 | 0 |
| [`amateur1-2026-august-all-full`](video-scripts/amateur1-2026-august-all-full/check.json) | 23 | 10 | 37 | 8 |
| [`amateur1-2026-may-all-full`](video-scripts/amateur1-2026-may-all-full/check.json) | 27 | 14 | 33 | 15 |
| [`amateur2-2024-august-all-full`](video-scripts/amateur2-2024-august-all-full/check.json) | 0 | 0 | 44 | 0 |
| [`amateur2-2024-december-all-full`](video-scripts/amateur2-2024-december-all-full/check.json) | 0 | 0 | 44 | 0 |
| [`amateur2-2026-may-all-full`](video-scripts/amateur2-2026-may-all-full/check.json) | 30 | 14 | 25 | 3 |
| [`ap-2024a-all-full`](video-scripts/ap-2024a-all-full/check.json) | 69 | 45 | 22 | 0 |
| [`ap-2024s-all-full`](video-scripts/ap-2024s-all-full/check.json) | 66 | 50 | 25 | 0 |
| [`ap-2025s-all-full`](video-scripts/ap-2025s-all-full/check.json) | 69 | 49 | 22 | 0 |
| [`au-2022a-all-full`](video-scripts/au-2022a-all-full/check.json) | 40 | 28 | 20 | 2 |
| [`au-2023a-all-full`](video-scripts/au-2023a-all-full/check.json) | 38 | 24 | 18 | 0 |
| [`au-2024a-all-full`](video-scripts/au-2024a-all-full/check.json) | 31 | 21 | 29 | 0 |
| [`aviation-comm-2025-august-all-full`](video-scripts/aviation-comm-2025-august-all-full/check.json) | 7 | 0 | 58 | 0 |
| [`aviation-comm-2026-february-all-full`](video-scripts/aviation-comm-2026-february-all-full/check.json) | 20 | 8 | 14 | 9 |
| [`benrishi-2025a-all-full`](video-scripts/benrishi-2025a-all-full/check.json) | 59 | 38 | 1 | 51 |
| [`biru-kan-2023a-gakka-full`](video-scripts/biru-kan-2023a-gakka-full/check.json) | 178 | 26 | 1 | 0 |
| [`biru-kan-2024a-gakka-full`](video-scripts/biru-kan-2024a-gakka-full/check.json) | 171 | 59 | 9 | 145 |
| [`biru-kan-2025a-gakka-full`](video-scripts/biru-kan-2025a-gakka-full/check.json) | 174 | 61 | 6 | 133 |
| [`biyoshi-2025f-gakka-full`](video-scripts/biyoshi-2025f-gakka-full/check.json) | 51 | 5 | 4 | 0 |
| [`biyoshi-2025s-gakka-full`](video-scripts/biyoshi-2025s-gakka-full/check.json) | 51 | 5 | 4 | 0 |
| [`biyoshi-2026f-gakka-full`](video-scripts/biyoshi-2026f-gakka-full/check.json) | 52 | 13 | 1 | 0 |
| [`biz-career-logistics3-2024l-gakka-full`](video-scripts/biz-career-logistics3-2024l-gakka-full/check.json) | 40 | 8 | 0 | 0 |
| [`biz-career-logistics3-2025e-gakka-full`](video-scripts/biz-career-logistics3-2025e-gakka-full/check.json) | 40 | 12 | 0 | 0 |
| [`biz-career-logistics3-2025l-gakka-full`](video-scripts/biz-career-logistics3-2025l-gakka-full/check.json) | 40 | 11 | 0 | 0 |
| [`bousui-frp1-2023e-gakka-full`](video-scripts/bousui-frp1-2023e-gakka-full/check.json) | 50 | 26 | 0 | 29 |
| [`bousui-frp2-2023e-gakka-full`](video-scripts/bousui-frp2-2023e-gakka-full/check.json) | 50 | 25 | 0 | 28 |
| [`building-cleaning-1-2024a-gakka-full`](video-scripts/building-cleaning-1-2024a-gakka-full/check.json) | 50 | 25 | 0 | 25 |
| [`building-cleaning2-2024a-gakka-full`](video-scripts/building-cleaning2-2024a-gakka-full/check.json) | 50 | 25 | 0 | 25 |
| [`building-cleaning3-2022a-gakka-full`](video-scripts/building-cleaning3-2022a-gakka-full/check.json) | 25 | 25 | 0 | 25 |
| [`building-cleaning3-2023a-gakka-full`](video-scripts/building-cleaning3-2023a-gakka-full/check.json) | 25 | 25 | 0 | 25 |
| [`building-cleaning3-2024a-gakka-full`](video-scripts/building-cleaning3-2024a-gakka-full/check.json) | 25 | 25 | 0 | 24 |
| [`career-consultant-2025-r30-gakka-full`](video-scripts/career-consultant-2025-r30-gakka-full/check.json) | 50 | 1 | 0 | 0 |
| [`career-consultant-2025-r31-gakka-full`](video-scripts/career-consultant-2025-r31-gakka-full/check.json) | 50 | 1 | 0 | 0 |
| [`career-consultant-2026-r32-gakka-full`](video-scripts/career-consultant-2026-r32-gakka-full/check.json) | 50 | 1 | 0 | 0 |
| [`career-gino-1-2024l-gakka-full`](video-scripts/career-gino-1-2024l-gakka-full/check.json) | 50 | 1 | 0 | 0 |
| [`career-gino-2-2025l-gakka-full`](video-scripts/career-gino-2-2025l-gakka-full/check.json) | 50 | 1 | 0 | 0 |
| [`career-gino-2-2026e-gakka-full`](video-scripts/career-gino-2-2026e-gakka-full/check.json) | 50 | 1 | 0 | 0 |
