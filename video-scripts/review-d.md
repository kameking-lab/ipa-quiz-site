# aud05 台本点検

rev17〜rev20 の 80 ユニット、台本 4,645 問を問 ID 単位で点検し、1,574 問を修正した。既存の保留 3 問は各 manifest に理由がある。

正答は origin/main の 9a33db917c7882a4f00fe419ed9aa5ec5a32563c で照合した。無線試験の穴埋め30問は、公表正答表6件から空欄の番号を読み取り、台本と照合した。選択肢のラベル、解説の判定、台本の構造、図の入力、解説スライドと発話の対応、計算スライドの固定数値の有無を機械検査した。

## よくあった不足

- 選択肢・記述の番号から始まる解説に、判断対象の振り返りを補足（1,188 問）。
- 誤りを選ぶ問で、解説データの判定ラベルを公式正答の選択肢に統一（338 問）。
- 出典データの図を参照できるよう、画像のパスを追加（223 問）。
- 画面用の章名やスライドの数値表記を修正（31 問）。
- 計算の前提・単位を読み上げ、固定数値と途中式を追加（27 問）。
- 用語の定義や選択肢ごとの理由・対比図を補足（8 問）。
- 間隔の読み違いや、図を見なくても意味が通る言い方を補足（4 問）。

## ユニット別結果

