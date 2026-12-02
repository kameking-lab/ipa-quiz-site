# pol09 台本点検結果

77ユニットの台本3,352問を機械点検し、64ユニットの1,211問を修正した。既存の保留5問を引き継いだ。修正問数は、複数の項目を直した問を1回として数えた。

## 修正した箇所

- 問い直しを1,175問で修正した。法令名、事例で適用する条件、判断する内容、選ぶ向き、個数を補った。自動車電気装置の問40は、走行灯の基準について「不適切」を選ぶ公式設問に合わせた。正誤問題では、判断する記述を短く言い直した。
- 選択肢の振り返りや理由を65問、解説の参照先などを10問で修正した。組合せ問題では記述の正誤と選ぶ答えを分けて読み、共通の理由がどの肢にかかるかを添えた。計算では、かごの速さと巻胴の半径、代入する値、求めた角速度の単位を順に読んだ。まとめを4問で修正した。
- 英字などの読みを29問で整えた。アウトラインピーディーエフやエスエスエイチについて、`symbols` に原表記と読みを登録した。ジーピーエスやピーピーエムなど、略語の途中を中点で切っていた発話をつなぎ、必要なところに役割を補った。

## 確認した範囲

- 問ID、必須発話、本文と全選択肢の参照、肢順、問い直しの長さ、全肢の `explanations` と `covered_by`、スライドの参照先、計算スライドの固定数値を全台本で照合した。静的検査の不合格は0件。
- 正答は `aud09` の照合結果を使用した。`origin/main` の正答データで照合した3,180問と、公式解答PDFで照合した172問について、公式正答フィールドと正解発表の発話が改稿元と一致することを検査した。
- 個別の文面確認は、機械検査で拾った箇所と修正箇所を中心に行った。音声合成、ASR、動画の表示検査は未実施。エネルギー管理士の問11には、時速9キロメートルの単位が倒置された既存の条件発話が4問ある。問い直しでは正しい単位順で読んだ。

## 使用した版

- 改稿元 `cx/aud09-20261201` `2869164272aa`
- 作業手順 `ops/video-script-brief` `3753a63d66e8`
- 問題データ `origin/main` `9a33db917c78`

## ユニット別の結果

