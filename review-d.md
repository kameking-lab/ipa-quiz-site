# aud01 台本の点検結果

40ユニットの **2,033問**を点検し、**284問**の台本を修正しました。正答は全問が公式資料と一致しました。公開問題PDFに原図がない3問は、図付き動画化の保留として記録しました。

## よくあった不足

- 正誤式の正解発表で「正解は」が抜けていました。210問で正答ラベルの前に補いました。
- 原図への参照が抜けていました。38問で問題データの画像パスを台本に加え、画像の実在を確認しました。
- 選択肢を言い直す箇所に句点と読点が続く部分がありました。19問で、肢番号から内容へ続けて読める形に直しました。
- 計算では、漏話減衰の巻線比を5:3と明記し、中性子質量を設問指定の1.7 × 10⁻²⁷ kgに合わせました。論理式の展開や最大値投影では、途中の判断が追えるよう式や原図の印を加えました。
- 解説では、選択肢が何を述べたかを冒頭で言い直し、偏位法や眼精疲労などの専門語に説明を加えました。画面の数値表記も整えました。

## 確認範囲

- cloud-units.json と manifest の問ID・順序を照合しました。origin/main の問題データ（9a33db917c78）と、公式正答PDF 42件を確認しました。画像の正答表4件は目視で転記して照合しました。
- 全問で原文、正解前の発話、発話ID、正答ラベルを改稿ブランチと照合しました。解説と選択肢・スライドの参照を全件検査し、計算値の候補や発話・画面の問題が見つかった箇所は個別に原稿と出典を確認しました。
- スライド付きは1,619問、数値・条件の固定表示付きは134問です。実際の表示時間、文字の大きさ、音声波形は動画化時の検査項目です。
- 愛玩動物看護師国家試験 実地の問23・33・41は、公開問題PDFの図が空欄です。この3問は正答の照合と原稿の点検を済ませ、check.json に図版欠品の判定を残しました。 [公式問題PDF](https://www.ccrvn.jp/aigan_shiken/KsJitti-d4mv2.pdf)

## ユニット別

| ユニット | 点検 | 修正 | スライドあり | 図版保留 |
| --- | ---: | ---: | ---: | ---: |
| aigan-kangoshi-2026a-practical-full | 3 | 0 | 3 | 3 |
| building-cleaning-1-2025a-gakka-full | 50 | 0 | 33 | 0 |
| chikuro1-2025e-gakka-full | 50 | 46 | 38 | 0 |
| chikuro2-2025e-gakka-full | 50 | 0 | 45 | 0 |
| chuzo1-2025e-gakka-full | 50 | 25 | 38 | 0 |
| chuzo3-2025e-gakka-full | 30 | 30 | 20 | 0 |
| dekyo-charge-3-2026-round1-all-full | 72 | 0 | 70 | 0 |
| dekyo-charge-5-2026-round1-all-full | 97 | 15 | 69 | 0 |
| dekyo-chief-2-2026-round1-senmon-full | 60 | 2 | 49 | 0 |
| dekyo-chief-3-2026-first-houki-full | 29 | 0 | 26 | 0 |
| dekyo-chief-system-2026-first-gakka-full | 20 | 1 | 20 | 0 |
| engei-soshoku3-2025e-gakka-full | 30 | 0 | 19 | 0 |
| haiden-seigyo1-2025e-gakka-full | 50 | 0 | 44 | 0 |
| josanshi-2025a-all-full | 109 | 0 | 83 | 0 |
| kagaku-bunseki1-2025e-gakka-full | 50 | 0 | 34 | 0 |
| kanken-4-2026-round1-gakka-full | 40 | 10 | 36 | 0 |
| katawaku2-2025l-gakka-full | 50 | 35 | 38 | 0 |
| kenchiku-bankin2-2025e-gakka-full | 50 | 1 | 49 | 0 |
| kensetsu-kikai-seibi1-2025e-gakka-full | 50 | 25 | 33 | 0 |
| kikai-kensa1-2025l-gakka-full | 50 | 1 | 38 | 0 |
| kikai-kensa3-2025l-gakka-full | 30 | 30 | 27 | 0 |
| kogyo-hoso1-2025l-gakka-full | 50 | 0 | 43 | 0 |
| kouku-kanseikan-2026a-all-full | 95 | 2 | 92 | 0 |
| kuukiatsu-kumitate1-2025l-gakka-full | 50 | 0 | 35 | 0 |
| pan-seizo2-2024l-gakka-full | 50 | 0 | 37 | 0 |
| reito-seko1-2025l-gakka-full | 50 | 0 | 36 | 0 |
| reito-seko2-2025l-gakka-full | 50 | 0 | 47 | 0 |
| reito-seko3-2025l-gakka-full | 30 | 0 | 21 | 0 |
| restaurant-2-2026a-gakka-full | 100 | 1 | 63 | 0 |
| sakan1-2024e-gakka-full | 50 | 0 | 50 | 0 |
| sakan3-2025e-gakka-full | 30 | 0 | 16 | 0 |
| sasshi1-2025e-gakka-full | 50 | 0 | 35 | 0 |
| sequence1-2025l-gakka-full | 50 | 26 | 39 | 0 |
| sequence3-2025e-gakka-full | 30 | 0 | 30 | 0 |
| shashutsu3-2025l-gakka-full | 30 | 0 | 30 | 0 |
| shinryo-hoshasengishi-2026a-am-full | 98 | 7 | 82 | 0 |
| tekkin-zumen2-2024l-gakka-full | 50 | 1 | 46 | 0 |
| yogashi1-2025l-gakka-full | 50 | 1 | 37 | 0 |
| zoen-gino1-2024e-gakka-full | 50 | 25 | 34 | 0 |
| zoen-gino2-2025e-gakka-full | 50 | 0 | 34 | 0 |
| **合計** | **2,033** | **284** | **1,619** | **3** |

## 入力ブランチ

- cx/rev01-20261201 (ae1b54b67b86)
- cx/rev02-20261201 (4f11be94f3b6)
- cx/rev03-20261201 (b3137946d0a1)
- cx/rev04-20261201 (146b869df7eb)
