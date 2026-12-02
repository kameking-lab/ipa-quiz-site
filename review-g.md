# pol21 A4 点検

37ユニット、1,790問の既存台本を点検し、702問を修正した。集計の起点は担当2ブランチの統合時点。既存の保留一覧には487件ある。

- **問い直し**（518問）。対象、条件、正誤の向き、選ぶ数を補った。印刷技能検定の○×問題では、何について正誤を判断するかを問いに入れた。医師国家試験の複数選択問題では、問いに対象と必要な個数を入れた。
- **選択肢の振り返り**。行政書士や法務省専門職員の台本で、長い選択肢の冒頭で切れていた発話を、判断に必要な内容を先に振り返る説明にした。誤った記述を選ぶ問では、記述の正誤も言葉で示した。
- **英字の読みと語の分断**。略語の読みを `symbols` に対応付け、画面の問いには原表記を残した。複合語、人名、略語の途中の区切りを取り除いた。
- **計算とまとめ**。途中式と条件の固定表示を整え、まとめでは次の問題にも使える判断方法を述べた。変更した台本のうち、理由の発話は401問、まとめは118問、`symbols` は284問、`visuals` は10問に変更がある。項目は重複する。

## 点検結果

- 全37ユニットの `check.json` に検査結果を追記した。原文と公式正答の参照、保護された発話、問題文と選択肢の `source_ref`、全選択肢の `explanations` と `covered_by` を照合した。修正した問いの60字以内と、修正した計算スライドの固定表示も確認した。
- 行政書士3年度の156問を主催者の公表正答と照合し、一致を確認した。[2022年度](https://www.gyosei-shiken.or.jp/doc/exam/r4ans.html) [2023年度](https://www.gyosei-shiken.or.jp/doc/exam/r5ans.html) [2024年度](https://www.gyosei-shiken.or.jp/doc/exam/r6ans.html)
- ITパスポート2024年度は、台本のある99問がIPA公表PDFの索引テキストと一致した。既存保留の問100の公表正答はイで、照合結果を当該ユニットの `check.json` に追記した。[IPA公表PDF](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2024r06_ip_ans.pdf#page=1)
- 2022年度ITパスポートの問11では、既存の条件読み上げに表の日付を分数として読む箇所がある。Gで保護される発話のため、問い直しに5月31日を明示し、該当箇所を `check.json` に記録した。
- 検査は台本段階。ITパスポート2022・2023年度の照合情報は、統合元の記録を引き継いだ。

## ユニット別

| ユニット | 点検した問数 | 修正した問数 |
| --- | ---: | ---: |
| `glass-sekou1-2024l-gakka-full` | 50 | 8 |
| `gyosei-2022a-gakka-full` | 53 | 22 |
| `gyosei-2023a-gakka-full` | 51 | 15 |
| `gyosei-2024a-gakka-full` | 52 | 24 |
| `haiden-seigyo3-2023l-gakka-full` | 30 | 4 |
| `haikan-kenchiku3-2023l-gakka-full` | 30 | 4 |
| `haikan-kenchiku3-2024l-gakka-full` | 30 | 4 |
| `hokenshi-2022a-all-full` | 107 | 11 |
| `hokenshi-2023a-all-full` | 107 | 2 |
| `hokenshi-2024a-all-full` | 108 | 5 |
| `homusho-senmonshokuin-2025a-all-full` | 56 | 30 |
| `hoshasen-2-2022a-gakka-full` | 3 | 1 |
| `hoshasen-2-2023a-gakka-full` | 3 | 1 |
| `hoshasen-2-2024a-gakka-full` | 3 | 1 |
| `iji-shuzen-2023a-gakka-full` | 10 | 1 |
| `iji-shuzen-2024a-gakka-full` | 47 | 2 |
| `iji-shuzen-2025a-gakka-full` | 47 | 6 |
| `insatsu1-2023e-gakka-full` | 50 | 34 |
| `insatsu1-2024e-gakka-full` | 50 | 35 |
| `insatsu2-2023e-gakka-full` | 50 | 29 |
| `insatsu2-2024e-gakka-full` | 50 | 35 |
| `ip-2022c-am-full` | 100 | 79 |
| `ip-2023c-am-full` | 100 | 83 |
| `ip-2024c-am-full` | 99 | 83 |
| `ishi-2025a-mondai-f-full` | 75 | 27 |
| `ishi-2026a-mondai-b-full` | 50 | 5 |
| `ishi-2026a-mondai-f-full` | 75 | 26 |
| `jidosha-1-small-written-2022s-gakka-full` | 2 | 2 |
| `jidosha-1-small-written-2023s-gakka-full` | 2 | 1 |
| `jidosha-2-chassis-2022s-gakka-full` | 30 | 8 |
| `jidosha-2-chassis-2023s-gakka-full` | 30 | 9 |
| `jidosha-2-diesel-2023-second-gakka-full` | 40 | 20 |
| `jidosha-2-diesel-2024-first-gakka-full` | 40 | 24 |
| `jidosha-2-diesel-2024-second-gakka-full` | 40 | 18 |
| `jidosha-2-gasoline-2023-second-gakka-full` | 40 | 15 |
| `jidosha-2-gasoline-2024-first-gakka-full` | 40 | 12 |
| `jidosha-2-gasoline-2024-second-gakka-full` | 40 | 16 |
| 計 | 1,790 | 702 |
