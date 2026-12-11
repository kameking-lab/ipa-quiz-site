# unit-43　eju 2018 round2 18問、eju 2017 round2 18問、denko2 2020 second 45問、denko2 2018 first 17問、denko2 2018 second 3問、denko2 2017 second 11問、denko2 2016 second 10問、khk-hanbai 2023 annual 40問

入力 [unit-43.jsonl](unit-43.jsonl)　162問（台本候補 0、新規 162、比較 0）
本体と正答のPDFブランチ対応 162/162問。出典は下表。


## Sol 6.2 への依頼

この単位の 162 ID を [共通指示](workflow.md) に沿って処理し、`unit-43/draft.jsonl` に出す。
台本候補は原文を起点とし、原本の指示・条件・枝問・全肢まで照合する。PDF未保存の行は公式の掲載元を確認してから着手する。

## Astra 6.2 への依頼

`unit-43/draft.jsonl` と同じ入力を受け取り、全 162 ID を公式紙面と正答に照合して `unit-43/review.jsonl` に判定を書く。

## 必要な公式資料

| 役割 | 配信の出典URL | PDFブランチのパス | 状態 |
| --- | --- | --- | --- |
| 問題 | [出典](https://web.archive.org/web/20240128223632id_/https://www.khk.or.jp/Portals/0/khk/exam/2023/R5ACJX-W.pdf) | `khk-hanbai/2023/R5ACJX-W.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20240128223636id_/https://www.khk.or.jp/Portals/0/khk/exam/2023/R5ACJY-W.pdf) | `khk-hanbai/2023/R5ACJY-W.pdf` | 保存済み |
| 問題 | [出典](https://www.jasso.go.jp/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/04/19/2017_2question_science.pdf) | `eju/2017/2017_2question_science.pdf` | 保存済み |
| 問題 | [出典](https://www.jasso.go.jp/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/01/24/2018_2question_science.pdf) | `eju/2018/2018_2question_science.pdf` | 保存済み |
| 正答 | [出典](https://www.jasso.go.jp/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2024/04/25/2018_2answer_2_1.pdf) | `eju/2018/2018_2answer_2_1.pdf` | 保存済み |
| 正答 | [出典](https://www.jasso.go.jp/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2025/04/24/2017_2answer.pdf) | `eju/2017/2017_2answer.pdf` | 保存済み |
| 正答 | [出典](https://www.khk.or.jp/Portals/0/khk/exam/2023/R5fy_kaitou.pdf) | `khk-hanbai/2023/R5fy_kaitou.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20161001_co_second_a01.pdf) | `denko2/2016/20161001_co_second_a01.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20161001_co_second_q01.pdf) | `denko2/2016/20161001_co_second_q01.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20170930_co_second_a01.pdf) | `denko2/2017/20170930_co_second_a01.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20170930_co_second_q01.pdf) | `denko2/2017/20170930_co_second_q01.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20180603_co_second_a01.pdf) | `denko2/2018/20180603_co_second_a01.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20180603_co_second_q01.pdf) | `denko2/2018/20180603_co_second_q01.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20181007_co_second_a01.pdf) | `denko2/2018/20181007_co_second_a01.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20181007_co_second_q01.pdf) | `denko2/2018/20181007_co_second_q01.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20201004_co_second_a01.pdf) | `denko2/2020/20201004_co_second_a01.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf) | `denko2/2020/20201004_co_second_a02.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20201004_co_second_q01.pdf) | `denko2/2020/20201004_co_second_q01.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf) | `denko2/2020/20201004_co_second_q02.pdf` | 保存済み |
