# review: shinryo-hoshasengishi-2026a-am-full

## 1回目（FAIL・未修正）
**総合判定：FAIL。98問中3問、計4箇所に意味が変わる読み替えがあります。**

指定の `origin/ops/video-script-brief:ops/video/R5-consensus.md` と、問題データ・収録画像を照合しました。ファイルは変更していません。

| 箇所 | 問題点 | 正しい読み |
|---|---|---|
| [問1・reason_5](/home/user/ipa-quiz-site/video-scripts/shinryo-hoshasengishi-2026a-am-full/reading/shinryo-hoshasengishi-2026-annual-am-q1.json:190) | 原データの `T1` が「テスラ1」。記号を磁束密度の単位に置き換えている。 | ティー1 |
| [問51・reason_5](/home/user/ipa-quiz-site/video-scripts/shinryo-hoshasengishi-2026a-am-full/reading/shinryo-hoshasengishi-2026-annual-am-q51.json:201) | `APTT` が「エーピーテスラテスラ」。検査名の略語が壊れている。 | エーピーティーティー |
| [問52・reason_2](/home/user/ipa-quiz-site/video-scripts/shinryo-hoshasengishi-2026a-am-full/reading/shinryo-hoshasengishi-2026-annual-am-q52.json:179) | `HHV-8` が「エイチエイチボルト、8」。ウイルス名の記号を電圧の単位に置き換えている。 | エイチエイチブイ・エイト |
| [問52・reason_5](/home/user/ipa-quiz-site/video-scripts/shinryo-hoshasengishi-2026a-am-full/reading/shinryo-hoshasengishi-2026-annual-am-q52.json:201) | `HTLV-1` が「エイチテスラエルボルト、1」。同様に略語が壊れている。 | エイチティーエルブイ・ワン |

いずれも単なる言い回しの好みではなく、R5の **K-3／F-1「意味が変わる読み違い・読み替え」**に該当します。

その他の判定は次のとおりです。

| 点検項目 | 判定 |
|---|---|
| 原文の読み落とし | **PASS**：対象98問の本文・条件・全選択肢に欠落は確認されませんでした。 |
| 画面依存の言い方 | **PASS**：図の19問に案内と要点説明があります。参照先を言葉で説明しています。 |
| 問題データの公式正答との一致 | **PASS**：正答番号・選択肢との対応・`verdict` は一致。問55も「2・4・5のいずれか」を保持しています。 |
| title の追加ルール | **PASS**：全問「問N。話題名。」。話題名は最大17字の名詞句で、禁止された指示・汎用句・答えの手がかりは確認されませんでした。 |
| ask の追加ルール | **PASS**：`ask.text`・発話とも最大49字。正誤を分ける語と法令名は保持されています。 |
| 無音 | 対象外：指示どおり台本では判定していません。 |

対象は manifest と問題データにある98問です。両方に含まれない問15・23は、今回の台本の読み落としには数えていません。
## 監督役の記録
- オーナー指示で codex exec を停止したため、指摘の修正は未実施。問1(T1)・問51(APTT)・問52(HHV-8, HTLV-1)の英字略語の読みを直す必要あり。
