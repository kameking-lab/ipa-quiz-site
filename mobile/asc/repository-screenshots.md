# ASC9: リポジトリ画像で掲載を更新

通常の掲載workflowはSimulator撮影、native build、ios:prepare、Prisma生成を実行しない。
`mobile/fastlane/screenshots/ja/` の14枚と `manifest.json` をGitで管理する。
最初にPythonで寸法・全枚数・SHA-256を検査し、mobile依存の導入後に
`node scripts/asc_repository_check.mjs` で完全デコード・白画面検査・
ハッシュに紐づく目視確認記録を検証する。失敗した場合はアップロードへ進まない。

## iOS 1.0.6 の掲載と審査

通常の TestFlight ワークフローでアップロードしたビルド番号を固定する。以下はビルド26の場合の例。いずれも既存の `kakomon-asc-metadata` がタグの webhook から実行する。

1. `asc-kakomon-v1.0.6-b26-r01` で掲載情報と画像を更新し、審査連絡先とアカウント名などの不足分を前版から引き継ぐ。提出は行わない。ログインコードはコピーしない。検査で不足や形式違反が出た場合は、App Store Connect の 1.0.6 の審査情報で Password 欄を設定してから次の掲載検査を実行する。
2. `asc-kakomon-ios106-listing-check-v1.0.6-b26-r01` で掲載情報、画像14枚、選択ビルド、審査メモ、公開方式を再確認できる。
3. `asc-kakomon-ios106-submit-v1.0.6-b26-r01` で掲載情報、更新内容、画像14枚、審査情報を再照合し、一致した場合にアプリ単独の審査を申請する。承認済みの購読商品は変更せず、承認後に自動公開する。

審査状況は `asc-kakomon-ios106-status-v1.0.6-b26-r01` で確認できる。従来の購読商品用の準備タグは使わない。

掲載確認と提出前の照合では、App Store Connect の日本語の画像がすべて `COMPLETE` であり、各サイズの `sourceFileChecksum` が掲載順にローカルの JPEG の MD5 と一致することを確認する。片方のサイズの不足、余分な画像、順序違いがあれば提出を止める。

## 1.0.6 の掲載画像

[GitHub Actions の撮影記録](https://github.com/kameking-lab/ipa-quiz-site/actions/runs/49310364436) の `shots106` ジョブで、iOS 26.5 の iPhone 16 Pro（1206×2622）と iPhone 16 Pro Max（1320×2868）を使用した。各7枚、合計14枚の縦向き RGB JPEG を掲載する。[Apple の寸法・枚数の仕様](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)では各サイズ最大10枚。

[撮影設定](capture.json) の `screens` が掲載順で、各ファイル名は `<screen>-<device.slug>.jpg`。撮影用の `shots106` と順序をそろえる。旧版の比較と診断には `legacyScreens` を使う。

| 場面 | 目視する内容 |
| --- | --- |
| `01-explanation` 解説 | 正解のエ、平均値と中央値、選択肢ごとの解説 |
| `02-listening` 聞き流し | FP2級の問5、再生位置、一時停止、15秒戻る、次の問題、再生速度 |
| `03-ai` AIに質問 | 無料回数、回答例の表示、中央値の質問と追加質問への回答 |
| `04-free` 無料演習 | ログイン不要で1日10問の案内と資格選択ボタン |
| `05-review` 苦手復習 | 苦手4問をまとめて解くボタンと前回不正解の表示 |
| `06-record` 学習記録 | 313問、正答率、連続日数、学習カレンダー |
| `07-catalog` 資格検索 | 「情報」の検索結果に基本情報技術者が表示されること |

[撮影手順](../tests/ios106-shots/README.md)にある端末内の再生位置・学習履歴と回答例を使用した。撮影時に外部 AI への通信は行わない。

## 成果物の確認と反映

1. 成果物 `ios106-shots` の `raw/` と `ja/` を [manifest.json](../fastlane/screenshots/manifest.json) の `source_png_sha256`、`sha256`、寸法と照合し、撮影コミット、ワークフロー、実行 URL を記録する。
2. 両サイズの JPEG を1枚ずつ原本と見比べる。日本語・見出し・主な操作の読みやすさ、読み込み表示・広告枠・テスト広告・個人情報の有無、原本の時刻と電池を確認する。聞き流しは再生パネルを中心に上下を切り抜く。料金・演習枠は `lib/billing/plan-offer.ts`、AI質問の無料回数は `lib/constants/ai-quota.ts` と照合する。
3. 合格した画像だけ `visual_review` に各確認結果（文言の一致は `copy_matches_offer`）、`reviewed_at`、`note` を記録し、`status` を `approved` にする。未確認や不合格の画像があれば掲載を止める。
4. `mobile/fastlane/screenshots/ja/` を確認済み JPEG 一式に差し替え、親ディレクトリに manifest を置く。リポジトリ直下で次を実行する。

```sh
python3 mobile/scripts/asc_validate.py --screenshots
node mobile/scripts/asc_repository_check.mjs
node --test mobile/scripts/asc_repository_check.test.mjs
```
