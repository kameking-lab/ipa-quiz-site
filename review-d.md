# aud03 台本点検

40 unit の台本 2,053 問を点検し、565 問を修正しました。全問の正答ラベルを主催団体の正答表と `origin/main` の問題データに照合しました。画像形式の正答表と冊子の赤丸は、該当箇所を画像で確認しました。

点検した台本には、図・表・式を含む問が 152 問、解説スライド付きの問が 1,743 問、途中式のスライド付きの問が 109 問ありました。途中式の各スライドに `pinned_numbers` があり、図・表・式の入力は画像URLの応答またはリポジトリ内の画像ファイルで確認しました。

## よくあった不足

- 正解発表や解説の選択肢ラベルが空欄のまま、または参照が複数正答の一部に限られていました。公式ラベルと原文への参照を補いました（449 問）。
- 図・表・式の説明はあっても、台本の入力に画像URLがない例がありました。問題データの画像と照合し、応答を確認したURLを補いました（117 問）。
- 「誤っているもの」を選ぶ問で、文の真偽をそのまま解答の判定欄に入れていた例がありました。採点上選ぶ肢を `correct` としてそろえました（52 問）。
- 途中式に単位換算や端数処理の前の値が見えない例がありました。貸切バスの時間制運賃では切り上げ前の8時間45分、体格指数では身長の2乗と単位を補いました。並列回路の軌跡と機械製図の断面では、原図の着目箇所に印を付けました（スライドの変更は 16 問）。
- 選択肢に出た用語を説明していても、判断にどう使うかが伝わりにくい例がありました。研削砥石では構成要素と粒の大きさの区別、標準偏差では平均からの散らばりと途中の計算を読み上げに補いました（発話の変更は 13 問）。

## 保留と検査範囲

- 既存の保留は5問です。ジョブパス2級の4問は判断に必要な共通記事が公式冊子で省略され、機械系保全作業1級の問40は公式に削除されています。
- フラワー装飾2級 A群8・16、B群16と柔道整復師 問121の表記差は問題冊子で照合し、公式冊子の表記を採用していた台本を維持しました。
- 台本段階の点検です。読み上げ後の無音や表示秒数、描画後の文字サイズ・重なりは映像制作時の検査項目です。

照合した問題データの版は `9a33db917c7882a4f00fe419ed9aa5ec5a32563c` です。unit ごとの照合件数、変更した問題ID、検査結果は各 `check.json` の `aud03` に記録しました。

## unit 別の件数

| unit | 点検 | 修正 | 既存保留 |
| --- | ---: | ---: | ---: |
| `flower1-2025e-gakka-full` | 50 | 2 | 0 |
| `chiiki-ryoko-2026a-all-full` | 59 | 15 | 0 |
| `sagyo-ryohoshi-2025a-am-full` | 99 | 20 | 0 |
| `rinsho-kogishi-2025a-am-full` | 90 | 19 | 0 |
| `judo-seifukushi-2025a-am-part2-full` | 8 | 0 | 0 |
| `junkango-kansai-2026a-gakka-part2-full` | 29 | 2 | 0 |
| `seishin-2025a-senmon-full` | 48 | 4 | 0 |
| `gengo-chokakushi-2024a-am-full` | 2 | 2 | 0 |
| `ahaki-anma-2026a-am-full` | 80 | 2 | 0 |
| `shuwa-2026a-all-full` | 80 | 2 | 0 |
| `henatsuki-kumitate2-2024e-gakka-full` | 50 | 4 | 0 |
| `hiseshoku-jokyo1-2025e-gakka-full` | 50 | 7 | 0 |
| `block-kenchiku1-2025e-gakka-full` | 50 | 9 | 0 |
| `naiso-carpet1-2024e-gakka-full` | 50 | 7 | 0 |
| `toso1-2025e-gakka-full` | 50 | 1 | 0 |
| `henatsuki-kumitate1-2024e-gakka-full` | 50 | 2 | 0 |
| `tategu1-2025e-gakka-full` | 50 | 8 | 0 |
| `fraise1-2024e-gakka-full` | 50 | 5 | 0 |
| `shashutsu2-2025e-gakka-full` | 50 | 2 | 0 |
| `kikai-hozen3-2025-round2-gakka-full` | 30 | 4 | 0 |
| `kikai-seizu-cad1-2023l-gakka-full` | 50 | 11 | 0 |
| `kogaku-glass1-2025e-gakka-full` | 50 | 2 | 0 |
| `fraise2-2024e-gakka-full` | 50 | 4 | 0 |
| `kagaku-bunseki2-2025e-gakka-full` | 50 | 0 | 0 |
| `kikai-hozen1-2024-round2-gakka-full` | 49 | 7 | 1 |
| `jobpass3-2025l-gakka-full` | 30 | 30 | 0 |
| `yamaguchi-fugu-2026a-gakka-full` | 100 | 100 | 0 |
| `flower2-2025e-gakka-full` | 50 | 50 | 0 |
| `sogo-ryoko-2026a-hoki-full` | 25 | 25 | 0 |
| `katei-hoiku-2025s-gakka-full` | 61 | 61 | 0 |
| `jobpass-2025l-gakka-full` | 30 | 30 | 4 |
| `yamaguchi-seika-2026a-all-full` | 66 | 66 | 0 |
| `career-consultant-2026a-gakka-full` | 50 | 50 | 0 |
| `caremanager-2025a-gakka-full` | 60 | 0 | 0 |
| `mental-health-management-2023a-gakka-full` | 3 | 3 | 0 |
| `shinrishi-2026a-am-full` | 77 | 5 | 0 |
| `yamaguchi-chori-2026a-gakka-full` | 60 | 1 | 0 |
| `kanri-eiyoshi-2026a-am-full` | 97 | 2 | 0 |
| `biyoshi-2026s-gakka-full` | 53 | 1 | 0 |
| `building-cleaning-ssw1-2019p-gakka-full` | 17 | 0 | 0 |
