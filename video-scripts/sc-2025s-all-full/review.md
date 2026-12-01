# review (sc-2025s-all-full) — 未完了（status=partial）

## 1回目: FAIL
判定は **FAIL** です。全59問を、指定のR5合意文書・現在の問題データ・午後の原本画像と照合しました。ファイル変更はありません。無音は判定対象外です。

問題点は以下です。

| 対象 | 判定理由 |
|---|---|
| 午前Ⅱ [問1](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q1.json:117)、[問2](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q2.json:117)、[問7](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q7.json:117)、[問9](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q9.json:117) | **正答ラベルの不整合（K-5）**。問題データ・`original.answer_official_label`・`reveal.choice_label` は順に **ア・イ・ウ・エ**。公式正答と発話・解説の判定は **ウ・ア・エ・ウ**。不一致を発話で説明していても、台本内の正解ラベルとの矛盾は残ります。「据え置き」はPASSにはできません。[IPA公式正答](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_sc_am2_ans.pdf) |
| 午前Ⅱ [問21](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q21.json:54) | **画面依存・情報の読み落とし（K-4／K-2）**。「実線の下線は主キーを表し」と読むだけで、主キーがどの列なのかを発話していません。音声では下線の対象を特定できません。 |
| 午前Ⅰ [問3](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am1-q3.json:33) | **askの保護語欠落**。原文の「挿入と取出しを1回ずつ行う**ことができる**場合」を「行う場合」に変更。`ask.text`・ask発話とも、可否を表す語を原文どおり保持していません。 |
| 午前Ⅱ [問17](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q17.json:43) | **titleの手がかり禁止違反**。「メール送信の制御」は、OP25Bの目的を問う問題で、正解を判断する対象と通信の方向を先に伝えています。 |
| 午前Ⅱ [問9](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q9.json:43) | **titleの手がかり禁止違反**。「公開鍵基盤の文書」は、CPSが何かを問う前に「文書」と示し、選択肢を絞る手がかりになります。 |
| 午前Ⅰ [問28](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am1-q28.json:42) | **titleの手がかり禁止違反**。「工場の画像利用」は、マシンビジョンの目的を問う問題で、画像を扱う技術であることを先に説明しています。 |

形式面では、全59問のtitleが「問N。話題名。」に一致し、話題名は最大14字。askは本文最大56字、発話最大57字で、文字数制限内でした。法令名「著作権法及び関連法令」も保持されています。

既存チェッカーの検査関数も書込みなしで実行し、機械エラーは0件でした。ただし、上記の意味上の手がかり・画面依存・正答の不整合を解消する結果ではありません。

FAIL
## 修正1回後の2回目: FAIL
59問を点検しました。**不合格は以下の5件です。** ファイルは変更していません。無音は対象外です。

1〜4. **午前Ⅱの正答ラベル不一致（R5 K-5）**

| 台本 | 問題データ・台本の正答ラベル | IPA公式正答・発話・解説の判定 |
|---|---|---|
| [問1](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q1.json:117) | ア | ウ |
| [問2](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q2.json:117) | イ | ア |
| [問7](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q7.json:117) | ウ | エ |
| [問9](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-am2-q9.json:117) | エ | ウ |

各問の `original.answer_official_label` と `reveal.choice_label` が、発話・`explanations.verdict` と食い違っています。「据え置き」と説明しても整合性は満たしません。発話・解説側の答えは[IPA公式解答](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_sc_am2_ans.pdf)と一致しています。

5. **午後問3・設問1(2)の解答対象の読み落とし（R5 K-2／F-1）**

[condition-18](/home/user/ipa-quiz-site/video-scripts/sc-2025s-all-full/reading/sc-2025h-pm-q3.json:387) は「下線2の取得方法を具体的に答えよ」としていますが、[原典27ページ](/home/user/ipa-quiz-site/public/questions/ipa/sc/2025-spring-pm/page-27.webp)は取得対象を「アクセスキー」に限定しています。下線2自体には「アクセスキーとストレージ名」が含まれるため、この省略で解答対象が広がります。「アクセスキーを取得する方法」を残す必要があります。

追加ルールについては、全59問の title の形式・話題名20字以内・禁止内容、ask の60字以内（発話も含む）を確認しました。明確な手がかり・作業指示・汎用句、ask の正誤方向や法令名の欠落は見つかりませんでした。上記以外に、明確な意味変更・読み落とし・画面依存・正答不整合は確認していません。

FAIL
## 監督メモ
- オーナー指示でAPI消費停止。午後問3の condition 修正と再レビューは未実施（修正が途中で適用された可能性あり。要確認）。
- 午前Ⅱ問1・2・7・9はdata側修正待ち。

## rev37 での見直し

午前Ⅰ30問、午前Ⅱ21問、午後問1・4の正解発表、解説、図の参照先を検査した。正解発表前の読み上げとセグメントのIDは元の台本と一致している。午前Ⅰ問15には公式問題冊子から切り出した図を付けた。午後問1・4はIPAの設問別解答例と照合し、参照画像を接続した。前回指摘の午前Ⅱ問21は、元の発話が従業員コードを主キーと明示していることを確認した。

午前Ⅱ問1・2・7・9は、公式の正答ラベルと問題データが一致しないため保留。午後問2は防御・対応の説明を改稿し、設問1・設問4(1)も防御に絞ったため、完全な解答台本としては保留。午後問3は設問1(2)の読み上げが「アクセスキー」を指定しておらず、正解発表前の保持指定に従い元の台本を保留。保留6問はいずれも合成対象外。
