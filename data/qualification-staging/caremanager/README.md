# 介護支援専門員実務研修受講試験（ケアマネ）・年度別ステージング原稿

第29回（令和8年度、2026-10-11）・第28回（令和7年度、2025-10-12）・第27回（令和6年度、2024-10-13）各60問。全国共通問題で、都道府県が掲載した公式の問題PDFと正答番号表を出典にする。

| 回 | ファイル | 問題 | 正答 |
| --- | --- | --- | --- |
| 第29回 | `2026.json` | 東京都福祉局 r8shikenmondai（PDF・スキャン） | 東京都福祉局 r8seitoubangou-pdf（PDF・スキャン） |
| 第28回 | `2025.json` | 東京都福祉局 r7shikenmondai（PDF・スキャン） | 東京都 正答番号 PNG 2枚（問1〜25／26〜60） |
| 第27回 | `2024.json` | 山梨県 02_r06sikenmondai.pdf（スキャン） | 山梨県 03_r06seitoubangou.pdf |

- 問題PDFはテキスト層のないスキャン画像。ページ画像から転記・照合した。読点は印刷どおり「，」。
- 正答はすべて「2つ選べ」「3つ選べ」の複数選択（`scoring: select-all-required`）。正答数と指定選択数は全180問一致。公式正答表に没問・全員正解の注記なし。
- 第29回の正答表は画像のみ。数字のテンプレート照合による機械抽出と目視転記が60問すべて一致した。第28回・第27回の二重照合記録は `reports/caremanager/build-staging.py` の `INDEPENDENT_KEYS` を参照。
- 全900肢の解説は独自作成。法令・基準・報酬は各回の試験日時点（`lawAsOf`）で説明し、該当する問題に `lawSensitive` を付けた。第28回・第27回の独立レビュー結果は `reports/caremanager/review-r7.json`・`review-r6.json`（HOLD 0、FIX 7件は反映済み）。
- 第29回は全60問の `primarySources` に解説の根拠となる法令・公的資料を記録した。`source-audit.json` の `round29.retrievedAt` は不明のため null とし、`round29.sha256VerifiedAt`（2026-12-04）がローカルの公式PDFのSHA-256照合日で、トップレベルの `retrievedAt` は第27・28回の取得日時を保持する。
- 区分: 介護支援分野（問1〜25）、保健医療福祉サービス分野のうち保健医療サービスの知識等（26〜45）・福祉サービスの知識等（46〜60）。`category` には小区分名を入れた。
- 表示名に都道府県名を付けない。都道府県名は出典表記（`sourceAttribution`）だけに置く。
- 年度別原稿は `data/questions/caremanager/index.ts` の既存アダプターから演習用の `Question` に変換する。

`reports/caremanager/build-staging.py` は第28回・第27回の作成記録。実行すると共有の出典・正答ファイルが当時の2回分に戻るため、第29回を含む現行データの再生成には使わない。
