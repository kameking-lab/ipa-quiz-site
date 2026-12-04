# unit-50　st 2024 spring 3問、st 2019 autumn 4問、st 2018 autumn 7問、st 2017 autumn 7問、st 2016 autumn 7問、gijutsushi1-tekisei 2022 annual 15問、gijutsushi1-tekisei 2021 annual 15問、jobpass3 2025 late 30問、sc 2024 spring 4問、sc 2023 spring 3問、sc 2021 autumn 2問、sc 2020 autumn 3問、sc 2019 autumn 3問、sc 2019 spring 5問、sc 2018 autumn 2問、sc 2018 spring 1問、sc 2017 autumn 2問、sc 2017 spring 1問、sc 2016 autumn 3問、sc 2016 spring 1問、zensho-info 2026 annual 7問、zensho-info 2025 annual 14問、zensho-info 2025 round1 6問、jlpt 2018 published 12問

入力 [unit-50.jsonl](unit-50.jsonl)　157問（台本候補 47、新規 110、比較 0）
本体と正答のPDFブランチ対応 157/157問。出典は下表。


## Sol 6.2 への依頼

この単位の 157 ID を [共通指示](workflow.md) に沿って処理し、`unit-50/draft.jsonl` に出す。
台本候補は原文を起点とし、原本の指示・条件・枝問・全肢まで照合する。PDF未保存の行は公式の掲載元を確認してから着手する。

## Astra 6.2 への依頼

`unit-50/draft.jsonl` と同じ入力を受け取り、全 157 ID を公式紙面と正答に照合して `unit-50/review.jsonl` に判定を書く。

## 必要な公式資料

