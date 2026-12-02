# pol02 台本の聞き取り点検

`cx/aud02-20261201`（`b95265680`）の40ユニット、2,133問を点検し、1,620問を修正した。

| 修正した内容 | 問数 |
| --- | ---: |
| 問い直し | 1,200 |
| 選択肢の振り返り・共通の判断理由 | 1,284 |
| 英字・略語の読み、意味 | 211 |
| 略語の途中に入る区切り | 105 |
| 次の問題にも使える見分け方 | 2 |
| 図の選択肢を比較するスライド | 6 |

1問に複数の修正が入るため、表の件数には重複がある。ユニットごとの `check.json` の `polish` に、修正した問IDと確認項目を記録した。

## 修正例

- ビルクリーニング3級の問1では、洗剤や薬剤を必要以上に使わないという記述を問い直しに入れた。解説では「まる」から始め、量を増やすと洗剤の回収にも手間が掛かる理由につないだ。
- 登録販売者の問1では、複数の組合せが同じ記述の正誤を取り違えているとき、該当する肢を読み上げて共通の判断理由を述べた。
- 理学療法士の問8では、聞き手が患者像をつかめるよう、上り坂や早歩きで息切れする条件を問い直しに入れた。発話は「エムエムアールシー」とつなげ、画面では `mMRC` と表記した。
- 理容師の問48では、上の水平線と右のカットラインが作る角を耳で追えるようにした。スライドでは4肢の角度と切り口の傾きを並べた。

## 確認範囲

`origin/main` の `9a33db917` と公式正答表を照合済みの先行点検を基準に、全問の原文、選択肢、公式正答ラベル、正解発表、出題部分の発話を差分で確認した。選択肢から解説への参照、問い直しの長さ、計算条件の固定表示、スライドと発話の対応を検査した。検証の範囲は音声合成前の台本とスライド入力。

## ユニット別の問数

| ユニット | 点検 | 修正 |
| --- | ---: | ---: |
| `ahaki-hari-kyu-2026a-am-full` | 90 | 24 |
| `building-cleaning2-2025a-gakka-full` | 50 | 34 |
| `building-cleaning3-2025a-gakka-full` | 25 | 25 |
| `career-gino-1-2025l-gakka-full` | 50 | 2 |
| `career-gino-2-2025e-gakka-full` | 50 | 50 |
| `dokugeki-chiba-2026a-dokugeki-ippan-full` | 80 | 75 |
| `engei-soshoku1-2025e-gakka-full` | 50 | 50 |
| `engei-soshoku2-2025e-gakka-full` | 50 | 34 |
| `flower3-2025e-gakka-full` | 30 | 30 |
| `fujin-kodomofuku1-2025e-gakka-full` | 50 | 50 |
| `fujin-kodomofuku2-2025e-gakka-full` | 50 | 34 |
| `futsu-senban1-2025e-gakka-full` | 50 | 36 |
| `juishi-2025a-required-full` | 50 | 18 |
| `kikai-seizu-cad2-2023l-gakka-full` | 50 | 32 |
| `kikai-seizu3-2025l-gakka-full` | 30 | 30 |
| `kikai-shiage1-2025e-gakka-full` | 50 | 33 |
| `kikai-shiage2-2024e-gakka-full` | 50 | 50 |
| `kikai-shiage3-2025e-gakka-full` | 30 | 30 |
| `kinzoku-press1-2024e-gakka-full` | 50 | 50 |
| `kinzoku-press2-2025e-gakka-full` | 50 | 50 |
| `kounin-2026-round1-gakka-full` | 1 | 1 |
| `naiso-kosei2-2025e-gakka-full` | 50 | 50 |
| `naiso-plastic2-2023e-gakka-full` | 50 | 32 |
| `pan-seizo1-2025l-gakka-full` | 50 | 50 |
| `plant-haikan-seizu1-2024l-gakka-full` | 50 | 50 |
| `plant-haikan1-2025l-gakka-full` | 50 | 34 |
| `restaurant-1-2026a-gakka-full` | 100 | 100 |
| `restaurant-3-2026a-gakka-full` | 100 | 100 |
| `rigaku-ryohoshi-2026a-am-full` | 99 | 36 |
| `riyoshi-2026s-gakka-full` | 55 | 16 |
| `shakai-2025a-senmon-full` | 45 | 3 |
| `shashutsu1-2025e-gakka-full` | 50 | 50 |
| `shino-kunrenshi-2025a-am-full` | 73 | 27 |
| `shohin-soshoku1-2025e-gakka-full` | 50 | 50 |
| `shuzo1-2025e-gakka-full` | 50 | 34 |
| `tekkin-zumen3-2024l-gakka-full` | 30 | 30 |
| `tekkin3-2025l-gakka-full` | 30 | 30 |
| `tohan-2026a-gakka-full` | 120 | 120 |
| `zensho-bc-2024a-gakka-full` | 50 | 50 |
| `zensho-eco-77-2025a-gakka-full` | 45 | 20 |
| **合計** | **2,133** | **1,620** |
