# レビュー結果 (amateur1-2026-november-all-full)
## 1回目（FAIL → 作者Codexが1回修正）
FAIL

全60問を点検し、以下の11件を不合格と判定しました。ファイルは変更していません。

| 箇所 | 区分 | 問題点 |
|---|---|---|
| [工学問28：91行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-kogaku-q28.json:91) | 意味が変わる読み替え | 「アマチュア局」を「**空欄ア、マチュア局**」と読み、存在しない空欄を追加している。 |
| [工学問29：101行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-kogaku-q29.json:101) | 記号の読み違い | 計器記号「直流電流計Ａ」を「直流電流計**空欄エー**」としている。Ａは穴埋め箇所ではない。 |
| [法規問21：53行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-houki-q21.json:53) | 読み落とし | 「秘密を確保するため。をとることを約束する」となり、**空欄の位置を読む発話がない**。 |
| [法規問24：68行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-houki-q24.json:68) | 意味が変わる読み替え | 「アマチュア局は」を「**空欄ア、マチュア局は**」としている。 |
| [法規問15：181行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-houki-q15.json:181) | 解説の事実誤り（F-2） | 選択肢4を「QRS」と説明しているが、掲載符号は **QRV**。末尾「・・・－」はVで、Sは「・・・」。問題データの肢別解説にも同じ誤りがある。[ITUの符号表](https://www.itu.int/dms_pubrec/itu-r/rec/m/R-REC-M.1677-1-200910-I%21%21PDF-E.pdf) |
| [工学問3：42行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-kogaku-q3.json:42) | title：答えの手がかり | 「**熱電効果**」が、ゼーベック効果を他の現象から選ぶ問題で、温度差による現象という正解の手がかりになる。 |
| [工学問11：37行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-kogaku-q11.json:37) | ask：条件欠落 | 「**同じ変調速度（シンボルレート）の場合**」がない。空欄Cの伝送速度比を決める条件。 |
| [工学問16：37行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-kogaku-q16.json:37) | ask：条件欠落 | 「各二次電圧100ボルト」とし、原文の「**実効値**」が脱落。最大値との区別が計算結果を左右する。 |
| [法規問13：34行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-houki-q13.json:34) | ask：保護語の変更 | 原文「**省略することができる**」を「省略できる」に変更。追加ルールの原文保持を満たさない。また、省略対象が通信終了符号であることも不明瞭。 |
| [法規問24：34行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-houki-q24.json:34) | ask：限定条件欠落 | 除外対象から「**アマチュア衛星業務の**」が脱落し、地上コマンド局と宇宙局間の制御信号一般へ例外を広げている。 |
| [法規問29：58行](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-houki-q29.json:58) | ask：条件の読み替え | 原文「**特に必要があると認めるとき**」を「特に必要な場合」に変更。総務大臣の判断を条件とする文言を保持していない。 |

正答番号・各空欄の回答列は全60問で問題データと一致しました。title の形式・20字以内・名詞句、ask の60字以内、法令名の保持には違反を認めませんでした。画面依存の言い方による不合格もありません。無音は対象外です。
## 2回目（FAIL：ask の保護語欠落3件が残存。未解決・要対応）
FAIL

全60問を点検。**askの追加ルール違反が3件**あります。いずれも本文には残っていますが、askから正誤判断に必要な語・条件が落ちています。

| 箇所 | 問題点 |
|---|---|
| [工学問12・ask](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-kogaku-q12.json:37) | 原文の「最大周波数偏移」を「偏移」に短縮。「最大」が欠け、3.25kHzが最大値である条件を保持していません。 |
| [工学問16・ask](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-kogaku-q16.json:37) | 「単一正弦波」が欠落。実効値から最大値を求める際の波形条件であり、「実効値は各100ボルト」だけでは保持できません。 |
| [法規問20・ask](/home/user/ipa-quiz-site/video-scripts/amateur1-2026-november-all-full/reading/amateur1-2026-november-houki-q20.json:34) | 原文の「Ａ以内の期間」「することができる」が「期間を定めた停止等」に短縮され、上限を表す「以内」と権限を表す「することができる」が欠落しています。 |

その他の点検結果：

- **title**：全60問で形式・20字以内・名詞句の条件を満たし、禁止された手がかりや作業指示は認めませんでした。
- **ask**：全60問60字以内。法令名と選択方向の不一致はありません。
- **本文・選択肢**：原文の意味の読み落とし、意味が変わる読み替え、画面を指すだけの説明は認めませんでした。
- **正答**：全60問の正答番号・空欄別正答・正誤判定は問題データと一致しています。

無音は対象外。ファイル変更はしていません。
## rev37の解説台本と検証

工学30問と法規30問の正解発表・解説・まとめを改稿した。公式正答表2件を日本無線協会から取得し、公開資料のSHA-256と一致することを確認した。A問題49問とB問題11問の55欄、計104解答欄が台本と一致。元の設問・選択肢・短い再出題とセグメントIDは基準コミットと照合した。

前回査読記載の再出題3件は既存の出題パートにある。工学問12の最大周波数偏移、工学問16の単一正弦波、法規問20の3か月以内と処分権限は、元の本文に含まれ、今回の解説でも明示した。警告を質問別に `check.json` に収録した。
