# review (sa-2025s-all-full)

## 1回目: FAIL（残存は data/questions 側の正答誤り3件のみ。台本側では直せない）
収録53問を指定のR5合意文書・問題データと照合しました。**正答の不整合が3問あり、不合格です。** ファイル変更はありません。

| 箇所 | 問題点（K-5：公式正答との不一致） |
|---|---|
| [午前II 問1](/home/user/ipa-quiz-site/video-scripts/sa-2025s-all-full/reading/sa-2025h-am2-q1.json:130) | データの正答・台本の正答ラベルは「ア」。公式正答・発話での説明・`verdict`は「エ」。 |
| [午前II 問2](/home/user/ipa-quiz-site/video-scripts/sa-2025s-all-full/reading/sa-2025h-am2-q2.json:130) | データの正答・台本の正答ラベルは「イ」。公式正答・発話での説明・`verdict`は「エ」。 |
| [午前II 問21](/home/user/ipa-quiz-site/video-scripts/sa-2025s-all-full/reading/sa-2025h-am2-q21.json:130) | データの正答・台本の正答ラベルは「ア」。公式正答・発話での説明・`verdict`は「エ」。 |

3問とも不一致を発話で注記していますが、`original.answer_official_label`と`reveal.choice_label`の不整合は残っています。公式正答がすべて「エ」であることは、[IPA公式解答](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_sa_am2_ans.pdf)で確認しました。解説をデータ側の誤答に合わせるべきではありません。

また、[manifestの除外指定](/home/user/ipa-quiz-site/video-scripts/sa-2025s-all-full/manifest.json:78)により、**午前IIの問8・問24が未収録**です。既定の53問という収録範囲には一致しますが、R5の「全問版」として評価すると、K-2の問欠落に当たります。

収録済み53問では、上記以外に不合格相当の読み落とし・意味が変わる読み替え・画面依存表現は見つかりませんでした。無音は指定どおり対象外です。

FAIL
## 監督メモ
- am2-q1/q2/q21 は K-5 入力不一致（公式はいずれもエ）。問題データ変更は禁止のため据え置き、この3問は合成停止対象。データ修正後に再生成・再レビューが必要。
- am2-q8/q24 の未収録は cloud-units.json の exclusions（収録定義）どおり。他の問題に指摘なし。
