# review: shika-ishi-2026a-mondai-a-full

## 1回目（FAIL）
**FAIL — 不合格箇所は4問です。** 指定されたR5合意文書に基づき、収録83問の台本を問題データと照合しました。

| 問 | 分類 | 問題点 |
|---|---|---|
| [問76・185行](/home/user/ipa-quiz-site/video-scripts/shika-ishi-2026a-mondai-a-full/reading/shika-ishi-2026-annual-mondai-a-q76.json:185) | 意味が変わる読み替え | C肢を「**上顎左側**中切歯の先天欠如」と読んでいますが、[原本の歯式](/home/user/ipa-quiz-site/public/questions/shika-ishi/119-a-q076-original-p046.webp)は**上顎右側**中切歯です。左右が逆になっています。K-3／F-1に該当。 |
| [問23・158行](/home/user/ipa-quiz-site/video-scripts/shika-ishi-2026a-mondai-a-full/reading/shika-ishi-2026-annual-mondai-a-q23.json:158) | 画面依存 | 「数値は**原表の左から順**」では、各歯の3つの測定値がどの部位に対応するか音声だけでは分かりません。近心・中央・遠心など、測定部位の順を言葉で示す必要があります。K-4に該当。 |
| [問41・145行](/home/user/ipa-quiz-site/video-scripts/shika-ishi-2026a-mondai-a-full/reading/shika-ishi-2026-annual-mondai-a-q41.json:145) | 画面依存 | 「深さは**原表の左から順**」。問23と同様に、測定値と部位の対応が画面頼みです。K-4に該当。 |
| [問79・145行](/home/user/ipa-quiz-site/video-scripts/shika-ishi-2026a-mondai-a-full/reading/shika-ishi-2026-annual-mondai-a-q79.json:145) | 画面依存 | 「数値は**原表の左から順**」。測定部位の対応が音声化されていません。K-4に該当。 |

表の3問は、数値自体の転記誤りではなく、**位置関係の説明不足**です。R5のB-3-4では、表には図の要約扱いを適用せず、判定に使う情報を読むことになっています。

その他の照合結果：

- **原文の読み落とし：**収録83問の本文・条件・全選択肢について、上記とは別の欠落は検出しませんでした。
- **正答との食い違い：**83問すべてで、問題データの `answer`／`officialAnswerNumber`、正解発話のラベルと内容、肢別 `verdict` が一致。解説にも正答を否定する内容は検出しませんでした。
- **無音：**指定どおり対象外。
- 問9・47・63・68・73・89・90はmanifestで収録対象外と明記されており、読み落としには数えていません。

コード・台本・検査ログの変更は行っていません。
## 修正後 2回目（PASS）
**PASS（台本点検。警告あり）**。指定の R5-consensus と `data/questions/shika-ishi/latest-two.json` に照らし、収録83問・416選択肢・1,409発話を確認しました。

| 判定項目 | 結果 |
|---|---|
| 原文の読み落とし | 不合格該当なし |
| 意味が変わる読み替え | 不合格該当なし |
| 画面依存の言い方 | 不合格該当なし |
| 公式正答との食い違い | 83問すべて正答ラベル・正答発話・各肢の判定が一致 |
| 無音 | 指示どおり対象外 |

問題点は以下の**警告2件**です。

- [問56：145行](/home/user/ipa-quiz-site/video-scripts/shika-ishi-2026a-mondai-a-full/reading/shika-ishi-2026-annual-mondai-a-q56.json:145)：セファロ分析を「平均範囲と比べています」と説明するだけで、どの項目がどちらに偏るかが伝わりません。
- [問77：145行](/home/user/ipa-quiz-site/video-scripts/shika-ishi-2026a-mondai-a-full/reading/shika-ishi-2026-annual-mondai-a-q77.json:145)：セファロ分析への言及はありますが、具体的な説明は前歯の隙間・被蓋にとどまります。

図の案内と要点説明は存在し、R5 は音声だけで完全に解けることを求めないため、この説明不足は不合格にはしていません。

コード・台本・検査ログの変更はありません。
## 監督役の記録
- 問76（左右の誤り）、問23・41・79（表の測定部位）を修正済み。
- 残り警告：問56・問77のセファロ分析の説明が薄い。
