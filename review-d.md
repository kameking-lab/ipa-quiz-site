# aud20 台本の点検と仕上げ

対象は `cx/old37-20261201`、`cx/old38-20261201`、`cx/old39-20261201`、`cx/old40-20261201`。old37 から `cx/aud20-20261201` を作り、残りの3本をマージした。

## 点検結果

台本 **5,537問** を設問単位で機械点検し、**1,031問** を修正した。既存保留 **203問** は各マニフェストに記載した。修正数は、4ブランチのマージ直後から `reading` の内容が変わった設問数。

| 元ブランチ | unit | 台本点検 | 台本修正 | 既存保留 |
| --- | ---: | ---: | ---: | ---: |
| `old37` | 9 | 1,100 | 333 | 0 |
| `old38` | 33 | 1,105 | 374 | 200 |
| `old39` | 9 | 450 | 3 | 0 |
| `old40` | 30 | 2,882 | 321 | 3 |
| 合計 | 81 | 5,537 | 1,031 | 203 |

- 実施機関の公式正答表と **5,537問** の収録正答が一致した。複数の解答の組が認められた問、問題不備に伴う許容解、数字を記入する問も照合した。
- 補正後の設問データ（`origin/main` の `9a33db917c78`）では **5,532問** の正答が一致した。以下の5問は実施機関の正答表で確認した。
  - `sm-2022h-am2-q23`、`sm-2023h-am2-q7`、`sm-2023h-am2-q24`、`sm-2024h-am2-q6`、`sm-2024h-am2-q19`
- 解説スライド付きは **5,215問**。既存の計算スライド **189問** は `pinned_numbers` があり、表示区間・強調行とも有効なセグメントを参照していた。図や画像の表付きは **342問**。ローカル画像の存在と、外部画像138件の応答を確認した。
- 各 unit の `check.json` の `auditD` に点検・修正数と照合結果を記録した。

## よくあった不足と修正

- 選択肢ごとの解説が読まれていても、その肢の `covered_by` が空欄だった。ITサービスマネージャ、ITストラテジストでは、対象の選択肢と既存の解説セグメントを照合して参照を補った。
- 組合せ問題で、各記述の解説には判定だけがあり、理由が後の長い段落にまとまっていた。登録販売者では理由を各記述の振り返りの直後に移し、相互作用などの代表問で専門用語の意味も補った。
- 計算で使わない試験日やページ番号が固定表示に入っていた。航空運賃では運賃、割増率、加算額を表示し、時差の計算では都市と基準時刻を明記した。宿泊・フェリー運賃、水準測量、平均アクセス時間などでは条件と途中式を整理した。
- スライドのセルが「であり」「場合には」などで途切れ、判断の要点が伝わらなかった。対応する解説から短く完結する説明を使い、表示用の数字を算用数字にそろえた。
- 選択肢の表を載せた登録販売者の68問に案内を加え、各行を音声で番号順に読めるようにした。消費生活相談員では「正しければ、まる」「誤っていれば、ばつ」の区切りを明示した。

## 残る査読

全5,537問で正答・必須発話・参照の機械点検を行い、検出箇所と代表問を個別に修正した。全問の解説を通読して中学生向けの分かりやすさを判定する作業と、189問の途中式をすべて独立に計算し直す作業は未完了。音声合成後の無音やスライド描画後の文字サイズは未検査。

## unit ごとの件数