| 役割 | 配信の出典URL | PDFブランチのパス | 状態 |
| --- | --- | --- | --- |
| 問題 | [出典](https://bken.sgec.or.jp/img/jobpass-problem/r_07second-3.pdf) | `jobpass3/2025/r_07second-3.pdf` | 保存済み |
| 正答 | [出典](https://bken.sgec.or.jp/img/jobpass-problem/r_07second-ans.pdf) | `jobpass/2025/r_07second-ans.pdf` | 保存済み |
| 正答 | [出典](https://www.engineer.or.jp/c_topics/004/attached/attach_4106_7.pdf) | `gijutsushi1-kikai/2022/attach_4106_7.pdf` | 保存済み |
| 正答 | [出典](https://www.engineer.or.jp/c_topics/004/attached/attach_4106_8.pdf) | `gijutsushi1-kensetsu/2021/attach_4106_8.pdf` | 保存済み |
| 問題 | [出典](https://www.engineer.or.jp/c_topics/008/attached/attach_8183_2.pdf) | `gijutsushi1-tekisei/2021/attach_8183_2.pdf` | 保存済み |
| 問題 | [出典](https://www.engineer.or.jp/c_topics/009/attached/attach_9126_2.pdf) | `gijutsushi1-tekisei/2022/attach_9126_2.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_sc_pm2_ans.pdf) | `sc/2021/2021r03a_sc_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_sc_pm2_qs.pdf) | `sc/2021/2021r03a_sc_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_sc_pm1_ans.pdf) | `sc/2020/2020r02o_sc_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_sc_pm1_qs.pdf) | `sc/2020/2020r02o_sc_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_sc_pm2_ans.pdf) | `sc/2020/2020r02o_sc_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_sc_pm2_qs.pdf) | `sc/2020/2020r02o_sc_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_sc_pm1_ans.pdf) | `sc/2019/2019h31h_sc_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_sc_pm1_qs.pdf) | `sc/2019/2019h31h_sc_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_sc_pm2_ans.pdf) | `sc/2019/2019h31h_sc_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_sc_pm2_qs.pdf) | `sc/2019/2019h31h_sc_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sc_pm1_ans.pdf) | `sc/2019/2019r01a_sc_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sc_pm1_qs.pdf) | `sc/2019/2019r01a_sc_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sc_pm2_ans.pdf) | `sc/2019/2019r01a_sc_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_sc_pm2_qs.pdf) | `sc/2019/2019r01a_sc_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_st_pm1_ans.pdf) | `st/2019/2019r01a_st_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_st_pm1_qs.pdf) | `st/2019/2019r01a_st_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sc_pm1_ans.pdf) | `sc/2018/2018h30a_sc_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sc_pm1_qs.pdf) | `sc/2018/2018h30a_sc_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sc_pm2_ans.pdf) | `sc/2018/2018h30a_sc_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sc_pm2_qs.pdf) | `sc/2018/2018h30a_sc_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_st_pm1_ans.pdf) | `st/2018/2018h30a_st_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_st_pm1_qs.pdf) | `st/2018/2018h30a_st_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_st_pm2_ans.pdf) | `st/2018/2018h30a_st_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_st_pm2_qs.pdf) | `st/2018/2018h30a_st_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_sc_pm1_ans.pdf) | `sc/2018/2018h30h_sc_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_sc_pm1_qs.pdf) | `sc/2018/2018h30h_sc_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sc_pm1_ans.pdf) | `sc/2017/2017h29a_sc_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sc_pm1_qs.pdf) | `sc/2017/2017h29a_sc_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sc_pm2_ans.pdf) | `sc/2017/2017h29a_sc_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_sc_pm2_qs.pdf) | `sc/2017/2017h29a_sc_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_st_pm1_ans.pdf) | `st/2017/2017h29a_st_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_st_pm1_qs.pdf) | `st/2017/2017h29a_st_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_st_pm2_ans.pdf) | `st/2017/2017h29a_st_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_st_pm2_qs.pdf) | `st/2017/2017h29a_st_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_sc_pm1_ans.pdf) | `sc/2017/2017h29h_sc_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_sc_pm1_qs.pdf) | `sc/2017/2017h29h_sc_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sc_pm1_ans.pdf) | `sc/2016/2016h28a_sc_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sc_pm1_qs.pdf) | `sc/2016/2016h28a_sc_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sc_pm2_ans.pdf) | `sc/2016/2016h28a_sc_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_sc_pm2_qs.pdf) | `sc/2016/2016h28a_sc_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_st_pm1_ans.pdf) | `st/2016/2016h28a_st_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_st_pm1_qs.pdf) | `st/2016/2016h28a_st_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_st_pm2_ans.pdf) | `st/2016/2016h28a_st_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_st_pm2_qs.pdf) | `st/2016/2016h28a_st_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_sc_pm2_ans.pdf) | `sc/2016/2016h28h_sc_pm2_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_sc_pm2_qs.pdf) | `sc/2016/2016h28h_sc_pm2_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06h_sc_pm_ans.pdf) | `sc/2024/2024r06h_sc_pm_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06h_sc_pm_qs.pdf) | `sc/2024/2024r06h_sc_pm_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06h_st_pm1_ans.pdf) | `st/2024/2024r06h_st_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06h_st_pm1_qs.pdf) | `st/2024/2024r06h_st_pm1_qs.pdf` | 保存済み |
| 正答 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05h_sc_pm1_ans.pdf) | `sc/2023/2023r05h_sc_pm1_ans.pdf` | 保存済み |
| 問題 | [出典](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05h_sc_pm1_qs.pdf) | `sc/2023/2023r05h_sc_pm1_qs.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20260515173450id_/https://www.jlpt.jp/samples/sample2018/pdf/N3G.pdf) | `jlpt/2018/N3G.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20251207210900id_/https://www.jlpt.jp/samples/sample2018/pdf/N3R.pdf) | `jlpt/2018/N3R.pdf` | 保存済み |
| 問題 | [出典](https://web.archive.org/web/20260414160054id_/https://www.jlpt.jp/samples/sample2018/pdf/N3V.pdf) | `jlpt/2018/N3V.pdf` | 保存済み |
| 正答 | [出典](https://web.archive.org/web/20251209125141id_/https://www.jlpt.jp/samples/sample2018/pdf/N3answer.pdf) | `jlpt/2018/N3answer.pdf` | 保存済み |
| 問題・正答 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2025/info_73_1_pro.pdf) | `zensho-info/2025/info_73_1_pro.pdf` | 保存済み |
| 問題・正答 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2025/info_73_2_bus.pdf) | `zensho-info/2025/info_73_2_bus.pdf` | 保存済み |
| 問題・正答 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2025/info_73_2_pro.pdf) | `zensho-info/2025/info_73_2_pro.pdf` | 保存済み |
| 問題・正答 | [出典](https://zensho.or.jp/puf/download/exam/pastexam/2026/info_75_1_bus.pdf) | `zensho-info/2026/info_75_1_bus.pdf` | 保存済み |