| ユニット | 点検 | 修正 | 保留 |
| --- | ---: | ---: | ---: |
| `biru-kan-2026a-gakka-part2-full` | 60 | 1 | 0 |
| `block-kenchiku3-2025e-gakka-full` | 30 | 28 | 0 |
| `bousui-frp1-2024e-gakka-full` | 50 | 32 | 0 |
| `bousui-frp2-2024e-gakka-full` | 50 | 29 | 0 |
| `chintai-2025a-gakka-full` | 49 | 49 | 0 |
| `denken2-2026-primary-all-full` | 86 | 2 | 0 |
| `eisei1-2026o-gakka-full` | 10 | 0 | 0 |
| `energy-kanri-2026a-senmon-part1-full` | 120 | 120 | 0 |
| `energy-kanri-2026a-senmon-part4-full` | 11 | 10 | 0 |
| `gas-hei-2026a-all-full` | 58 | 4 | 0 |
| `general1-2026-september-kiso-full` | 25 | 10 | 0 |
| `general2-2026-september-kogaku-a-full` | 25 | 14 | 0 |
| `gijutsushi1-kikai-2025a-all-full` | 79 | 41 | 0 |
| `gyosei-2025a-gakka-full` | 53 | 3 | 0 |
| `haikan-kenchiku3-2025l-gakka-full` | 30 | 29 | 0 |
| `hoikushi-2026e-hoiku-jisshu-riron-full` | 17 | 0 | 0 |
| `hoikushi-2026e-shakaiteki-yougo-full` | 10 | 0 | 0 |
| `insatsu2-2025e-gakka-full` | 50 | 27 | 0 |
| `jidosha-1-small-written-2025s-gakka-full` | 50 | 1 | 0 |
| `jidosha-3-chassis-2026-first-gakka-full` | 30 | 1 | 0 |
| `jidosha-electrical-2025s-gakka-full` | 40 | 1 | 0 |
| `kagu1-2025e-gakka-full` | 50 | 1 | 0 |
| `kagu2-2025e-gakka-full` | 50 | 0 | 0 |
| `kagu3-2025l-gakka-full` | 30 | 30 | 0 |
| `kanri-2025a-gakka-full` | 50 | 36 | 0 |
| `kashikin-2026a-gakka-full` | 50 | 31 | 0 |
| `kenchiku-bankin1-2024e-gakka-full` | 50 | 28 | 0 |
| `kenki2-2026a-kenki-type4-full` | 20 | 17 | 0 |
| `khk-hanbai-2026a-all-full` | 40 | 0 | 0 |
| `khk-kagaku-2026a-khk-by-full` | 15 | 1 | 0 |
| `khk-kagaku-2026a-khk-cy-full` | 20 | 1 | 0 |
| `kikai-hozen-denki1-2025-round2-gakka-full` | 50 | 26 | 0 |
| `kikai-seizu-tegaki1-2025l-gakka-full` | 50 | 31 | 0 |
| `kikai-seizu2-2025l-gakka-full` | 50 | 28 | 0 |
| `kikenbutsu-otsu5-2026p-gakka-full` | 35 | 1 | 0 |
| `kikenbutsu-otsu6-2026p-gakka-full` | 10 | 1 | 0 |
| `kikinzoku-soshin3-2025l-gakka-full` | 30 | 30 | 0 |
| `kinzoku-netsushori1-2025e-gakka-full` | 50 | 27 | 0 |
| `kogai-09-2026a-gakka-full` | 14 | 12 | 1 |
| `kogai-14-2026a-gakka-full` | 15 | 9 | 0 |
| `kogai-taiki-gairon-2026a-gakka-full` | 10 | 8 | 0 |
| `kojo-bankin2-2025e-gakka-full` | 50 | 19 | 0 |
| `kojo-bankin3-2025e-gakka-full` | 30 | 0 | 0 |
| `kukaku-seiri-2026a-gakka-full` | 40 | 1 | 0 |
| `kyoka-plastic1-2025e-gakka-full` | 50 | 28 | 0 |
| `library-cskohyo-70-2026a-gakka-full` | 30 | 19 | 0 |
| `library-cskohyo-72-2026a-gakka-full` | 15 | 0 | 0 |
| `library-emkohyo-57-2026a-gakka-full` | 20 | 3 | 0 |
| `library-lckohyo-21-2026p-gakka-full` | 40 | 0 | 0 |
| `library-lckohyo-39-2026p-gakka-full` | 40 | 0 | 0 |
| `library-lckohyo-9-2026p-gakka-full` | 40 | 1 | 0 |
| `mankan-2025a-gakka-full` | 50 | 8 | 0 |
| `maritime2-2026-september-all-full` | 95 | 2 | 0 |
| `maritime3-2026-september-all-full` | 35 | 4 | 0 |
| `maritime4-2026-august-all-full` | 38 | 5 | 0 |
| `mekki3-2025e-gakka-full` | 29 | 0 | 1 |
| `naiso-plastic1-2023e-gakka-full` | 50 | 36 | 0 |
| `netsuzetsuen2-2025e-gakka-full` | 50 | 28 | 0 |
| `pe-first-agriculture-2025a-gakka-full` | 35 | 1 | 0 |
| `pe-first-applied-science-2025a-gakka-full` | 35 | 0 | 0 |
| `pe-first-chemical-2025a-gakka-full` | 35 | 0 | 0 |
| `pe-first-marine-2025a-gakka-full` | 35 | 2 | 0 |
| `riku-tech2-2026j-all-full` | 95 | 4 | 0 |
| `sakan2-2025e-gakka-full` | 50 | 28 | 0 |
| `sekizai1-2025e-gakka-full` | 50 | 23 | 0 |
| `sekou-kenchiku2-2026l-gakka-full` | 50 | 0 | 0 |
| `sharoushi-2026a-all-full` | 74 | 73 | 0 |
| `shihoshoshi-2026a-all-full` | 65 | 65 | 0 |
| `shika-ishi-2026a-mondai-b-full` | 84 | 1 | 2 |
| `shika-ishi-2026a-mondai-c-full` | 87 | 3 | 0 |
| `shika-ishi-2026a-mondai-d-full` | 82 | 7 | 1 |
| `shobo-setsubishi-kou2-2026p-all-full` | 21 | 1 | 0 |
| `tatami1-2025e-gakka-full` | 50 | 25 | 0 |
| `tekko2-2025e-gakka-full` | 50 | 23 | 0 |
| `tetsudo-sharyo2-2025e-gakka-full` | 50 | 26 | 0 |
| `tobi2-2024e-gakka-full` | 50 | 25 | 0 |
| `tobi3-2025e-gakka-full` | 30 | 30 | 0 |
