# unit-51　jlpt 2012 published 13問、denko1 2020 annual 7問、denko1 2018 annual 5問、denko1 2017 annual 8問、denko1 2016 annual 4問、nw 2024 spring 3問、nw 2023 spring 3問、nw 2019 autumn 3問、nw 2018 autumn 5問、nw 2017 autumn 5問、nw 2016 autumn 5問、kogai-17 2025 annual 5問、kogai-17 2024 annual 6問、kogai-17 2023 annual 4問、kogai-17 2022 annual 7問、kounin-physics 2025 first 20問、topik1 2025 annual 5問、topik1 2024 annual 5問、topik1 2023 annual 5問、topik1 2022 annual 5問、zensho-calc 2025 annual 20問、kouku-kanseikan 2025 annual 7問、kouku-kanseikan 2024 annual 11問、zensho-english 2026 round1 17問、jlpt-n3 2012 published 12問、jlpt-n5 2018 published 10問、zensho-financial-statement-analysis 2025 annual 5問、zensho-financial-statement-analysis 2024 annual 5問、zensho-boki 2025 annual 4問

入力 [unit-51.jsonl](unit-51.jsonl)　214問（台本候補 58、新規 156、比較 0）
本体と正答のPDFブランチ対応 194/214問。出典は下表。


## Sol 6.2 への依頼

この単位の 214 ID を [共通指示](workflow.md) に沿って処理し、`unit-51/draft.jsonl` に出す。
台本候補は原文を起点とし、原本の指示・条件・枝問・全肢まで照合する。PDF未保存の行は公式の掲載元を確認してから着手する。

## Astra 6.2 への依頼

`unit-51/draft.jsonl` と同じ入力を受け取り、全 214 ID を公式紙面と正答に照合して `unit-51/review.jsonl` に判定を書く。

## 必要な公式資料

