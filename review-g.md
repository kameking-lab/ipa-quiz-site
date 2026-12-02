# pol12 台本点検

81ユニットの台本4,994問を機械点検し、435問を修正した。既存の保留は4問。

入力は `cx/more03-20261201` の `ecad0f3ba` と `cx/more04-20261201` の `2dc12fc3b`。問題データは `origin/main` の `9a33db917` を使用し、情報パスポートの正答補正も反映して照合した。2024年度第2回の機械保全技能検定（電気系3級）は、mainに問IDがない15問の正答を公式正答表で照合した。

## 修正

| 修正した箇所 | 問数 |
| --- | ---: |
| 選択肢の振り返り・説明 | 210 |
| まとめ | 55 |
| 問い直し | 309 |
| 英字・記号の読み | 225 |
| 読みの分断 | 96 |
| 解説スライド・計算条件 | 17 |

1問で複数の箇所を直した場合は、それぞれの欄に計上した。○×の問い直しには判断する内容を入れ、組合せ問題では何を比べるかを明示した。略語は公式原文で同じ語を確認できた箇所に読みを登録し、発話の途中にある休止を取り除いた。計算は、並列抵抗、回転数の比、混合気体の質量などで条件と途中式をそろえた。

## 検査結果と残件

全問の公式正答ラベル、正解発表、選択肢の読み順、解説の参照先を照合した。変更した問は、題名・問題文・条件・図の概説・選択肢・正解発表の既存発話と公式正答が統合時の版に一致することも確認した。

機械検査で検出した不合格は0件。77ユニットの4,233問には、下記の確認候補が残っている。台本の全問の目視査読、音声合成後の聞き取り検査、動画の画面検査は未完了。候補の詳細と問IDは各ユニットの `check.json` の `pol12.reviewCandidates` に記録した。

| 確認候補 | 問数 |
| --- | ---: |
| 独立したまとめがない | 3,484 |
| 英字・略語の読みの登録候補 | 1,053 |
| 略語・ラベルの途中にある休止の候補 | 745 |
| 共通の理由が全選択肢の振り返りを含むか | 656 |
| 元データの本文と表記差がある | 447 |
| 問い直しだけで対象や条件が伝わるか | 153 |
| 選ぶ答えと記述の正誤の区別 | 49 |
| 原本への言及を含む解説の内容 | 33 |
| mainに問IDがなく、公式正答表で正答を照合した | 15 |
| 図の説明に判断に必要な形や位置があるか | 12 |
| 読み上げに残る記号 | 4 |

候補の検出は文字列に基づく。複数のラベルを順に述べる箇所や、表計算の入力データを指して「元データ」と呼ぶ箇所も候補に含まれる。

## ユニット別

