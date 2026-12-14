# 問題ページの広告配置

公開問題ページ `/q/` のうち、選択肢を表示する選択式・並べ替え式のページに `question_after_choices_v1` の枠を置く。解説直下の「解説のあとに学ぶ」から続けて演習できるよう、広告はその導線と「関連資料」の間に置く。初期 HTML で高さ100pxを確保し、AdSense スクリプトを読み込んだ無料の本番ウェブ利用者が枠に近づくと広告を1回要求する。有料会員、読み込み失敗、在庫なしでも同じ高さを確保する。[AdSense の高さ指定ガイド](https://support.google.com/adsense/answer/9183363?hl=ja)

## 設定の確認結果

| 項目 | リポジトリで確認した内容 |
| --- | --- |
| ウェブの publisher ID | `ca-pub-8751260838396451`。`lib/ads/web-ads.ts` の読み込み URL と `app/layout.tsx` の所有権確認用メタタグで使用。`public/ads.txt` と `public/app-ads.txt` の販売者 ID は `pub-8751260838396451`。 |
| ウェブの読み込み条件 | `kakomon-ai.jp` と `www.kakomon-ai.jp` で、`/api/billing/status` の応答により未ログインまたは無料会員と判定してから `WebAutoAds` が読み込む。AdSense と関連する配信・同意・品質測定ホストの CSP は `next.config.ts` に記載。 |
| ディスプレイ広告ユニット | 旧 `ContentEndAd.tsx` の本文末尾枠 `kakomon-ai-content-end-responsive`（`3773902048`）を既定値として再利用。[当時の実装記録](../reports/revenue-2026-09-09/adsense-content-end.md) |
| ウェブの環境変数 | 別の広告ユニットを使うときだけ、ビルド時に `NEXT_PUBLIC_ADSENSE_QUESTION_AFTER_CHOICES_SLOT` に同じ publisher の10桁の slot ID を指定する。未設定、空欄、不正値の場合は既定値を使う。旧フラグ `NEXT_PUBLIC_ADSENSE_Q_AUTO_ADS_EXCLUDED` の設定は不要。 |
| 旧 iOS WebView 用の設定 | `mobile/config/ads.env.example` に `MOBILE_ADS_ENABLED`、`MOBILE_ADS_WEB_CONSENT_READY`、`MOBILE_ADSENSE_CLIENT`、`MOBILE_ADSENSE_SLOT`、`MOBILE_ADS_CMP_SCRIPT_URL`、任意の `MOBILE_GAD_APPLICATION_ID` が記載されている。現在の iOS ネイティブ広告の AdMob ID は別設定。 |
| 配信の記録 | 2026-09-19 時点の過去問AIは審査「準備中」、ads.txt は「承認済み」。現時点の審査状態と実配信は管理画面で確認する。[審査・CSP 修正記録](adsense-status-20260919.md) |

## `/q/` の自動広告を止める手順

手動ユニットも自動広告と共通の AdSense コードを使う。Google が案内する URL 単位の自動広告停止は、管理画面のページ除外で設定する。除外が反映されるまでは手動枠と上部の自動広告が同時に出る場合がある。[AdSense コードの仕様](https://support.google.com/adsense/answer/9274634?hl=ja)

1. AdSense の［広告］で `kakomon-ai.jp` の編集アイコンを開き、［ページ除外］→［管理］へ進む。登録済みの除外がある場合は［除外設定を追加］を選ぶ。
2. `https://www.kakomon-ai.jp/q` を入力し、［このセクションのすべてのページ］を選んで［追加］する。
3. ［広告設定］に戻って［サイトに適用］を選ぶ。反映に1時間ほどかかることがある。手動枠を本番に反映する前に、無料のモバイル環境で `/q/fp2/2024-may/gakka/q53` を直接開き、年度の問題一覧からも開く。どちらの経路でも問題文の上に自動配置の広告が出ないことを確認する。[AdSense のページ除外手順](https://support.google.com/adsense/answer/9262311?hl=ja)
4. 手動枠の反映後に、直接アクセスと問題一覧からの遷移の両方で上部を再確認し、選択肢と解説の下にある枠の配信を確認する。次の問題へのサイト内遷移でも確認する。除外と手動配信の確認日時、使用した slot ID を記録する。

## 効果の確認

- 変更前は AdSense が位置を自動で決めていた。旧期間の収益は対象 URL の自動配置全体で記録する。問題文の上だけを識別する枠 ID はない。
- AdSense のレポートのタイムゾーンで、除外と配信の切替が始まる前と両方の確認後から、それぞれ14日間を取る。切替日、自動広告と手動枠の併用期間、片方だけが切り替わっていた期間は比較から外す。URL チャネル `www.kakomon-ai.jp/q/` をモバイルで絞り、ページビュー、推定収益、ページ RPM を比較する。[URL チャネル](https://support.google.com/adsense/answer/10075505?hl=ja)
- AdSense の［レポート］→［広告ユニット］で確認後の14日間とモバイル端末を指定する。広告ユニットのフィルタで `kakomon-ai-content-end-responsive`（既定 ID `3773902048`、上書き時はそのユニット）を選び、推定収益を併記する。ユニットを再利用しているため、他の配置で同じユニットを使った期間の集計には、その配置の収益も含まれる。[広告ユニット レポート](https://support.google.com/adsense/answer/9974595?hl=ja)
- PostHog の `question_ad_requested` を `placement=question_after_choices_v1` で集計し、同じ期間の問題ページの回答率と Speed Insights のモバイル CLS（p75）を比較する。`question_page_viewed` の `layout_variant=compact_question_v1` で新レイアウトを確認する。枠の要求数は PostHog、実配信と収益は AdSense のレポートで確認する。
