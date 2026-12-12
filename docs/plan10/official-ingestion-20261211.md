# 公式過去問の未収録候補と照合結果

2026年12月11日初回確認、12月12日レビュー対応。`docs/plan9/` と `docs/plan10/` の候補・収録結果、資格拡張台帳、現行の `data/questions/` を比較した。台帳の初期件数は当時の記録として扱った。年度は、教員採用試験を含めて実施年度で記載する。

## 最初に確認した候補

| 試験・年度・区分 | 公式問題・正答 | 再利用の根拠と収録状況 |
| --- | --- | --- |
| 農林水産省 畜産系技術職、2021〜2026年度の専門択一 | [年度別の問題と正答番号表](https://www.maff.go.jp/j/joinus/recruit/2tikusan/zooexam.html) | [農林水産省の利用条件](https://www.maff.go.jp/j/use/link.html)は別の権利表記がない省のコンテンツに公共データ利用規約第1.0版を適用。出典と加工の明記が必要。対応する試験データは着手前に0回。2021年度は[問題](https://www.maff.go.jp/j/joinus/recruit/2tikusan/attach/pdf/zooexam-8.pdf)と[正答](https://www.maff.go.jp/j/joinus/recruit/2tikusan/attach/pdf/zooexam-10.pdf)。 |
| 農林水産省 獣医系技術職、2021〜2026年度の専門択一 | [年度別の問題と正答番号表](https://www.maff.go.jp/j/joinus/recruit/zyui/vetexam.html) | [農林水産省の利用条件](https://www.maff.go.jp/j/use/link.html)。資料ごとに第三者の権利表記を確認する。`juishi` は獣医師国家試験。獣医系技術職採用試験は着手前に0回。2021年度は[問題](https://www.maff.go.jp/j/joinus/recruit/zyui/attach/pdf/vetexam-21.pdf)と[正答](https://www.maff.go.jp/j/joinus/recruit/zyui/attach/pdf/vetexam-24.pdf)。 |
| 人事院 航空管制官、2024〜2026年度の適性Ⅰ・外国語（択一） | [年度別問題冊子](https://www.jinji.go.jp/saiyo/siken/mondairei/mondairei_24.html) | [人事院の利用条件](https://www.jinji.go.jp/shinsei/notice.html)は個別の権利表記と第三者の権利を除いて公共データ利用規約第1.0版を適用。`kouku-kanseikan/additional-papers.json` に2024〜2026年度の両区分が収録済みのため候補から除外。 |
| 管理業務主任者、2007〜2020年度 | [年度別の問題・正解](https://www.kanrikyo.or.jp/kanri/mondaiseikai/) | [マンション管理業協会の使用条件](https://www.kanrikyo.or.jp/kanri/pdf/kakomonshiyou.pdf)と[一次資料証拠](../evidence/QUALIFICATION_SOURCE_EVIDENCE.md)に、教育目的の利用は許諾不要と記録。2021〜2025年度は現行データあり。2026年度の正答は[公式案内](https://www.kanrikyo.or.jp/kanri/shiken_r08/shiken_detail_20260605.html)で2027年1月15日公表予定。 |
| 日本FP協会 FP1級実技（資産設計提案業務）、2024・2025・2026年9月 | [試験問題・模範解答](https://www.jafp.or.jp/exam/mohan/) | [日本FP協会の利用条件](https://www.jafp.or.jp/exam/mohan/files/exam_riyou.pdf)に1級実技も明記。出典と加工の明記で申請不要。現行 `fp1` に同協会の2022・2023年分はある。金財の同年月の応用試験や面接実技とは別資料で、記述・計算の解答単位と資料図表の照合が必要。 |
| 電験三種・第二種電気工事士、現行収録外の過年度・科目 | [第三種の問題・解答](https://www.shiken.or.jp/chief/third/qa/)・[第二種の問題・解答](https://www.shiken.or.jp/construction/second/qa/index.html) | [電気技術者試験センターの条件](https://www.shiken.or.jp/shiken/faq/faq08/000082.html)は教育目的の使用に許諾不要とし、利用状況の連絡を求める。台帳・証跡が確認済みとする連絡範囲と追加候補の対応を要確認。FP2・3級の公表範囲、第二種電気工事士2026年度学科、令和8年度土木1級一次・2級一次（土木）は既存データと重複。 |

### 転載条件または公式資料の確認が残る候補

| 計画 | 未収録の主な区分 | 確認結果 |
| --- | --- | --- |
| C18 | 家庭科各検定の実技・下位級、メンタルヘルスの各回の残り、ビルクリーニング特定技能1号の2019年以外 | 実施回の問題と公式正答の組が確認できた範囲は収録済み。 [C18候補](../plan9/c18-candidates.md) |
| C19・D01〜D03 | 東京・大阪・長野・岐阜・神戸などの教科専門、広島・沖縄・高知・島根・長崎の年度別の未収録分、群馬の2026年度および2022〜2025年度の教科専門 | 公式公開を確認した範囲にも第三者資料の省略がある。群馬県のサイトは転載時の承認を求めている。沖縄県教育委員会のサイトには無断転用の制限がある。その他も新規の対象冊子に適用できる許諾記録が必要。 [群馬県の利用条件](https://www.pref.gunma.jp/page/15257.html)・[沖縄県教育委員会の使用条件](https://www.pref.okinawa.jp/kyoiku/edu/1008451/1009453.html)・[C19](../plan9/c19-candidates.md)・[D01](d01-candidates.md)・[D02](d02-candidates.md)・[D03](d03-candidates.md) |
| C19 | 裁判所事務官・高卒者区分、2025・2026年度 | 公式問題・正答の公表先あり。別年度の冊子で転載禁止表記を確認。新規対象に適用できる権利者の確認記録が必要。 [公式一覧](https://www.courts.go.jp/saiyo/sikenjoho/siken/siken_mondai/index.html)・[転載禁止表示の例](https://www.courts.go.jp/saiyo/vc-files/saiyo/2022/01-XYC11-kiso.pdf) |
| C20・C21 | CG-ARTSの未収録検定、TOPIK II、ビジネス・キャリア検定の他区分、中検の他級、仏検の他級、国内旅行業務取扱管理者 | 既存級の掲載実績と追加対象の権利は個別に確認する必要がある。中検の公開冊子には無断転載禁止の表示あり。TOPIKは計画書で試験画面を確認しており、問題・正答のPDFの組は未確認。 [C20](../plan9/c20-candidates.md)・[C21](../plan9/c21-candidates.md)・[中検の表示例](https://www.chuken.gr.jp/tcp/test/113/T113_4J1.pdf) |
| C22 | 下水道技術検定第3種の2022・2024年度、危険物・消防設備士の非公表回 | 公式問題・正答の組が不足。高圧ガス販売主任者の両種の2022〜2026年度は収録済み。 [C22](../plan9/c22-candidates.md) |
| D04 | 人事院のその他の区分、2022〜2026年度の未収録分 | 同一基礎能力冊子の重複、正答表の有無、冊子の権利表記を区分ごとに確認する必要がある。 [D04](d04-candidates.md)・[試験問題例](https://www.jinji.go.jp/saiyo/siken/mondairei/mondairei_top.html) |
| D05 | 調理師、沖縄2025・2026年度、群馬2024〜2026年度、愛媛2022〜2025年度 | 計画書で未収録だった9回はいずれも現行データで収録済み。群馬の一般利用条件は転載時の承認を求め、愛媛の一般利用条件も無断複製・転用を制限するため、今後の追加には個別の根拠が必要。 [D05](d05-candidates.md)・[愛媛県の利用条件](https://www.pref.ehime.jp/page/14959.html) |
| D06〜D08 | 登録販売者の地域別未収録回、准看護師B日程2023年度以前、毒物劇物取扱者の東京2024・2025年度や他地域 | D06の地域別データは現行では中国・四国、北海道・東北、北関東・甲信越、東海・北陸で2022〜2026年度、九州・沖縄で2022〜2025年度まである。残りには公式問題と正答の片方が欠ける場合と、両方あっても新規回に適用できる二次利用根拠が確認できない場合がある。 [D06](d06-candidates.md)・[D07](d07-candidates.md)・[D08](d08-candidates.md) |

## 2026年度 農林水産省 畜産系技術職員採用試験

- 専門試験（多肢選択式）のNo.1〜50について、公式問題PDFのテキストと、独立した公式正答番号表を照合した。問題と選択肢をWeb演習向けに短く整え、元の番号と選択肢順を保った。各問の出典に改題を明記し、全選択肢の根拠を日本語で記載した。 [問題PDF](https://www.maff.go.jp/j/joinus/recruit/2tikusan/attach/pdf/zooexam-26.pdf)・[公式正答PDF](https://www.maff.go.jp/j/joinus/recruit/2tikusan/attach/pdf/zooexam-28.pdf)
- 48問を通常演習に登録した。No.22の公式正答は1。選択肢3と同様に細胞内・周囲の保存液がガラス化すると説明する技術資料があるため、同肢を除外する根拠を確認できるまで `needsReview: true` と `publicAllowed: false` で保持する。元の設問番号は詰めていない。 [技術資料](https://genetics-hokkaido.ne.jp/wp5/content/wp-content/uploads/2021/07/hansyokunote_vol-14-all.pdf#page=2)
- No.5・6の産出額と面積に関する表はテキスト化した。演習を解くために外部の図の読み込みが必要な設問はない。統計・制度に関する解説は出題年次の公表資料に照合した。 [農業産出額](https://www.maff.go.jp/j/wpaper/w_maff/r6/r6_h/trend/part1/chap3/c3_1_00.html)・[飼料作物の作付](https://www.maff.go.jp/j/tokei/kouhyou/sakumotu/sakkyou_kome/pdf/syukaku_siryou_24.pdf)・[水田作付状況](https://www.maff.go.jp/j/seisan/keikaku/soukatu/attach/pdf/mr-919.pdf#page=40)・[家畜改良増殖目標](https://www.maff.go.jp/j/chikusan/kikaku/tikusan_sogo/rakuniku_kihon_houshin.html)・[監視伝染病年報](https://www.maff.go.jp/j/syouan/douei/kansi_densen/kansi_densen.html)
- No.36は公式正答2を維持した。オは原問と同じく嫌気条件を保つ重要性を述べる表現に戻した。技術資料でも嫌気条件は乳酸発酵に必要とされ、オを除外する根拠を確認できないため `needsReview: true` と `publicAllowed: false` にした。 [公式問題p.17](https://www.maff.go.jp/j/joinus/recruit/2tikusan/attach/pdf/zooexam-26.pdf#page=17)・[発酵品質の技術資料](https://agriknowledge.affrc.go.jp/RN/2030771224.pdf#page=2)
- No.5の数値を同じ全国推計表の総額9兆4,878億円・畜産3兆7,139億円に統一した。No.19と40は原問の用語、No.41は国内の最終発生年と所有者のと殺義務・予防的殺処分の区別を復元した。 [農業総産出額](https://www.maff.go.jp/j/tokei/sihyo/data/05.html)・[口蹄疫防疫指針](https://www.maff.go.jp/j/syouan/douei/eisei/e_koutei/kaisei_kadenhou/pdf/fmd_guide3.pdf)
- 遅延ローダーと試験一覧の登録を更新した。年度内の配信対象は2025・2026年度とも48問。原本4点の照合箇所とハッシュの取得状況は[一次資料証拠](../evidence/QUALIFICATION_SOURCE_EVIDENCE.md)に記録した。

## 2025年度 農林水産省 畜産系技術職員採用試験

- 専門試験（多肢選択式）50問を同じ手順で照合し、48問を通常演習に登録した。No.28の遺伝病の表はテキストで再現した。 [問題PDF](https://www.maff.go.jp/j/joinus/recruit/2tikusan/attach/pdf/zooexam-23.pdf)・[公式正答PDF](https://www.maff.go.jp/j/joinus/recruit/2tikusan/attach/pdf/zooexam-25.pdf)
- No.5の公式正答は5。鳥類の栓球に核があり、楕円形を取り得るという専門資料があり、選択肢3を除外する根拠が未確認。No.49の公式正答は5。トリアシルグリセロールの構成成分と、分解後に供給される脂肪酸について、原本の「原材料」の記述が曖昧。2問とも `needsReview: true` と `publicAllowed: false` で保存した。 [鳥類の栓球の解説](https://eclinpath.com/exotics/hematology-exotics/)
- 統計・制度は対象年と資料を確認した。 [牛乳乳製品統計](https://www.maff.go.jp/j/tokei/kouhyou/gyunyu_doukou/index.html)・[2024年温室効果ガスインベントリ](https://www.cger.nies.go.jp/publications/report/i171/)・[令和5年の飼料作物と輸入](https://www.maff.go.jp/j/council/seisaku/tikusan/attach/pdf/250317-14.pdf)・[悪臭防止法](https://www.env.go.jp/air/akushu/low-gaiyo.html)・[家畜伝染病予防法](https://laws.e-gov.go.jp/law/326AC1000000166)

## 管理業務主任者・日本FP協会の追加収録

| 試験・年度 | 収録範囲 | 公式原本 |
| --- | --- | --- |
| 管理業務主任者 2019年度 | 問1。公式正答2、法令基準日2019年4月1日。 | [問題p.3・巻末正答p.35](https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r01.pdf) |
| FP1級実技 2024年9月 | 問10。消費者契約法の論述。 | [問題p.11](https://www.jafp.or.jp/exam/mohan/files/j1_202409_q.pdf#page=11)・[模範解答](https://www.jafp.or.jp/exam/mohan/files/j1_202409_a.pdf) |
| FP1級実技 2025年9月 | 問10。個人情報保護法の論述。 | [問題p.9](https://www.jafp.or.jp/exam/mohan/files/j1_202509_q.pdf#page=9)・[模範解答](https://www.jafp.or.jp/exam/mohan/files/j1_202509_a.pdf) |
| FP1級実技 2026年9月 | 問20。特定商取引法の論述。 | [問題p.19](https://www.jafp.or.jp/exam/mohan/files/j1_202609_q.pdf#page=19)・[模範解答](https://www.jafp.or.jp/exam/mohan/files/j1_202609_a.pdf) |

FP1級実技の法令基準日は各年4月1日。設例の資料を参照せずに解ける論述を収録し、日本FP協会の公式解答例と関係機関の資料に照らして学習用解答例を作成した。

## 収録が残る範囲

- 畜産系の2021〜2024年度の4回と、獣医系の2021〜2026年度の6回は、専門択一の問題・正答の組を確認した。両試験の2021年度は問題冊子と正答表それぞれの公式テキストで個別の転載禁止表示は見つからなかった。省の一般規約は第三者の図版等を除くため、全ページの画像・第三者表記の確認、正答照合、全肢解説の作成が残る。記述式等は正答の組を確認できない。 [畜産系](https://www.maff.go.jp/j/joinus/recruit/2tikusan/zooexam.html)・[獣医系](https://www.maff.go.jp/j/joinus/recruit/zyui/vetexam.html)・[農林水産省の利用条件](https://www.maff.go.jp/j/use/link.html)
- 管理業務主任者は候補14回のうち2019年度の残り49問と、2007〜2018・2020年度の13回が未収録。2007〜2018年度の冊子を公式サイトのPDF表示で確認した。2020年度は公式一覧のPDFを開けなかったため、別掲のスキャン冊子の表紙と訂正版の正答表を確認した。訂正版では問18の1・2・3、問44の2・4が、それぞれ単独で正解となる。各回の法令と図表の照合、全肢解説の作成が残る。 [公式一覧](https://www.kanrikyo.or.jp/kanri/mondaiseikai/)・[2020年度問題冊子](https://www.kanrikyo.or.jp/kanri/shiken_r02/pdf/mondai_021.pdf#page=1)・[2020年度訂正版正答p.3](https://www.kanrikyo.or.jp/kanri/shiken_r02/pdf/goukakugaiyou.pdf#page=3)
- FP1級実技は3回とも一部収録。残りは各回19原問、計57原問。設例・図表の確認、欄ごとの正答照合、解答の根拠作成が残る。 [日本FP協会](https://www.jafp.or.jp/exam/mohan/)
- 新規年度・区分に適用される許諾の証跡が見つからない資料は、公開元・年度・区分に対応する根拠の確認が必要。
