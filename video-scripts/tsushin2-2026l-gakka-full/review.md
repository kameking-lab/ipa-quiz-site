# レビュー結果 (tsushin2-2026l-gakka-full)
## 1回目
FAIL

全65問を点検。不合格箇所は以下です。

| 箇所 | 問題点 |
|---|---|
| [問41・選択肢3](/home/user/ipa-quiz-site/video-scripts/tsushin2-2026l-gakka-full/reading/tsushin2-2026-late-gakka-q41.json:102) | 原文の「5,000万円以上」が「5、000万円以上」。桁区切りを読点に変えて数値を分断しており、「5000万円以上」と読む台本になっていません。数値の読み替え不備です。 |
| [問46・解説](/home/user/ipa-quiz-site/video-scripts/tsushin2-2026l-gakka-full/reading/tsushin2-2026-late-gakka-q46.json:162) | 「高さ3エム」。原文の「3 m」は長さの単位なので「3メートル」が必要です。 |
| [問34・ask](/home/user/ipa-quiz-site/video-scripts/tsushin2-2026l-gakka-full/reading/tsushin2-2026-late-gakka-q34.json:42) | 原文の「定められているもの」を省略し、条件の「装置を有しない」を「装置がない」に置換。追加ルールの「正誤を分ける語を原文どおり残す」に不適合です。 |
| [問45・ask](/home/user/ipa-quiz-site/video-scripts/tsushin2-2026l-gakka-full/reading/tsushin2-2026-late-gakka-q45.json:42) | 適用条件の「賃金を受けない」を「無給時」に置換。意味の近い要約ですが、否定条件を原文どおり残す追加ルールには不適合です。 |
| [問62・ask](/home/user/ipa-quiz-site/video-scripts/tsushin2-2026l-gakka-full/reading/tsushin2-2026-late-gakka-q62.json:41) | 固定間隔の境界語「以下」が欠落。また「支持せずに」を「支持しない」に置換しています。追加ルールの保護語保持に不適合です。 |

title は全問、指定形式・20字以内の名詞句で、禁止されたヒント・作業指示・汎用句は見当たりません。ask は全問60字以内で、設問にある法令名も保持されています。

問題データとの正答番号・正解内容・解説の正誤判定の不一致、本文・選択肢の意味上の読み落とし、画面だけに依存する説明は見当たりませんでした。保存済みの図7点も照合済みです。無音・実際の合成音声は対象外。ファイル変更はしていません。
## 2回目（修正後）
PASS

全65問・260選択肢を点検。不合格に該当する問題点はありません。

- 原文の読み落とし、意味が変わる読み替え、画面依存の言い方：該当なし。
- 正解発話・正答番号・各肢の判定：問題データと全問一致。
- title：全問「問N。話題名。」形式。話題名は最大12字の名詞句で、ヒント・作業指示・汎用句なし。
- ask：全問60字以内。正誤の向き・選択数・法令名を保持。
- 図7点：保存済み画像と説明が一致。

無音・合成音声は対象外。ファイル変更なし。