| ユニット | 点検 | 修正 | 保留 | 解説スライドあり |
| --- | ---: | ---: | ---: | ---: |
| ahaki-anma-2026a-pm-full | 80 | 0 | 0 | 29 |
| ahaki-hari-kyu-2026a-pm-full | 90 | 0 | 0 | 46 |
| aigan-kangoshi-2026a-gakka-full | 50 | 1 | 0 | 32 |
| aigan-kangoshi-2026a-ippan-full | 100 | 2 | 0 | 97 |
| chori-center-2025a-gakka-full | 60 | 38 | 0 | 47 |
| chori-gunma-2026a-gakka-full | 60 | 41 | 0 | 38 |
| chori-hokkaido-2026a-gakka-full | 60 | 34 | 0 | 34 |
| chori-kanagawa-2026a-gakka-full | 60 | 45 | 0 | 41 |
| chori-kansai-2026a-gakka-full | 60 | 1 | 0 | 49 |
| chori-nagano-2026a-gakka-full | 60 | 0 | 0 | 38 |
| chori-okinawa-2026a-gakka-full | 60 | 0 | 0 | 40 |
| chori-shizuoka-2025a-gakka-full | 60 | 1 | 0 | 34 |
| chori-tochigi-2026a-gakka-full | 59 | 0 | 0 | 39 |
| denki1-2026a-gakka-full | 89 | 78 | 0 | 59 |
| denki2-2026l-gakka-full | 62 | 52 | 0 | 41 |
| dokugeki-chiba-2026a-dokugeki-nougyou-full | 80 | 2 | 0 | 45 |
| dokugeki-chiba-2026a-dokugeki-tokutei-full | 80 | 1 | 0 | 47 |
| dokugeki-kansai-2025a-dokugeki-ippan-full | 44 | 0 | 0 | 32 |
| dokugeki-kansai-2025a-dokugeki-nougyou-full | 45 | 1 | 0 | 29 |
| dokugeki-kansai-2025a-dokugeki-tokutei-full | 45 | 0 | 0 | 30 |
| dokugeki-tokyo-2026a-dokugeki-nougyou-full | 60 | 0 | 0 | 31 |
| dokugeki-tokyo-2026a-dokugeki-tokutei-full | 56 | 0 | 0 | 32 |
| eisei2-2026o-gakka-full | 10 | 0 | 0 | 10 |
| funmatsu-yakin1-2025e-gakka-full | 50 | 1 | 0 | 39 |
| gas-kou-2026a-all-full | 58 | 3 | 0 | 54 |
| general1-2026-september-hoki-full | 25 | 0 | 0 | 19 |
| general2-2026-september-hoki-full | 25 | 1 | 0 | 19 |
| hyoso1-2025e-gakka-full | 50 | 0 | 0 | 31 |
| hyoso2-2025e-gakka-full | 50 | 0 | 0 | 31 |
| jidosha-2-chassis-2025s-gakka-full | 30 | 18 | 0 | 24 |
| jidosha-2-diesel-2026-first-gakka-full | 40 | 26 | 0 | 33 |
| jidosha-2-gasoline-2026-first-gakka-full | 40 | 22 | 0 | 36 |
| jidosha-3-diesel-2026-first-gakka-full | 30 | 15 | 0 | 23 |
| jidosha-3-gasoline-2026-first-gakka-full | 30 | 12 | 0 | 22 |
| jidosha-3-motorcycle-2025s-gakka-full | 30 | 18 | 0 | 23 |
| jokaso-2026a-all-full | 80 | 46 | 0 | 52 |
| judo-seifukushi-2025a-am-part1-full | 120 | 118 | 0 | 1 |
| judo-seifukushi-2025a-pm-full | 122 | 121 | 0 | 1 |
| juishi-2025a-mondai-a-full | 77 | 77 | 2 | 1 |
| juishi-2025a-mondai-b-full | 80 | 80 | 0 | 1 |
| junkango-kansai-2026a-gakka-part1-full | 120 | 1 | 0 | 117 |
| kai-toku3-2023-february-all-full | 30 | 2 | 0 | 19 |
| kankoji1-2026-september-all-full | 73 | 0 | 0 | 60 |
| kanri-eiyoshi-2026a-pm-full | 103 | 102 | 0 | 8 |
| kenchikushi2-2026a-all-full | 100 | 98 | 0 | 13 |
| kenki2-2026a-kenki-type1-full | 20 | 0 | 0 | 20 |
| kensetsu-kikai-seibi2-2025e-gakka-full | 50 | 0 | 0 | 32 |
| khk-hanbai2-2026a-all-full | 40 | 0 | 0 | 33 |
| khk-reito-1-2026a-all-full | 35 | 2 | 0 | 25 |
| kisho-2026-first-all-full | 30 | 8 | 0 | 26 |
| koku-toku-2026-june-all-full | 24 | 6 | 0 | 16 |
| kyoin-tokyo-2026a-all-full | 40 | 12 | 0 | 35 |
| land-special1-2026-june-all-full | 36 | 9 | 0 | 32 |
| land-special2-2022-february-all-full | 24 | 3 | 0 | 16 |
| land-special3-2022-february-all-full | 24 | 3 | 0 | 15 |
| maritime-radar-2026-june-all-full | 24 | 3 | 0 | 16 |
| maritime-special1-2026-june-all-full | 24 | 2 | 0 | 17 |
| maritime1-2026-september-all-full | 95 | 37 | 0 | 91 |
| mokuzo-kenchikushi-2026a-all-full | 100 | 99 | 0 | 5 |
| nunohaku1-2025e-gakka-full | 50 | 0 | 0 | 32 |
| riku-toku-kokunai-2026-june-houki-full | 12 | 0 | 0 | 7 |
| rinsho-kogishi-2025a-pm-full | 90 | 12 | 0 | 73 |
| sagyo-ryohoshi-2025a-pm-full | 99 | 99 | 0 | 2 |
| seishin-2025a-kyotsu-full | 84 | 3 | 0 | 50 |
| shashin1-2025e-gakka-full | 50 | 0 | 0 | 43 |
| shino-kunrenshi-2025a-pm-full | 75 | 13 | 0 | 53 |
| shinrishi-2026a-pm-full | 77 | 77 | 0 | 1 |
| shohin-soshoku3-2025e-gakka-full | 30 | 0 | 0 | 23 |
| sogo-ryoko-2026a-kaigai-full | 51 | 31 | 0 | 46 |
| sogo-ryoko-2026a-kokunai-full | 31 | 18 | 1 | 23 |
| sogo-ryoko-2026a-yakkan-full | 30 | 13 | 0 | 22 |
| soukan-2026a-gakka-full | 40 | 3 | 0 | 34 |
| tsushin1-2026-september-all-full | 90 | 14 | 0 | 71 |
| zensho-eco-78-2025a-gakka-part1-full | 120 | 12 | 0 | 89 |
| zensho-eco-78-2025a-gakka-part2-full | 88 | 4 | 0 | 70 |
| zensho-eco-79-2025a-gakka-full | 80 | 4 | 0 | 60 |
| zensho-eco-81-2025a-gakka-full | 42 | 5 | 0 | 27 |
| zensho-marketing-2025a-gakka-full | 42 | 13 | 0 | 29 |
| zoen1-2026-september-all-full | 65 | 6 | 0 | 51 |
| zoen2-2026l-gakka-full | 40 | 5 | 0 | 33 |

## 確認範囲

- 説明の難しさと原文の振り返りは候補を検出し、個別に修正した。全問の文意・専門用語を独立に逐語査読する工程は残る。
- 前提条件と途中式は今回追記した問を照合した。既存スライドのうち式として抽出できる等式も検算した。
- 解説スライドが収録数の半分未満のユニットは各 check.json に記録した。音声・映像の実尺、最小文字サイズ、フレーム上の重なりは制作時に確認する。