| 役割 | 配信の出典URL | PDFブランチのパス | 状態 |
| --- | --- | --- | --- |
| 正答 | [出典](https://web.archive.org/web/20240724172205id_/https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/answerR04.pdf) | `kogai-17/2022/answerR04.pdf` | 保存済み |
| 正答 | [出典](https://web.archive.org/web/20240724173311id_/https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/answerR05_20231019.pdf) | `kogai-17/2023/answerR05_20231019.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20240724183346id_/https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/R04_17.pdf) | `kogai-17/2022/R04_17.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20240724190442id_/https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/R05_17.pdf) | `kogai-17/2023/R05_17.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20250214035211id_/https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/R06_17.pdf) | `kogai-17/2024/R06_17.pdf` | 保存済み |
| 正答 | [出典](https://web.archive.org/web/20250214050321id_/https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/answerR06.pdf) | `kogai-17/2024/answerR06.pdf` | 保存済み |
| 正答 | [出典](https://web.archive.org/web/20251219092244id_/https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/answerR07.pdf) | `kogai-17/2025/answerR07.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20260111151718id_/https://www.jemai.or.jp/polconman/examination/dd4ht300000005fn-att/R07_17.pdf) | `kogai-17/2025/R07_17.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_pm1_ans.pdf) | `nw/2019/2019r01a_nw_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_pm1_qs.pdf) | `nw/2019/2019r01a_nw_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_pm2_ans.pdf) | `nw/2019/2019r01a_nw_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_pm2_qs.pdf) | `nw/2019/2019r01a_nw_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_pm1_ans.pdf) | `nw/2018/2018h30a_nw_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_pm1_qs.pdf) | `nw/2018/2018h30a_nw_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_pm2_ans.pdf) | `nw/2018/2018h30a_nw_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_pm2_qs.pdf) | `nw/2018/2018h30a_nw_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_pm1_ans.pdf) | `nw/2017/2017h29a_nw_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_pm1_qs.pdf) | `nw/2017/2017h29a_nw_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_pm2_ans.pdf) | `nw/2017/2017h29a_nw_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_pm2_qs.pdf) | `nw/2017/2017h29a_nw_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_nw_pm1_ans.pdf) | `nw/2016/2016h28a_nw_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_nw_pm1_qs.pdf) | `nw/2016/2016h28a_nw_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_nw_pm2_ans.pdf) | `nw/2016/2016h28a_nw_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_nw_pm2_qs.pdf) | `nw/2016/2016h28a_nw_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06h_nw_pm1_ans.pdf) | `nw/2024/2024r06h_nw_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06h_nw_pm1_qs.pdf) | `nw/2024/2024r06h_nw_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05h_nw_pm1_ans.pdf) | `nw/2023/2023r05h_nw_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05h_nw_pm1_qs.pdf) | `nw/2023/2023r05h_nw_pm1_qs.pdf` | 保存済み |
| 問題・正答 | [出典](https://www.jinji.go.jp/content/000007534.pdf) | `kouku-kanseikan/2024/000007534.pdf` | 保存済み |
| 問題・正答 | [出典](https://www.jinji.go.jp/content/000016472.pdf) | `kouku-kanseikan/2025/000016472.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20260414160053id_/https://www.jlpt.jp/samples/sample2012/pdf/N1G.pdf) | `jlpt/2012/N1G.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20250806003226id_/https://www.jlpt.jp/samples/sample2012/pdf/N1R.pdf) | `jlpt/2012/N1R.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20261006140127id_/https://www.jlpt.jp/samples/sample2012/pdf/N1V.pdf) | `jlpt/2012/N1V.pdf` | 保存済み |
| 正答 | [出典](https://web.archive.org/web/20260515173450id_/https://www.jlpt.jp/samples/sample2012/pdf/N1answer.pdf) | `jlpt/2012/N1answer.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20260515173450id_/https://www.jlpt.jp/samples/sample2012/pdf/N3G.pdf) | `jlpt-n3/2012/N3G.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20260414160054id_/https://www.jlpt.jp/samples/sample2012/pdf/N3R.pdf) | `jlpt-n3/2012/N3R.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20260414160054id_/https://www.jlpt.jp/samples/sample2012/pdf/N3V.pdf) | `jlpt-n3/2012/N3V.pdf` | 保存済み |
| 正答 | [出典](https://web.archive.org/web/20251127175554id_/https://www.jlpt.jp/samples/sample2012/pdf/N3answer.pdf) | `jlpt-n3/2012/N3answer.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20261006140127id_/https://www.jlpt.jp/samples/sample2018/pdf/N5G.pdf) | `jlpt-n5/2018/N5G.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20260515173450id_/https://www.jlpt.jp/samples/sample2018/pdf/N5R.pdf) | `jlpt-n5/2018/N5R.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20251201200449id_/https://www.jlpt.jp/samples/sample2018/pdf/N5V.pdf) | `jlpt-n5/2018/N5V.pdf` | 保存済み |
| 正答 | [出典](https://web.archive.org/web/20251205011209id_/https://www.jlpt.jp/samples/sample2018/pdf/N5answer.pdf) | `jlpt-n5/2018/N5answer.pdf` | 保存済み |
| 正答 | [出典](https://www.mext.go.jp/content/20250808-mxt_syogai02-000044185_007.pdf) | `kounin-physics/2025/20250808-mxt_syogai02-000044185_007.pdf` | 保存済み |
| 問題 | [出典](https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_07.pdf) | `kounin-physics/2025/20260326-mxt_syogai02-mext_000044185_07.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20161002_co_first_a01.pdf) | `denko1/2016/20161002_co_first_a01.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20161002_co_first_q01.pdf) | `denko1/2016/20161002_co_first_q01.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20171001_co_first_a01.pdf) | `denko1/2017/20171001_co_first_a01.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20171001_co_first_q01.pdf) | `denko1/2017/20171001_co_first_q01.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20181007_co_first_a02.pdf) | `denko1/2018/20181007_co_first_a02.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20181007_co_first_q02.pdf) | `denko1/2018/20181007_co_first_q02.pdf` | 保存済み |
| 正答 | [出典](https://www.shiken.or.jp/construction/upload/20201004_co_first_a01.pdf) | `denko1/2020/20201004_co_first_a01.pdf` | 保存済み |
| 問題 | [出典](https://www.shiken.or.jp/construction/upload/20201004_co_first_q01.pdf) | `denko1/2020/20201004_co_first_q01.pdf` | 保存済み |
| 問題 | [出典](https://www.topik.go.kr/TWSTDY/TWSTDY0090.do?sGrade=1&sNo=102&sType=r) | — | 未確認 |
| 問題 | [出典](https://www.topik.go.kr/TWSTDY/TWSTDY0090.do?sGrade=1&sNo=83&sType=r) | — | 未確認 |
| 問題 | [出典](https://www.topik.go.kr/TWSTDY/TWSTDY0090.do?sGrade=1&sNo=91&sType=r) | — | 未確認 |
| 問題 | [出典](https://www.topik.go.kr/TWSTDY/TWSTDY0090.do?sGrade=1&sNo=96&sType=r) | — | 未確認 |
| 正答 | [出典](https://www.topik.go.kr/asset/exam/exam102/exam_102_1_r.js) | — | 未確認 |
| 正答 | [出典](https://www.topik.go.kr/asset/exam/exam83/exam_83_1_r.js) | — | 未確認 |
| 正答 | [出典](https://www.topik.go.kr/asset/exam/exam91/exam_91_1_r.js) | — | 未確認 |
| 正答 | [出典](https://www.topik.go.kr/asset/exam/exam96/exam_96_1_r.js) | — | 未確認 |
| 正答 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2024/ac_16_bunseki_ans.pdf) | `zensho-financial-statement-analysis/2024/ac_16_bunseki_ans.pdf` | 保存済み |
| 問題 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2024/ac_16_bunseki_exa.pdf) | `zensho-financial-statement-analysis/2024/ac_16_bunseki_exa.pdf` | 保存済み |
| 正答 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2025/ac_17_bunseki_ans.pdf) | `zensho-financial-statement-analysis/2025/ac_17_bunseki_ans.pdf` | 保存済み |
| 問題 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2025/ac_17_bunseki_exa.pdf) | `zensho-financial-statement-analysis/2025/ac_17_bunseki_exa.pdf` | 保存済み |
| 問題 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2025/bk_100_1_acc.pdf) | `zensho-boki/2025/bk_100_1_acc.pdf` | 保存済み |
| 正答 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2025/bk_100_an.pdf) | `zensho-boki/2025/bk_100_an.pdf` | 保存済み |
| 問題 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2025/cal_151_1_cou_d.pdf) | `zensho-calc/2025/cal_151_1_cou_d.pdf` | 保存済み |
| 正答 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2025/cal_151_1to3_ans.pdf) | `zensho-calc/2025/cal_151_1to3_ans.pdf` | 保存済み |
| 正答 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2026/eng_76_1to3_ans.pdf) | `zensho-english/2026/eng_76_1to3_ans.pdf` | 保存済み |
| 問題 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2026/eng_76_2_exa.pdf) | `zensho-english/2026/eng_76_2_exa.pdf` | 保存済み |
| 問題 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2026/eng_76_3_exa.pdf) | `zensho-english/2026/eng_76_3_exa.pdf` | 保存済み |
