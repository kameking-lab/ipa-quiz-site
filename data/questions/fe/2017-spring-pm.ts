import type { Question } from "@/lib/questions/types";

export const FE_2017_SPRING_PM_QUESTIONS: Question[] = [
  {
    "id": "fe-2017h-pm-q1",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 1,
    "type": "descriptive",
    "category": "セキュリティ",
    "topicTags": [
      "暗号",
      "ファイル共有"
    ],
    "difficulty": 4,
    "question": "ファイルの安全な受渡し",
    "answer": "問1   設問1     エ\n     設問2  ａ  イ\n     設問3  ｂ  ウ\n         ｃ  ア\n         ｄ  オ",
    "modelAnswer": "```text\n問1   設問1     エ\n     設問2  ａ  イ\n     設問3  ｂ  ウ\n         ｃ  ア\n         ｄ  オ\n```",
    "explanation": "**設問1**　添付ファイルと復号鍵を別々のメールにしても同じ通信経路を通るため、両方漏れれば復号されます。従ってエです。圧縮と暗号化の順、ファイル名、共通鍵方式自体の強度が指摘の理由ではありません。\n\n**設問2**　送信者は受信者の公開鍵（aのイ）で暗号化し、受信者は自分の秘密鍵で復号します。相手の秘密鍵を受け取る必要はありません。署名は作成者や改変の有無の検証で使い、受信者だけに読ませる鍵の代わりにはなりません。\n\n**設問3**　機密度が高いQ社・S社にはオンラインストレージを使えません。VPNの12か月費用は100,000＋50,000×12＝700,000円です。Q社5人の暗号メールは30,000×5＝150,000円なのでbはウです。S社25人の暗号メールは750,000円でVPNの方が安く、cはア、dは700,000円のオです。月額だけや単価だけの比較では12か月の合計になりません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p05.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p06.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p07.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p08.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問1 ファイルの安全な受渡し（公式問題PDF 5ページ）",
      "2017年度春期 基本情報技術者 午後 問1 ファイルの安全な受渡し（公式問題PDF 6ページ）",
      "2017年度春期 基本情報技術者 午後 問1 ファイルの安全な受渡し（公式問題PDF 7ページ）",
      "2017年度春期 基本情報技術者 午後 問1 ファイルの安全な受渡し（公式問題PDF 8ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q1-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問1の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=5",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q2",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 2,
    "type": "descriptive",
    "category": "ハードウェア",
    "topicTags": [
      "A/D変換",
      "割込み"
    ],
    "difficulty": 4,
    "question": "温度モニタ",
    "answer": "問2   設問1  ａ  イ\n         ｂ  エ\n         ｃ  イ\n     設問2  ｄ  イ\n         ｅ  エ",
    "modelAnswer": "```text\n問2   設問1  ａ  イ\n         ｂ  エ\n         ｃ  イ\n     設問2  ｄ  イ\n         ｅ  エ\n```",
    "explanation": "**設問1**　図2の点灯ビットを7から0へ並べると10111110で、16進表記はBE（aのイ）です。表示「6」は基準温度50℃のレベルで、A/Dの出力は表示値より1小さい101（bのエ）です。40と50の中間45℃では高い側の50℃、50と60の中間55℃では60℃を選ぶので、50℃に丸められる範囲は45℃以上55℃未満（cのイ）です。40〜50℃や50〜60℃では丸めの境界が異なります。\n\n**設問2**　ポート2を読んだ結果が0の間は変換中なのでdはGR＝0（イ）です。1などの非0が返れば変換結果をポート3から読みます。形状データを得た後はLEDのポート1へ書き込む必要があり、eはOUTPUT 1（エ）です。INPUTは読取りで、OUTPUT 2は変換開始用です。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p09.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p10.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p11.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p12.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問2 温度モニタ（公式問題PDF 9ページ）",
      "2017年度春期 基本情報技術者 午後 問2 温度モニタ（公式問題PDF 10ページ）",
      "2017年度春期 基本情報技術者 午後 問2 温度モニタ（公式問題PDF 11ページ）",
      "2017年度春期 基本情報技術者 午後 問2 温度モニタ（公式問題PDF 12ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q2-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問2の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=9",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q3",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 3,
    "type": "descriptive",
    "category": "データベース",
    "topicTags": [
      "関係データベース",
      "制約"
    ],
    "difficulty": 4,
    "question": "住民からの問合せに回答するためのデータベース",
    "answer": "問3   設問1     ア\n     設問2  ａ  エ\n         ｂ  ア\n     設問3  ｃ  ア\n         ｄ  ア",
    "modelAnswer": "```text\n問3   設問1     ア\n     設問2  ａ  エ\n         ｂ  ア\n     設問3  ｃ  ア\n         ｄ  ア\n```",
    "explanation": "**設問1**　従来は区分IDと対象物IDの組が主キーなので、同じ組への別の出し方を登録できません。ルールIDで各行を識別するアが必要です。区分か対象物のどちらかが異なる組は、従来の主キーでも区別できます。\n\n**設問2**　問合せ記録からルール表に存在するルールIDを指すため、外部キーによる参照制約（aのエ）を設定します。まだ回答するルールを決めていない問合せではNULLが必要なので、bは非NULL制約を適用できないアです。同じルールを複数の問合せで使うので一意制約や主キーにもできません。\n\n**設問3**　区分IDと対象物IDのUNIQUEを残すと同じ組に複数のルールを登録できないので、削除するcはアです。ルールIDの主キーや対象物への参照制約は役割が別です。登録状態の値を未公開・公開の二つに制限するdはCHECKを使うアです。UNIQUEは重複を制限し、WHEREはこの列制約の書き方ではありません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p13.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p14.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p15.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p16.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問3 住民からの問合せに回答するためのデータベース（公式問題PDF 13ページ）",
      "2017年度春期 基本情報技術者 午後 問3 住民からの問合せに回答するためのデータベース（公式問題PDF 14ページ）",
      "2017年度春期 基本情報技術者 午後 問3 住民からの問合せに回答するためのデータベース（公式問題PDF 15ページ）",
      "2017年度春期 基本情報技術者 午後 問3 住民からの問合せに回答するためのデータベース（公式問題PDF 16ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q3-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問3の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=13",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q4",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 4,
    "type": "descriptive",
    "category": "ネットワーク",
    "topicTags": [
      "無線LAN",
      "伝送効率"
    ],
    "difficulty": 4,
    "question": "無線LANにおけるデータの送信",
    "answer": "問4   設問1  ａ  ウ\n         ｂ  ア\n     設問2  ｃ  ア\n     設問3     イ",
    "modelAnswer": "```text\n問4   設問1  ａ  ウ\n         ｂ  ア\n     設問2  ｃ  ア\n     設問3     イ\n```",
    "explanation": "**設問1**　1回のデータ送信にはW1、データ、W2、ACKの合計101.5＋248＋16＋24＝389.5マイクロ秒が掛かります。データ本体は1,460×8＝11,680ビットなので、11,680÷389.5≒30 Mビット/秒（aのウ）です。フレーム送信時間だけでは待機とACKを落とします。Aだけが送る①ではBの送信終了を待たないので、Aの処理時間は①の方が短く、bはアです。\n\n**設問2**　Bの物理層速度を下げるとBが電波を占有する時間が長くなり、AはBの終了まで長く待ちます。Aの物理層速度は54 Mビット/秒のままでも実データの送信速度は下がるのでcはアです。W1の値やA自身の物理層速度が変わるわけではありません。\n\n**設問3**　ACKの集約とデータフレームのまとめ送りは、ACKやW1待機を減らし、物理速度あたりの有効な送信量を増やします。(I)と(II)のイです。(III)は比率の分母である物理層の速度を上げる施策で、同じ物理速度での利用効率を改善する二つの施策とは異なります。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p17.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p18.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p19.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p20.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問4 無線LANにおけるデータの送信（公式問題PDF 17ページ）",
      "2017年度春期 基本情報技術者 午後 問4 無線LANにおけるデータの送信（公式問題PDF 18ページ）",
      "2017年度春期 基本情報技術者 午後 問4 無線LANにおけるデータの送信（公式問題PDF 19ページ）",
      "2017年度春期 基本情報技術者 午後 問4 無線LANにおけるデータの送信（公式問題PDF 20ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q4-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問4の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=17",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q5",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 5,
    "type": "descriptive",
    "category": "ソフトウェア設計",
    "topicTags": [
      "帳票出力",
      "境界値"
    ],
    "difficulty": 4,
    "question": "購買システムにおける注文書出力処理",
    "answer": "問5   設問1  ａ  イ\n         ｂ  カ\n     設問2  ｃ  ウ\n         ｄ  イ\n     設問3     ウ",
    "modelAnswer": "```text\n問5   設問1  ａ  イ\n         ｂ  カ\n     設問2  ｃ  ウ\n         ｄ  イ\n     設問3     ウ\n```",
    "explanation": "**設問1**　新しいグループやページでは1番目に格納するためaは1（イ）です。1ページは5件までなので、現在の出力位置が5未満の間だけ同じページの次位置に進み、bは5（カ）です。0はデータの先頭添字に合わず、50はページ上限ではありません。\n\n**設問2**　テストデータの内訳はAが3件、Bが2件、Cが1件です。5件目の出力後にページを繰り上げる③を通らないのでcはウです。Bに3件追加すると2＋3＝5件になり③を通るためdはイです。他の案ではどのグループも5件に届きません。\n\n**設問3**　ブラックボックステストでは、入力した注文データと件数に対して出力領域が仕様どおりか確認するウです。分岐の通過はホワイトボックスの観点で、入力の内容だけでは処理の正しさは分かりません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p21.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p22.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p23.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p24.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p25.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p26.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問5 購買システムにおける注文書出力処理（公式問題PDF 21ページ）",
      "2017年度春期 基本情報技術者 午後 問5 購買システムにおける注文書出力処理（公式問題PDF 22ページ）",
      "2017年度春期 基本情報技術者 午後 問5 購買システムにおける注文書出力処理（公式問題PDF 23ページ）",
      "2017年度春期 基本情報技術者 午後 問5 購買システムにおける注文書出力処理（公式問題PDF 24ページ）",
      "2017年度春期 基本情報技術者 午後 問5 購買システムにおける注文書出力処理（公式問題PDF 25ページ）",
      "2017年度春期 基本情報技術者 午後 問5 購買システムにおける注文書出力処理（公式問題PDF 26ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q5-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問5の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=21",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q6",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 6,
    "type": "descriptive",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "工数",
      "要員計画"
    ],
    "difficulty": 4,
    "question": "プロジェクトの要員計画",
    "answer": "問6   設問1  ａ  エ\n         ｂ  ア\n         ｃ  ウ\n         ｄ  ウ\n     設問2  ｅ  ウ\n         ｆ  オ",
    "modelAnswer": "```text\n問6   設問1  ａ  エ\n         ｂ  ア\n         ｃ  ウ\n         ｄ  ウ\n     設問2  ｅ  ウ\n         ｆ  オ\n```",
    "explanation": "**設問1**　一期外部設計は42.0÷3＝14人/月で、A社は80％以上なので14×0.8＝11.2を切り上げて12人（aのエ）です。二期の外部設計は38.1÷3を切り上げた13人で、12人で80％以上を満たします。一期外部設計でB社は14－12＝2人（bのア）です。開発を4か月ずつにすると、2018年7月は一期終了後で、二期がB社だけのプログラム開発中のためA社全員の担当工程がなくなります（cのウ）。二期を3か月に短縮すれば7月は結合テストになるので、一期4・二期3のd（ウ）で解消します。一期5・二期4でも一期の総合テストが7月に残ります。\n\n**設問2**　見直し後のB社総員は3月15＋22＝37人、4月15＋33＝48人、5月2＋33＝35人です。(37＋48＋35)÷3＝40人とするには、4月から3月へ3人（eのウ）、5月へ5人（fのオ）を移します。別の人数では不足分と一致しません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p27.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p28.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p29.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p30.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問6 プロジェクトの要員計画（公式問題PDF 27ページ）",
      "2017年度春期 基本情報技術者 午後 問6 プロジェクトの要員計画（公式問題PDF 28ページ）",
      "2017年度春期 基本情報技術者 午後 問6 プロジェクトの要員計画（公式問題PDF 29ページ）",
      "2017年度春期 基本情報技術者 午後 問6 プロジェクトの要員計画（公式問題PDF 30ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q6-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問6の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=27",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q7",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 7,
    "type": "descriptive",
    "category": "ストラテジ",
    "topicTags": [
      "在庫管理",
      "補充方式"
    ],
    "difficulty": 4,
    "question": "在庫補充方法の変更",
    "answer": "問7   設問1  ａ  ウ\n         ｂ  ア\n         ｃ  ウ\n     設問2  ｄ  カ\n         ｅ  エ\n     設問3  ｆ  イ\n         ｇ  ア\n         ｈ  ケ",
    "modelAnswer": "```text\n問7   設問1  ａ  ウ\n         ｂ  ア\n         ｃ  ウ\n     設問2  ｄ  カ\n         ｅ  エ\n     設問3  ｆ  イ\n         ｇ  ア\n         ｈ  ケ\n```",
    "explanation": "**設問1**　在庫期間が短くなると原材料への支出から販売による現金回収までが短縮します（aのウ）。保管スペースの縮小で保管コストが減り（bのア）、賞味期限切れのリスクも下がります（cのウ）。売掛金の条件や商品種類を変える施策ではなく、在庫を減らすほど欠品が減るとも限りません。\n\n**設問2**　非遠隔地のA群で上の空欄だけYの列は3週なので長期品、次の列の下の空欄は中期品です。dはカです。非遠隔地のB・C群は、長期・中期・短期を順に3・3・2週とし、遠隔地A群の長期は4週なのでeはエです。遠隔地A群と遠隔地B・C群では例外規則が異なります。\n\n**設問3**　非遠隔地のPは2週分なので100＋80－120＝60百箱補充（fのイ）です。Rは中期のB群で3週分とし、旧4週との差は第4週の30百箱（gのア）です。P〜Tの補充後在庫の削減は順に(50＋70)、(100＋120)、30、20、10で、合計120＋220＋30＋20＋10＝400百箱（hのケ）です。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p31.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p32.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p33.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p34.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問7 在庫補充方法の変更（公式問題PDF 31ページ）",
      "2017年度春期 基本情報技術者 午後 問7 在庫補充方法の変更（公式問題PDF 32ページ）",
      "2017年度春期 基本情報技術者 午後 問7 在庫補充方法の変更（公式問題PDF 33ページ）",
      "2017年度春期 基本情報技術者 午後 問7 在庫補充方法の変更（公式問題PDF 34ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q7-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問7の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=31",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q8",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 8,
    "type": "descriptive",
    "category": "アルゴリズム",
    "topicTags": [
      "最短経路",
      "疑似言語"
    ],
    "difficulty": 4,
    "question": "最短経路を求めるプログラム",
    "answer": "問8   設問1  ａ  イ\n         ｂ  オ\n         ｃ  キ\n         ｄ  イ\n     設問2  ｅ  イ\n         ｆ  カ\n         ｇ  ア",
    "modelAnswer": "```text\n問8   設問1  ａ  イ\n         ｂ  オ\n         ｃ  キ\n         ｄ  イ\n     設問2  ｅ  イ\n         ｆ  カ\n         ｇ  ア\n```",
    "explanation": "**設問1**　aは比較先jが未確定かを調べるnot(pFixed[j])（イ）で、既に候補であるiの状態を繰り返し調べるのではありません。次に確定する地点は最小距離を選んだsPointなのでbはオです。経路の復元では、目的地から逆にたどった地点iを出力配列sRoute[j]に記録するcのキと、次のiを直前地点pRoute[i]で求めるdのイを使います。出力位置jと地点番号iを入れ替えると直前地点がずれます。\n\n**設問2**　2回目までの未確定最小は地点3の4なので、3回目に選ぶのは3（eのイ）です。3→5は8なので地点5を4＋8＝12、直前地点3に更新します。まだ6へは届かず距離∞です。従って距離は0,2,8,4,5,12,∞（fのカ）、直前地点は0,0,0,0,1,3,0（gのア）です。地点4や5をこの回に確定する案では、距離4より大きい地点を先に選んでしまいます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p35.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p36.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p37.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p38.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p39.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p40.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p03.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p04.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問8 最短経路を求めるプログラム（公式問題PDF 35ページ）",
      "2017年度春期 基本情報技術者 午後 問8 最短経路を求めるプログラム（公式問題PDF 36ページ）",
      "2017年度春期 基本情報技術者 午後 問8 最短経路を求めるプログラム（公式問題PDF 37ページ）",
      "2017年度春期 基本情報技術者 午後 問8 最短経路を求めるプログラム（公式問題PDF 38ページ）",
      "2017年度春期 基本情報技術者 午後 問8 最短経路を求めるプログラム（公式問題PDF 39ページ）",
      "2017年度春期 基本情報技術者 午後 問8 最短経路を求めるプログラム（公式問題PDF 40ページ）",
      "2017年度春期 基本情報技術者 午後 共通事項（公式問題PDF 3ページ）",
      "2017年度春期 基本情報技術者 午後 共通事項（公式問題PDF 4ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q8-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問8の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=35",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q9",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 9,
    "type": "descriptive",
    "category": "プログラミング",
    "topicTags": [
      "C",
      "ビット演算"
    ],
    "difficulty": 4,
    "question": "Cプログラムによるマークシートの採点",
    "answer": "問9   設問1  ａ  カ\n         ｂ  キ\n         ｃ  エ\n     設問2  ｄ  イ\n         ｅ  イ\n     設問3  ｆ  ア\n         ｇ  イ",
    "modelAnswer": "```text\n問9   設問1  ａ  カ\n         ｂ  キ\n         ｃ  エ\n     設問2  ｄ  イ\n         ｅ  イ\n     設問3  ｆ  ア\n         ｇ  イ\n```",
    "explanation": "**設問1**　複数マークの上限検査は受験者のansE[i]（aのカ）の1の数を、形式が表す指定数type[i]（bのキ）と比べます。正解数は正答ビットと答案ビットのAND（cのエ）で両方が1の位置だけ数えます。ORは誤答も含み、正答側だけ数えても受験者の選択を評価できません。\n\n**設問2**　0101 0000…から1を引くと0100 1111…となり、ANDを取ると0100 0000…（dのイ）です。このように最下位の1だけが消えます。&&に替えると真偽値0か1を返し、ビット数を保存できないのでeはイです。例えば1011は本来3個ですが、変更後は1を経て0となり2回で終了します。\n\n**設問3**　21・22問では同じ奈良のビットをORするので1ビットだけ残り、23問は2個マークしているので加算されません。sumEは0000 1000 0…0（gのイ）です。正誤の共通ビットも1個で、組の得点を記録するのは最後の問だけなのでfは0、0、1のアです。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p41.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p42.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p43.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p44.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p45.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p46.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問9 Cプログラムによるマークシートの採点（公式問題PDF 41ページ）",
      "2017年度春期 基本情報技術者 午後 問9 Cプログラムによるマークシートの採点（公式問題PDF 42ページ）",
      "2017年度春期 基本情報技術者 午後 問9 Cプログラムによるマークシートの採点（公式問題PDF 43ページ）",
      "2017年度春期 基本情報技術者 午後 問9 Cプログラムによるマークシートの採点（公式問題PDF 44ページ）",
      "2017年度春期 基本情報技術者 午後 問9 Cプログラムによるマークシートの採点（公式問題PDF 45ページ）",
      "2017年度春期 基本情報技術者 午後 問9 Cプログラムによるマークシートの採点（公式問題PDF 46ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q9-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問9の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=41",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q10",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 10,
    "type": "descriptive",
    "category": "プログラミング",
    "topicTags": [
      "COBOL",
      "集計処理"
    ],
    "difficulty": 4,
    "question": "COBOLプログラムによる売上集計",
    "answer": "問10  設問1  ａ  ウ\n         ｂ  イ\n         ｃ  エ\n         ｄ  ア\n     設問2  ｅ  エ\n         ｆ  エ\n         ｇ  ア",
    "modelAnswer": "```text\n問10  設問1  ａ  ウ\n         ｂ  イ\n         ｃ  エ\n         ｄ  ア\n     設問2  ｅ  エ\n         ｆ  エ\n         ｇ  ア\n```",
    "explanation": "**設問1**　年月が同じ取引をまとめて読むには日付SRT-DATEで整列するのでaはウです。支店や金額順では月が分散します。年月が変わったときに前月を書き、集計領域を初期化するのでbは不一致のイです。同じ月なら支店コードSRT-BRANCHの枠に取引額SRT-AMOUNTを加えるcのエです。上書きでは以前の売上を失います。dは支店1〜8をCNTで回し、各MST-BRANCH(CNT)を月合計へ加えるアです。\n\n**設問2**　月合計が確定する52行目の後に四半期累計へ加えるのでeはエです。取引ごとの処理や支店集計の途中では月合計が確定していません。表示は四半期末の6、9、12、3月（fのエ）にだけ行い、次の四半期番号へ1ずつ進めるgのアです。開始月や毎月を条件にすると早く累計をリセットしてしまいます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p47.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p48.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p49.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p50.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p51.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問10 COBOLプログラムによる売上集計（公式問題PDF 47ページ）",
      "2017年度春期 基本情報技術者 午後 問10 COBOLプログラムによる売上集計（公式問題PDF 48ページ）",
      "2017年度春期 基本情報技術者 午後 問10 COBOLプログラムによる売上集計（公式問題PDF 49ページ）",
      "2017年度春期 基本情報技術者 午後 問10 COBOLプログラムによる売上集計（公式問題PDF 50ページ）",
      "2017年度春期 基本情報技術者 午後 問10 COBOLプログラムによる売上集計（公式問題PDF 51ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q10-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問10の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=47",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q11",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 11,
    "type": "descriptive",
    "category": "プログラミング",
    "topicTags": [
      "Java",
      "料金計算"
    ],
    "difficulty": 4,
    "question": "Javaプログラムによる電気料金の計算",
    "answer": "問11  設問1  ａ  ア\n         ｂ  エ\n         ｃ  ア\n         ｄ  エ\n     設問2  ｅ  ア\n         ｆ  ウ\n         ｇ  ウ",
    "modelAnswer": "```text\n問11  設問1  ａ  ア\n         ｂ  エ\n         ｃ  ア\n         ｄ  エ\n     設問2  ｅ  ア\n         ｆ  ウ\n         ｇ  ウ\n```",
    "explanation": "**設問1**　TierTableはmapの実装を下位クラスに任せるのでabstract（aのア）です。finalでは継承を禁じます。引数は境界と単価の2個ずつで、i＝0,2,4,…を格納先0,1,2,…に変えるbはi/2（エ）です。上限は次の組の境界pairs[i＋1][0]（cのア）、下限は今の組のpairs[i][0]（dのエ）です。この差に現区間の単価を掛けるので、単価欄[1]を境界の代わりに引いてはいけません。\n\n**設問2**　DiscountPlanはRatePlanの下位クラスなのでeはextends（ア）です。元の計算を呼び出すにはsuper.getPrice（fのウ）を使い、thisや型キャストでは同じオーバーライドへ戻ります。割引は従量のamountや基本料ではなく合計priceで決めます。例えば割引率が0.02なら支払う割合は1－0.02＝0.98です。この計算をするgはウです。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p52.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p53.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p54.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p55.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p56.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p57.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問11 Javaプログラムによる電気料金の計算（公式問題PDF 52ページ）",
      "2017年度春期 基本情報技術者 午後 問11 Javaプログラムによる電気料金の計算（公式問題PDF 53ページ）",
      "2017年度春期 基本情報技術者 午後 問11 Javaプログラムによる電気料金の計算（公式問題PDF 54ページ）",
      "2017年度春期 基本情報技術者 午後 問11 Javaプログラムによる電気料金の計算（公式問題PDF 55ページ）",
      "2017年度春期 基本情報技術者 午後 問11 Javaプログラムによる電気料金の計算（公式問題PDF 56ページ）",
      "2017年度春期 基本情報技術者 午後 問11 Javaプログラムによる電気料金の計算（公式問題PDF 57ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q11-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問11の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=52",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q12",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 12,
    "type": "descriptive",
    "category": "プログラミング",
    "topicTags": [
      "CASL II",
      "桁上がり"
    ],
    "difficulty": 4,
    "question": "アセンブラプログラムによる多倍長整数の加算と乗算",
    "answer": "問12  設問1  ａ  オ\n         ｂ  ウ\n         ｃ  イ\n     設問2  ｄ  エ\n     設問3  ｅ  ア\n         ｆ  オ",
    "modelAnswer": "```text\n問12  設問1  ａ  オ\n         ｂ  ウ\n         ｃ  イ\n     設問2  ｄ  エ\n     設問3  ｅ  ア\n         ｆ  オ\n```",
    "explanation": "**設問1**　16ビット加算があふれたとき、次の語へ繰り上げる値1をGR5に設定するのでaはオです。両方の加算であふれたかを調べ、結果を保存した後、先頭語まで処理したかをGR3とGR1の比較で判断するbはウです。GR2はもう一方のオペランドの先頭です。未処理の語へ移ったら無条件に繰り返すのでcはJUMP LOOP（イ）です。\n\n**設問2**　最下位語では#A684＋#B759＝#15DDDなので桁上がりは1です。2回目の7行目はこの1に次の#2E0Cを加えるためGR0は#2E0D（dのエ）です。相手側の#3F1Dを加えるのは11行目で、問われた時点より後です。\n\n**設問3**　ビット番号0〜15は下位語なので、番号－16が負のときにLOWORDへ分岐するJMI（eのア）です。条件なしや0だけでは16ビット境界を扱えません。部分積の桁を進める処理はTEMP＋TEMPで2倍にするので、第2加数もTEMPのアドレスをLADで指定するfのオです。TEMPの中身をアドレスとして渡すLDではありません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p58.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p59.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p60.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p61.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p62.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p72.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p73.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p74.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p75.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p76.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p77.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 58ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 59ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 60ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 61ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 62ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 72ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 73ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 74ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 75ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 76ページ）",
      "2017年度春期 基本情報技術者 午後 問12 アセンブラプログラムによる多倍長整数の加算と乗算（公式問題PDF 77ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q12-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問12の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=58",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2017h-pm-q13",
    "exam": "fe",
    "year": 2017,
    "season": "spring",
    "session": "pm",
    "qNumber": 13,
    "type": "descriptive",
    "category": "表計算",
    "topicTags": [
      "表計算",
      "マクロ"
    ],
    "difficulty": 4,
    "question": "表計算による発送料金の計算",
    "answer": "問13  設問1  ａ  イ\n     設問2  ｂ  ア\n         ｃ  ウ\n         ｄ  ウ\n     設問3  ｅ  イ\n         ｆ  エ",
    "modelAnswer": "```text\n問13  設問1  ａ  イ\n     設問2  ｂ  ア\n         ｃ  ウ\n         ｄ  ウ\n     設問3  ｅ  イ\n         ｆ  エ\n```",
    "explanation": "**設問1**　地域の列を変えながら都道府県を探すので、C3:C10は列を固定せず、検索する料金計算側は$A4に固定します。一致件数1で1を返すaのイです。0件で1を返す案は逆で、C列を固定すると隣の地域まで同じ範囲を参照します。\n\n**設問2**　上限28,680 gを超えたら×、それ以下ならD列の下限のうち総重量以下で最大の位置を引くbのアです。例えば14,640 gは下限9,586と19,131の間なので区分4です。上限E列や逆向きの近似照合ではこの区分になりません。G4が「－」または都道府県が見つからないときは料金を出さないのでcはウです。表引きの行は重量区分F4、列はC16:N16の1がある位置なのでdはウです。行と列を逆にしたりB列を余分に含めたりすると料金がずれます。\n\n**設問3**　作業重量E10が現在の最良値より大きく、かつ上限E8以下のときだけ候補を更新するeのイです。残重量E9と比べたり、上限を超える組を選んだりしてはいけません。梱包が確定したら、残数量から今回の表示行の数量を引くfのエです。元の出荷数量へ戻すと前の箱で使った分を再び数えます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/p63.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p64.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p65.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p66.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p67.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p68.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p69.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p70.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p71.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p78.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p79.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p80.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p81.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p82.webp",
      "/questions/ipa-official/fe/2017-spring-pm/p83.webp"
    ],
    "imageAltTexts": [
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 63ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 64ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 65ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 66ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 67ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 68ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 69ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 70ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 71ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 78ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 79ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 80ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 81ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 82ページ）",
      "2017年度春期 基本情報技術者 午後 問13 表計算による発送料金の計算（公式問題PDF 83ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/fe/2017-spring-pm/q13-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問13の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_qs.pdf#page=63",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2017年度春期 基本情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  }
];
