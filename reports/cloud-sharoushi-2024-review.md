**判定：FAIL。** 追加6科目を各10問ずつ照合しました。60問の問題文・全300肢は改行・字幅等を除き公式PDFと一致し、正答も全問一致します。労災問6は**C・Dのどちらか一方で正解**となっており、採点措置どおりです。既存10問を含む全70問、法令基準日 **2024年4月12日**、公式PDFの出典URL・開始ページ・3ファイルのハッシュにも不一致はありません。問題は解説です。([sharosi-siken.or.jp](https://www.sharosi-siken.or.jp/wp-content/uploads/2024/10/%E7%A4%BE%E4%BC%9A%E4%BF%9D%E9%99%BA%E5%8A%B4%E5%8B%99%E5%A3%AB%E8%A9%A6%E9%A8%93%E3%81%AE%E5%90%88%E6%A0%BC%E5%9F%BA%E6%BA%96%E5%8F%8A%E3%81%B3%E6%AD%A3%E7%AD%94%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-1.pdf?utm_source=openai#page=1))

**重大：解説の誤り**
- **労災問4 D**：非災害発生事業場に在籍しているかで分けるとの説明は逆。在籍の有無を問わず、**災害発生事業場の離職日**を基準に直前3か月の賃金を見る。`data/questions/sharoushi/rousai-2024-annual.json:201` ([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=00tc5278&dataType=1&pageNo=1&utm_source=openai))
- **雇用問9 D**：印紙と納付計器の双方を「安定所長を経由しない」としている。印紙の受払報告は直接だが、**納付計器の使用状況は安定所長を経由**する。`data/questions/sharoushi/koyou-2024-annual.json:482` ([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=75124000&dataType=0&pageNo=1))
- **一般常識問6 D**：「事業主が原則として清算人」は逆。確定給付企業年金法89条3項により、**事業主は自ら実施する年金の清算人になれない**。`data/questions/sharoushi/ippan-2024-annual.json:313` ([mhlw.go.jp](https://www.mhlw.go.jp/topics/2004/09/dl/tp0913-2-05-02a.pdf?utm_source=openai#page=126))
- **健保問3・記述オ**：「2年ごとではなく毎事業年度」は後年の改正との混同。出題時は**2年ごとに作成・公表**が正しく、原文の誤りは「厚生労働大臣に届け出る」の部分。`data/questions/sharoushi/kenpo-2024-annual.json:140` ([kyoukaikenpo.or.jp](https://www.kyoukaikenpo.or.jp/file/20240724_sankou1.pdf?utm_source=openai#page=3))
- **厚年問7 D**：滞納処分等を財務大臣に委任する期間要件は「6か月以上」ではなく、**24か月分以上**の保険料滞納。`data/questions/sharoushi/kounen-2024-annual.json:369` ([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=85040000&dataType=0&pageNo=5&utm_source=openai))

**軽微な指摘**
- 厚年問2 Cは元の保険料の1,000円基準に触れる一方、設問が問う**計算後の延滞金が100円未満なら不徴収**という基準を示していません。`data/questions/sharoushi/kounen-2024-annual.json:88` ([laws.e-gov.go.jp](https://laws.e-gov.go.jp/law/329AC0000000115?occasion_date=20260514&utm_source=openai))
- 国年を含む個数・組合せ問題14問では、肢別に同じ理由を繰り返す定型文が目立ちます。また、出典台帳の `lawReferences` は60問すべて空で、問題・正答の原典は追えても、解説の根拠条文や統計原表は追いにくい状態です。コード変更はしていません。

## 再レビュー1
指定9問の正答はすべて公式PDFと一致し、国年問2・7・8の肢別解説にも、理由を示さない定型文は残っていません。2024年4月12日時点の取扱いに照らすと、解説には次の2点が残ります。

- **雇用問9・D**：安定所長を経由する点は正しく修正済みですが、「同徴収官」は不正確です。徴収則55条の報告先は、印紙の受払報告先と常に同じではなく、**納付計器を設置した事業場を管轄する労働局の歳入徴収官**です。`data/questions/sharoushi/koyou-2024-annual.json:482` ([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=75124000&dataType=0&pageNo=1))
- **健保問3・記述イ**：解説では貸付要件が一つ抜けています。妊娠4か月以上を理由に利用する場合、家族出産育児一時金の支給見込みに加え、**医療機関等への一時的な支払いが必要**です。公式問題文にはこの条件があります。`data/questions/sharoushi/kenpo-2024-annual.json:140` ([kyoukaikenpo.or.jp](https://www.kyoukaikenpo.or.jp/benefit/childbirth/002/index.html?utm_source=openai))

## 再レビュー2(最終)
PASS。雇用問9・D、健保問3・イともに解説に誤りはありません。([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=75124000&utm_source=openai))