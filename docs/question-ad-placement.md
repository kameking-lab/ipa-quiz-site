# 問題ページの広告位置変更の記録と比較方法

| 対象 | 変更前 | 変更後 |
| --- | --- | --- |
| ウェブ版の公開問題 `/q/` | WebAutoAds が会員状態を確認した後、AdSense が位置を決定 | 選択肢・解説を読み終えた後、「解説のあとに学ぶ」の導線を経て関連資料の前に高さ100pxのディスプレイ枠を1つ配置 |
| 広告枠名・位置ラベル | 自動配置。問題文の上だけを識別する枠IDはない | `question_after_choices_v1` |
| 本番反映日 D・広告枠ID | — | 未反映。切替時にレポートのタイムゾーンで日付と枠IDを記入 |

1. 反映前14日分を残せるよう、AdSense の URL チャネルで `www.kakomon-ai.jp/q/` の計測期間を確認する。端末フィルターはモバイルにそろえる。[URL チャネル](https://support.google.com/adsense/answer/10075505?hl=ja)
2. 本番切替には AdSense 側で `/q` 配下を自動広告のページ除外にして、除外の反映を確認する。ビルド時に専用ディスプレイ枠の10桁の公開IDを `NEXT_PUBLIC_ADSENSE_QUESTION_AFTER_CHOICES_SLOT`、除外の確認結果を `NEXT_PUBLIC_ADSENSE_Q_AUTO_ADS_EXCLUDED=true` に指定する。未指定の間は既存の自動配置で配信する。IDだけでは上部の自動広告は止まらない。初期HTMLで100pxを予約し、無料と判定したウェブ利用者が枠に近づくと1回要求する。有料では空き領域を維持し、広告は要求しない。[ページ除外](https://support.google.com/adsense/answer/9262311?hl=ja)・[高さ固定の広告](https://support.google.com/adsense/answer/9183363?hl=ja)
3. Dを除く前後各14日間のページビュー、推定収益、ページRPM（期間の推定収益÷期間のPV×1,000）を記録する。枠別は旧期間の対象URLの自動配置収益を基準に、新期間の新枠の推定収益を併記する。旧値には上部以外の自動広告も含まれる。[配置方法のレポート](https://support.google.com/adsense/answer/9974244?hl=ja)・[広告枠別レポート](https://support.google.com/adsense/answer/9974595?hl=ja)

同期間のモバイルCLS（Speed Insights の `/q/`、p75）と回答率（PostHog の `page_view` のうち同ページ訪問から `question_answered` に進んだ割合）を併記する。新画面は `question_page_viewed` の `layout_variant=compact_question_v1`、新枠への要求は `question_ad_requested` の `placement=question_after_choices_v1` で抽出できる。
