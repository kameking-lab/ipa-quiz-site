# aud09 台本点検結果

77ユニットの台本3,352問を点検し、2,207問を修正した。うち2,105問は題名や問い直しの表記調整。解説の発話は40問、スライドは85問で修正し、両方を直した問もある。

## 検査結果

- 台本の正答を、公式解答PDFで直接照合した172問と、`origin/main` の正答データで照合した3,180問に分けて確認した。複数選択と空欄ごとの正答も照合した。
- 全問で発話の欠落、タイトルと問い直しの形式、全選択肢の順序、正解発表、解説とスライドの参照先を検査した。各ユニットの結果は `check.json` の `audit_d` に記録した。機械検査の不合格は0件。
- 数値式を機械的に評価できる222問の460箇所を検算した。スライドは2,637問にあり、各ユニットの収録問の半数以上に付いている。計算条件などの固定表示は418問に入っている。
- 修正した台本は、出典、原問題、選択肢、読み上げ順、正答キーを改稿元と照合した。解説の分かりやすさやスライドの情報量は、機械検査で拾った候補と修正箇所を中心に確認した。全問の解説の個別再読、音声合成後の聞き取りや映像の表示時間の確認は未実施。
- 元の保留5問を引き継いだ。歯科医師試験の3問は公式解答とデータの採点条件に差があり、公害防止管理者とめっき技能検定の2問は既存の安全上の保留。

## よくあった不足

- 問番号や問い直しに表示用の算用数字がそろっていなかった。枝番を保ったまま題名と表示文を整え、社会保険労務士試験では問題ごとの話題を題名に入れた。
- 一部の解説は、正解の用語や値を振り返る前に仕組みの話を始めていた。歯科医師試験では、連結子の長さや舌の検査に対応する選択肢を先に言い直した。電験2種では復水器、無効電力、放電コイルなどの役割を短い文で補った。
- 計算の途中式で、ボルト毎メートルからミリボルト毎メートルへの換算などが省かれていた。単位をそろえる行を加え、電験2種の壁の熱流や加熱後の水温では条件と求める量を表示した。
- 貸金業務取扱主任者試験では、題名2問の名詞句と問い直し1問の法令名を修正し、既存の3件の不合格を解消した。

## 照合した改稿元

- 問題データ `origin/main` `9a33db917c78`
- `cx/rev33-20261201` `535f716d7874`
- `cx/rev34-20261201` `caf7038d44d4`
- `cx/rev35-20261201` `0a374d2463f5`
- `cx/rev36-20261201` `9dcf9c19400e`

## ユニット別の結果

