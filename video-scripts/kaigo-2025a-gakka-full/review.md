# review: kaigo-2025a-gakka-full

## 1回目（FAIL）
**FAIL。全125問を点検し、不合格2件、警告2件です。** コード・ファイルは変更していません。

| 判定 | 箇所 | 問題点 |
|---|---|---|
| **FAIL** | [問49・選択肢3の読み上げ](/home/user/ipa-quiz-site/video-scripts/kaigo-2025a-gakka-full/reading/kaigo-2025-annual-gakka-q49.json:137) | 最初に左斜め下へ進んだ後を「左斜め上」と説明していますが、[選択肢画像](/home/user/ipa-quiz-site/public/questions/kaigo/2025-annual/q49-choice3.png)では**右斜め上**です。図の経路が変わっています。R5のF-2「図の説明に事実の誤り」に該当。 |
| **FAIL** | [問54・選択肢2の解説](/home/user/ipa-quiz-site/video-scripts/kaigo-2025a-gakka-full/reading/kaigo-2025-annual-gakka-q54.json:165) | 「脱水は短時間にする」と説明。防水性のレインウエアについて、短時間なら洗濯機で脱水できると受け取られます。[日本電機工業会の注意事項](https://www.jema-net.or.jp/living/sentakuki/bousui.html)は防水性衣料の洗濯・脱水を禁止しています。正答番号の不一致ではありませんが、R5のF-2「新しく加えた事実が誤り」に該当。 |
| 警告 | [問16・正解理由](/home/user/ipa-quiz-site/video-scripts/kaigo-2025a-gakka-full/reading/kaigo-2025-annual-gakka-q16.json:153) | 「全額自己負担となるため」で文が途切れています。意味や正答は変わらないため警告。 |
| 警告 | [問82・正解理由](/home/user/ipa-quiz-site/video-scripts/kaigo-2025a-gakka-full/reading/kaigo-2025-annual-gakka-q82.json:153) | 「目的としているため」で文が途切れています。同じく警告。 |

不合格2件は、どちらも**問題データ側にある記述を台本が引き継いだもの**です。

その他、原文の意味の読み落とし、画面を見なければ分からない発話、正答との不一致は検出していません。全125問の正答ラベル・正解発話と、全625肢の`verdict`は問題データと一致しています。無音・合成後の読み違いは今回の判定対象外です。
## 修正後 2回目
**判定：FAIL。不合格1件（問49・2か所）です。**

全125問・625肢を、指定のR5合意案と `data/questions/kaigo/2025-annual.json` に照らして点検しました。

1. **問49・選択肢3：左右が逆になる読み替え**
   - 箇所：[台本137行目・q49-09](/home/user/ipa-quiz-site/video-scripts/kaigo-2025a-gakka-full/reading/kaigo-2025-annual-gakka-q49.json:137)
   - [問題データの原文](/home/user/ipa-quiz-site/data/questions/kaigo/2025-annual.json:1373)：「その後は腹の上部**左斜め上**に」が2回。
   - 発話：いずれも「その後は腹の上部**右斜め上**に」へ変更されています。
   - 拭く方向が変わり、元の図とも一致しません。R5の「意味が変わる読み違い」およびF-2の図の説明の事実誤りに該当します。2か所とも「左斜め上」に戻す必要があります。

| 点検項目 | 判定 |
|---|---|
| 原文の読み落とし | PASS |
| 意味が変わる読み替え | **FAIL：上記1件** |
| 画面依存の言い方 | PASS |
| 問題データの公式正答との食い違い | PASS |
| 無音 | 対象外 |

全問の正答ラベル・正解発話・解説の正誤指定は問題データと一致しています。既存の静的検査ロジックも全問通過しますが、今回の左右の変更は検出できていません。

ファイル・コードの変更はしていません。
## 監督役の記録
- 問54・問16・問82は1回目の指摘どおり修正済み。
- 問49選択肢3：2回目の指摘どおり問題データ原文（左斜め上）に戻した。ただし1回目レビューは選択肢画像 q49-choice3.png が右斜め上と指摘。問題データ本文と画像が食い違う可能性があり、警告として残す（オーナー要確認。問題データは変更していない）。