| unit | 台本点検 | 台本修正 | 既存保留 |
| --- | ---: | ---: | ---: |
| [shinryo-hoshasengishi-2023a-am-full](video-scripts/shinryo-hoshasengishi-2023a-am-full/check.json) | 100 | 1 | 0 |
| [shinryo-hoshasengishi-2023a-pm-full](video-scripts/shinryo-hoshasengishi-2023a-pm-full/check.json) | 100 | 2 | 0 |
| [shinryo-hoshasengishi-2024a-am-full](video-scripts/shinryo-hoshasengishi-2024a-am-full/check.json) | 100 | 0 | 0 |
| [shinryo-hoshasengishi-2024a-pm-full](video-scripts/shinryo-hoshasengishi-2024a-pm-full/check.json) | 100 | 0 | 0 |
| [shinryo-hoshasengishi-2025a-am-full](video-scripts/shinryo-hoshasengishi-2025a-am-full/check.json) | 100 | 0 | 0 |
| [shinryo-hoshasengishi-2025a-pm-full](video-scripts/shinryo-hoshasengishi-2025a-pm-full/check.json) | 100 | 4 | 0 |
| [shohi-sodan-2022a-gakka-full](video-scripts/shohi-sodan-2022a-gakka-full/check.json) | 180 | 95 | 0 |
| [shohi-sodan-2023a-gakka-full](video-scripts/shohi-sodan-2023a-gakka-full/check.json) | 160 | 126 | 0 |
| [shohi-sodan-2024a-gakka-full](video-scripts/shohi-sodan-2024a-gakka-full/check.json) | 160 | 105 | 0 |
| [shuwa-2023a-all-full](video-scripts/shuwa-2023a-all-full/check.json) | 63 | 8 | 17 |
| [shuwa-2024a-all-full](video-scripts/shuwa-2024a-all-full/check.json) | 6 | 3 | 74 |
| [shuwa-2025a-all-full](video-scripts/shuwa-2025a-all-full/check.json) | 79 | 15 | 1 |
| [sm-2022s-all-full](video-scripts/sm-2022s-all-full/check.json) | 55 | 51 | 0 |
| [sm-2023s-all-full](video-scripts/sm-2023s-all-full/check.json) | 55 | 51 | 0 |
| [sm-2024s-all-full](video-scripts/sm-2024s-all-full/check.json) | 54 | 50 | 1 |
| [sogo-ryoko-2023a-hoki-full](video-scripts/sogo-ryoko-2023a-hoki-full/check.json) | 25 | 0 | 0 |
| [sogo-ryoko-2023a-yakkan-full](video-scripts/sogo-ryoko-2023a-yakkan-full/check.json) | 29 | 1 | 1 |
| [sogo-ryoko-2023a-kokunai-full](video-scripts/sogo-ryoko-2023a-kokunai-full/check.json) | 25 | 1 | 7 |
| [sogo-ryoko-2023a-kaigai-full](video-scripts/sogo-ryoko-2023a-kaigai-full/check.json) | 49 | 6 | 3 |
| [sogo-ryoko-2024a-hoki-full](video-scripts/sogo-ryoko-2024a-hoki-full/check.json) | 25 | 0 | 0 |
| [sogo-ryoko-2024a-yakkan-full](video-scripts/sogo-ryoko-2024a-yakkan-full/check.json) | 30 | 0 | 0 |
| [sogo-ryoko-2024a-kokunai-full](video-scripts/sogo-ryoko-2024a-kokunai-full/check.json) | 26 | 3 | 6 |
| [sogo-ryoko-2024a-kaigai-full](video-scripts/sogo-ryoko-2024a-kaigai-full/check.json) | 49 | 7 | 3 |
| [sogo-ryoko-2025a-hoki-full](video-scripts/sogo-ryoko-2025a-hoki-full/check.json) | 25 | 0 | 0 |
| [sogo-ryoko-2025a-yakkan-full](video-scripts/sogo-ryoko-2025a-yakkan-full/check.json) | 30 | 3 | 0 |
| [sogo-ryoko-2025a-kokunai-full](video-scripts/sogo-ryoko-2025a-kokunai-full/check.json) | 26 | 1 | 6 |
| [sogo-ryoko-2025a-kaigai-full](video-scripts/sogo-ryoko-2025a-kaigai-full/check.json) | 49 | 9 | 3 |
| [sokuryoshi-2023a-am-full](video-scripts/sokuryoshi-2023a-am-full/check.json) | 3 | 0 | 0 |
| [sokuryoshi-2024a-am-full](video-scripts/sokuryoshi-2024a-am-full/check.json) | 4 | 0 | 0 |
| [sokuryoshi-2025a-am-full](video-scripts/sokuryoshi-2025a-am-full/check.json) | 3 | 0 | 25 |
| [sokuryoshiho-2023a-gakka-full](video-scripts/sokuryoshiho-2023a-gakka-full/check.json) | 2 | 0 | 26 |
| [sokuryoshiho-2024a-gakka-full](video-scripts/sokuryoshiho-2024a-gakka-full/check.json) | 2 | 0 | 26 |
| [sokuryoshiho-2025a-gakka-full](video-scripts/sokuryoshiho-2025a-gakka-full/check.json) | 27 | 2 | 0 |
| [soukan-2023a-gakka-full](video-scripts/soukan-2023a-gakka-full/check.json) | 5 | 1 | 0 |
| [soukan-2024a-gakka-full](video-scripts/soukan-2024a-gakka-full/check.json) | 5 | 1 | 0 |
| [soukan-2025a-gakka-full](video-scripts/soukan-2025a-gakka-full/check.json) | 40 | 12 | 0 |
| [st-2022s-all-full](video-scripts/st-2022s-all-full/check.json) | 55 | 49 | 0 |
| [st-2023s-all-full](video-scripts/st-2023s-all-full/check.json) | 55 | 50 | 0 |
| [st-2024s-all-full](video-scripts/st-2024s-all-full/check.json) | 55 | 50 | 0 |
| [takken-2021o-gakka-full](video-scripts/takken-2021o-gakka-full/check.json) | 50 | 0 | 0 |
| [takken-2021d-gakka-full](video-scripts/takken-2021d-gakka-full/check.json) | 50 | 0 | 0 |
| [takken-2022o-gakka-full](video-scripts/takken-2022o-gakka-full/check.json) | 49 | 0 | 1 |
| [tekkin-zumen1-2023l-gakka-full](video-scripts/tekkin-zumen1-2023l-gakka-full/check.json) | 50 | 1 | 0 |
| [tekkin-zumen2-2023l-gakka-full](video-scripts/tekkin-zumen2-2023l-gakka-full/check.json) | 50 | 1 | 0 |
| [tekkin-zumen3-2023l-gakka-full](video-scripts/tekkin-zumen3-2023l-gakka-full/check.json) | 30 | 0 | 0 |
| [tekko1-2023e-gakka-full](video-scripts/tekko1-2023e-gakka-full/check.json) | 50 | 0 | 0 |
| [tekko1-2024e-gakka-full](video-scripts/tekko1-2024e-gakka-full/check.json) | 50 | 1 | 0 |
| [tekko2-2023e-gakka-full](video-scripts/tekko2-2023e-gakka-full/check.json) | 50 | 0 | 0 |
| [tekko2-2024e-gakka-full](video-scripts/tekko2-2024e-gakka-full/check.json) | 50 | 0 | 0 |
| [telecom-chief-denso-2025-round1-gakka-full](video-scripts/telecom-chief-denso-2025-round1-gakka-full/check.json) | 60 | 0 | 0 |
| [telecom-chief-denso-2025-round2-gakka-full](video-scripts/telecom-chief-denso-2025-round2-gakka-full/check.json) | 60 | 0 | 0 |
| [tobi1-2023e-gakka-full](video-scripts/tobi1-2023e-gakka-full/check.json) | 50 | 0 | 0 |
| [tobi1-2024e-gakka-full](video-scripts/tobi1-2024e-gakka-full/check.json) | 50 | 0 | 0 |
| [tobi2-2023e-gakka-full](video-scripts/tobi2-2023e-gakka-full/check.json) | 50 | 0 | 0 |
| [tobi3-2023e-gakka-full](video-scripts/tobi3-2023e-gakka-full/check.json) | 30 | 0 | 0 |
| [tobi3-2024e-gakka-full](video-scripts/tobi3-2024e-gakka-full/check.json) | 30 | 0 | 0 |
| [tohan-2025k-gakka-full](video-scripts/tohan-2025k-gakka-full/check.json) | 120 | 99 | 0 |
| [tohan-2025a-gakka-full](video-scripts/tohan-2025a-gakka-full/check.json) | 120 | 60 | 0 |
| [tohan-2026k-gakka-full](video-scripts/tohan-2026k-gakka-full/check.json) | 120 | 8 | 0 |
| [tohan-chugoku-shikoku-2023a-gakka-full](video-scripts/tohan-chugoku-shikoku-2023a-gakka-full/check.json) | 120 | 10 | 0 |
| [tohan-chugoku-shikoku-2024a-gakka-full](video-scripts/tohan-chugoku-shikoku-2024a-gakka-full/check.json) | 120 | 9 | 0 |
| [tohan-chugoku-shikoku-2025a-gakka-full](video-scripts/tohan-chugoku-shikoku-2025a-gakka-full/check.json) | 120 | 3 | 0 |
| [tohan-hokkaido-tohoku-2023a-gakka-full](video-scripts/tohan-hokkaido-tohoku-2023a-gakka-full/check.json) | 120 | 5 | 0 |
| [tohan-hokkaido-tohoku-2024a-gakka-full](video-scripts/tohan-hokkaido-tohoku-2024a-gakka-full/check.json) | 120 | 8 | 0 |
| [tohan-hokkaido-tohoku-2025a-gakka-full](video-scripts/tohan-hokkaido-tohoku-2025a-gakka-full/check.json) | 120 | 2 | 0 |
| [tohan-kitakanto-koshinetsu-2023a-gakka-full](video-scripts/tohan-kitakanto-koshinetsu-2023a-gakka-full/check.json) | 120 | 8 | 0 |
| [tohan-kitakanto-koshinetsu-2024a-gakka-full](video-scripts/tohan-kitakanto-koshinetsu-2024a-gakka-full/check.json) | 120 | 9 | 0 |
| [tohan-kitakanto-koshinetsu-2025a-gakka-full](video-scripts/tohan-kitakanto-koshinetsu-2025a-gakka-full/check.json) | 120 | 5 | 0 |
| [tohan-kyushu-okinawa-2022a-gakka-full](video-scripts/tohan-kyushu-okinawa-2022a-gakka-full/check.json) | 120 | 8 | 0 |
| [tohan-kyushu-okinawa-2023a-gakka-full](video-scripts/tohan-kyushu-okinawa-2023a-gakka-full/check.json) | 120 | 5 | 0 |
| [tohan-kyushu-okinawa-2024a-gakka-full](video-scripts/tohan-kyushu-okinawa-2024a-gakka-full/check.json) | 118 | 6 | 2 |
| [tohan-tokai-hokuriku-2023a-gakka-full](video-scripts/tohan-tokai-hokuriku-2023a-gakka-full/check.json) | 119 | 10 | 1 |
| [tohan-tokai-hokuriku-2024a-gakka-full](video-scripts/tohan-tokai-hokuriku-2024a-gakka-full/check.json) | 120 | 14 | 0 |
| [tohan-tokai-hokuriku-2025a-gakka-full](video-scripts/tohan-tokai-hokuriku-2025a-gakka-full/check.json) | 120 | 9 | 0 |
| [toso1-2023e-gakka-full](video-scripts/toso1-2023e-gakka-full/check.json) | 50 | 0 | 0 |
| [toso1-2024e-gakka-full](video-scripts/toso1-2024e-gakka-full/check.json) | 50 | 1 | 0 |
| [toso2-2023e-gakka-full](video-scripts/toso2-2023e-gakka-full/check.json) | 50 | 0 | 0 |
| [toso2-2024e-gakka-full](video-scripts/toso2-2024e-gakka-full/check.json) | 50 | 0 | 0 |
| [tsukanshi-2022a-all-full](video-scripts/tsukanshi-2022a-all-full/check.json) | 105 | 9 | 0 |
| [tsukanshi-2023a-all-full](video-scripts/tsukanshi-2023a-all-full/check.json) | 105 | 9 | 0 |
| [tsukanshi-2024a-all-full](video-scripts/tsukanshi-2024a-all-full/check.json) | 105 | 24 | 0 |
