# 過去問AI 1.0.4 App Store掲載素材

[掲載画像の構成案](contact.png) · [掲載文3案](copy-options.ja.md) · [採用案の掲載用テキスト](metadata/ja)

## 画像の構成

| 順 | 見出し | 1.0.4で撮影する画面 | ファイル接頭辞 |
| --- | --- | --- | --- |
| 1 | 画面を消して<br>過去問を聞き流し | 実際に配信する回の聞き流しを再生中。回の名前、位置、再生ボタン、問題送りが見えるところ | `01-listening` |
| 2 | まずは10問<br>無料で解いてみる | 新しい無料状態の資格ページ。演習入口と無料枠の案内が見えるところ | `02-free` |
| 3 | 間違えた理由が<br>解説でわかる | 実際に問題を解いた後、選んだ答えと正解の理由が見えるところ | `03-explanation` |
| 4 | 受けたい資格が<br>すぐ見つかる | 「さがす」の資格名検索欄と複数の分野が見えるところ | `04-qualifications` |
| 5 | 学習計画で進めて<br>苦手を復習 | 端末の操作で計画を作成した「きょうの勉強」。1回の目安と苦手リストの入口が見えるところ | `05-plan-review` |

Appleの現行仕様と `mobile/asc/capture.json` に合わせ、1320×2868（6.9インチ）と1206×2622（Dynamic Island中型）の各5枚を用意する。iOSターゲットはiPhone専用。 [Appleのスクリーンショット仕様](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)

## 撮影とローカル検証

1. 対象リリースの通常の1.0.4アプリを、iPhone 17 Pro MaxとiPhone 17のSimulatorで起動する。日本語・ライト表示・標準文字にそろえ、実際の収録問題と配信回を使う。端末ごとにステータスバーを固定する。

   ```sh
   xcrun simctl status_bar "$UDID" override --time '9:41' --dataNetwork wifi --wifiMode active --wifiBars 3 --cellularMode active --cellularBars 4 --batteryState charged --batteryLevel 100
   xcrun simctl io "$UDID" screenshot --type=png "$CAPTURES/01-listening-iphone-large.png"
   ```

2. 表の接頭辞に `-iphone-large.png` または `-iphone-medium.png` を付け、両サイズを原寸で保存する。既存のQA通し試験には専用のテスト問題・音声が入るため、[試験結果](../sim) は撮影箇所の参照に使う。
3. 作業フォルダの `tools/iosshots2/compose.py` をリポジトリ直下から `--captures <原本フォルダ> --output <合成フォルダ>` で実行する。端末の幅を元の比率のままそろえ、10枚を合成する。同時に生成される `contact.png` は5場面の一覧、`comparison-157.png` は見本2案と資格アプリ5本の比較。`--captures` を省いたときは「撮影待ち」と明記した見本を生成する。
4. 原寸の10枚と検索結果相当の1枚目を目視する。9:41・満充電、見出しと画面内の文字、画面の版、個人情報や読み込み途中の混入を確認する。`tools/iosshots/review.example.json` をもとに10枚分の原本と完成画像のSHA-256を記録する。`prepare --captures <原本フォルダ> --rendered research/app104/store --review <目視記録JSON> --base-metadata <今回の配布候補のfastlane/metadata> --output <未作成の作業用フォルダ>` でJPEG10枚・掲載文・マニフェストを生成する。既存の表示名・プロモーション文は指定した配布候補のものを引き継ぐ。
5. 作業用フォルダの `fastlane/screenshots` と `fastlane/metadata` を既存のASC素材に反映する際は、`mobile/scripts/asc_validate.py --screenshots` と `mobile/scripts/asc_repository_check.mjs` を通す。JPEGファイル名は `capture.json` の順番を維持し、`manifest.json` の `scene` に実際の場面名を記録する。 [リポジトリ画像の運用](../../../mobile/asc/repository-screenshots.md)

## 1.0.4の撮影ジョブ

`qa/ios104-shots` で [Store Screenshots](../../../.github/workflows/ios104-store-shots.yml) を実行する。iPhone 17とiPhone 17 Pro Maxをそれぞれ新規作成し、公開サイトに通常のアプリで接続する。接続元がHTTP 429・確認画面になった場合は、公開コミットのビルドとソースを照合し、そのジョブ内で同じサイトを起動する。原本は `screens-iphone-medium` と `screens-iphone-large` に端末別に保存する。`source.txt` に撮影元を記録する。診断用の画像は掲載対象外。

1枚目は元絵 `public/brand/og-chihuahua-20261205.png` の顔と前足を使用した。幅157pxでピンク地の上に「画面を消して／過去問を聞き流し」と顔がまとまって見えたためA案を採用した。