| ユニット | 点検 | 修正 | 保留 | スライド | 点検を反映したコミット |
| --- | ---: | ---: | ---: | ---: | --- |
| `biru-kan-2026a-gakka-part2-full` | 60 | 60 | 0 | 41 | `c04b9259b` |
| `block-kenchiku3-2025e-gakka-full` | 30 | 1 | 0 | 20 | `9640c70cb` |
| `bousui-frp1-2024e-gakka-full` | 50 | 16 | 0 | 32 | `a2a013736` |
| `bousui-frp2-2024e-gakka-full` | 50 | 19 | 0 | 30 | `97efbca56` |
| `chintai-2025a-gakka-full` | 49 | 49 | 0 | 40 | `319a9e3f0` |
| `denken2-2026-primary-all-full` | 86 | 86 | 0 | 46 | `589186a5d` |
| `eisei1-2026o-gakka-full` | 10 | 10 | 0 | 10 | `645c80bb3` |
| `energy-kanri-2026a-senmon-part1-full` | 120 | 120 | 0 | 120 | `c6b6fbff7` |
| `energy-kanri-2026a-senmon-part4-full` | 11 | 11 | 0 | 11 | `bfdddda8b` |
| `gas-hei-2026a-all-full` | 58 | 56 | 0 | 53 | `88c97db1d` |
| `general1-2026-september-kiso-full` | 25 | 25 | 0 | 25 | `8aac00af9` |
| `general2-2026-september-kogaku-a-full` | 25 | 25 | 0 | 23 | `a6a09c34a` |
| `gijutsushi1-kikai-2025a-all-full` | 79 | 79 | 0 | 79 | `cec5c2089` |
| `gyosei-2025a-gakka-full` | 53 | 50 | 0 | 53 | `789219cce` |
| `haikan-kenchiku3-2025l-gakka-full` | 30 | 0 | 0 | 20 | `e180f5614` |
| `hoikushi-2026e-hoiku-jisshu-riron-full` | 17 | 0 | 0 | 17 | `43096ffbb` |
| `hoikushi-2026e-shakaiteki-yougo-full` | 10 | 0 | 0 | 10 | `98fa3a8f2` |
| `insatsu2-2025e-gakka-full` | 50 | 25 | 0 | 30 | `0cd92c740` |
| `jidosha-1-small-written-2025s-gakka-full` | 50 | 50 | 0 | 47 | `590a8f94e` |
| `jidosha-3-chassis-2026-first-gakka-full` | 30 | 30 | 0 | 25 | `472a0ed2d` |
| `jidosha-electrical-2025s-gakka-full` | 40 | 40 | 0 | 29 | `77cdb018f` |
| `kagu1-2025e-gakka-full` | 50 | 1 | 0 | 39 | `d515e2d57` |
| `kagu2-2025e-gakka-full` | 50 | 1 | 0 | 38 | `71eab6195` |
| `kagu3-2025l-gakka-full` | 30 | 1 | 0 | 20 | `1a12b5fd8` |
| `kanri-2025a-gakka-full` | 50 | 50 | 0 | 39 | `0452b3bf5` |
| `kashikin-2026a-gakka-full` | 50 | 50 | 0 | 48 | `227a94495` |
| `kenchiku-bankin1-2024e-gakka-full` | 50 | 26 | 0 | 30 | `89b14a791` |
| `kenki2-2026a-kenki-type4-full` | 20 | 0 | 0 | 16 | `eb489169e` |
| `khk-hanbai-2026a-all-full` | 40 | 40 | 0 | 29 | `ec8d1fb07` |
| `khk-kagaku-2026a-khk-by-full` | 15 | 15 | 0 | 14 | `af0537f20` |
| `khk-kagaku-2026a-khk-cy-full` | 20 | 20 | 0 | 16 | `bdf0ded7f` |
| `kikai-hozen-denki1-2025-round2-gakka-full` | 50 | 25 | 0 | 35 | `73f7fcccf` |
| `kikai-seizu-tegaki1-2025l-gakka-full` | 50 | 19 | 0 | 26 | `4879bc94f` |
| `kikai-seizu2-2025l-gakka-full` | 50 | 22 | 0 | 31 | `9c1322aa2` |
| `kikenbutsu-otsu5-2026p-gakka-full` | 35 | 34 | 0 | 35 | `61339ee29` |
| `kikenbutsu-otsu6-2026p-gakka-full` | 10 | 10 | 0 | 8 | `f093ab080` |
| `kikinzoku-soshin3-2025l-gakka-full` | 30 | 0 | 0 | 19 | `d135ccc2a` |
| `kinzoku-netsushori1-2025e-gakka-full` | 50 | 24 | 0 | 27 | `63758cd8b` |
| `kogai-09-2026a-gakka-full` | 14 | 14 | 1 | 12 | `40eb196c0` |
| `kogai-14-2026a-gakka-full` | 15 | 15 | 0 | 13 | `bc4a268fe` |
| `kogai-taiki-gairon-2026a-gakka-full` | 10 | 10 | 0 | 9 | `18ebd6c4b` |
| `kojo-bankin2-2025e-gakka-full` | 50 | 2 | 0 | 37 | `56af1c832` |
| `kojo-bankin3-2025e-gakka-full` | 30 | 5 | 0 | 23 | `3dfdb5350` |
| `kukaku-seiri-2026a-gakka-full` | 40 | 40 | 0 | 20 | `48a28f247` |
| `kyoka-plastic1-2025e-gakka-full` | 50 | 21 | 0 | 25 | `3f3462791` |
| `library-cskohyo-70-2026a-gakka-full` | 30 | 30 | 0 | 27 | `b018edd0c` |
| `library-cskohyo-72-2026a-gakka-full` | 15 | 15 | 0 | 13 | `af064e5c3` |
| `library-emkohyo-57-2026a-gakka-full` | 20 | 20 | 0 | 18 | `6d9a2d856` |
| `library-lckohyo-21-2026p-gakka-full` | 40 | 40 | 0 | 29 | `17b7587c8` |
| `library-lckohyo-39-2026p-gakka-full` | 40 | 40 | 0 | 27 | `d3a836e2b` |
| `library-lckohyo-9-2026p-gakka-full` | 40 | 40 | 0 | 34 | `193ff76c5` |
| `mankan-2025a-gakka-full` | 50 | 49 | 0 | 34 | `be17c4d5b` |
| `maritime2-2026-september-all-full` | 95 | 88 | 0 | 95 | `02e6b24a1` |
| `maritime3-2026-september-all-full` | 35 | 31 | 0 | 30 | `5de4b3765` |
| `maritime4-2026-august-all-full` | 38 | 33 | 0 | 32 | `0897c1e6f` |
| `mekki3-2025e-gakka-full` | 29 | 2 | 1 | 22 | `f82131dfb` |
| `naiso-plastic1-2023e-gakka-full` | 50 | 14 | 0 | 26 | `3a18118b8` |
| `netsuzetsuen2-2025e-gakka-full` | 50 | 19 | 0 | 35 | `ffe1cdc7f` |
| `pe-first-agriculture-2025a-gakka-full` | 35 | 35 | 0 | 32 | `330aa26fa` |
| `pe-first-applied-science-2025a-gakka-full` | 35 | 35 | 0 | 35 | `7d945340e` |
| `pe-first-chemical-2025a-gakka-full` | 35 | 35 | 0 | 35 | `8af0c5f94` |
| `pe-first-marine-2025a-gakka-full` | 35 | 35 | 0 | 34 | `8eb4631be` |
| `riku-tech2-2026j-all-full` | 95 | 89 | 0 | 95 | `5acbfc69b` |
| `sakan2-2025e-gakka-full` | 50 | 21 | 0 | 27 | `b801ea039` |
| `sekizai1-2025e-gakka-full` | 50 | 25 | 0 | 33 | `69eafc6ec` |
| `sekou-kenchiku2-2026l-gakka-full` | 50 | 50 | 0 | 37 | `fc90943aa` |
| `sharoushi-2026a-all-full` | 74 | 74 | 0 | 74 | `37f51e88f` |
| `shihoshoshi-2026a-all-full` | 65 | 65 | 0 | 65 | `92398d405` |
| `shika-ishi-2026a-mondai-b-full` | 84 | 1 | 2 | 65 | `aa11fee07` |
| `shika-ishi-2026a-mondai-c-full` | 87 | 1 | 0 | 79 | `221ee8247` |
| `shika-ishi-2026a-mondai-d-full` | 82 | 5 | 1 | 75 | `3645d9f0e` |
| `shobo-setsubishi-kou2-2026p-all-full` | 21 | 20 | 0 | 20 | `fe6130788` |
| `tatami1-2025e-gakka-full` | 50 | 25 | 0 | 29 | `3b02580c7` |
| `tekko2-2025e-gakka-full` | 50 | 25 | 0 | 32 | `fc25163ef` |
| `tetsudo-sharyo2-2025e-gakka-full` | 50 | 23 | 0 | 34 | `b326ebe06` |
| `tobi2-2024e-gakka-full` | 50 | 25 | 0 | 28 | `459d2a7a1` |
| `tobi3-2025e-gakka-full` | 30 | 0 | 0 | 16 | `ec6ef79e0` |
