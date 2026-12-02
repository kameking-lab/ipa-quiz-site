# pol01 台本の点検結果

40ユニットの **2,033問**を機械点検し、聞き取り上の修正が必要と判断した **836問**の台本を修正しました。

## 修正した内容

- 問い直しを792問で修正しました。正誤式では判断する記述、空欄問題では空欄の対象、図形問題では回転の順序や見る方向を音声で言い直しました。
- 選択肢の振り返りと共通の判定理由を補い、解説を134問で修正しました。図形問題では、点と線、見る方向による左右や奥行きの違いで肢を比較できるようにしました。
- 英字や略語の原表記と読みを結び付ける `symbols` を72問で更新しました。ニーサやダイコムのように語として発音する略語と、文字名を続けて読む略語を区別しました。
- 発話の分断を直しました。航空機の識別番号は英字と数字を決めた読みで続け、医療の略語は文字名の間の中点を除きました。
- まとめを13問で、選択肢の解説データを1問で修正しました。

同じ問で複数の修正を行った場合があります。

## 照合結果

- 全問の本文・選択肢への参照、選択肢の順序、解説の参照先、正答ラベルを機械点検しました。正答ラベルは、同じ問題データの版に対して aud01 が公式資料と照合した結果に一致しました。
- 元ブランチと比較し、公式本文と正答、タイトル・本文・条件・選択肢・正解発表の発話、発話IDを照合しました。計算中の条件表示がある134問と、解説スライドがある1,619問のデータも照合しました。
- 愛玩動物看護師国家試験の実地問題の問23・33・41は、公開問題PDFに原図が収録されていないため、図付き動画化の保留を引き継ぎました。 [公式問題PDF](https://www.ccrvn.jp/aigan_shiken/KsJitti-d4mv2.pdf)
- 台本の点検は、全問の機械照合と修正候補の個別確認で行いました。合成音声の発音やスライドの実表示は未検証です。

## ユニット別

| ユニット | 点検 | 修正 | 図版保留 |
| --- | ---: | ---: | ---: |
| aigan-kangoshi-2026a-practical-full | 3 | 3 | 3 |
| building-cleaning-1-2025a-gakka-full | 50 | 24 | 0 |
| chikuro1-2025e-gakka-full | 50 | 20 | 0 |
| chikuro2-2025e-gakka-full | 50 | 41 | 0 |
| chuzo1-2025e-gakka-full | 50 | 5 | 0 |
| chuzo3-2025e-gakka-full | 30 | 3 | 0 |
| dekyo-charge-3-2026-round1-all-full | 72 | 42 | 0 |
| dekyo-charge-5-2026-round1-all-full | 97 | 56 | 0 |
| dekyo-chief-2-2026-round1-senmon-full | 60 | 33 | 0 |
| dekyo-chief-3-2026-first-houki-full | 29 | 5 | 0 |
| dekyo-chief-system-2026-first-gakka-full | 20 | 3 | 0 |
| engei-soshoku3-2025e-gakka-full | 30 | 30 | 0 |
| haiden-seigyo1-2025e-gakka-full | 50 | 4 | 0 |
| josanshi-2025a-all-full | 109 | 41 | 0 |
| kagaku-bunseki1-2025e-gakka-full | 50 | 4 | 0 |
| kanken-4-2026-round1-gakka-full | 40 | 30 | 0 |
| katawaku2-2025l-gakka-full | 50 | 13 | 0 |
| kenchiku-bankin2-2025e-gakka-full | 50 | 4 | 0 |
| kensetsu-kikai-seibi1-2025e-gakka-full | 50 | 3 | 0 |
| kikai-kensa1-2025l-gakka-full | 50 | 4 | 0 |
| kikai-kensa3-2025l-gakka-full | 30 | 25 | 0 |
| kogyo-hoso1-2025l-gakka-full | 50 | 4 | 0 |
| kouku-kanseikan-2026a-all-full | 95 | 67 | 0 |
| kuukiatsu-kumitate1-2025l-gakka-full | 50 | 25 | 0 |
| pan-seizo2-2024l-gakka-full | 50 | 23 | 0 |
| reito-seko1-2025l-gakka-full | 50 | 22 | 0 |
| reito-seko2-2025l-gakka-full | 50 | 3 | 0 |
| reito-seko3-2025l-gakka-full | 30 | 27 | 0 |
| restaurant-2-2026a-gakka-full | 100 | 83 | 0 |
| sakan1-2024e-gakka-full | 50 | 4 | 0 |
| sakan3-2025e-gakka-full | 30 | 28 | 0 |
| sasshi1-2025e-gakka-full | 50 | 4 | 0 |
| sequence1-2025l-gakka-full | 50 | 3 | 0 |
| sequence3-2025e-gakka-full | 30 | 5 | 0 |
| shashutsu3-2025l-gakka-full | 30 | 30 | 0 |
| shinryo-hoshasengishi-2026a-am-full | 98 | 33 | 0 |
| tekkin-zumen2-2024l-gakka-full | 50 | 33 | 0 |
| yogashi1-2025l-gakka-full | 50 | 23 | 0 |
| zoen-gino1-2024e-gakka-full | 50 | 3 | 0 |
| zoen-gino2-2025e-gakka-full | 50 | 23 | 0 |
| **合計** | **2,033** | **836** | **3** |

## 入力版

- 元台本 `cx/aud01-20261201` の `2c047e5bf`
- 作業ブリーフ `ops/video-script-brief` の `3753a63d6`
- 問題データ `origin/main` の `9a33db917`
