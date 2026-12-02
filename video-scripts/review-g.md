# pol05 台本点検

`cx/aud05-20261201` の80ユニット、台本4,645問を点検し、554問を修正した。既存の保留3問は各 `manifest.json` に理由を記録している。

## 修正内容

1問に複数の修正があるため、表の件数は重複する。

| 修正の種類 | 問数 | 内容 |
| --- | ---: | --- |
| 問い直し | 531 | 「この記述」や資料中の記号だけで参照していた対象を、条件と選び方が音声だけで伝わるように言い直した。 |
| 選択肢の振り返り | 38 | 選択肢の番号と判断に効く語を先に示した。誤りを選ぶ問は、記述の誤りと選ぶ答えが分かるようにした。 |
| 英字の読み | 61 | 略語、単位、人名の原表記と発話で使う読みを `symbols` に記録した。 |
| 分断 | 11 | 無線の型式記号や検査名など、1語として聞き取る必要がある箇所の区切りを直した。 |

## 検査結果

- 公式正答は `origin/main` の `9a33db917c7882a4f00fe419ed9aa5ec5a32563c` にある問題データ・正答資料と4,615問を照合した。無線試験の穴埋め30問は、同じ版に収録された公表正答表6件と照合した。4,645問すべてで一致した。
- 全問について、必須項目、本文とすべての選択肢の `source_ref`、問い直しの長さと発話の順序、各選択肢の解説と `covered_by`、図・スライドの参照、計算スライドの固定数値を検査した。変更した発話には未変換の英字や演算記号がないことを確認した。
- 変更前後を比較し、公式本文・選択肢・正答、題名・本文・条件・選択肢および正解発表の発話、セグメントIDが一致することを確認した。

## 確認範囲

全問の構造と正答を機械検査し、内容面は問いの参照先、選択肢の振り返り、英字と発話の区切りに問題が見つかった箇所を原文と照合した。全問の独立した逐語査読と、音声合成後の読み・映像の検査は未実施。獣医師試験の12問に既存の英字を含む発話があり、該当の問IDを各 `check.json` の警告に記録した。

## ユニット別結果

