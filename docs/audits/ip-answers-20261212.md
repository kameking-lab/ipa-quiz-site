# ITパスポート試験の正答照合（2026年12月12日）

対象は `3f2446160` の `data/questions/ip` が公開する `IP_QUESTIONS`。全28回の問1〜100、計2,800問がIPAの解答例と一致した。未照合・修正はともに0問。

各PDFの年度・期を確認し、1ページ目の「問番号」と「正解」を組にして抽出した。各回で問1〜100の重複・欠落がないことを確認し、問番号ごとに正答を比較した。2009年度秋期の問12（ア・ウ）と問60（ウ・エ）は、既存の追加データにある複数正答がいずれも一致した。

「既存補正」は、自動生成された年度別データと正答が異なる問題数。計155問は既存の `applyIpaCorrections` で正答と解説が差し替わる。補正後の正答は全て公式と一致するため、元データは変更していない。

[IPAの掲載案内](https://www.ipa.go.jp/shiken/mondai-kaiotu/index.html)から案内されているCBT公開問題のサイトは、照合時に「不正リクエスト」を返した。2012年度以降は下記の公式URLをInternet Archiveが保存したPDFで照合した。保存時刻はUTC（年月日時分秒）で示す。2020年度のデータ上の区分は秋期。

| 年度・回 | 公式解答例 | 取得元・保存時刻 | 一致 | 既存補正 |
|---|---|---|---:|---:|
| 2009年度春期 | [p.1](https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000009bhl-att/2009h21h_ip_ans.pdf#page=1) | IPA直接 | 100 | 8 |
| 2009年度秋期 | [p.1](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f3yi-att/2009h21a_ip_ans.pdf#page=1) | IPA直接 | 100 | 6 |
| 2010年度春期 | [p.1](https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004n2z-att/2010h22h_ip_ans.pdf#page=1) | IPA直接 | 100 | 7 |
| 2010年度秋期 | [p.1](https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000004d6f-att/2010h22a_ip_ans.pdf#page=1) | IPA直接 | 100 | 7 |
| 2011年度秋期 | [p.1](https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ojp-att/2011h23a_ip_ans.pdf#page=1) | IPA直接 | 100 | 10 |
| 2012年度春期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2012h24h_ip_ans.pdf#page=1) | 20260214054249 | 100 | 0 |
| 2012年度秋期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2012h24a_ip_ans.pdf#page=1) | 20250907113740 | 100 | 7 |
| 2013年度春期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2013h25h_ip_ans.pdf#page=1) | 20260207163339 | 100 | 5 |
| 2013年度秋期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2013h25a_ip_ans.pdf#page=1) | 20240518035934 | 100 | 9 |
| 2014年度春期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2014h26h_ip_ans.pdf#page=1) | 20260208144247 | 100 | 16 |
| 2014年度秋期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2014h26a_ip_ans.pdf#page=1) | 20260212090956 | 100 | 1 |
| 2015年度春期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2015h27h_ip_ans.pdf#page=1) | 20250829162556 | 100 | 2 |
| 2015年度秋期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2015h27a_ip_ans.pdf#page=1) | 20260207112441 | 100 | 3 |
| 2016年度春期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2016h28h_ip_ans.pdf#page=1) | 20260208175852 | 100 | 0 |
| 2016年度秋期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2016h28a_ip_ans.pdf#page=1) | 20260209040149 | 100 | 5 |
| 2017年度春期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2017h29h_ip_ans.pdf#page=1) | 20240913111344 | 100 | 19 |
| 2017年度秋期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2017h29a_ip_ans.pdf#page=1) | 20250824035150 | 100 | 5 |
| 2018年度春期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2018h30h_ip_ans.pdf#page=1) | 20260208143309 | 100 | 4 |
| 2018年度秋期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2018h30a_ip_ans.pdf#page=1) | 20250823212858 | 100 | 11 |
| 2019年度春期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2019h31h_ip_ans.pdf#page=1) | 20250901052110 | 100 | 5 |
| 2019年度秋期 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2019r01a_ip_ans.pdf#page=1) | 20250831193824 | 100 | 4 |
| 2020年度公開問題 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2020r02o_ip_ans.pdf#page=1) | 20260207095914 | 100 | 2 |
| 2021年度公開問題 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2021r03_ip_ans.pdf#page=1) | 20250901131356 | 100 | 0 |
| 2022年度公開問題 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2022r04_ip_ans.pdf#page=1) | 20260310151156 | 100 | 3 |
| 2023年度公開問題 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2023r05_ip_ans.pdf#page=1) | 20260209003012 | 100 | 11 |
| 2024年度公開問題 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2024r06_ip_ans.pdf#page=1) | 20251229222729 | 100 | 5 |
| 2025年度公開問題 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf#page=1) | 20251014031442 | 100 | 0 |
| 2026年度公開問題 | [p.1](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2026r08_ip_ans.pdf#page=1) | 20260512030456 | 100 | 0 |
