# unit-01　ITパスポート 令和8年度

入力 [unit-01.jsonl](unit-01.jsonl)　100問（台本候補 94、新規 0、比較 6）
本体と正答のPDFブランチ対応 100/100問。出典は下表。

最初に起動する。問1など、本文のある比較行も原本の条件まで確認する。問2〜11は照合済みの試行を同封し、問3は表が必要。
## Sol 6.2 への依頼

この単位の 100 ID を [共通指示](workflow.md) に沿って処理し、`unit-01/draft.jsonl` に出す。
台本候補は原文を起点とし、原本の指示・条件・枝問・全肢まで照合する。PDF未保存の行は公式の掲載元を確認してから着手する。

## Astra 6.2 への依頼

`unit-01/draft.jsonl` と同じ入力を受け取り、全 100 ID を公式紙面と正答に照合して `unit-01/review.jsonl` に判定を書く。

## 必要な公式資料

| 役割 | 配信の出典URL | PDFブランチのパス | 状態 |
| --- | --- | --- | --- |
| 正答 | [出典](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2026r08_ip_ans.pdf) | `ip/2026/2026r08_ip_ans.pdf` | 保存済み |
| 問題 | [出典](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2026r08_ip_qs.pdf) | `ip/2026/2026r08_ip_qs.pdf` | 保存済み |
