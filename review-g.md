# pol14 台本レビュー

手順Gの対象は44 unit、3,372問。2,337問を修正し、1,033問の台本は変更なし。公式資料との照合で新たに2問を保留した。

## 修正内容

| 修正内容 | 問数 |
| --- | ---: |
| 問い直し | 1,341 |
| 選択肢の振り返り | 1,252 |
| 英字の読み | 869 |
| 分断 | 408 |
| 前提知識 | 269 |
| まとめ | 372 |

1問に複数の修正を含む場合がある。

- 問い直しでは、欠けていた対象、条件、選ぶ向きと数を公式問題から戻した。宅建の個数問題では「いくつ」と聞き、問いの選択形式も合わせた。
- 振り返りでは、選択肢の記号、判断に効く記述、合うか外れるかの理由を順に置いた。複数の組合せを同じ判定で照合する場合は、その共通点を発話に入れた。
- 英字や記号の聞き取りでは、原表記と読みを `symbols` に記録し、読み上げの途中で分かれた呼称や単位をつないだ。
- 前提とまとめでは、例えば配管の勾配を高さの差と距離の関係で説明し、地図投影法では角度・面積・距離のどれを保つかを見分け方にした。

## 保留

- `sm-2021h-am2-q21`。IPA公式冊子ではイがインターバルタイマの満了、ウが演算結果のオーバーフロー。公式正答はウ。既存台本ではイとウが逆になっていたため、対象 unit の `manifest.json` に記録した。[公式問題冊子](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d5ru-att/2021r03h_sm_am2_qs.pdf)・[公式正答表](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d5ru-att/2021r03h_sm_am2_ans.pdf)
- `tohan-2023-tokyo-gakka-q97`。公式冊子19ページの表にある適用症状・体質と重篤な副作用が出題時の読み上げから欠けていた。手順Gで保護されている読み上げへの追加が必要なため、対象 unit の `manifest.json` に記録した。[東京都の公式問題冊子](https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/r5mondaipm)

## 検証と残件

- 収録対象の3,370問をマージ時点と比較した。公式本文・選択肢・正答と、題名・問題文・条件・選択肢の読み上げおよび既存セグメントIDの一致を確認した。正答は補正込みの `origin/main` のデータに照合した。
- 全 unit で問いの長さ、設問・選択肢の参照、全肢の説明と発話ID、スライドの参照先、計算スライド124問の `pinned_numbers` を機械検査した。検証範囲はJSON台本の段階。
- 個別の振り返りに再確認が必要な候補は117問。辞書に載っていない英字の読みの候補は484問。読みの辞書に登録済みでも発話に英字が残る候補は3問。問IDは各 `check.json` の `pol14.remainingReview` に記録した。

## unit ごとの集計

| unit | 点検 | 修正 | 新規保留 | 再確認候補の延べ件数 |
| --- | ---: | ---: | ---: | ---: |
| `pan-seizo2-2023l-gakka-full` | 50 | 37 | 0 | 0 |
| `plant-haikan1-2023l-gakka-full` | 50 | 34 | 0 | 7 |
| `plant-haikan1-2024l-gakka-full` | 50 | 34 | 0 | 6 |
| `plant-haikan2-2023l-gakka-full` | 50 | 30 | 0 | 5 |
| `plant-haikan2-2024l-gakka-full` | 50 | 31 | 0 | 3 |
| `reform-mgr-2022a-gakka-full` | 50 | 41 | 0 | 9 |
| `rigaku-ryohoshi-2025a-am-full` | 98 | 26 | 0 | 28 |
| `rinsho-kensagishi-2025a-am-full` | 100 | 51 | 0 | 51 |
| `rinsho-kensagishi-2025a-pm-full` | 100 | 49 | 0 | 54 |
| `rinsho-kogishi-2021a-am-full` | 90 | 38 | 0 | 20 |
| `rinsho-kogishi-2021a-pm-full` | 90 | 35 | 0 | 31 |
| `rinsho-kogishi-2022a-am-full` | 90 | 39 | 0 | 22 |
| `rinsho-kogishi-2022a-pm-full` | 90 | 40 | 0 | 21 |
| `rinsho-kogishi-2023a-am-full` | 90 | 43 | 0 | 18 |
| `sagyo-ryohoshi-2021a-am-full` | 100 | 25 | 0 | 23 |
| `sagyo-ryohoshi-2021a-pm-full` | 97 | 18 | 0 | 21 |
| `sagyo-ryohoshi-2022a-am-full` | 99 | 26 | 0 | 26 |
| `sagyo-ryohoshi-2022a-pm-full` | 100 | 17 | 0 | 21 |
| `sekou-1kenchiku-2021j-all-full` | 72 | 59 | 0 | 8 |
| `sekou-1kenchiku-2022j-all-full` | 72 | 62 | 0 | 7 |
| `sekou-kenchiku2-2023l-gakka-full` | 50 | 40 | 0 | 2 |
| `sekou-kenchiku2-2024e-gakka-full` | 50 | 44 | 0 | 3 |
| `sekou-kenchiku2-2024l-gakka-full` | 50 | 43 | 0 | 3 |
| `sg-2016a-all-full` | 50 | 24 | 0 | 19 |
| `shinryo-hoshasengishi-2022a-am-full` | 97 | 87 | 0 | 19 |
| `shinryo-hoshasengishi-2022a-pm-full` | 100 | 93 | 0 | 22 |
| `sm-2021s-all-full` | 55 | 49 | 1 | 10 |
| `sogo-ryoko-2022a-hoki-full` | 25 | 11 | 0 | 0 |
| `sogo-ryoko-2022a-kaigai-full` | 52 | 28 | 0 | 6 |
| `sogo-ryoko-2022a-kokunai-full` | 32 | 24 | 0 | 0 |
| `sogo-ryoko-2022a-yakkan-full` | 30 | 15 | 0 | 0 |
| `sokuryoshiho-2022a-gakka-full` | 28 | 28 | 0 | 16 |
| `st-2021s-all-full` | 55 | 44 | 0 | 16 |
| `takken-2019o-gakka-full` | 50 | 46 | 0 | 14 |
| `takken-2020l-gakka-full` | 50 | 47 | 0 | 43 |
| `takken-2020o-gakka-full` | 50 | 46 | 0 | 44 |
| `tohan-2023t-gakka-full` | 120 | 119 | 1 | 0 |
| `tohan-2024a-gakka-full` | 120 | 114 | 0 | 0 |
| `tohan-2024k-gakka-full` | 120 | 119 | 0 | 1 |
| `tohan-chugoku-shikoku-2022a-gakka-full` | 120 | 120 | 0 | 2 |
| `tohan-hokkaido-tohoku-2022a-gakka-full` | 120 | 117 | 0 | 0 |
| `tohan-kitakanto-koshinetsu-2022a-gakka-full` | 120 | 119 | 0 | 0 |
| `tohan-kyushu-okinawa-2021a-gakka-full` | 120 | 106 | 0 | 2 |
| `tohan-tokai-hokuriku-2022a-gakka-full` | 120 | 119 | 0 | 1 |
