**判定：FAIL。** 指定の公式PDFと照合し、全30問・45採点行の正答は、複数選択・空欄別を含めてすべて一致しました。本文・全142選択肢に実質的な欠落はなく、必要な図4点（問22・23・29・30）と出典URLも一致しています。

- **問2・空欄A・ア**（`data/questions/unko-kanrisha-ryokaku/2025.json:64`）：「20両未満は1人」は誤り。貸切は19両以下でも原則2人で、1人で足りるのは4両以下で地方運輸局長が認めた場合だけです。([wwwtb.mlit.go.jp](https://wwwtb.mlit.go.jp/kanto/content/000230088.pdf?utm_source=openai#page=17))
- **問6・イ**（`data/questions/unko-kanrisha-ryokaku/2025.json:320`）：夜間ワンマンの連続乗務は原則4回以内、**400 km超で2回以内**です。解説は誤肢の「500 km超」という境目を訂正していません。([wwwtb.mlit.go.jp](https://wwwtb.mlit.go.jp/kanto/content/000305538.pdf?utm_source=openai#page=11))
- **問8・ウ**（`data/questions/unko-kanrisha-ryokaku/2025.json:411`）：回送板は任意掲出ではありません。食事・休憩で引受け不能の場合や乗務終了等で帰庫する場合は**掲出義務**、単に営業区域へ戻るだけなら**掲出禁止**です。([wwwtb.mlit.go.jp](https://wwwtb.mlit.go.jp/hokkaido/content/000342590.pdf?utm_source=openai#page=17))

コード変更はありません。

## 再レビュー(問2・問6・問8修正後)
**PASS**。問2（A〜C）・問6・問8の解説は、選択肢別の説明を含め、公式PDFの問題・正答および出題時点の法令・通達と整合しています。変更はありません。([wwwtb.mlit.go.jp](https://wwwtb.mlit.go.jp/hokkaido/content/000342590.pdf?utm_source=openai#page=12))