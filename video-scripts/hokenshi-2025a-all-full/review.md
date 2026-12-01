# review: hokenshi-2025a-all-full

## 1回目（PASS）
**PASS（台本段階）。不合格に該当する問題は見つかりませんでした。**

指定の R5 合意文書に基づき、109問・1,711発話を問題データと照合し、図表6点も元画像で確認しました。

| 点検項目 | 判定 |
|---|---|
| 原文の読み落とし | PASS：本文・条件・全選択肢の意味を保持 |
| 意味が変わる読み替え | PASS：数値・単位・境界・否定・選択数を保持 |
| 画面依存の言い方 | PASS：図表への参照には音声説明あり |
| 公式正答との食い違い | PASS：109問の正答ラベル・発話内容・肢別判定が問題データと一致。解説にも矛盾なし |
| 無音 | 対象外 |

不合格にはしないものの、聞きやすさの警告が2点あります。

- **組合せの区切りが弱い**：[午前1問](/home/user/ipa-quiz-site/video-scripts/hokenshi-2025a-all-full/reading/hokenshi-2025-annual-am-q1.json:75)、[午後8問](/home/user/ipa-quiz-site/video-scripts/hokenshi-2025a-all-full/reading/hokenshi-2025-annual-pm-q8.json:90)で「開拓保健婦制度入植者の健康管理」「学童期乳歯から永久歯への生えかわり」のように連結。組合せの両項を区切ると明瞭です。
- **血圧の上下の区別が弱い**：午後38〜40問で「血圧148、92」、[午後39問](/home/user/ipa-quiz-site/video-scripts/hokenshi-2025a-all-full/reading/hokenshi-2025-annual-pm-q39.json:157)で「血圧は126、78」。値・順序・単位は保持されていますが、「上が／下が」を補うと聞き取りやすくなります。

午後44問は manifest に明記された対象外です。音声合成後の読み・無音は未検査。ファイル変更はありません。
## 監督役の記録
- PASS。修正なし。警告は聞きやすさ2点（組合せの区切り、血圧の上下）。午後44問は manifest で対象外。
