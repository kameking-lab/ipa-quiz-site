# 2025年度 国家一般職（大卒程度） 専門 物理

収録36問を確認し、4問を修正しました。公式正答は収録36問すべてで一致しました。

人事院の[公式問題PDF](https://www.jinji.go.jp/content/000016353.pdf)・[公式正答表](https://www.jinji.go.jp/content/000016353.pdf#page=42)。

照合の基準にした `origin/main` では公式50問のうち14問が未収録です。No.1～5、7、10～12、19、22、23、26、27。[別作業の欠番補完記録](https://github.com/kameking-lab/ipa-quiz-site/commit/ba56238683d19dc7ccbf1d2ddd346232e1aded37)に14問の収録があります。

13問の画像14点を、公式PDFから保存された図12点と問49の紙面で目視照合しました。問48の図Ⅱに見切れがあり、振幅軸のラベルと単位を含む原図に差し替えました。問49は地図4面と凡例をそれぞれ確認しました。

- `kokka-ippan-dai-2025-annual-senmon-butsuri-q08` ／ 本文の「白、黒」「ときの文字列」と Xn の引用符 → 公式の「白・黒」「後の文字列」と欧文引用符。
- `kokka-ippan-dai-2025-annual-senmon-butsuri-q24` ／ 定圧比熱の添字 `C_p` → 公式の `C_P` に統一。本文、全5肢、解説に反映。
- `kokka-ippan-dai-2025-annual-senmon-butsuri-q43` ／ 引用文内の「モンスーン」 → 公式の二重かぎ括弧『モンスーン』。
- `kokka-ippan-dai-2025-annual-senmon-butsuri-q48` ／ 図Ⅱの振幅軸ラベルと単位が左端で見切れ → 「振幅［×10⁻³ cm/s］」まで読める図Ⅰ・Ⅱの切り出し。 [公式問題PDF 39ページ](https://www.jinji.go.jp/content/000016353.pdf#page=39)

## 数式の照合

問6・9・15・20・32・33・35・36は、公式資料から分数・根号・添字を保持して抽出した数式と現行データが一致しました。

- `kokka-ippan-dai-2025-annual-senmon-butsuri-q30` ／ 公式資料から組版を保持して抽出した式で、㋐は2階微分、`R` は1階微分、㋑は `q(t)` の係数と確認しました。選択肢の組合せも現行データと一致し、回路図は公式PDFの保存画像と目視照合しました。 [公式問題PDF 26ページ](https://www.jinji.go.jp/content/000016353.pdf#page=26)
