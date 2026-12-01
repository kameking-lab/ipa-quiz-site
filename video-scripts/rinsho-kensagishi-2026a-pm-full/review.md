# review: rinsho-kensagishi-2026a-pm-full

## 1回目（FAIL）
**総合判定：FAIL。** 99問を点検し、R5の不合格事項を2件、追加の title ルール違反を2件確認しました。ファイル変更はしていません。

| 箇所 | 判定・分類 | 問題点 |
|---|---|---|
| [問24・reason_4](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q24.json:221) | **FAIL：意味が変わる読み替え** | 問題データの解説にある `2,3-DPG` が「**23、ディーピージー**」になっています。位置番号の「2、3」を「二十三」に変えてしまいます。「に、さん、ディーピージー」など、区別できる読みが必要です。 |
| [問80・reason_3／reason_5](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q80.json:221) | **FAIL：意味が変わる読み替え** | 問題データの `I型` が2箇所とも「**アイ型**」になっています。分類番号のローマ数字Ⅰなので「いち型」です。 |
| [問40・title](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q40.json:87) | **FAIL：追加ルール・答えの手がかり** | 「**心臓由来のペプチド**」が、正答2「心室で合成される」の産生部位を先に示しています。原文はBNPについて問うだけで、心臓由来という説明はありません。 |
| [問42・title](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q42.json:87) | **FAIL：追加ルール・答えの手がかり** | 「**便中の炎症マーカー**」が、原文にない検査用途を先に説明し、正答5「潰瘍性大腸炎の病勢の評価として測定される」への手がかりになります。 |

そのほかの判定は次のとおりです。

| 点検項目 | 判定 |
|---|---|
| 原文の読み落とし | **PASS**：本文・条件・全選択肢に欠落を確認せず |
| 画面依存の言い方 | **PASS**：図15問には案内と要点説明があり、指示対象も言葉で説明 |
| 問題データの公式正答との整合 | **PASS**：99問の正答番号・発話内容・選択判定が一致 |
| title の形式・文字数・名詞句・作業指示／汎用句禁止 | **PASS**：話題名は最大11字。ただし上記2問はヒント禁止に違反 |
| ask の文字数・正誤を分ける語・法令名 | **PASS**：最大44字。該当する語の変更違反なし |
| 無音 | 指示どおり対象外 |

警告として、問7・34の「○番について。記述です／記述。」、問49・52・55の「原提示された標本」は不自然な言い回しです。意味の欠落とは分け、R5上は不合格に数えていません。

なお、問28は指定ブランチの対象一覧にもなく、台本99問と一覧は一致しています。正答の判定は `data/questions` との照合結果で、公式PDFの再検証や音声検査は含みません。
## 修正後 2回目（PASS）
**PASS（指定範囲の台本点検。不合格0件、軽微な警告あり）。**  
99問・495選択肢を、指定の R5-consensus と現在の `data/questions` に照合しました。ファイル変更はありません。

| 点検項目 | 判定 |
|---|---|
| 原文の読み落とし | PASS。本文・条件・全選択肢に対応する発話あり |
| 意味が変わる読み替え | PASS。正誤・数値・単位・選択数の明確な変更なし |
| 画面依存の言い方 | PASS。図15問には案内と要点説明あり。問62の表は全数値を読み上げ |
| 公式正答との食い違い | PASS。問題データの正答番号・正解発話・肢の判定が99問すべて一致。解説にも矛盾を認めず |
| title の追加ルール | PASS。指定形式・名詞句。話題名は最大13字。禁止された指示・汎用句・答えの手がかりなし |
| ask の追加ルール | PASS。最大44字。正誤を分ける語と選択数を保持。法令名の改変なし |
| 無音 | 指定どおり対象外 |

問題点は以下です。いずれも意味や正答を変えるものではなく、R5では**警告**です。

- **問7・34：解説に文の残骸。**「2番について。記述です。」「2番について。記述。」など。「正しい記述」の修飾部分を削った跡ですが、後続の説明から正誤は分かります。[問7:210](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q7.json:210)、[問34:210](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q34.json:210)
- **問21：説明前に「説明したように」。** 図の要点説明は直後なので、参照の時制が不自然です。[問21:118](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q21.json:118)
- **問32：助詞抜け。**「余色、補色、どれか」。問題データ自体の欠けを引き継いでおり、台本での読み落としではありません。[問32:98](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q32.json:98)
- **問49・52・55：「原提示された標本」という不自然な表現。** 指している所見は言葉で説明されており、画面依存には当たりません。[該当例・問49:241](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q49.json:241)
- **問55：Cryptococcus を英字の逐字読み。**「シーアールワイ…」は聞き取りづらく、通常の菌名読みへの整理が望まれます。[問55:263](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q55.json:263)
- **問75：「というという」の重複。** 正解内容は保たれています。[問75:187](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/reading/rinsho-kensagishi-2026-annual-pm-q75.json:187)

問28は [manifest:138](/home/user/ipa-quiz-site/video-scripts/rinsho-kensagishi-2026a-pm-full/manifest.json:138) に対象外と記録されているため、欠落に数えていません。正答の判定は問題データとの照合であり、公式PDFの再取得や合成音声の検査は行っていません。
## 監督役の記録
- 問24・問80の読み、問40・42の title を修正済み。警告は2回目レビューの一覧のとおり（問7・34・21・32・49・52・55・75）。

## rev38

収録対象99問の正解発表・理由・まとめを改稿し、各問に解説スライドを追加した。検査が何を測り、結果から何が分かるかを説明し、選択肢の説明はその内容を言い直してから進めた。問61・65・99の計算では条件・単位と途中式を示した。問7・34の文の残骸、問55の菌名の読み、問75の重複を解説の改稿で解消した。

厚生労働省の公表正答表と全99問が一致。原文に対応する発話、正解前の読み上げ、段落の参照先は元ブランチと一致した。改稿後の解説は図の着目点を音声でも説明している。台本の機械検査は不合格0件。無音は音声書き出し時の検査対象。
