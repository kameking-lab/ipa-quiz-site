# pol19 台本の点検結果

2026-12-02

元の2ブランチを統合し、54 unit の 2,930 問を機械点検した。うち 1,116 問の台本を修正した。ES の記述式 15 問は既存の保留を引き継いだ。

## 修正箇所

- **問い直し 1,065 問**。原問の対象、選択数、条件や法令名を補った。「ないもの」とだけ読んでいた箇所は「定められていない」「使用しない」など、設問ごとの判定を戻した。
- **選択肢の振り返り・理由 24 問**。判断に使う語や数値を肢記号とともに言い直し、その場で適否が分かるようにした。共通の理由を扱う箇所では、理由が当てはまる肢を説明内で示した。
- **英字・単位の読みと分断 81 問**。英字の単位を音読用に展開した。累乗の底と指数を区別し、必要な文字・単位の読みを `symbols` に記録した。
- **まとめ 24 問・計算条件 13 問**。理由から次の問にも使える判断の手順を取り出した。計算では条件と単位を読み直し、該当するスライドの `pinned_numbers` を更新した。

修正区分には重複がある。土壌汚染調査の2024年度午後問1では、必ず指定調査機関が行う調査を選ぶ原問に合わせ、問い直しと `ask.direction` を訂正した。

## 検証

- `origin/main` の問題データに既存の補正を適用し、全台本の正答を照合した。電気工事士は公式のイ・ロ・ハ・ニに対応付けた。
- 統合直後の台本と比較し、公式本文、選択肢、正答、出典、発話 ID、問い直し・理由・まとめ以外の発話を照合した。
- 全肢の解説が既存の理由の発話を参照し、計算スライドに固定表示の数値があることを検査した。変更範囲と件数は各 unit の `check.json` の `a4` に記録した。

## 確認候補

機械点検で 1,881 問に確認候補が残った。以下の件数には重複がある。

- 問い直しの対象、条件、文のつながりを確認する候補は 518 問。
- まとめが理由の一部と同文の箇所は 1,644 問。まとめが判断の観点になっているかを確認する候補。
- 複数肢が同じ理由の発話を参照する箇所は 205 問。音声だけでどの肢に当てはまるかを確認する候補。

確認候補の全件について、個別の読み合わせと修正は未完了。今回の検査範囲は台本と出典データの照合までで、合成後の発音やスライドの表示時間は未計測。

## unit 別件数

| Unit | 点検 | 修正 | 保留 | 確認候補 |
| --- | ---: | ---: | ---: | ---: |
| `denki1-2023a-gakka-full` | 92 | 68 | 0 | 0 |
| `denki1-2024a-gakka-full` | 89 | 68 | 0 | 88 |
| `denki1-2025a-gakka-full` | 89 | 52 | 0 | 88 |
| `denki2-2025e-gakka-full` | 62 | 42 | 0 | 61 |
| `denki2-2025l-gakka-full` | 62 | 43 | 0 | 38 |
| `denki2-2026e-gakka-full` | 62 | 37 | 0 | 36 |
| `denko1-2025f-gakka-full` | 50 | 30 | 0 | 9 |
| `denko1-2025s-gakka-full` | 50 | 28 | 0 | 14 |
| `denko1-2026f-gakka-full` | 50 | 24 | 0 | 13 |
| `denko2-2025f-gakka-full` | 50 | 23 | 0 | 18 |
| `denko2-2025s-gakka-full` | 50 | 24 | 0 | 16 |
| `denko2-2026f-gakka-full` | 50 | 20 | 0 | 18 |
| `denshi-kiki-kumitate1-2023e-gakka-full` | 50 | 7 | 0 | 50 |
| `denshi-kiki-kumitate1-2024e-gakka-full` | 50 | 7 | 0 | 25 |
| `denshi-kiki-kumitate2-2023e-gakka-full` | 50 | 16 | 0 | 25 |
| `denshi-kiki-kumitate2-2024e-gakka-full` | 50 | 9 | 0 | 32 |
| `denshi-kiki-kumitate3-2024e-gakka-full` | 30 | 9 | 0 | 30 |
| `denshi-kiki-kumitate3-2024l-gakka-full` | 30 | 9 | 0 | 30 |
| `denshi-kiki-kumitate3-2025e-gakka-full` | 30 | 13 | 0 | 29 |
| `dojo-osen-2024a-pm-full` | 45 | 22 | 0 | 21 |
| `dojo-osen-2025a-am-full` | 34 | 20 | 0 | 23 |
| `dojo-osen-2025a-pm-full` | 45 | 20 | 0 | 34 |
| `dokugeki-chiba-2025a-dokugeki-ippan-full` | 80 | 41 | 0 | 80 |
| `dokugeki-chiba-2025a-dokugeki-nougyou-full` | 80 | 27 | 0 | 80 |
| `dokugeki-chiba-2025a-dokugeki-tokutei-full` | 80 | 39 | 0 | 80 |
| `dokugeki-kansai-2024a-dokugeki-ippan-full` | 48 | 7 | 0 | 30 |
| `dokugeki-kansai-2024a-dokugeki-nougyou-full` | 45 | 6 | 0 | 31 |
| `dokugeki-kansai-2024a-dokugeki-tokutei-full` | 48 | 6 | 0 | 31 |
| `eisei1-2024-april-gakka-full` | 44 | 2 | 0 | 43 |
| `eisei1-2024o-gakka-full` | 44 | 2 | 0 | 42 |
| `eisei1-2025o-gakka-full` | 44 | 1 | 0 | 9 |
| `eisei2-2025o-gakka-full` | 30 | 2 | 0 | 6 |
| `eisei2-2026-april-gakka-full` | 30 | 1 | 0 | 6 |
| `energy-kanri-2025a-denki-full` | 177 | 26 | 0 | 168 |
| `energy-kanri-2025a-kyotsu-full` | 42 | 9 | 0 | 41 |
| `energy-kanri-2025a-netsu-full` | 205 | 46 | 0 | 196 |
| `engei-soshoku1-2023e-gakka-full` | 50 | 16 | 0 | 23 |
| `engei-soshoku1-2024e-gakka-full` | 50 | 14 | 0 | 25 |
| `engei-soshoku2-2023e-gakka-full` | 50 | 15 | 0 | 25 |
| `engei-soshoku2-2024e-gakka-full` | 50 | 17 | 0 | 25 |
| `engei-soshoku3-2023e-gakka-full` | 30 | 22 | 0 | 30 |
| `engei-soshoku3-2024e-gakka-full` | 30 | 23 | 0 | 30 |
| `es-2022a-all-full` | 55 | 29 | 5 | 16 |
| `es-2023a-all-full` | 55 | 29 | 5 | 10 |
| `es-2024a-all-full` | 55 | 26 | 5 | 25 |
| `fe-2023c-all-full` | 26 | 14 | 0 | 6 |
| `fe-2024c-all-full` | 26 | 15 | 0 | 0 |
| `fe-2025c-all-full` | 26 | 12 | 0 | 0 |
| `flower1-2023e-gakka-full` | 50 | 14 | 0 | 24 |
| `flower1-2024e-gakka-full` | 50 | 11 | 0 | 25 |
| `flower2-2023e-gakka-full` | 50 | 9 | 0 | 25 |
| `flower2-2024e-gakka-full` | 50 | 10 | 0 | 25 |
| `flower3-2023e-gakka-full` | 30 | 14 | 0 | 16 |
| `flower3-2024e-gakka-full` | 30 | 20 | 0 | 10 |
| **合計** | **2,930** | **1,116** | **15** | **1,881** |
