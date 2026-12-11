# unit-42　sm 2021 spring 3問、sm 2019 autumn 29問、sm 2018 autumn 30問、sm 2017 autumn 5問、sm 2016 autumn 30問、eju 2021 round1 55問

入力 [unit-42.jsonl](unit-42.jsonl)　152問（台本候補 0、新規 152、比較 0）
本体と正答のPDFブランチ対応 152/152問。出典は下表。


## Sol 6.2 への依頼

この単位の 152 ID を [共通指示](workflow.md) に沿って処理し、`unit-42/draft.jsonl` に出す。
台本候補は原文を起点とし、原本の指示・条件・枝問・全肢まで照合する。PDF未保存の行は公式の掲載元を確認してから着手する。

## Astra 6.2 への依頼

`unit-42/draft.jsonl` と同じ入力を受け取り、全 152 ID を公式紙面と正答に照合して `unit-42/review.jsonl` に判定を書く。

## 必要な公式資料

| 役割 | 配信の出典URL | PDFブランチのパス | 状態 |
| --- | --- | --- | --- |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d5ru-att/2021r03h_sm_pm1_ans.pdf) | `sm/2021/2021r03h_sm_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d5ru-att/2021r03h_sm_pm1_qs.pdf) | `sm/2021/2021r03h_sm_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sm_am2_ans.pdf) | `sm/2019/2019r01a_sm_am2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sm_am2_qs.pdf) | `sm/2019/2019r01a_sm_am2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sm_pm1_ans.pdf) | `sm/2019/2019r01a_sm_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sm_pm1_qs.pdf) | `sm/2019/2019r01a_sm_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sm_pm2_ans.pdf) | `sm/2019/2019r01a_sm_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sm_pm2_qs.pdf) | `sm/2019/2019r01a_sm_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sm_am2_ans.pdf) | `sm/2018/2018h30a_sm_am2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sm_am2_qs.pdf) | `sm/2018/2018h30a_sm_am2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sm_pm1_ans.pdf) | `sm/2018/2018h30a_sm_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sm_pm1_qs.pdf) | `sm/2018/2018h30a_sm_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sm_pm2_ans.pdf) | `sm/2018/2018h30a_sm_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sm_pm2_qs.pdf) | `sm/2018/2018h30a_sm_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sm_pm1_ans.pdf) | `sm/2017/2017h29a_sm_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sm_pm1_qs.pdf) | `sm/2017/2017h29a_sm_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sm_pm2_ans.pdf) | `sm/2017/2017h29a_sm_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sm_pm2_qs.pdf) | `sm/2017/2017h29a_sm_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sm_am2_ans.pdf) | `sm/2016/2016h28a_sm_am2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sm_am2_qs.pdf) | `sm/2016/2016h28a_sm_am2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sm_pm1_ans.pdf) | `sm/2016/2016h28a_sm_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sm_pm1_qs.pdf) | `sm/2016/2016h28a_sm_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sm_pm2_ans.pdf) | `sm/2016/2016h28a_sm_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sm_pm2_qs.pdf) | `sm/2016/2016h28a_sm_pm2_qs.pdf` | 保存済み |
| 問題 | [出典](https://www.jasso.go.jp/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/01/28/2021_1question_science.pdf) | `eju/2021/2021_1question_science.pdf` | 保存済み |
| 正答 | [出典](https://www.jasso.go.jp/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2024/09/06/2021_1answer_j_3.pdf) | `eju/2021/2021_1answer_j_3.pdf` | 保存済み |
