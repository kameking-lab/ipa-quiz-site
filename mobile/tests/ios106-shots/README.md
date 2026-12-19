# iPhone 1.0.6 スクリーンショット

撮影専用の Vite エントリと、端末の原寸 PNG に見出しと既存のチワワを重ねる合成処理。
公開用アプリのビルドには含めない。撮影順は `mobile/asc/capture.json` の `shots106` で管理する。
掲載順の `screens` も同じ7場面とする。成果物の確認と Fastlane への反映は[掲載手順](../../asc/repository-screenshots.md)を参照する。

| 順 | 場面 | 撮影内容 |
| --- | --- | --- |
| 1 | 解説 | 年度別演習の ITパスポート令和4年度問59でエを選び、正解と選択肢ごとの解説を表示 |
| 2 | 聞き流し | 実際のFP2級ページから聞き流しを開き、無料音声の問5の再生状態を端末内で再現 |
| 3 | AI質問 | 1枚目と同じ問題から質問画面を全画面で開き、設問と解説に基づく回答例を2往復表示 |
| 4 | 無料演習 | アプリのトップで1日10問の案内と資格を選ぶボタンを表示 |
| 5 | 苦手の復習 | 前回不正解の3問と苦手の印を付けた1問を表示 |
| 6 | 学習記録 | 端末内の学習例から正答率、学習日数、連続日数とカレンダーを集計 |
| 7 | 資格検索 | アプリの資格一覧から「情報」を検索 |

質問と回答は撮影用の例で、プロバイダーからの応答記録ではない。
外部の AI、音声配信、演習 API には接続しない。画面の縦横比は維持し、聞き流しはダイアログを中心に上下を、ほかは下端を切り抜く。

## Chromium の見本

ルートと mobile の依存、Chromium、Python 3.12 と Pillow が必要。
リポジトリのルートから実行する。比較用の旧版5枚は `previous/ja` に用意する。
次の例では旧版を含むコミットから画像のみを読み出す。

```sh
set -e
python3 -m pip install -r mobile/asc/capture-requirements.txt
python3 mobile/scripts/asc_capture.py --check-shots106-sources
out=/tmp/ios106-preview
mkdir -p "$out/previous"
git archive 8a9a0858 mobile/fastlane/screenshots | tar -x -C "$out/previous" --strip-components=3
(
  cd mobile
  node node_modules/vite/bin/vite.js build --config tests/ios106-shots/vite.config.mts
  node tests/ios106-shots/preview.mjs "$out/raw"
)
python3 mobile/scripts/asc_compose.py "$out"
```

`ja/` に7場面×2サイズの JPEG、`manifest.json` に原本と合成画像のハッシュ、`compare.png` に旧版5枚と新版7枚が出力される。Chromium では iOS の時刻・電池表示は描き足さない。

## シミュレーター撮影

専用タグ `kakomon-ios106-shots-v1.0.6-*` で macOS の shots106 ジョブが動く。
ジョブはインストール前にタグの SHA と撮影に必要な画面を確認する。
成果物 ios106-shots の raw/ が撮影原本、ja/ が合成 JPEG。署名・提出・既存画像の置き換えは行わない。

両サイズの全画像を原本と見比べ、日本語の読みやすさ、見出し、画面の欠け、原本の時刻と電池、読み込み・広告・個人情報の有無を確認する。
manifest.json の visual_review は pending で作成される。目視確認後に各項目、確認日時 reviewed_at と所見 note を記録し、合格した画像のみ status を approved にする。
