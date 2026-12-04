第35回共通科目の全83問を科目順に確認しました。収録82問の `officialAnswer` はすべて `answer-keys.json` と一致し、事例文・表の欠落、選択肢の順序違いは見当たりませんでした。問76を `withheld` に置く判断も妥当です。ファイルは編集していません。

**転記誤り**
- **問5・肢2**：「脳内のドパミン」→「脳内のドーパミン」。公式画像では「ド」の後に長音があります。選択肢だけを直し、解説の医学用語まで変える必要はありません。([sssc.or.jp](https://www.sssc.or.jp/shakai/past_exam/pdf/no35/sp_am_01_35.pdf#page=3))
- **問18・肢3**：「労働，休養，余暇」→「労働，休養，休暇」。原文は「余暇」ではなく「休暇」です。([sssc.or.jp](https://www.sssc.or.jp/shakai/past_exam/pdf/no35/sp_am_03_35.pdf?utm_source=openai#page=2))
- **問61・肢1**：「必要な保護を行い，もって」→「必要な保護を行い，もつて」。指定画像 `sp_am_08_35-p04.png` の引用部分は、大きい「つ」です。

**解説の誤り**
- **問27・肢1**：「価格による市場調整に限らない」では、市場価格による調整もこの肢でいう割当に含まれると読めます。「ここでいう割当は、市場価格に任せず、必要度や優先順位などを基準に、不足する福祉資源を配分すること」と直してください。([researchportal.bath.ac.uk](https://researchportal.bath.ac.uk/en/publications/rationing-social-services-a-study-of-resource-allocation-and-the-/?utm_source=openai))
- **問43・肢3**：市町村が費用を支弁するという説明は正しい一方、都道府県について「その費用の一部を負担する」と断定しています。出題当時の規定に合わせ、「都道府県は、予算の範囲内で市町村に交付金を交付できる」と直してください。法定の負担と任意の交付は別です。([cfa.go.jp](https://www.cfa.go.jp/sites/default/files/node/basic_page/field_ref_resources/59cb59b3-ce0e-4a4f-9369-2c25f96ad376/a1e9e6d3/20230929_policies_kokoseido_outline_12.pdf?utm_source=openai#page=2))
- **問46・肢2**：「実施市町村が策定できる」→「事業を実施する市町村が策定に努める」。任意なのは事業を実施するかどうかで、実施する場合の計画策定は社会福祉法第106条の5第1項の努力義務です。([mhlw.go.jp](https://www.mhlw.go.jp/content/12000000/001338711.pdf#page=9))
- **問79・肢1**：冒頭の「誤り」が、直後の「本人の申立ても可能」と矛盾します。裁判所も申立人に本人を挙げています。`officialAnswer: [2]` と `notes` の区別は維持し、肢1は「本問の正答ではない。本人も申立てはできるが、監督人がいない場合の後見人の請求義務を示した肢2が公式正答」としてください。([courts.go.jp](https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_25_05/index.html))

**採点・出典の注記**
- **問76・`withheld.reason`**：「採点対象から外し」は削除してください。公式の処理は配点からの除外ではなく、**全員に得点**です。「選択肢の記述が不十分で正答が得られないため、全員に得点とされた」で足ります。([mhlw.go.jp](https://www.mhlw.go.jp/content/12004000/000909008.pdf?utm_source=openai#page=1))
- **問8〜14・42〜55・`notes`**：「科目別PDFのない」は不正確です。3科目とも試験センターの科目別PDFを確認できます。「今回の照合資料に科目別PDFが含まれていないため、公式共通冊子のスキャンから転記」とすれば、実際に使った出典を正しく示せます。`pdfFile` と `pdfPage` を変える必要はありません。([sssc.or.jp](https://www.sssc.or.jp/shakai/past_exam/pdf/no35/sp_am_02_35.pdf#page=1))

判定: FAIL