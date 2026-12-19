# App Store掲載・画像・タグ起動（ASC9）

ASC11の認証方式・公式仕様・診断手順は [authentication.md](authentication.md) を参照。

**iOS 1.0.6 の掲載とアプリ単独申請は[リポジトリ画像の運用](repository-screenshots.md)を参照する。**
掲載workflowはSimulatorで撮影せず、Git管理した7場面×2サイズの14枚を検証してアップロードする。
以下は初回申請と旧方式の診断の記録。

ASC5の商品作成・審査画像・年齢/価格/地域/暗号設定・初回IAPドラフトは
[setup-README.md](setup-README.md)を参照。submitタグはREADY_FOR_REVIEWの
app + subscription + groupを含むドラフトを事前準備してから実行する。
fastlaneのIAP入りドラフト拒否を避け、ASC5がその3件のID/状態/buildを再検証して提出する。
提出時は掲載/画像を再変更しない。準備タグは提出を実行しない。

Codemagicの既存 `App Store Key` 連携と `kakomon_ios` グループを利用する。
ClaudeはAPIキー・Codemagicトークン・審査コードを取得・入力せず、Gitタグのpushで起動できる。
通常ブランチpushは従来のTestFlightビルドだけ。ASC workflowは `tag` イベントだけを監視する。
タグpushには既存CodemagicアプリのGit webhookが必要。登録状況・実起動はWindows静的検証の対象外。

## 初回申請のタグ起動

対象版のIPAを通常workflowでアップロードし、ASCで処理済みの**実在するビルド番号**を確認する。
タグには `asc-kakomon-[submit-]vVERSION-bBUILD-rRUN` を使う。
VERSIONは数値2〜3要素、BUILDは先頭0なしの正整数、RUNは英数字で始まる英数字・ハイフン1〜40文字。
タグの版・番号を優先し、latestを自動選択しない。以下の17は例であり実在番号に置き換える。

```powershell
git switch feat/ios-app-v1-20261103
git pull --ff-only origin feat/ios-app-v1-20261103
git tag asc-kakomon-v1.0.0-b17-r20261105-01 HEAD
git push origin refs/tags/asc-kakomon-v1.0.0-b17-r20261105-01
```

`kakomon-asc-metadata` がリポジトリ画像を検証し、掲載情報と画像をアップロードする。審査提出はfalse。
成果物の画像一式、manifest、`result.json` を確認し、画像と提出対象Archiveの機能・表示が一致することを確認する。
同じ版・番号を再実行する場合はRUNを変え、新しいタグを使う。タグを移動・強制pushしない。

提出条件が揃ったときだけ別タグをpushする。

```powershell
git tag asc-kakomon-submit-v1.0.0-b17-r20261105-01 HEAD
git push origin refs/tags/asc-kakomon-submit-v1.0.0-b17-r20261105-01
```

このタグだけ `SUBMIT_FOR_REVIEW=true` を導出する。submitタグは `CM_TRIGGER_SOURCE=webhook` が必須。
通常タグにtrueを指定する操作、タグなし手動/API起動でのtrue、形式違いは停止する。
手動UI/APIの掲載更新は引き続き可能（既存番号・版を指定しfalseのまま）。
`cancel_previous_builds=false` だが、同一アプリの掲載更新と提出を同時に走らせない。
提出後にASCの実状態を確認して成功を記録し、公開方式は手動のまま。

## 旧版の撮影と診断

旧版の匿名撮影は `capture.json` の `legacyScreens` を参照する。

1. 資格選択（IT分野・IPA）
2. 応用情報の資格詳細（`/ap`）
3. 復習メニューの実際の初期状態（`/review`）
4. 学習ダッシュボードの実際の空状態（`/account/dashboard`）
5. 端末内の学習リマインダー（ASC1 §8.2の代替）

ASC4は**無料枠を使わない代替構成を常に使用**する。1日10問のIP単位枠は、Simulatorを
作り直しても回復しない。残数を消費せず安全に確認できる匿名APIはこの撮影実装では使わず、
既に枠切れでも撮影できる上記の画面を選ぶ。`/quiz` だけでなく `/q/*` もネイティブでは
問題取得による枠消費があるため開かない。撮影コードのナビゲーション許可リストでも拒否する。
問題・解説や3問の実績の撮影と誤認させないよう、ファイル名とmanifestの `capture_plan`、
`quota_grants: 0` に構成を明記する。空の復習・履歴は実際の状態であり、履歴は追加しない。
新しいSimulatorを機種ごとに作成し、ログイン・AI質問・追加10問・会員権利の偽装は行わない。
`ASC_SCREENSHOT_REVIEW_CODE` は不要で、撮影・ログインには使わない。
権利・履歴・応答の偽造はしない。05は保存・オフライン権利の証明ではない。
iPhone 16 Pro（1206×2622）と16 Pro Max（1320×2868）を使用する。
原寸PNGをJPEGへ変換し、寸法・枚数・SHA-256を送信前に検証する。画像の引き伸ばしはしない。
Mac/Xcode・該当Simulator・公開Web接続と既存 `MOBILE_RC_IOS_PUBLIC_KEY` は必要。
ASC7はAppium・XCUITest・WebDriverAgent・WebView inspectionを使わず、
`simctl launch` と `simctl io screenshot` で撮影する。fastlane 2.241.2は掲載処理に使用する。
撮影用起動引数・コンパイル条件・準備完了の検知は [capture-simctl.md](capture-simctl.md) を参照。

