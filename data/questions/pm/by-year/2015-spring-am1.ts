// Source: IPA プロジェクトマネージャ試験 高度試験共通 午前I 2015年度春期
import type { Question } from "@/lib/questions/types";

export const PM_QUESTIONS_2015_SPRING_AM1: Question[] = [
  {
    "id": "pm-2015h-am1-q1",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "ATM(現金自動預払機)が1台ずつ設置してある二つの支店を統合し、統合後の支店にはATMを1台設置する。統合後のATMの平均待ち時間を求める式はどれか。ここで、待ち時間は M/M/1 の待ち行列モデルに従い、平均待ち時間にはサービス時間を含まず、ATMを1台に統合しても十分に処理できるものとする。\n[条件]\n(1) 統合後の平均サービス時間:Ts\n(2) 統合前のATMの利用率: 両支店ともρ\n(3) 統合後の利用者数: 統合前の両支店の利用者数の合計",
    "choices": {
      "ア": "ρ/(1-ρ) × Ts",
      "イ": "ρ/(1-2ρ) × Ts",
      "ウ": "2ρ/(1-ρ) × Ts",
      "エ": "2ρ/(1-2ρ) × Ts"
    },
    "answer": "エ",
    "explanation": "M/M/1のサービス時間を除いた平均待ち時間は、利用率をuとしてuTₛ/(1−u)です。2支店分の利用者を同じ能力のATM1台で扱うので、u＝2ρを代入します。",
    "choiceExplanations": {
      "ア": "統合前の利用率ρを使った式です。到着を一つにまとめたことが反映されていません。",
      "イ": "分母には2ρが入っていますが、分子も統合後の利用率2ρで計算します。",
      "ウ": "分母の1−ρは統合前の空きの割合です。統合後は1−2ρを使います。",
      "エ": "利用率を分子・分母の両方で2ρとした、サービス開始までの待ち時間の式です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q2",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "製品100個を1ロットとして生産する。一つのロットからサンプルを3個抽出して検査し,3個とも良品であればロット全体を合格とする。100個中に10個の不良品を含むロットが合格と判定される確率は幾らか。",
    "choices": {
      "ア": "7/10",
      "イ": "178/245",
      "ウ": "729/1000",
      "エ": "89/110"
    },
    "answer": "イ",
    "explanation": "不良品が10個なので良品は90個です。取り出した製品を戻さずに検査するため、良品を引く確率は90/100、89/99、88/98と変わり、これらの積が178/245です。",
    "choiceExplanations": {
      "ア": "7/10では各抽出後の良品数と全数が同時に減ることを反映できません。",
      "イ": "良品を連続して3個引く条件付き確率を順に掛けた値です。",
      "ウ": "729/1000は毎回の良品率を0.9に固定した値で、抽出した品を戻す計算です。",
      "エ": "途中の89個は残った良品数ですが、2個目の時点で残った全数は99個で、他の2回分の確率も必要です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q3",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "自然数をキーとするデータを、ハッシュ表を用いて管理する。キーxのハッシュ関数h(x)を\nh(x) = x mod n\nとすると、キーaとbが衝突する条件はどれか。ここで、nはハッシュ表の大きさであり,x mod nはxをnで割った余りを表す。",
    "choices": {
      "ア": "a+bがnの倍数",
      "イ": "a-bがnの倍数",
      "ウ": "nがa+bの倍数",
      "エ": "nがa-bの倍数"
    },
    "answer": "イ",
    "explanation": "二つのキーが衝突するのは、nで割った余りが一致するときです。同じ余りを持つ二つの数の差には商の差×nしか残りません。逆に差がnの倍数なら余りは同じです。",
    "choiceExplanations": {
      "ア": "n＝10、a＝3、b＝7では和が10でも、余りは3と7で異なります。",
      "イ": "差がnの倍数であることは、二つの余りが一致するための必要十分条件です。",
      "ウ": "n＝12、a＝1、b＝2では12は和3の倍数ですが、余りは一致しません。",
      "エ": "n＝10、a＝23、b＝3では余りが一致しますが、nは差20の倍数ではありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q4",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "スーパスカラの説明として、適切なものはどれか。",
    "choices": {
      "ア": "処理すべきベクトルの長さがベクトルレジスタよりも長い場合、ベクトルレジスタ長の組に分割して処理を繰り返す方式である。",
      "イ": "パイプラインを更に細分化することによって、高速化を図る方式である。",
      "ウ": "複数のパイプラインを用い、同時に複数の命令を実行可能にすることによって,高速化を図る方式である。",
      "エ": "命令語を長く取り、一つの命令で複数の機能ユニットを同時に制御することによって、高速化を図る方式である。"
    },
    "answer": "ウ",
    "explanation": "スーパスカラは、同時に実行できる複数の命令を別々のパイプラインや実行ユニットへ振り分けて処理するCPUの方式です。",
    "choiceExplanations": {
      "ア": "長いベクトルをレジスタ長ごとに処理する方式で、命令を同時に発行する説明ではありません。",
      "イ": "既存のパイプラインをより細かく分割するスーパーパイプラインの説明です。",
      "ウ": "複数のパイプラインを活用して独立した命令を同時に実行します。",
      "エ": "長い命令語で複数の機能ユニットを指定するVLIWの説明です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q5",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "物理サーバのスケールアウトに関する記述はどれか。",
    "choices": {
      "ア": "サーバに接続されたストレージのディスクを増設して冗長化することによって、サーバ当たりの信頼性を向上させること",
      "イ": "サーバのCPUを高性能なものに交換することによって,サーバ当たりの処理能力を向上させること",
      "ウ": "サーバの台数を増やして負荷分散することによって、サーバ群としての処理能力を向上させること",
      "エ": "サーバのメモリを増設することによって、単位時間当たりの処理能力を向上させること"
    },
    "answer": "ウ",
    "explanation": "スケールアウトは、機器を追加して処理を分担させる拡張です。サーバ1台当たりの性能を上げるスケールアップと区別します。",
    "choiceExplanations": {
      "ア": "ディスクの冗長化は故障への備えで、サーバを追加して処理を分ける施策ではありません。",
      "イ": "各サーバのCPUを強化するスケールアップです。",
      "ウ": "台数を増やして負荷を分散するため、サーバ群の処理能力が上がります。",
      "エ": "既存機のメモリを増やすのはスケールアップです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q6",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "プロセスのスケジューリングに関する記述のうち、ラウンドロビン方式の説明として、適切なものはどれか。",
    "choices": {
      "ア": "各プロセスに優先度が付けられていて、後に到着してもプロセスの優先度が実行中のプロセスよりも高ければ、実行中のものを中断し、到着プロセスを実行する。",
      "イ": "各プロセスに優先度が付けられていて、イベントの発生を契機に、その時点で最高優先度のプロセスを実行する。",
      "ウ": "各プロセスの処理時間に比例して、プロセスのタイムクォンタムを変更する。",
      "エ": "各プロセスを待ち行列の順にタイムクォンタムずつ実行し、終了しないときは待ち行列の最後につなぐ。"
    },
    "answer": "エ",
    "explanation": "ラウンドロビンでは実行可能なプロセスに一定の実行時間を順番に割り当てます。時間を使い切っても終了しなければ、待ち行列の末尾へ移して次の順番を待ちます。",
    "choiceExplanations": {
      "ア": "優先度の高い到着プロセスが実行中のものを中断するプリエンプティブな優先度方式です。",
      "イ": "イベントをきっかけに優先度で次のプロセスを選ぶ方式です。",
      "ウ": "基本のラウンドロビンはプロセスごとの処理時間に応じて割当て時間を変えません。",
      "エ": "一定の時間枠で順に実行し、未完了なら末尾へ戻すため、実行機会が巡回します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q7",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "真理値表に示す3入力多数決回路はどれか。",
    "choices": {
      "ア": "各入力ペアをANDで結合し、三つの結果の論理和を出力する回路",
      "イ": "各入力ペアをXORで結合し、三つの結果の論理和を出力する回路",
      "ウ": "各入力ペアをORで結合し、三つの結果の論理積を反転して出力する回路",
      "エ": "各入力ペアをXORで結合し、三つの結果の論理積を反転して出力する回路"
    },
    "answer": "ア",
    "explanation": "真理値表で出力が1になるのは、入力のうち少なくとも二つが1のときです。AB、BC、CAそれぞれの論理積を取り、そのうち一つでも1なら最終出力を1にします。",
    "choiceExplanations": {
      "ア": "入力の各ペアの論理積を作り、論理和でまとめると、多数決の条件を満たします。",
      "イ": "排他的論理和でペアを評価するため、例えば入力100でも出力が1になります。",
      "ウ": "入力000では各論理和が0で、その論理積を最後に反転するため出力が1になります。",
      "エ": "入力000では各排他的論理和が0になり、最後の反転で出力が1になります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2015h-am1-q7.png"
    ],
    "choiceImageUrls": {
      "ア": "/questions/ipa-20261119/sc-2015h-am1-q7-1.png",
      "イ": "/questions/ipa-20261119/sc-2015h-am1-q7-2.png",
      "ウ": "/questions/ipa-20261119/sc-2015h-am1-q7-3.png",
      "エ": "/questions/ipa-20261119/sc-2015h-am1-q7-4.png"
    },
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q8",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "拡張現実(AR: Augmented Reality)の例として、最も適切なものはどれか。",
    "choices": {
      "ア": "SF映画で都市空間を乗り物が走り回るアニメーションを、3次元空間上に設定した経路に沿って視点を動かして得られる視覚情報を基に作成する。",
      "イ": "アバタの操作によって、インターネット上で現実世界を模した空間を動きまわったり、会話したりする。",
      "ウ": "実際には存在しない衣料品を仮想的に試着したり、過去の建築物を3次元CGで実際の画像上に再現したりする。",
      "エ": "臨場感を高めるために大画面を用いて、振動装置が備わった乗り物に見立てた機器に人間が搭乗し、インタラクティブ性が高いアトラクションを体感できる。"
    },
    "answer": "ウ",
    "explanation": "ARは、現実から得られる映像や見え方に、コンピュータで生成した情報を重ねます。カメラで撮影した場所に過去の建築物を重ねる例が当てはまります。",
    "choiceExplanations": {
      "ア": "CG空間内を移動する映像を制作しており、現実の視界に情報を重ねていません。",
      "イ": "アバタを使って仮想空間に参加する事例です。",
      "ウ": "実際の画像にCGを重ね、現実の見え方に情報を加えています。",
      "エ": "振動や大画面で模擬環境への没入感を高める事例です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q9",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "DBMS に実装すべき原子性 (atomicity)を説明したものはどれか。",
    "choices": {
      "ア": "同一データベースに対する同一処理は、何度実行しても結果は同じである。",
      "イ": "トランザクション完了後にハードウェア障害が発生しても、更新されたデータベースの内容は保証される。",
      "ウ": "トランザクション内の処理は、全てが実行されるか、全てが取り消されるかのいずれかである。",
      "エ": "一つのトランザクションの処理結果は、他のトランザクション処理の影響を受けない。"
    },
    "answer": "ウ",
    "explanation": "原子性は処理を一まとまりとして扱う性質です。例えば振替の引き落とし後に入金が失敗した場合、途中の引き落としだけを残さず、処理全体を取り消します。",
    "choiceExplanations": {
      "ア": "繰り返す操作が同じ結果を返す性質は、一回の取引を途中まで反映しない性質とは別です。",
      "イ": "完了した変更を障害後にも保持するのは永続性です。",
      "ウ": "取引に含まれる変更は全て確定するか、全て取り消されます。",
      "エ": "複数の処理の影響を分けるのは独立性です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q10",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "CSMA/CD方式に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "衝突発生時の再送動作によって、衝突の頻度が増すとスループットが下がる。",
      "イ": "送信要求が発生したステーションは、共通伝送路の搬送波を検出してからデータを送信するので、データ送出後の衝突は発生しない。",
      "ウ": "ハブによって複数のステーションが分岐接続されている構成では、衝突の検出ができないので、この方式は使用できない。",
      "エ": "フレームとしては任意長のビットが直列に送出されるので、フレーム長がオクテットの整数倍である必要はない。"
    },
    "answer": "ア",
    "explanation": "CSMA/CDでは衝突したフレームを中止し、時間を置いて再送します。衝突が増えると送れなかったフレームと再送待ちに時間を使うため、有効なデータの転送量は下がります。",
    "choiceExplanations": {
      "ア": "正常に届かない送信や再送待ちが増え、その分だけスループットが低下します。",
      "イ": "伝送遅延があるので、二つの送信局がいずれも空きと判断して送信し、衝突することがあります。",
      "ウ": "リピータハブで接続された半二重の共有型構成では、同じ衝突ドメインで動作します。",
      "エ": "イーサネットのフレームの長さはオクテット単位で扱います。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q11",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "伝送速度 64k ビット/秒の回線を使ってデータを連続送信したとき、平均して 100 秒に1回の1ビット誤りが発生した。この回線のビット誤り率は幾らか。",
    "choices": {
      "ア": "1.95×10^-8",
      "イ": "1.56×10^-7",
      "ウ": "1.95×10^-5",
      "エ": "1.56×10^-4"
    },
    "answer": "イ",
    "explanation": "100秒間に送信するのは64,000×100＝6,400,000ビットです。この平均1ビットの誤りを総ビット数で割ると1.5625×10⁻⁷になります。",
    "choiceExplanations": {
      "ア": "これは分母をさらに8倍して得る値に近く、回線速度は既にビット単位です。",
      "イ": "総ビット数6,400,000中の1ビットを割合で表した値です。",
      "ウ": "この割合では約5.1万ビットに1ビットの誤りとなり、100秒間の伝送量に合いません。",
      "エ": "この値はkの1,000倍を考えずに64×100で割った値に近くなります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q12",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "パスワードに使用できる文字の種類の数を M、パスワードの文字数をn とするとき,設定できるパスワードの理論的な総数を求める数式はどれか。",
    "choices": {
      "ア": "M^n",
      "イ": "M!/(M-n)!",
      "ウ": "M!/(n!(M-n)!)",
      "エ": "(M+n-1)!/(n!(M-1)!)"
    },
    "answer": "ア",
    "explanation": "どの位置にもM種類の文字を使え、同じ文字を複数回使うこともできます。異なる並びは別なので、各位置のM通りをn回掛けます。",
    "choiceExplanations": {
      "ア": "M通りの選択をn位置で繰り返し、Mのn乗になります。",
      "イ": "これは重複なしでM種類からn個を並べる順列です。",
      "ウ": "順序を区別しない重複なしの組合せです。",
      "エ": "同じ文字を複数回使う場合も数えますが、並び順を区別しない重複組合せです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q13",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "JIS Q 31000:2010 (リスクマネジメント－原則及び指針)における、残留リスクの定義はどれか。",
    "choices": {
      "ア": "監査手続を実施しても監査人が重要な不備を発見できないリスク",
      "イ": "業務の性質や本来有する特性から生じるリスク",
      "ウ": "利益を生む可能性に内在する損失発生の可能性として存在するリスク",
      "エ": "リスク対応後に残るリスク"
    },
    "answer": "エ",
    "explanation": "出題時のJIS Q 31000で、残留リスクは対応を施した後にも残るリスクです。例えば対策で発生頻度を下げても、なおゼロにならない可能性が残留します。",
    "choiceExplanations": {
      "ア": "監査の手続で重要な不備を見逃す発見リスクの説明です。",
      "イ": "対策を行う前から業務の性質に備わる固有リスクの説明です。",
      "ウ": "利益の可能性に伴う損失の可能性だけでは、対応後に残ったかどうかが分かりません。",
      "エ": "リスク対応を行った後に残る分を表します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q14",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "NIST の定義によるクラウドサービスモデルのうち、クラウド利用企業の責任者がセキュリティ対策に関して表中の項番1と2の責務を負うが、項番3～5の責務を負わないものはどれか。\n\n| 項番 | 責務 |\n| --- | --- |\n| 1 | アプリケーションに対して、データのアクセス制御と暗号化の設定を行う。 |\n| 2 | アプリケーションに対して、セキュアプログラミングと脆弱性診断を行う。 |\n| 3 | DBMS に対して、修正プログラム適用と権限設定を行う。 |\n| 4 | OS に対して、修正プログラム適用と権限設定を行う。 |\n| 5 | ハードウェアに対して、アクセス制御と物理セキュリティ確保を行う。 |",
    "choices": {
      "ア": "HaaS",
      "イ": "IaaS",
      "ウ": "PaaS",
      "エ": "SaaS"
    },
    "answer": "ウ",
    "explanation": "この表では、利用企業は自分のアプリケーションの安全性やデータの設定に責任を持ち、DBMS・OS・ハードウェアの管理は提供側が持ちます。アプリを動かす基盤を提供するPaaSに当たります。",
    "choiceExplanations": {
      "ア": "HaaSは機器をサービスとして供給する呼び方で、NISTの三つの基本分類には含まれません。",
      "イ": "IaaSでは利用側が基盤上にOSやDBMSを導入・管理する構成も含み、表の責務の分担とは異なります。",
      "ウ": "提供側が実行基盤を管理し、利用側はアプリケーションとそのデータを管理する分担です。",
      "エ": "SaaSでは提供側が完成済みのアプリケーションも運用するため、利用企業がそのアプリ自体を安全に実装する分担ではありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q15",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "ディレクトリトラバーサル攻撃はどれか。",
    "choices": {
      "ア": "OS の操作コマンドを利用するアプリケーションに対して、攻撃者が、OS のディレクトリ作成コマンドを渡して実行する。",
      "イ": "SQL 文のリテラル部分の生成処理に問題があるアプリケーションに対して、攻撃者が、任意のSQL文を渡して実行する。",
      "ウ": "シングルサインオンを提供するディレクトリサービスに対して、攻撃者が、不正に入手した認証情報を用いてログインし、複数のアプリケーションを不正使用する。",
      "エ": "入力文字列からアクセスするファイル名を組み立てるアプリケーションに対して、攻撃者が、上位のディレクトリを意味する文字列を入力して、非公開のファイルにアクセスする。"
    },
    "answer": "エ",
    "explanation": "ディレクトリトラバーサルは、ファイルパスの処理が不適切なために、公開を許した範囲外のファイルへアクセスされる問題です。実際に解決された参照先が許可範囲内かを確認する対策が対応します。",
    "choiceExplanations": {
      "ア": "意図しないOSコマンドを実行させる問題で、ファイルの公開範囲の逸脱を問うものではありません。",
      "イ": "アプリケーションが意図したSQL文の構造を変えられるSQLインジェクションの説明です。",
      "ウ": "正規の認証情報の不正利用であり、パスの処理が原因ではありません。",
      "エ": "ファイルパスの解決先が公開ディレクトリの外へ出てしまう点が該当します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q16",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "JIS X 25010:2013 で規定されたシステム及びソフトウェア製品の品質副特性の説明のうち、信頼性に分類されるものはどれか。",
    "choices": {
      "ア": "製品又はシステムが、それらを運用操作しやすく、制御しやすくする属性をもっている度合い",
      "イ": "製品若しくはシステムの一つ以上の部分への意図した変更が製品若しくはシステムに与える影響を総合評価すること、欠陥若しくは故障の原因を診断すること,又は修正しなければならない部分を識別することが可能であることについての有効性及び効率性の度合い",
      "ウ": "中断時又は故障時に、製品又はシステムが直接的に影響を受けたデータを回復し、システムを希望する状態に復元することができる度合い",
      "エ": "二つ以上のシステム、製品又は構成要素が情報を交換し、既に交換された情報を使用することができる度合い"
    },
    "answer": "ウ",
    "explanation": "信頼性には、故障を防ぐ性質だけでなく、障害後に必要な動作を取り戻せる回復性が含まれます。影響を受けたデータや状態を復旧できることが回復性です。",
    "choiceExplanations": {
      "ア": "運用や操作の容易さは使用性に分類されます。",
      "イ": "原因の診断や変更の影響分析のしやすさは、保守性の解析性です。",
      "ウ": "途絶後に影響を受けたデータやシステムを復元できる回復性です。",
      "エ": "他システムと情報を交換し利用できる相互運用性は互換性に分類されます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q17",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "エクストリームプログラミング (XP)のプラクティスとして、適切なものはどれか。",
    "choices": {
      "ア": "1週間の労働時間は、チームで相談して自由に決める。",
      "イ": "ソースコードの再利用は、作成者だけが行う。",
      "ウ": "単体テストを終えたプログラムは、すぐに結合して、結合テストを行う。",
      "エ": "プログラミングは1人で行う。"
    },
    "answer": "ウ",
    "explanation": "XPの継続的インテグレーションでは、小さな変更を頻繁に統合してテストします。結合時の問題を早期に発見でき、後からまとめて直す負担を抑えられます。",
    "choiceExplanations": {
      "ア": "XPでは持続可能なペースを重視し、労働時間を自由に増減することをプラクティスとしていません。",
      "イ": "コードの共同所有ではチームがコード全体に関わり、作成者に利用や変更を限定しません。",
      "ウ": "テストを終えた変更を早く統合して検証する、継続的インテグレーションの実践です。",
      "エ": "XPでは二人で同じコードに取り組むペアプログラミングが用いられます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q18",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "PERT図で表されるプロジェクトにおいて、プロジェクト全体の所要日数を 1 日短縮できる施策はどれか。",
    "choices": {
      "ア": "作業BとFを1日ずつ短縮する。",
      "イ": "作業Bを1日短縮する。",
      "ウ": "作業Iを1日短縮する。",
      "エ": "作業Jを1日短縮する。"
    },
    "answer": "エ",
    "explanation": "図の経路のうち、Iで終わる二つの経路は各14日です。Jで終わる長い方の経路A→C→G→Jは16日で、Jを1日短縮すると全体が15日になります。",
    "choiceExplanations": {
      "ア": "BとFで短縮できるのはIに到達する枝です。Jに到達する16日の経路が残ります。",
      "イ": "Bを短縮しても、Bを通らないA→C→G→Jに16日掛かります。",
      "ウ": "Iを短縮しても、Jで終わる経路の時間は変わりません。",
      "エ": "最長の経路に含まれるJを短縮し、次に長いIの経路は14日なので全体も1日短くなります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2015h-am1-q18.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q19",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "プロジェクトマネジメントにおけるリスクの対応例のうち、PMBOK のリスク対応戦略の一つである転嫁に該当するものはどれか。",
    "choices": {
      "ア": "あるサブプロジェクトの損失を、他のサブプロジェクトの利益と相殺する。",
      "イ": "個人情報の漏えいが起こらないように、システムテストで使用する本番データの個人情報部分はマスキングする。",
      "ウ": "損害の発生に備えて、損害賠償保険を掛ける。",
      "エ": "取引先の業績が悪化して、信用に不安があるので、新規取引を止める。"
    },
    "answer": "ウ",
    "explanation": "転嫁は、リスクが現実になったときの損失の一部や対応責任を第三者に移す戦略です。保険では契約範囲内の損害を保険会社に負担してもらえます。",
    "choiceExplanations": {
      "ア": "損失を他の利益と社内で相殺するだけでは、外部へ負担を移していません。",
      "イ": "漏えい時の影響を小さくするリスク軽減の例です。",
      "ウ": "損害が生じた場合の経済的負担を契約により保険会社へ移しています。",
      "エ": "取引を中止して対象のリスクが発生しないようにする回避策です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q20",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "ITIL の可用性管理プロセスにおいて、ITサービスの可用性と信頼性の管理に関わるKPIとして用いるものはどれか。",
    "choices": {
      "ア": "サービスの中断回数",
      "イ": "災害を想定した復旧テストの回数",
      "ウ": "処理能力不足に起因するインシデントの数",
      "エ": "目標を達成できなかったSLAの項目数"
    },
    "answer": "ア",
    "explanation": "可用性管理では、必要なときにサービスが使えることを測ります。サービス中断が何回起きたかは、実際に利用できなかった事象の頻度を直接示す指標です。",
    "choiceExplanations": {
      "ア": "実運用中にサービスが利用できなくなった回数を測定しています。",
      "イ": "災害後の復旧を検証する活動で、継続性管理に関係します。",
      "ウ": "処理能力の不足という原因に限定した指標で、キャパシティ管理に関係します。",
      "エ": "SLAの目標達成を集計する指標で、サービスレベル管理に関係します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q21",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "インプットコントロールの監査で、エディットバリデーションチェックが正しく機能しているかどうかの検証方法として、適切なものはどれか。",
    "choices": {
      "ア": "許可された担当者以外はログインできないことを試行する。",
      "イ": "実際に例外データや異常データの入力を行う。",
      "ウ": "入力原票の承認印を確認する。",
      "エ": "入力対象データの件数とプルーフリスト上の合計件数を照合する。"
    },
    "answer": "イ",
    "explanation": "エディットバリデーションチェックは、入力値が設定された形式や許容範囲を満たすかを検証します。検証用に条件を外れたデータを入れ、拒否やエラーが期待どおりか確認します。",
    "choiceExplanations": {
      "ア": "ログインできる利用者を限定できているかというアクセス管理の検証です。",
      "イ": "異常な値に対して入力チェックが実際に働くかを確かめられます。",
      "ウ": "原票の承認手続を確かめるもので、システムの入力チェックは実行しません。",
      "エ": "処理件数の照合は入力漏れや重複の確認で、個々の値の妥当性チェックとは別です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q22",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "業務データのバックアップが自動取得されている場合、日次バックアップデータが継続的に取得されているかどうかをシステム監査人が検証する手続として、適切なものはどれか。",
    "choices": {
      "ア": "バックアップジョブの再実施",
      "イ": "バックアップジョブの設定内容及びジョブの実行結果ログの閲覧",
      "ウ": "バックアップデータからのリカバリテストの実施",
      "エ": "バックアップ媒体やバックアップ装置の観察"
    },
    "answer": "イ",
    "explanation": "設定を見れば実行が予定されている頻度が分かり、実行結果ログを見れば直近の複数日にわたり予定どおり成功したかを確かめられます。",
    "choiceExplanations": {
      "ア": "ジョブが今動くことは確かめられますが、過去の毎日の取得状況は分かりません。",
      "イ": "設定上の日次スケジュールと、その実施を示す日ごとの証拠を確認できます。",
      "ウ": "選択したバックアップの復元可能性を検証する手続です。",
      "エ": "媒体や装置の存在を目視しても、毎日の処理の成功は分かりません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q23",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "情報戦略の投資効果を評価するとき、利益額を分子に、投資額を分母にして算出するものはどれか。",
    "choices": {
      "ア": "EVA",
      "イ": "IRR",
      "ウ": "NPV",
      "エ": "ROI"
    },
    "answer": "エ",
    "explanation": "ROIは投資利益率で、投資によって得た利益を投資額で割ります。同じ投資額でどの程度の利益を生んだかを比較できます。",
    "choiceExplanations": {
      "ア": "EVAは税引後の営業利益から資本コストを差し引いた経済的付加価値です。",
      "イ": "IRRは投資のNPVがゼロになる割引率です。",
      "ウ": "NPVは将来のキャッシュフローを現在価値に直して投資額などを差し引いた金額です。",
      "エ": "投資額に対する利益の比を示すROIです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q24",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "エンタープライズアーキテクチャ (EA)を説明したものはどれか。",
    "choices": {
      "ア": "オブジェクト指向設計を支援する様々な手法を統一して標準化したものであり、クラス図などのモデル図によってシステムの分析や設計を行うための技法である。",
      "イ": "概念データモデルを、エンティティ,リレーションシップで表現することによって、データ構造やデータ項目間の関係を明らかにするための技法である。",
      "ウ": "各業務と情報システムを、ビジネス、データ、アプリケーション、テクノロジの四つの体系で分析し、全体最適化の観点から見直すための技法である。",
      "エ": "企業のビジネスプロセスを、データフロー,プロセス、ファイル、データ源泉/データ吸収の四つの基本要素で抽象化して表現するための技法である。"
    },
    "answer": "ウ",
    "explanation": "EAでは、業務、データ、アプリケーション、技術基盤の四つの視点から、組織全体の現状とあるべき姿を整理します。部門ごとに重複している仕組みなどを全社の視点で見直せます。",
    "choiceExplanations": {
      "ア": "クラス図などを統一的に記述するUMLの説明です。",
      "イ": "実体と関連でデータの概念構造を描くERモデルの説明です。",
      "ウ": "四つの体系を関連付け、業務と情報システムの全体最適化に使います。",
      "エ": "データの流れや処理を中心に業務を表すデータフロー図の説明です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q25",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "IT 投資ポートフォリオの目的はどれか。",
    "choices": {
      "ア": "IT 投資を事業別,システム別、ベンダ別,品目別などに分類して、経年推移や構成比率の変化などを分析し、投資額削減の施策を検討する。",
      "イ": "個別のIT投資案件について、情報戦略との適合性,投資額や投資効果の妥当性,投資リスクの明瞭性などの観点から投資判断を行う。",
      "ウ": "個別プロジェクトの計画、実施、完了に応じて、IT 投資の事前評価,中間評価,事後評価を一貫して行い、戦略目標に対する達成度を評価する。",
      "エ": "投資リスクや投資価値の類似性で分類したカテゴリごとのIT投資について、企業レベルで最適な資源配分を行う。"
    },
    "answer": "エ",
    "explanation": "IT投資ポートフォリオは、価値やリスクの性質が異なる投資を全社で組み合わせ、限られた資金や人員を適切に配分するために使います。",
    "choiceExplanations": {
      "ア": "投資額の推移の把握や削減施策の検討は費用分析の目的です。",
      "イ": "個々の案件を採択できるかどうかの事前評価であり、全社の配分を直接決めるものではありません。",
      "ウ": "個別案件の投資効果を各段階で確認する活動です。",
      "エ": "分類した複数の投資の価値とリスクを並べ、企業全体として資源の配分を決めます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q26",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "コモディティ化の説明はどれか。",
    "choices": {
      "ア": "革新的な発明に基づいて、従来は市場に存在しなかった製品を開発し、市場に投入すること",
      "イ": "技術革新によって、後発製品が先発製品の市場を衰退させること",
      "ウ": "技術の成熟などによって、他社製品との差別化が価格以外の点で困難になること",
      "エ": "市場での価格競争を避けるために、他社製品とは異なる機能をもった製品を開発し、販売すること"
    },
    "answer": "ウ",
    "explanation": "技術が成熟し、多くの会社が同じような機能や品質の製品を作れるようになると、買い手は製品の違いを感じにくくなります。価格以外で差をつけにくい状態がコモディティ化です。",
    "choiceExplanations": {
      "ア": "発明を基に市場にない製品を投入する製品革新の例です。",
      "イ": "後発技術が先発製品の市場を縮小させる技術の代替を表しています。",
      "ウ": "性能や機能による差が小さくなり、価格で比較されやすい状態です。",
      "エ": "独自機能の追加による差別化で、価格だけで比べられる状態を避ける戦略です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q27",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "プロセスイノベーションに関する記述として、適切なものはどれか。",
    "choices": {
      "ア": "競争を経て広く採用され、結果として事実上の標準となる。",
      "イ": "製品の品質を向上する革新的な製造工程を開発する。",
      "ウ": "独創的かつ高い技術を基に革新的な新製品を開発する。",
      "エ": "半導体の製造プロセスをもっている企業に製造を委託する。"
    },
    "answer": "イ",
    "explanation": "プロセスイノベーションは、作る物そのものより製造や提供の方法を革新することです。設問では、新しい製造工程を開発し、品質を向上させる例が該当します。",
    "choiceExplanations": {
      "ア": "競争を経て広く採用された技術や方式はデファクトスタンダードです。",
      "イ": "製造工程そのものを変え、その結果として品質を向上させています。",
      "ウ": "新製品そのものの革新であるプロダクトイノベーションです。",
      "エ": "製造の外注は生産の担当を変えていますが、作り方を革新したとは示されていません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q28",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "EDI を実施するための情報表現規約で規定されるべきものはどれか。",
    "choices": {
      "ア": "企業間の取引の契約内容",
      "イ": "システムの運用時間",
      "ウ": "伝送制御手順",
      "エ": "メッセージの形式"
    },
    "answer": "エ",
    "explanation": "EDIで企業ごとに異なるシステムが取引データを理解するには、注文などのメッセージを同じ書式で表す必要があります。情報表現規約は、その項目や形式を定めます。",
    "choiceExplanations": {
      "ア": "個別の取引の契約内容は、連携する情報の書式そのものではありません。",
      "イ": "運用時間はシステム間の運用上の取り決めです。",
      "ウ": "伝送制御手順は通信規約が扱うもので、メッセージの意味や項目の形式とは異なります。",
      "エ": "取引情報に含める項目、コードや配列などは情報表現規約に含まれます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q29",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "横軸にロットの不良率、縦軸にロットの合格率をとり、抜取検査でのロットの品質とその合格率との関係を表したものはどれか。",
    "choices": {
      "ア": "OC曲線",
      "イ": "バスタブ曲線",
      "ウ": "ポアソン分布",
      "エ": "ワイブル分布"
    },
    "answer": "ア",
    "explanation": "OC曲線は、抜取検査の方式を固定したときに、ロットの不良率によって合格確率がどう変わるかを示します。検査が悪いロットをどれほど見分けられるかを比較できます。",
    "choiceExplanations": {
      "ア": "横軸が不良率、縦軸がロットの合格確率となる検査特性曲線です。",
      "イ": "時間経過に対する故障率の変化を表す信頼性の曲線です。",
      "ウ": "一定区間に起きるまれな事象の件数などを表す確率分布です。",
      "エ": "寿命や故障までの時間の分析に使われる確率分布です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2015h-am1-q30",
    "exam": "pm",
    "session": "am1",
    "year": 2015,
    "season": "spring",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "question": "A社は顧客管理システムの開発を、情報システム子会社である B社に委託し、B社は要件定義を行った上で、設計・プログラミング・テストまでを、協力会社である C社に委託した。C社ではD社員にその作業を担当させた。このとき、開発したプログラムの著作権はどこに帰属するか。ここで、関係者の間には、著作権の帰属に関する特段の取決めはないものとする。",
    "choices": {
      "ア": "A社",
      "イ": "B社",
      "ウ": "C社",
      "エ": "D社員"
    },
    "answer": "ウ",
    "explanation": "出題時の職務著作の規定では、法人の発意に基づき、その従業者が職務で作るプログラムは、別段の定めがない場合に法人が著作者になります。D社員はC社の職務として開発しています。",
    "choiceExplanations": {
      "ア": "A社は最終的な発注元ですが、発注によって当然に著作者となるわけではありません。",
      "イ": "B社は要件定義と発注を担当し、問われているプログラムを職務で作成させた雇用主はC社です。",
      "ウ": "C社の指示で従業者のDが職務として作成したプログラムで、別段の定めもありません。",
      "エ": "実際にプログラムを書いた個人でも、設問のように職務著作の要件を満たす場合は雇用元が著作者になります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000f52-att/2015h27h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  }
];