| ユニット | 点検 | 修正 | 保留 |
| --- | ---: | ---: | ---: |
| ahaki-anma-2026a-pm-full | 80 | 15 | 0 |
| ahaki-hari-kyu-2026a-pm-full | 90 | 16 | 0 |
| aigan-kangoshi-2026a-gakka-full | 50 | 0 | 0 |
| aigan-kangoshi-2026a-ippan-full | 100 | 0 | 0 |
| chori-center-2025a-gakka-full | 60 | 0 | 0 |
| chori-gunma-2026a-gakka-full | 60 | 0 | 0 |
| chori-hokkaido-2026a-gakka-full | 60 | 1 | 0 |
| chori-kanagawa-2026a-gakka-full | 60 | 6 | 0 |
| chori-kansai-2026a-gakka-full | 60 | 0 | 0 |
| chori-nagano-2026a-gakka-full | 60 | 0 | 0 |
| chori-okinawa-2026a-gakka-full | 60 | 0 | 0 |
| chori-shizuoka-2025a-gakka-full | 60 | 0 | 0 |
| chori-tochigi-2026a-gakka-full | 59 | 0 | 0 |
| denki1-2026a-gakka-full | 89 | 1 | 0 |
| denki2-2026l-gakka-full | 62 | 0 | 0 |
| dokugeki-chiba-2026a-dokugeki-nougyou-full | 80 | 0 | 0 |
| dokugeki-chiba-2026a-dokugeki-tokutei-full | 80 | 0 | 0 |
| dokugeki-kansai-2025a-dokugeki-ippan-full | 44 | 0 | 0 |
| dokugeki-kansai-2025a-dokugeki-nougyou-full | 45 | 0 | 0 |
| dokugeki-kansai-2025a-dokugeki-tokutei-full | 45 | 0 | 0 |
| dokugeki-tokyo-2026a-dokugeki-nougyou-full | 60 | 0 | 0 |
| dokugeki-tokyo-2026a-dokugeki-tokutei-full | 56 | 0 | 0 |
| eisei2-2026o-gakka-full | 10 | 0 | 0 |
| funmatsu-yakin1-2025e-gakka-full | 50 | 0 | 0 |
| gas-kou-2026a-all-full | 58 | 3 | 0 |
| general1-2026-september-hoki-full | 25 | 4 | 0 |
| general2-2026-september-hoki-full | 25 | 2 | 0 |
| hyoso1-2025e-gakka-full | 50 | 25 | 0 |
| hyoso2-2025e-gakka-full | 50 | 0 | 0 |
| jidosha-2-chassis-2025s-gakka-full | 30 | 0 | 0 |
| jidosha-2-diesel-2026-first-gakka-full | 40 | 1 | 0 |
| jidosha-2-gasoline-2026-first-gakka-full | 40 | 0 | 0 |
| jidosha-3-diesel-2026-first-gakka-full | 30 | 0 | 0 |
| jidosha-3-gasoline-2026-first-gakka-full | 30 | 0 | 0 |
| jidosha-3-motorcycle-2025s-gakka-full | 30 | 1 | 0 |
| jokaso-2026a-all-full | 80 | 3 | 0 |
| judo-seifukushi-2025a-am-part1-full | 120 | 0 | 0 |
| judo-seifukushi-2025a-pm-full | 122 | 13 | 0 |
| juishi-2025a-mondai-a-full | 77 | 13 | 2 |
| juishi-2025a-mondai-b-full | 80 | 5 | 0 |
| junkango-kansai-2026a-gakka-part1-full | 120 | 0 | 0 |
| kai-toku3-2023-february-all-full | 30 | 30 | 0 |
| kankoji1-2026-september-all-full | 73 | 0 | 0 |
| kanri-eiyoshi-2026a-pm-full | 103 | 4 | 0 |
| kenchikushi2-2026a-all-full | 100 | 1 | 0 |
| kenki2-2026a-kenki-type1-full | 20 | 0 | 0 |
| kensetsu-kikai-seibi2-2025e-gakka-full | 50 | 25 | 0 |
| khk-hanbai2-2026a-all-full | 40 | 0 | 0 |
| khk-reito-1-2026a-all-full | 35 | 0 | 0 |
| kisho-2026-first-all-full | 30 | 0 | 0 |
| koku-toku-2026-june-all-full | 24 | 1 | 0 |
| kyoin-tokyo-2026a-all-full | 40 | 2 | 0 |
| land-special1-2026-june-all-full | 36 | 0 | 0 |
| land-special2-2022-february-all-full | 24 | 0 | 0 |
| land-special3-2022-february-all-full | 24 | 1 | 0 |
| maritime-radar-2026-june-all-full | 24 | 0 | 0 |
| maritime-special1-2026-june-all-full | 24 | 0 | 0 |
| maritime1-2026-september-all-full | 95 | 10 | 0 |
| mokuzo-kenchikushi-2026a-all-full | 100 | 1 | 0 |
| nunohaku1-2025e-gakka-full | 50 | 0 | 0 |
| riku-toku-kokunai-2026-june-houki-full | 12 | 0 | 0 |
| rinsho-kogishi-2025a-pm-full | 90 | 5 | 0 |
| sagyo-ryohoshi-2025a-pm-full | 99 | 12 | 0 |
| seishin-2025a-kyotsu-full | 84 | 1 | 0 |
| shashin1-2025e-gakka-full | 50 | 0 | 0 |
| shino-kunrenshi-2025a-pm-full | 75 | 2 | 0 |
| shinrishi-2026a-pm-full | 77 | 16 | 0 |
| shohin-soshoku3-2025e-gakka-full | 30 | 0 | 0 |
| sogo-ryoko-2026a-kaigai-full | 51 | 1 | 0 |
| sogo-ryoko-2026a-kokunai-full | 31 | 0 | 1 |
| sogo-ryoko-2026a-yakkan-full | 30 | 0 | 0 |
| soukan-2026a-gakka-full | 40 | 1 | 0 |
| tsushin1-2026-september-all-full | 90 | 0 | 0 |
| zensho-eco-78-2025a-gakka-part1-full | 120 | 99 | 0 |
| zensho-eco-78-2025a-gakka-part2-full | 88 | 70 | 0 |
| zensho-eco-79-2025a-gakka-full | 80 | 80 | 0 |
| zensho-eco-81-2025a-gakka-full | 42 | 41 | 0 |
| zensho-marketing-2025a-gakka-full | 42 | 42 | 0 |
| zoen1-2026-september-all-full | 65 | 0 | 0 |
| zoen2-2026l-gakka-full | 40 | 0 | 0 |
