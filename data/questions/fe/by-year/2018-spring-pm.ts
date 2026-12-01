import type { Question } from "@/lib/questions/types";

export const FE_QUESTIONS_2018_SPRING_PM: Question[] = [
  {
    "id": "fe-2018h-pm-q2",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 2,
    "type": "descriptive",
    "category": "ハードウェア",
    "topicTags": [
      "論理回路"
    ],
    "difficulty": 4,
    "question": "問2　論理回路",
    "answer": "**設問1**\n\n- ａ　エ\n\n**設問2**\n\n- ｂ　オ\n\n- ｃ　ア\n\n**設問3**\n\n- ｄ　オ\n\n- ｅ　ア",
    "explanation": "**設問1**　NANDが両方1の場合を除き、ORが両方0の場合を除きます。二つの出力のANDは片方だけが1のときに1になるので、aはOR（エ）です。aをANDにするとNANDと同時に1にならず、NANDなら両方0でも1、NORなら両方0のときだけ1になります。\n\n**設問2**　入力01・10では和が1、11では和が2進数10です。下位桁Zは片方だけが1で立つXOR（bのオ）、繰上がりCは両方1で立つAND（cのア）です。ORでは11でも下位桁が1になり、NAND・NORは00で1を返すのでどちらの出力にも合いません。\n\n**設問3**　重みが各0.5なら加重和は0、0.5、1です。両方1だけを通す0.8をしきい値にするのでdはオです。0.2なら片方でも1になり、負のしきい値では00も1、1.5では11も0です。NANDには重み各－0.5、しきい値－0.8のアを使います。0と－0.5は通り、11の－1だけが通りません。－0.2では片方だけが1の場合も通りません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q02-p11.webp",
      "/questions/ipa/fe/2018-spring-pm/q02-p12.webp",
      "/questions/ipa/fe/2018-spring-pm/q02-p13.webp"
    ],
    "imageAltTexts": [
      "問2 論理回路（問題冊子 PDF 11ページ）",
      "問2 論理回路（問題冊子 PDF 12ページ）",
      "問2 論理回路（問題冊子 PDF 13ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=11",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q3",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 3,
    "type": "descriptive",
    "category": "データベース",
    "topicTags": [
      "子供会の名簿を管理する関係データベース"
    ],
    "difficulty": 4,
    "question": "問3　子供会の名簿を管理する関係データベース",
    "answer": "**設問1**\n\n- ウ\n\n**設問2**\n\n- ａ　エ\n\n**設問3**\n\n- ｂ　イ\n\n**設問4**\n\n- ｃ　エ",
    "explanation": "**設問1**　児童表で学年6を選び、保護者番号で保護者表と結合し、DISTINCTで兄弟姉妹による氏名・住所の重複を除くウです。NOT INは対象外の保護者を取り、結合条件を欠くと無関係な保護者も含まれます。DISTINCTがない案では複数の児童に対応する同じ保護者が重複します。\n\n**設問2**　参加記録は活動表にあるので、児童番号で児童表と、保護者番号で保護者表と結び、学年1・イベント番号18001をWHEREで絞るエです。イベント表だけでは参加者が分からず、児童氏名による集約も必要ありません。\n\n**設問3**　結合後は参加記録1件につき1行なので、イベント名ごとにCOUNT(*)を行うbのイです。イベント番号を平均・最大・加算しても人数にはなりません。\n\n**設問4**　進級・卒業処理後の児童表を参照し、どの行からも参照されない保護者番号をNOT INで選ぶcのエです。INにすると残すべき保護者を選び、学年7の児童は既に削除済みです。番号自体はNULLではありません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q03-p14.webp",
      "/questions/ipa/fe/2018-spring-pm/q03-p15.webp",
      "/questions/ipa/fe/2018-spring-pm/q03-p16.webp",
      "/questions/ipa/fe/2018-spring-pm/q03-p17.webp"
    ],
    "imageAltTexts": [
      "問3 子供会の名簿を管理する関係データベース（問題冊子 PDF 14ページ）",
      "問3 子供会の名簿を管理する関係データベース（問題冊子 PDF 15ページ）",
      "問3 子供会の名簿を管理する関係データベース（問題冊子 PDF 16ページ）",
      "問3 子供会の名簿を管理する関係データベース（問題冊子 PDF 17ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=14",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q4",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 4,
    "type": "descriptive",
    "category": "ネットワーク",
    "topicTags": [
      "クラウドサービス上でのシステム構築"
    ],
    "difficulty": 4,
    "question": "問4　クラウドサービス上でのシステム構築",
    "answer": "**設問1**\n\n- ａ　イ\n\n- ｂ　イ\n\n- ｃ　ウ\n\n**設問2**\n\n- アウ",
    "explanation": "**設問1**　各VMの1秒当たりの処理件数は計算とネットワークの上限の小さい方です。50％制約ではA＝min(0.5÷0.1, 0.5÷0.07)＝5、B＝min(1÷0.1, 0.75÷0.07)＝10、C・D＝1÷0.07≒14.29です。時間料金をこれで割るとAは2、Bは1.8、Cは約2.38、Dは約4.2なのでB（aのイ）が最も割安です。バック側の負荷は25×4,000＝100,000秒相当、Dは1台で8×0.5×3,600＝14,400秒相当を処理するので、100,000÷14,400を切り上げて7台（bのイ）です。フィルタは、負荷分散装置からHTTPを受けるフロントと複製サーバでそろうので、cはグループ2と6（ウ）です。装置自身は外部からHTTPS、保管サーバはバックサーバからの通信を受けます。\n\n**設問2**　写真閲覧は複製が処理するため、閲覧が増えても保管サーバに直接負荷が掛からず、保管側の障害時も複製済み写真を検索できます。従ってアとウです。負荷分散を挟むので中継台数は減りません。投稿には保管先が必要で、検索画面を作るフロントが全停止しても継続できません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q04-p18.webp",
      "/questions/ipa/fe/2018-spring-pm/q04-p19.webp",
      "/questions/ipa/fe/2018-spring-pm/q04-p20.webp",
      "/questions/ipa/fe/2018-spring-pm/q04-p21.webp",
      "/questions/ipa/fe/2018-spring-pm/q04-p22.webp"
    ],
    "imageAltTexts": [
      "問4 クラウドサービス上でのシステム構築（問題冊子 PDF 18ページ）",
      "問4 クラウドサービス上でのシステム構築（問題冊子 PDF 19ページ）",
      "問4 クラウドサービス上でのシステム構築（問題冊子 PDF 20ページ）",
      "問4 クラウドサービス上でのシステム構築（問題冊子 PDF 21ページ）",
      "問4 クラウドサービス上でのシステム構築（問題冊子 PDF 22ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=18",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q5",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 5,
    "type": "descriptive",
    "category": "ソフトウェア設計",
    "topicTags": [
      "健康管理システムの設計"
    ],
    "difficulty": 4,
    "question": "問5　健康管理システムの設計",
    "answer": "**設問1**\n\n- ａ　キ\n\n- ｂ　ウ\n\n**設問2**\n\n- ｃ　ウ\n\n- ｄ　ア\n\n- ｅ　エ",
    "explanation": "**設問1**　定期健診の抽出結果には職位と在勤地のコードがあるので、コースを決める管理職フラグは職位マスタから、会場は在勤地マスタから取得します。従ってaはキです。片方だけでは必要な項目が欠け、所属マスタはこれらを持ちません。再検査の抽出結果からは従業員コードしか会場の手掛かりがないため、従業員マスタで現在の在勤地を調べ、在勤地マスタで会場に変換します。従ってbはウです。再検査の会場決定に職位は不要です。\n\n**設問2**　従業員マスタと突き合わせるためコードは昇順にし、同じコードでは最新を先にする実施年月の降順を選ぶのでcはウです。区分やコースが違っても、最新の記録1件を残す単位は従業員なのでdはアです。最新記録の判定が空白か、再検査要否が要なら、当年の健診が完了していません。従ってeはエです。片方の条件だけでは漏れ、再検査不要で結果登録済みの人は未受診に含めません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q05-p23.webp",
      "/questions/ipa/fe/2018-spring-pm/q05-p24.webp",
      "/questions/ipa/fe/2018-spring-pm/q05-p25.webp",
      "/questions/ipa/fe/2018-spring-pm/q05-p26.webp",
      "/questions/ipa/fe/2018-spring-pm/q05-p27.webp",
      "/questions/ipa/fe/2018-spring-pm/q05-p28.webp"
    ],
    "imageAltTexts": [
      "問5 健康管理システムの設計（問題冊子 PDF 23ページ）",
      "問5 健康管理システムの設計（問題冊子 PDF 24ページ）",
      "問5 健康管理システムの設計（問題冊子 PDF 25ページ）",
      "問5 健康管理システムの設計（問題冊子 PDF 26ページ）",
      "問5 健康管理システムの設計（問題冊子 PDF 27ページ）",
      "問5 健康管理システムの設計（問題冊子 PDF 28ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=23",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q6",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 6,
    "type": "descriptive",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "EVM（Earned Value Management）手法を用いたプロジェクト管理"
    ],
    "difficulty": 4,
    "question": "問6　EVM（Earned Value Management）手法を用いたプロジェクト管理",
    "answer": "**設問1**\n\n- ａ　ウ\n\n**設問2**\n\n- ク\n\n**設問3**\n\n- ｂ　ア\n\n- ｃ　カ\n\n- ｄ　オ\n\n- ｅ　イ",
    "explanation": "**設問1**　S1の開発規模200 KLOCを内部設計の生産性6.40 KLOC/人月で割ると200÷6.40＝31.25人月なのでaはウです。外部設計なら200÷8.00＝25人月であり、別の工程やS2の規模を使いません。\n\n**設問2**　進捗はEV÷PV、コストはEV÷ACを1と比べます。S1は21.15＜21.88で遅延傾向のため(1)(2)は除外します。S2は26.25＝26.25で計画どおり、26.25＜26.55でコスト超過なので(4)です。共通機能は8.75＝8.75で計画どおり、8.75＞8.10で予算内なので(6)です。(3)(5)は遅延とする点が違います。従ってクです。\n\n**設問3**　結合テスト開始の10か月時点ではほぼ一致していた指標が、11か月時点ではEV＜PVかつEV＜ACです。進捗・コストとも悪化しているのでbはアです。αは出来高と実コストの差CV（cのカ）、βは出来高と計画の差SV（dのオ）の幅です。残作業の計画工数は全体BACから完了作業の計画工数EVを引いて求めます。既に費やしたACを足すのでeはイです。PVは途中時点までの計画、ACは出来高を示さないため残作業の差引きには使いません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q06-p29.webp",
      "/questions/ipa/fe/2018-spring-pm/q06-p30.webp",
      "/questions/ipa/fe/2018-spring-pm/q06-p31.webp",
      "/questions/ipa/fe/2018-spring-pm/q06-p32.webp",
      "/questions/ipa/fe/2018-spring-pm/q06-p33.webp",
      "/questions/ipa/fe/2018-spring-pm/q06-p34.webp"
    ],
    "imageAltTexts": [
      "問6 EVM（Earned Value Management）手法を用いたプロジェクト管理（問題冊子 PDF 29ページ）",
      "問6 EVM（Earned Value Management）手法を用いたプロジェクト管理（問題冊子 PDF 30ページ）",
      "問6 EVM（Earned Value Management）手法を用いたプロジェクト管理（問題冊子 PDF 31ページ）",
      "問6 EVM（Earned Value Management）手法を用いたプロジェクト管理（問題冊子 PDF 32ページ）",
      "問6 EVM（Earned Value Management）手法を用いたプロジェクト管理（問題冊子 PDF 33ページ）",
      "問6 EVM（Earned Value Management）手法を用いたプロジェクト管理（問題冊子 PDF 34ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=29",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q7",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 7,
    "type": "descriptive",
    "category": "経営戦略",
    "topicTags": [
      "収益の検討"
    ],
    "difficulty": 4,
    "question": "問7　収益の検討",
    "answer": "**設問1**\n\n- ａ　エ\n\n- ｂ　イ\n\n- ｃ　エ\n\n- ｄ　イ\n\n- ｅ　イ\n\n**設問2**\n\n- イ\n\n**設問3**\n\n- ｆ　イ\n\n- ｇ　ア",
    "explanation": "**設問1**　売上高は240,000－200,000＝40,000千円増え、利益は26,000－16,000＝10,000千円増えます。限界利益率は10,000÷40,000＝25％、変動費率は100－25＝75％（aのエ）です。固定費は200,000×0.25－16,000＝34,000千円（bのイ）、損益分岐点は34,000÷0.25＝136,000千円（cのエ）です。値下げ後も販売数と費用が変わらないので、減らせる売上は元の利益までです。Xは16,000÷200,000＝8％（dのイ）、Yは26,000÷240,000≒10.83％でXより大きくなるためeはイです。25％は値下げの余裕ではなく限界利益率です。\n\n**設問2**　費用＝固定費＋変動費率×売上高なので、最も傾きが大きい②（イ）がR社です。切片やある売上高での費用の大小だけでは変動費率を比較できません。\n\n**設問3**　変動費率を下げると限界利益率が上がり、同じ固定費を回収する売上高は下がります（fのイ）。単位当たりの変動費を直接減らせるのは原材料の単価引下げ（gのア）です。給与の引上げや販売数の増加はこの比率を直接下げず、販売単価の引下げは分母を小さくします。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q07-p35.webp",
      "/questions/ipa/fe/2018-spring-pm/q07-p36.webp",
      "/questions/ipa/fe/2018-spring-pm/q07-p37.webp"
    ],
    "imageAltTexts": [
      "問7 収益の検討（問題冊子 PDF 35ページ）",
      "問7 収益の検討（問題冊子 PDF 36ページ）",
      "問7 収益の検討（問題冊子 PDF 37ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=35",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q8",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 8,
    "type": "descriptive",
    "category": "データ構造とアルゴリズム",
    "topicTags": [
      "ヒープとヒープソート"
    ],
    "difficulty": 4,
    "question": "問8　ヒープとヒープソート",
    "answer": "**設問1**\n\n- ａ　イ\n\n- ｂ　エ\n\n**設問2**\n\n- ｃ　エ\n\n- ｄ　イ\n\n- ｅ　イ",
    "explanation": "**設問1**　最大ヒープでは親の値が子以上です。挿入した要素kが親を超えたとき（aのイ）、kとparent(k)を交換します（bのエ）。交換後はkの位置も親へ移るので、挿入時の添字を使い続けてはいけません。子との比較や小さい方を上げる条件は最大ヒープに合いません。\n\n**設問2**　最初の交換は根60と末尾20なのでcは20（エ）です。左の子30と右の子45を比較し、右の値が左以上なら右を選ぶdのイです。根との最初の交換相手は45の位置2で、その添字を次のnにするのでeはイです。値を添字にしたり、小さい子30を選んだりすると親子の順序を復元できません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q08-p38.webp",
      "/questions/ipa/fe/2018-spring-pm/q08-p39.webp",
      "/questions/ipa/fe/2018-spring-pm/q08-p40.webp",
      "/questions/ipa/fe/2018-spring-pm/q08-p41.webp",
      "/questions/ipa/fe/2018-spring-pm/q08-p42.webp",
      "/questions/ipa/fe/2018-spring-pm/q08-p43.webp"
    ],
    "imageAltTexts": [
      "問8 ヒープとヒープソート（問題冊子 PDF 38ページ）",
      "問8 ヒープとヒープソート（問題冊子 PDF 39ページ）",
      "問8 ヒープとヒープソート（問題冊子 PDF 40ページ）",
      "問8 ヒープとヒープソート（問題冊子 PDF 41ページ）",
      "問8 ヒープとヒープソート（問題冊子 PDF 42ページ）",
      "問8 ヒープとヒープソート（問題冊子 PDF 43ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=38",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q9",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 9,
    "type": "descriptive",
    "category": "ソフトウェア開発",
    "topicTags": [
      "Cによるレコード集計"
    ],
    "difficulty": 4,
    "question": "問9　Cによるレコード集計",
    "answer": "**設問1**\n\n- ａ　イ\n\n- ｂ　ウ\n\n- ｃ　イ\n\n**設問2**\n\n- ｄ　カ\n\n- ｅ　ア\n\n- ｆ　イ",
    "explanation": "**設問1**　fopenが返すストリームを扱うので、aの型はFILE（イ）です。文字型や整数型はレコード内容などに使います。キーが同じ間は件数と金額だけを更新するbのウで、都度印字する案では集計途中の行が出ます。EOFの後は最後に蓄積したkey、count、valueを1回印字するのでcはイです。inKeyやinValueは入力側の値で、集計結果を表しません。\n\n**設問2**　カでは25×100,000,000＝2,500,000,000が32ビットのlong型の最大値2,147,483,647を超えるのでdです。後の割算が小さい値になるとしても乗算で先にあふれます。アはvalueMaxが0なのでeです。イでは添字が25－25×(－10,000,000)÷10,000,000＝50となり配列外を指すのでfです。ウ・エ・オは除数が正で、乗算と添字も範囲内に収まります。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q09-p44.webp",
      "/questions/ipa/fe/2018-spring-pm/q09-p45.webp",
      "/questions/ipa/fe/2018-spring-pm/q09-p46.webp",
      "/questions/ipa/fe/2018-spring-pm/q09-p47.webp",
      "/questions/ipa/fe/2018-spring-pm/q09-p48.webp",
      "/questions/ipa/fe/2018-spring-pm/q09-p49.webp"
    ],
    "imageAltTexts": [
      "問9 Cによるレコード集計（問題冊子 PDF 44ページ）",
      "問9 Cによるレコード集計（問題冊子 PDF 45ページ）",
      "問9 Cによるレコード集計（問題冊子 PDF 46ページ）",
      "問9 Cによるレコード集計（問題冊子 PDF 47ページ）",
      "問9 Cによるレコード集計（問題冊子 PDF 48ページ）",
      "問9 Cによるレコード集計（問題冊子 PDF 49ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=44",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q10",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 10,
    "type": "descriptive",
    "category": "ソフトウェア開発",
    "topicTags": [
      "COBOLによる注文データと入金データの突合せ"
    ],
    "difficulty": 4,
    "question": "問10　COBOLによる注文データと入金データの突合せ",
    "answer": "**設問1**\n\n- ａ　イ\n\n- ｂ　オ\n\n- ｃ　ア\n\n- ｄ　エ\n\n**設問2**\n\n- ｅ　イ\n\n- ｆ　ウ",
    "explanation": "**設問1**　片方がEOFでも残りのレコードに対し照合結果を出すので、両ファイルがEOFのときだけ終了するaのイです。注文番号が入金側より小さいときは対応する入金がありませんが、支払方法3または4のカード払い・着払いは直ちに出荷できるのでbはオです。同じ番号がそろったときは請求額と入金額の一致で判定するcのアを使います。支払方法の一致や請求額0を検査しても照合結果にはなりません。結果コードのあるレコードを印字ファイルへWRITEするのでdはエです。\n\n**設問2**　銀行振込・コンビニ払いで入金のない注文は53行目までに判別されるため、注文側を次へ送る前の53〜54行間に追加するeのイです。他の位置は既に出荷可能な注文、照合済み注文、対応する注文がない入金を処理します。通算日数の差が7ならまだ7日目で、期限を過ぎるのはW-CNT＞7のときなのでfはウです。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q10-p50.webp",
      "/questions/ipa/fe/2018-spring-pm/q10-p51.webp",
      "/questions/ipa/fe/2018-spring-pm/q10-p52.webp",
      "/questions/ipa/fe/2018-spring-pm/q10-p53.webp",
      "/questions/ipa/fe/2018-spring-pm/q10-p54.webp",
      "/questions/ipa/fe/2018-spring-pm/q10-p55.webp"
    ],
    "imageAltTexts": [
      "問10 COBOLによる注文データと入金データの突合せ（問題冊子 PDF 50ページ）",
      "問10 COBOLによる注文データと入金データの突合せ（問題冊子 PDF 51ページ）",
      "問10 COBOLによる注文データと入金データの突合せ（問題冊子 PDF 52ページ）",
      "問10 COBOLによる注文データと入金データの突合せ（問題冊子 PDF 53ページ）",
      "問10 COBOLによる注文データと入金データの突合せ（問題冊子 PDF 54ページ）",
      "問10 COBOLによる注文データと入金データの突合せ（問題冊子 PDF 55ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=50",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q11",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 11,
    "type": "descriptive",
    "category": "ソフトウェア開発",
    "topicTags": [
      "Javaによるクラスライブラリの作成とテスト"
    ],
    "difficulty": 4,
    "question": "問11　Javaによるクラスライブラリの作成とテスト",
    "answer": "**設問1**\n\n- ａ　ア\n\n- ｂ　カ\n\n- ｃ　ア\n\n- ｄ　イ\n\n**設問2**\n\n- ア\n\n**設問3**\n\n- ア\n\n**設問4**\n\n- イ",
    "explanation": "**設問1**　テストクラスは式の型をライブラリのcom.example.exprから通常のimportで読み込むのでaはアです。static importは静的メンバ用です。Additionには整数値ではなく式オブジェクトを左two、右fiveの順で渡すためbはカです。左の出力は文字列化したadd（cのア）、右は2＋5＝7を返すadd.evaluate()（dのイ）です。\n\n**設問2**　protectedとすることで、別パッケージの通常の呼出し元には公開せず、別パッケージの下位クラスでも拡張に使えます。問が比べる別パッケージでの利用ではアです。protectedには同じパッケージからのアクセスも認められ、オーバーライドを禁止する指定ではありません。\n\n**設問3**　printlnに評価値ではなく式オブジェクトを渡すのでtoStringが働きます。外側も左右の部分式も括弧付きで文字列になり、アの「((2+5) - (2 - 5))」です。式は評価すれば7－(－3)＝10ですが、その数値はここでは印字しません。\n\n**設問4**　同じ値を持つ二つのConstantを値で比べたいので、対象はイのequalsです。実装がObjectのequalsのままではインスタンスの同一性を調べるのでfalseになります。==で参照を比べても別インスタンスです。evaluate()の戻り値はintで、数値の==ならtrue、intへのequals呼出しはできません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q11-p56.webp",
      "/questions/ipa/fe/2018-spring-pm/q11-p57.webp",
      "/questions/ipa/fe/2018-spring-pm/q11-p58.webp",
      "/questions/ipa/fe/2018-spring-pm/q11-p59.webp",
      "/questions/ipa/fe/2018-spring-pm/q11-p60.webp",
      "/questions/ipa/fe/2018-spring-pm/q11-p61.webp",
      "/questions/ipa/fe/2018-spring-pm/q11-p62.webp"
    ],
    "imageAltTexts": [
      "問11 Javaによるクラスライブラリの作成とテスト（問題冊子 PDF 56ページ）",
      "問11 Javaによるクラスライブラリの作成とテスト（問題冊子 PDF 57ページ）",
      "問11 Javaによるクラスライブラリの作成とテスト（問題冊子 PDF 58ページ）",
      "問11 Javaによるクラスライブラリの作成とテスト（問題冊子 PDF 59ページ）",
      "問11 Javaによるクラスライブラリの作成とテスト（問題冊子 PDF 60ページ）",
      "問11 Javaによるクラスライブラリの作成とテスト（問題冊子 PDF 61ページ）",
      "問11 Javaによるクラスライブラリの作成とテスト（問題冊子 PDF 62ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=56",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q12",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 12,
    "type": "descriptive",
    "category": "ソフトウェア開発",
    "topicTags": [
      "アセンブラによる基数変換と整数の乗算"
    ],
    "difficulty": 4,
    "question": "問12　アセンブラによる基数変換と整数の乗算",
    "answer": "**設問1**\n\n- ａ　オ\n\n**設問2**\n\n- ｂ　ウ\n\n- ｃ　イ\n\n- ｄ　エ\n\n**設問3**\n\n- ｅ　オ\n\n- ｆ　オ",
    "explanation": "**設問1**　それまでの値を10倍するため、最初の1ビット左シフトで2倍にし、GR5へコピーした後にGR5だけをさらに2ビット左シフトします。2倍＋8倍＝10倍なのでaはオです。GR4は次の1桁であり、GR4のシフトやGR5の1ビットだけのシフトでは位取りが合いません。\n\n**設問2**　ピリオドでないことを確認した後、空白でもなければ数字なのでJNZ NUM（bのウ）です。数字列処理中でなければGR3は－1で、SETWDは変換せずにJNZ FIN2（cのイ）で復帰します。数字列を1件格納したら表の次要素に進めるため、表の位置GR7を1加算するdのエです。入力側GR6を更新したり表の先頭に戻したりすると、格納先がずれます。\n\n**設問3**　残りの乗数GR5が0なら終了するJZE FIN（eのオ）です。最下位ビットが1のときだけ現在のGR4を足し、次にGR4を左、GR5を右へ1ビット進めます。従ってfはSRL GR5,1（オ）です。左へ動かすと次のビットを調べられず、毎回GR5を加算しても部分積にはなりません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q12-p63.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p64.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p65.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p66.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p67.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p74.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p75.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p76.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p77.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p78.webp",
      "/questions/ipa/fe/2018-spring-pm/q12-p79.webp"
    ],
    "imageAltTexts": [
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 63ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 64ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 65ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 66ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 67ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 74ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 75ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 76ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 77ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 78ページ）",
      "問12 アセンブラによる基数変換と整数の乗算（問題冊子 PDF 79ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=63",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  },
  {
    "id": "fe-2018h-pm-q13",
    "exam": "fe",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 13,
    "type": "descriptive",
    "category": "ソフトウェア開発",
    "topicTags": [
      "表計算による会議室の予約システム"
    ],
    "difficulty": 4,
    "question": "問13　表計算による会議室の予約システム",
    "answer": "**設問1**\n\n- ａ　イ\n\n- ｂ　オ\n\n- ｃ　エ\n\n**設問2**\n\n- ｄ　オ\n\n- ｅ　ウ\n\n- ｆ　ア",
    "explanation": "**設問1**　スクリーン必須かつ設備なし、予約不可、利用人数が定員超過のいずれかなら収容率は0です。この三つをORで判定できるaのイです。設備がある場合や不要の場合を除く案は条件が逆で、すべて同時成立を求めてもいけません。最大値が0なら候補なしなのでbはオです。最小値0でも別の部屋が使える場合があります。正の最大値をE列で照合し、先頭の一致行からA列の会議室番号を返すcのエです。照合一致だけでは番号ではなく位置を返します。\n\n**設問2**　既存予約の開始が希望終了以上、または既存予約の終了が希望開始以下なら重なりません。このORを否定するのでdはオです。両方をANDで求めると重ならない予約まで除外します。該当行のG列の会議室番号をA2:A16で照合し、位置－1だけD2から下へ進めて「否」にするeのウです。予約行番号をそのまま会議室の行位置には使えません。日付順の予約一覧でJを次へ進め、希望日と一致する間だけ反復するfのアです。空欄や時刻だけの判定では翌日の予約も混ざります。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-spring-pm/q13-p68.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p69.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p70.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p71.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p72.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p73.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p80.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p81.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p82.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p83.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p84.webp",
      "/questions/ipa/fe/2018-spring-pm/q13-p85.webp"
    ],
    "imageAltTexts": [
      "問13 表計算による会議室の予約システム（問題冊子 PDF 68ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 69ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 70ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 71ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 72ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 73ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 80ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 81ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 82ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 83ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 84ページ）",
      "問13 表計算による会議室の予約システム（問題冊子 PDF 85ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_qs.pdf#page=68",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_fe_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2018年度春期 午後",
    "license": "IPA-public"
  }
];