| ユニット | 機械点検 | 台本修正 | 保留 | 確認候補のある問 |
| --- | ---: | ---: | ---: | ---: |
| haiden-seigyo3-2024l-gakka-full | 30 | 30 | 0 | 12 |
| hokenshi-2018a-all-full | 110 | 1 | 0 | 109 |
| hoshasen-1-2025a-all-full | 268 | 2 | 1 | 268 |
| hoshasen-2-2025a-all-full | 140 | 1 | 0 | 140 |
| ip-2019a-am-full | 100 | 23 | 0 | 99 |
| ip-2020a-am-full | 100 | 32 | 0 | 98 |
| ip-2021c-am-full | 100 | 24 | 0 | 97 |
| ishi-2025a-mondai-b-full | 50 | 4 | 0 | 49 |
| ishi-2025a-mondai-c-full | 75 | 6 | 0 | 75 |
| ishi-2025a-mondai-d-full | 75 | 11 | 0 | 75 |
| jidosha-1-small-written-2024s-gakka-full | 50 | 22 | 0 | 50 |
| jidosha-2-chassis-2024s-gakka-full | 30 | 5 | 0 | 30 |
| jidosha-2-diesel-2022s-gakka-full | 38 | 8 | 2 | 38 |
| jidosha-2-diesel-2023-first-gakka-full | 40 | 8 | 0 | 40 |
| jidosha-2-diesel-2025s-gakka-full | 40 | 6 | 0 | 40 |
| jidosha-2-gasoline-2022-first-gakka-full | 40 | 9 | 0 | 40 |
| jidosha-2-gasoline-2022s-gakka-full | 40 | 5 | 0 | 40 |
| jidosha-2-gasoline-2023-first-gakka-full | 40 | 7 | 0 | 40 |
| jidosha-2-motorcycle-2022-first-gakka-full | 40 | 1 | 0 | 40 |
| jidosha-3-chassis-2022s-gakka-full | 30 | 1 | 0 | 30 |
| jidosha-3-chassis-2023-first-gakka-full | 30 | 2 | 0 | 30 |
| jidosha-3-chassis-2023s-gakka-full | 30 | 1 | 0 | 30 |
| jidosha-3-diesel-2022s-gakka-full | 30 | 1 | 0 | 30 |
| jidosha-3-diesel-2023-first-gakka-full | 30 | 2 | 0 | 30 |
| jidosha-3-diesel-2023s-gakka-full | 30 | 2 | 0 | 30 |
| jidosha-3-gasoline-2022s-gakka-full | 30 | 0 | 0 | 30 |
| jidosha-3-gasoline-2023-first-gakka-full | 30 | 1 | 0 | 29 |
| jidosha-3-gasoline-2023s-gakka-full | 30 | 1 | 0 | 30 |
| jidosha-body-2022s-gakka-full | 40 | 0 | 0 | 40 |
| jidosha-body-2023-first-gakka-full | 40 | 0 | 0 | 40 |
| jidosha-body-2023s-gakka-full | 40 | 0 | 0 | 40 |
| jidosha-electrical-2022-first-gakka-full | 40 | 0 | 0 | 40 |
| jidosha-electrical-2022s-gakka-full | 40 | 1 | 0 | 40 |
| jken-katsuyo1-2022s-gakka-full | 46 | 0 | 0 | 46 |
| jken-katsuyo1-2023-first-gakka-full | 43 | 0 | 0 | 43 |
| jken-katsuyo1-2023s-gakka-full | 45 | 2 | 0 | 45 |
| jken-katsuyo2-2022s-gakka-full | 51 | 0 | 1 | 51 |
| jken-katsuyo2-2023-first-gakka-full | 50 | 0 | 0 | 50 |
| jken-katsuyo2-2023s-gakka-full | 50 | 0 | 0 | 50 |
| jken-katsuyo3-2022s-gakka-full | 49 | 0 | 0 | 49 |
| jken-katsuyo3-2023-first-gakka-full | 50 | 0 | 0 | 50 |
| jken-katsuyo3-2023s-gakka-full | 48 | 0 | 0 | 48 |
| josanshi-2024a-all-full | 110 | 0 | 0 | 110 |
| judo-seifukushi-2024a-all-full | 250 | 0 | 0 | 250 |
| junkango-kansai-2025a-gakka-full | 150 | 0 | 0 | 150 |
| kaijo-hoan-gakko-2024a-gakka-sugaku-full | 13 | 0 | 0 | 13 |
| kaijo-hoan-gakko-2024a-kiso-full | 40 | 0 | 0 | 40 |
| kaijo-hoan-gakko-2024a-kiso-special-full | 40 | 0 | 0 | 40 |
| kaikeishi-2023-round1-all-full | 84 | 0 | 0 | 84 |
| kaikeishi-2023-round2-all-full | 84 | 1 | 0 | 84 |
| kaikeishi-2024-round1-all-full | 84 | 0 | 0 | 84 |
| kangoshi-2021a-am-full | 120 | 0 | 0 | 120 |
| kangoshi-2021a-pm-full | 120 | 0 | 0 | 120 |
| kangoshi-2022a-am-full | 120 | 0 | 0 | 120 |
| kanri-2021a-gakka-full | 50 | 0 | 0 | 2 |
| kashikin-2020a-gakka-full | 50 | 2 | 0 | 1 |
| kashikin-2021a-gakka-full | 50 | 2 | 0 | 1 |
| kashikin-2022a-gakka-full | 50 | 2 | 0 | 2 |
| katei-hoiku-2022s-gakka-full | 77 | 0 | 0 | 67 |
| katei-hoiku-2023-first-gakka-full | 75 | 0 | 0 | 68 |
| katei-hoiku-2023s-gakka-full | 74 | 0 | 0 | 64 |
| kenchiku-daiku3-2024l-gakka-full | 30 | 30 | 0 | 28 |
| kenchikushi1-2020a-all-full | 125 | 0 | 0 | 125 |
| kenchikushi1-2024a-all-full | 125 | 2 | 0 | 19 |
| kenchikushi1-2025a-all-full | 125 | 2 | 0 | 12 |
| kenchikushi2-2020a-all-full | 100 | 1 | 0 | 100 |
| kenchikushi2-2021a-all-full | 100 | 8 | 0 | 13 |
| kenchikushi2-2022a-all-full | 100 | 9 | 0 | 8 |
| kenki2-2025a-kenki-type3-full | 20 | 0 | 0 | 0 |
| kenki2-2025a-kenki-type4-full | 20 | 0 | 0 | 0 |
| kenki2-2025a-kenki-type5-full | 20 | 0 | 0 | 0 |
| khk-hanbai-2022a-all-full | 40 | 3 | 0 | 40 |
| khk-hanbai2-2022a-all-full | 40 | 1 | 0 | 40 |
| khk-kagaku-2025a-khk-by-full | 15 | 0 | 0 | 3 |
| khk-kagaku-2025a-khk-bz-full | 15 | 3 | 0 | 4 |
| khk-kagaku-2025a-khk-cx-full | 20 | 0 | 0 | 0 |
| kikai-hozen-denki3-2024-round2-gakka-full | 30 | 30 | 0 | 29 |
| kikai-hozen-denki3-2025-round1-gakka-full | 30 | 30 | 0 | 27 |
| kikai-hozen-denki3-2025-round2-gakka-full | 30 | 30 | 0 | 27 |
| kikai-hozen3-2024-round2-gakka-full | 30 | 30 | 0 | 29 |
| kikai-hozen3-2025-round1-gakka-full | 30 | 30 | 0 | 28 |
