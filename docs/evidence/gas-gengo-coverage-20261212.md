# ガス主任技術者・言語聴覚士の公式公開範囲と収録状況

照合対象は `3f2446160` の問題データ。

## 令和8年度ガス主任技術者試験

| 種別 | 法令 | 基礎 | ガス技術 | 公式資料 |
| --- | --- | --- | --- | --- |
| 甲種 | 1〜16 | 1〜15 | 1〜27 | [問題](https://www.jia-page.or.jp/files/user/doc/exam/q_kou_R8.pdf)・[正答](https://www.jia-page.or.jp/files/user/doc/exam/a_kou_R8.pdf) |
| 乙種 | 1〜16 | 1〜15 | 1〜27 | [問題](https://www.jia-page.or.jp/files/user/doc/exam/q_otsu_R8.pdf)・[正答](https://www.jia-page.or.jp/files/user/doc/exam/a_otsu_R8.pdf) |

基礎は15問中10問、ガス技術は27問中20問を選択する。収録範囲には選択しなかった問題も含める。ガス技術の内訳は製造1〜9、供給10〜18、消費19〜27。甲種・乙種の各 `ready.json` に各58問が連番で収録され、116問の正答番号と解答記号は日本ガス機器検査協会の正答表と一致した。

[甲乙共通の論述冊子](https://www.jia-page.or.jp/files/user/doc/exam/q_kouotsu_R8-2.pdf) の法令1問とガス技術3問（製造・供給・消費）は `data/questions/gas/essays.json` に各1回収録済み。上記の公式正答表はマークシートのみを扱う。論述の既存解答例はサイト独自のもの。

## 第26回言語聴覚士国家試験（2024年）午前

厚生労働省の[正解番号表](https://www.mhlw.go.jp/general/sikaku/successlist/2024/siken21/dl/26seitou.pdf#page=1)は問1〜100を掲載している。[合格発表ページ](https://www.mhlw.go.jp/general/sikaku/successlist/2024/siken21/about.html)で問題文と選択肢を確認できるのは[問44](https://www.mhlw.go.jp/general/sikaku/successlist/2024/siken21/dl/26A44.pdf)と[問96](https://www.mhlw.go.jp/general/sikaku/successlist/2024/siken21/dl/26A96.pdf)。いずれも3または4の一方を選べば正解で、`data/questions/gengo-chokakushi/2024-official-notices.json` の設定と一致した。

問1〜43、45〜95、97〜100の計98問は保留。[医療研修推進財団の試験案内](https://www.pmet.or.jp/言語聴覚士国家試験)と[お知らせ](https://www.pmet.or.jp/about-3-3)でも第26回の問題冊子を確認できず、正答番号だけでは問題文と選択肢を復元できない。
