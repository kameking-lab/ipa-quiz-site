# ES・FP2級・FP3級の公開問題収録状況（P17）

照合対象は `3f2446160`。公式の問題番号と収録番号を科目別に照合し、全200問で欠番・重複がないことを確認した。選択式・正誤式195問の正答は公式資料と一致した。

| 対象 | 科目 | 公式・収録共通の範囲 | 公式資料 |
| --- | --- | --- | --- |
| es-2024a-all-full | 午前Ⅰ | 問1〜30 | [問題][am1q]・[解答][am1a] |
| 同上 | 午前Ⅱ | 問1〜25 | [問題][am2q]・[解答][am2a] |
| 同上 | 午後Ⅰ | 問1〜2 | [問題][pm1q]・[解答例][pm1a] |
| 同上 | 午後Ⅱ | 問1〜3 | [問題][pm2q]・[出題趣旨][pm2a] |
| fp2-2026p-gakka-full | 学科 | 問1〜60 | [2026年5月公表の問題・正答][g2] |
| fp3-2024p-all-full | 学科 | 問1〜60 | [2024年5月公表の問題・正答][g3] |
| 同上 | 実技（資産設計提案業務） | 問1〜20 | [問題][j3q]・[模範解答][j3a] |

ES午後は受験者が選択する前の全大問を数えた。午後Ⅱは論述式で、IPAが公開している出題趣旨と各問の対応を確認した。サイト独自の答案構成例は正答比較の対象外とした。

FP3級は `FP3_QUESTIONS` に学科60問を収録し、実技20問は `lib/fp3/practical.ts` の `getPracticalEdition("202405")` から取得する。

[am1q]: https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_koudo_am1_qs.pdf
[am1a]: https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_koudo_am1_ans.pdf
[am2q]: https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_es_am2_qs.pdf
[am2a]: https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_es_am2_ans.pdf
[pm1q]: https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_es_pm1_qs.pdf
[pm1a]: https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_es_pm1_ans.pdf
[pm2q]: https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_es_pm2_qs.pdf
[pm2a]: https://www.ipa.go.jp/shiken/mondai-kaiotu/m42obm000000afqx-att/2024r06a_es_pm2_ans.pdf
[g2]: https://www.jafp.or.jp/exam/mohan/files/g2_202605_qa.pdf
[g3]: https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf
[j3q]: https://www.jafp.or.jp/exam/mohan/files/j3_202405_q.pdf
[j3a]: https://www.jafp.or.jp/exam/mohan/files/j3_202405_a.pdf