## 失敗時の診断（ASC7）

標準出力の `[ASC7]` に端末、画面、操作、待機条件を表示する。失敗時は直前の例外と
simctlのstdout/stderrを出力する（秘密値はマスク）。アプリは待機理由を定期出力し、
準備完了ログを受信できない場合は撮影・掲載へ進まず停止する。

Codemagicのartifactsには次を保存する。失敗したステップの後続アップロードは実行されない。

- `mobile/build/asc/diagnostics/capture.log`: 撮影操作・待機・エラー全文
- `.../<device>/<screen>-app.log`: 起動ごとの識別子に一致するアプリの準備状態ログ
- `.../<device>/failure.txt`, `failure.png`: 失敗時点の状態と、端末削除前のスクリーンショット
- `.../<device>/simulator-state.json`: 作成したSimulatorの状態
- `mobile/build/asc/simulator-build.log`: Debugビルドログ

ビルド・アプリログはマスクしてから保存する。環境の秘密変数値、Authorization、Cookie、JWT、
URLのquery/fragment/userinfoを除去する。ビルドログの複数行PEMも除去する。
新規匿名端末だけを使い、認証画面を開かない。DOM本文やページソースは取得しない。
画像は匿名UIの原寸保存で加工しない。診断の取得失敗も標準出力に残し、
`failure.txt` と失敗時のsimctl撮影を試みてから、その回に作った端末だけを削除する。

起動は `bootstatus -b` を最大300秒待ち、ローカル画面の描画後に本番へ移動する。
撮影起動では広告設定を無効にし、ATTを要求しない。通知ボタンは操作せず、許可を要求しない。
WebのCookie・広告同意は拒否、案内はスキップ。未知のダイアログは無条件に同意せず診断付きで停止する。
Simulatorの解像度・枚数・ハッシュの検証は従来通り行う。

## 審査情報・提出の条件

Appleの条件とサーバー側コード発行案は [review-access.md](review-access.md)。
匿名撮影ができることは、会員機能の審査用アクセスが不要になることを意味しない。
デフォルトの `ASC_REVIEW_SOURCE=existing` は、オーナーがASCの対象版に直接登録した情報を再利用する。
Codemagicへ審査コードを登録する必要はない。

- ASCのApp Review Informationに実連絡先4項目、Sign-in required有効、User name `App Review`、
  Passwordに有効な審査用コードをオーナーが一度登録する。コードをClaudeに渡さない。
- オーナーが本番ログイン・追加10問・審査用購入と復元を確認し、審査期間中のコード有効期限を確保する。
- 非秘密の `ASC_REVIEW_INFO_READY=true`、確定 `ASC_COPYRIGHT`、
  `ASC_PREREQUISITES_CONFIRMED=true` を `kakomon_ios` グループまたはYAMLのvarsに設定する。
  Claudeが公開設定をコードで変更する場合も、実確認の証拠に基づき変更する。初期状態では未確認。
- ASC1と [api-followup.md](api-followup.md) のPrivacy公開、契約、IAP初回追加なども完了する。

既存モードでは実連絡先・コードの存在と形式をAPIで確認し、NotesだけPATCHする。
コードをdeliver引数・ログ・artifactへ渡さず、連絡先・Passwordを上書きしない。
API上の存在確認だけで本番ログイン成功とは扱わない。readyは担当者による動作・期限確認を意味する。
通常の掲載タグではready未設定でも動くが、Notes更新はready時のみ。未準備のsubmitタグは送信前に停止する。

ASC2互換の `ASC_REVIEW_SOURCE=environment` は、ready時に秘密変数
`ASC_REVIEW_FIRST_NAME / LAST_NAME / PHONE / EMAIL / CODE` を全て必要とする任意経路。
Claudeは入力しない。新規運用では既存ASC情報の再利用を使う。
`review-notes.ja.txt` は匿名主要機能、審査ログイン、課金、意見による追加10問の手順を説明する。

## Windows検証

```powershell
python -m pip install -r mobile/asc/auth-requirements.txt -r mobile/asc/capture-requirements.txt
python mobile/scripts/asc_validate.py
python -m unittest discover -s mobile/scripts -p "asc*test.py" -v
ruby mobile/scripts/asc_config_test.rb
ruby mobile/scripts/asc_lane_test.rb
bash -n mobile/scripts/asc_capture.sh
ruby -c mobile/scripts/asc_config.rb
ruby -c mobile/fastlane/Fastfile
git diff --check
```

RubyがPATHにない場合は既存portable Rubyの絶対パスを使う。YAML構文と全埋め込みBashも検証する。
Macビルド・実撮影・Codemagic webhook発火・ASC書き込み・審査提出は、Windowsの検証から成功と報告しない。

一次資料: [Codemagicタグ起動](https://docs.codemagic.io/yaml-running-builds/starting-builds-automatically/)、
[CM_TAG / CM_ENV](https://docs.codemagic.io/yaml-basic-configuration/environment-variables/)、
[fastlane deliver](https://docs.fastlane.tools/actions/deliver/)。
