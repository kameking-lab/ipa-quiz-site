// IPA公式冊子から転記。原典・照合記録: ../2018-autumn-am2-sources.json
import type { Question } from "@/lib/questions/types";

export const NW_QUESTIONS_2018_AUTUMN_AM2: Question[] = [
  {
    "id": "nw-2018a-am2-q1",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "無線通信",
    "topicTags": [
      "無線通信"
    ],
    "difficulty": 3,
    "question": "高速無線通信で使われている多重化方式であり，データ信号を複数のサブキャリアに分割し，各サブキャリアが互いに干渉しないように配置する方式はどれか。",
    "choices": {
      "ア": "CCK",
      "イ": "CDM",
      "ウ": "OFDM",
      "エ": "TDM"
    },
    "answer": "ウ",
    "explanation": "多重化とは、一つの通信路で複数の信号を送ることです。OFDMは、データをいくつかに分け、それぞれを少し周波数の違う小さな波に載せます。波の間隔を調整し、受信時に一つずつ分けられるようにする性質が「直交」です。そのため複数の波を並べて使えます。",
    "choiceExplanations": {
      "ア": "CCKは補数符号を用いる変調方式であり，直交するサブキャリアへの分割を表す名称ではない。",
      "イ": "CDMは異なる符号で信号を分けて多重化する方式であり，サブキャリアの直交性による多重化とは異なる。",
      "ウ": "直交する多数のサブキャリアに信号を分配して送る，直交周波数分割多重である。",
      "エ": "TDMは時間を区切って信号を多重化する方式であり，周波数上にサブキャリアを並べる方式ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q2",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "LAN",
    "topicTags": [
      "LAN"
    ],
    "difficulty": 3,
    "question": "CSMA/CAやCSMA/CDのLANの制御に共通しているCSMA方式に関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "キャリア信号を検出し，データの送信を制御する。",
      "イ": "送信権をもつメッセージ（トークン）を得た端末がデータを送信する。",
      "ウ": "データ送信中に衝突が起こった場合は，直ちに再送を行う。",
      "エ": "伝送路が使用中でもデータの送信はできる。"
    },
    "answer": "ア",
    "explanation": "同じ通信路で複数の端末が同時に話すと、信号が重なって届きにくくなります。CSMAは、送る前にほかの端末が使っていないか、回線の信号を確かめます。CAは衝突が起きにくいように待ち時間などを調整し、CDは送信中の衝突を検出します。共通するのは送る前の確認です。",
    "choiceExplanations": {
      "ア": "Carrier Senseのとおり，伝送路が使用されているか確認して送信を制御する仕組みである。",
      "イ": "送信権のトークンを巡回させるのはトークンパッシング方式の説明である。",
      "ウ": "衝突時は待ち時間を設けて再試行する。直ちに再送すると再び衝突するおそれがある。",
      "エ": "他端末の信号を検知した場合は送信を待つ。使用中でも無条件に送る方式ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q3",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "QoS",
    "topicTags": [
      "QoS"
    ],
    "difficulty": 3,
    "question": "ネットワークのQoSを実現するために使用されるトラフィック制御方式に関する説明のうち，適切なものはどれか。",
    "choices": {
      "ア": "通信を開始する前にネットワークに対して帯域などのリソースを要求し，確保の状況に応じて通信を制御することを，アドミッション制御という。",
      "イ": "入力されたトラフィックが規定された最大速度を超過しないか監視し，超過分のパケットを破棄するか優先度を下げる制御を，シェーピングという。",
      "ウ": "パケットの送出間隔を調整することによって，規定された最大速度を超過しないようにトラフィックを平準化する制御を，ポリシングという。",
      "エ": "フレームの種類や宛先に応じて優先度を変えて中継することを，ベストエフォートという。"
    },
    "answer": "ア",
    "explanation": "QoSは、通信に必要な速さや遅れの少なさを保つ考え方です。アドミッション制御は、新しい通信を始める前に、必要な通信容量が残っているか確認します。受け入れた後の通信では、超過を破棄するポリシング、待たせて送る速さをならすシェーピングを使い分けます。",
    "choiceExplanations": {
      "ア": "必要な資源を確保できるか判断し，新しい通信を受け入れるか制御する方式である。",
      "イ": "超過したパケットの破棄や優先度変更はポリシングであり，シェーピングではない。",
      "ウ": "送出を待たせてトラフィックを平準化するのはシェーピングであり，ポリシングではない。",
      "エ": "優先度に応じた中継は優先制御である。ベストエフォートは品質の保証をしないサービスである。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q4",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "LAN",
    "topicTags": [
      "LAN"
    ],
    "difficulty": 3,
    "question": "図のイーサネットパケットのMTU（Maximum Transmission Unit）は，どの部分の最大長のことか。",
    "choices": {
      "ア": "IPヘッダ＋TCPヘッダ＋データ",
      "イ": "MACヘッダ＋IPヘッダ＋TCPヘッダ＋データ",
      "ウ": "MACヘッダ＋IPヘッダ＋TCPヘッダ＋データ＋FCS",
      "エ": "プリアンブル＋MACヘッダ＋IPヘッダ＋TCPヘッダ＋データ＋FCS"
    },
    "answer": "ア",
    "explanation": "MTUは、ある通信路で一つのまとまりとして運べる上位のデータの最大長です。イーサネットでは、外側のイーサネット用の宛名や誤りの検査用データは含めません。図では中身がIPパケットなので、IPヘッダ、TCPヘッダ、データの三つを足した部分です。",
    "choiceExplanations": {
      "ア": "イーサネットで運ぶ上位層のパケット全体が対象であり，図ではIPヘッダからデータまでである。",
      "イ": "MACヘッダはイーサネットのフレームに付く部分であり，MTUに含めない。",
      "ウ": "MACヘッダに加え末尾のFCSも含んでおり，MTUの範囲より広い。",
      "エ": "物理層のプリアンブルやフレームのヘッダ・FCSまで含むため，MTUの範囲ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "imageUrls": [
      "/images/questions/nw/2018-autumn-am2-q4.png"
    ],
    "imageAltTexts": [
      "左からプリアンブル，MACヘッダ，IPヘッダ，TCPヘッダ，データ，FCSが並ぶ。"
    ]
  },
  {
    "id": "nw-2018a-am2-q5",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "ルーティング",
    "topicTags": [
      "ルーティング"
    ],
    "difficulty": 3,
    "question": "インターネットにおいて，AS（Autonomous System）間の経路制御に用いられるプロトコルはどれか。",
    "choices": {
      "ア": "BGP",
      "イ": "IS-IS",
      "ウ": "OSPF",
      "エ": "RIP"
    },
    "answer": "ア",
    "explanation": "ASは、一つの通信会社や組織が同じ方針で管理するネットワークの集まりです。自分の組織の外へ宛てた通信では、ほかのASへどう渡せば目的地に着くかを知る必要があります。AS同士がその道順を交換するために、BGPを使います。",
    "choiceExplanations": {
      "ア": "自律システム間で経路を交換し，パス属性と運用ポリシーに基づいて経路を選択する。",
      "イ": "IS-ISは自律システム内部で利用するリンクステート型の経路制御プロトコルである。",
      "ウ": "OSPFは自律システム内部でコストを基に経路を求めるプロトコルである。",
      "エ": "RIPはホップ数を使う内部経路制御プロトコルであり，インターネットのAS間経路制御には用いない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q6",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "TCP/IP",
    "topicTags": [
      "TCP/IP"
    ],
    "difficulty": 3,
    "question": "図のような2台のレイヤ2スイッチ，1台のルータ，4台の端末から成るIPネットワークで，端末Aから端末Cに通信を行う際に，送付されるパケットの宛先IPアドレスである端末CのIPアドレスと，端末CのMACアドレスとを対応付けるのはどの機器か。ここで，ルータZにおいてプロキシARPは設定されていないものとする。",
    "choices": {
      "ア": "端末A",
      "イ": "ルータZ",
      "ウ": "レイヤ2スイッチX",
      "エ": "レイヤ2スイッチY"
    },
    "answer": "イ",
    "explanation": "IPアドレスは通信の最終目的地、MACアドレスは同じLANで次に渡す相手の目印です。端末Aから見ると、CはルータZの向こうにあります。AはZに渡すのでZのMACアドレスを調べます。Zは反対側のLANでCへ直接渡すため、CのIPアドレスを基に、ARPでCのMACアドレスを調べます。",
    "choiceExplanations": {
      "ア": "端末Aが最初に渡す相手はルータZです。Aが調べるMACアドレスはZのもので、別のLANにいるCのものではありません。",
      "イ": "ルータZは受け取った通信をCのLANへ出します。次に渡す相手がCなので、ARPでCのIPアドレスに対応するMACを調べます。",
      "ウ": "XはA側のスイッチです。同じLANで来たフレームをMACアドレスに基づいて転送しますが、CのIPとMACを照合しません。",
      "エ": "YはC側のスイッチで、C宛てのフレームを届けます。宛先IPを与えてMACを調べる処理は、Yではなく送信するZが行います。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "imageUrls": [
      "/images/questions/nw/2018-autumn-am2-q6.png"
    ],
    "imageAltTexts": [
      "ルータZの下にレイヤ2スイッチXとY。Xに端末AとB，Yに端末CとDがつながる。"
    ]
  },
  {
    "id": "nw-2018a-am2-q7",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "DNS",
    "topicTags": [
      "DNS"
    ],
    "difficulty": 3,
    "question": "DNSでのホスト名とIPアドレスの対応付けに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "一つのホスト名に複数のIPアドレスを対応させることはできるが，複数のホスト名に同一のIPアドレスを対応させることはできない。",
      "イ": "一つのホスト名に複数のIPアドレスを対応させることも，複数のホスト名に同一のIPアドレスを対応させることもできる。",
      "ウ": "複数のホスト名に同一のIPアドレスを対応させることはできるが，一つのホスト名に複数のIPアドレスを対応させることはできない。",
      "エ": "ホスト名とIPアドレスの対応は全て1対1である。"
    },
    "answer": "イ",
    "explanation": "DNSは、ホスト名とIPアドレスなどの対応を登録する仕組みです。例えば同じWebサイトを複数のサーバで提供するなら、その名前に複数のIPアドレスを登録できます。逆に、一つのサーバが複数の名前でサービスを提供するときは、複数の名前に同じIPアドレスを登録できます。",
    "choiceExplanations": {
      "ア": "複数の名前が同じIPアドレスを指す設定もできるため，後半の制限はない。",
      "イ": "同じ名前に複数のアドレスレコードを置くことも，異なる名前に同じアドレスを登録することもできる。",
      "ウ": "一つの名前に複数のIPアドレスを登録できるため，後半の制限はない。",
      "エ": "DNSの名前とアドレスは常に一対一ではなく，多対多の対応が可能である。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q8",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "マルチキャスト",
    "topicTags": [
      "マルチキャスト"
    ],
    "difficulty": 3,
    "question": "IPv4ネットワークのマルチキャスト通信で，ローカルセグメントにおいて，配信を受けるホストのグループを管理するために用いられるプロトコルはどれか。",
    "choices": {
      "ア": "ICMP",
      "イ": "IGMP",
      "ウ": "RTP",
      "エ": "SDP"
    },
    "answer": "イ",
    "explanation": "マルチキャストは、受け取りたい相手だけをグループにまとめ、同じデータを届ける方法です。IPv4のIGMPを使うと、端末は自分のLANでどのグループの配信を受けたいかをルータに知らせます。ルータはその情報から、どの配信をそのLANに送るかを判断します。",
    "choiceExplanations": {
      "ア": "ICMPはIP通信のエラー通知や診断などを扱い，マルチキャストグループ参加の管理を目的としない。",
      "イ": "ホストがグループへの参加状況をルータへ通知し，ローカルセグメントでの配信先管理に使う。",
      "ウ": "RTPは音声や映像などのリアルタイムデータを運ぶためのプロトコルである。",
      "エ": "SDPはメディアセッションの属性などを記述する形式であり，グループ参加管理ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q9",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "ディレクトリサービス",
    "topicTags": [
      "ディレクトリサービス"
    ],
    "difficulty": 3,
    "question": "LDAPの説明として，適切なものはどれか。",
    "choices": {
      "ア": "OSIのディレクトリサービスであるX.500シリーズに機能を追加して作成され，X.500シリーズのプロトコルを包含している。",
      "イ": "インターネット上のLDAPサーバの最上位サーバとしてルートDSEが設置されている。",
      "ウ": "ディレクトリツリーへのアクセス手順や，データ交換フォーマットが規定されている。",
      "エ": "問合せ処理を軽くするためにTCPは使わずUDPによって通信し，通信の信頼性はLDAPプロトコル自身で確保する。"
    },
    "answer": "ウ",
    "explanation": "ディレクトリは、人や機器の情報を部門などで階層的に整理した名簿です。LDAPは、その名簿にどのように問い合わせ、項目を探したり更新したりするかを定めます。ルートDSEは、それぞれのサーバ自身が対応する機能を知らせる情報です。全サーバの上にある一台のことではありません。",
    "choiceExplanations": {
      "ア": "LDAPはX.500のモデルに基づく軽量なアクセス手段であり，X.500の全プロトコルを拡張して包含するものではない。",
      "イ": "ルートDSEは各LDAPサーバの機能などを表すエントリであり，インターネット全体の最上位サーバではない。",
      "ウ": "ツリー構造のディレクトリを検索・更新する操作と，メッセージの表現方法を規定する。",
      "エ": "LDAPはTCPを使えるため，TCPを使わずUDPだけで通信するという説明は誤りである。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q10",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "TCP/IP",
    "topicTags": [
      "TCP/IP"
    ],
    "difficulty": 3,
    "question": "クラスBのIPアドレスで，サブネットマスクが16進数のFFFFFF80である場合，利用可能なホスト数は最大幾つか。",
    "choices": {
      "ア": "126",
      "イ": "127",
      "ウ": "254",
      "エ": "255"
    },
    "answer": "ア",
    "explanation": "サブネットマスクの1はネットワークに使うビット、0は機器を区別するビットです。16進数のFは2進数で1111なので、FFFFFFは1が24個です。続く80は10000000で、0は最後の7個です。組合せは2⁷＝128通りです。すべて0のネットワーク番号とすべて1の一斉送信用を除き、128−2＝126台です。",
    "choiceExplanations": {
      "ア": "FFFFFF80は/25で，ホスト部は7ビット。2の7乗からネットワークとブロードキャストの2個を除くと126となる。",
      "イ": "128個から1個だけ除いた数であり，ネットワークアドレスとブロードキャストアドレスの両方を除いていない。",
      "ウ": "254はホスト部8ビットの/24での値であり，/25の設問とは異なる。",
      "エ": "/25の総アドレス数128を超えており，ホスト部のビット数が合わない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true
  },
  {
    "id": "nw-2018a-am2-q11",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "マルチキャスト",
    "topicTags": [
      "マルチキャスト"
    ],
    "difficulty": 3,
    "question": "IPv4のマルチキャストに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "全てのマルチキャストアドレスは，アドレスごとにあらかじめ用途が固定的に決められている。",
      "イ": "マルチキャストアドレスには，クラスDのアドレスが使用される。",
      "ウ": "マルチキャストパケットは，TTL値に関係なくIPマルチキャスト対応ルータによって中継される。",
      "エ": "マルチキャストパケットは，ネットワーク上の全てのホストによって受信され，IPよりも上位の層で，必要なデータか否かが判断される。"
    },
    "answer": "イ",
    "explanation": "マルチキャストは、同じ内容をあらかじめ参加したグループに届ける仕組みです。IPv4では、そのグループを表すアドレスに旧来のクラスDの範囲、224.0.0.0から239.255.255.255を使います。普通の端末の住所と違い、この宛先はグループ全体を表します。",
    "choiceExplanations": {
      "ア": "特定用途の予約範囲だけでなく，管理者がグループへ割り当てて使う範囲も存在する。",
      "イ": "IPv4では先頭ビットが1110のクラスDの範囲をマルチキャストに使う。",
      "ウ": "マルチキャストでもTTLによる中継範囲の制限を受けるため，TTLに関係なく転送されるわけではない。",
      "エ": "全ホストを対象とするブロードキャストとは異なり，特定のマルチキャストグループへの配信である。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q12",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "無線通信",
    "topicTags": [
      "無線通信"
    ],
    "difficulty": 3,
    "question": "日本国内において，2.4GHz帯の周波数を使用しない無線通信の規格はどれか。",
    "choices": {
      "ア": "Bluetooth",
      "イ": "IEEE 802.11ac",
      "ウ": "IEEE 802.11b",
      "エ": "IEEE 802.11g"
    },
    "answer": "イ",
    "explanation": "周波数帯とは、電波が1秒に振動する回数の範囲です。Bluetoothと、無線LANのIEEE 802.11b・802.11gは2.4 GHz帯を使います。一方のIEEE 802.11acは5 GHz帯を使います。同じ無線LANの名前でも、末尾の規格名で使う帯域が変わります。",
    "choiceExplanations": {
      "ア": "Bluetoothは2.4GHz帯を使用するため，設問の条件には合わない。",
      "イ": "IEEE 802.11acは5GHz帯を使用し，2.4GHz帯を使う規格ではない。",
      "ウ": "IEEE 802.11bは2.4GHz帯を使う無線LAN規格である。",
      "エ": "IEEE 802.11gも2.4GHz帯を使う無線LAN規格である。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q13",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "SDN",
    "topicTags": [
      "SDN"
    ],
    "difficulty": 3,
    "question": "ONF（Open Networking Foundation）が定義するSDN（Software-Defined Networking）において，アプリケーション，コントローラ及びネットワーク機器に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "OpenFlowは，コントローラの処理フローを定義したものである。",
      "イ": "OpenFlowを用いたネットワークでは，ネットワーク機器がデータ転送を行うための情報はコントローラから提供される。",
      "ウ": "アプリケーションは，Data-Controller Plane Interface（サウスバウンドインタフェースとも呼ばれる）を介して，コントローラに指示を出す。",
      "エ": "アプリケーションは，ネットワーク機器に直接指示を出す。"
    },
    "answer": "イ",
    "explanation": "SDNでは、通信をどう送るかを決める仕事と、実際にデータを送る仕事を分けます。例えるとコントローラが道順を決め、ネットワーク機器はその道順に従います。OpenFlowでは、コントローラから通信を転送するための規則がネットワーク機器へ渡されます。",
    "choiceExplanations": {
      "ア": "OpenFlowはコントローラと転送機器との間の制御に使うプロトコルであり，プログラムの処理フロー定義ではない。",
      "イ": "コントローラがフローの転送規則を機器に設定し，機器はその規則に従ってデータを転送する。",
      "ウ": "アプリケーションとコントローラの間はノースバウンド側であり，転送機器との間のサウスバウンドではない。",
      "エ": "アプリケーションの要求はコントローラを介して反映する。転送機器へ直接指示する説明ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q14",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "Web",
    "topicTags": [
      "Web"
    ],
    "difficulty": 3,
    "question": "WebブラウザでURLにhttps://ftp.example.jp/index.cgi?port=123と指定したときに，Webブラウザが接続しにいくサーバのTCPポート番号はどれか。",
    "choices": {
      "ア": "21",
      "イ": "80",
      "ウ": "123",
      "エ": "443"
    },
    "answer": "エ",
    "explanation": "URLでは、サーバの接続先を変えるポート番号はホスト名の直後に「:番号」と書きます。ここではホスト名がftp.example.jpですが、その直後に番号はありません。疑問符の後ろのport=123は、接続した後にページへ渡す値です。接続は先頭のhttpsに従うので、既定のTCPポート443を使います。",
    "choiceExplanations": {
      "ア": "21はFTP制御接続のポートである。ホスト名にftpが含まれても，URLのスキームはhttpsである。",
      "イ": "80はHTTPの既定ポートであり，HTTPSを指定している本問では選ばない。",
      "ウ": "port=123はクエリのデータであり，接続先のポートを指定する構文ではない。",
      "エ": "httpsスキームで接続先ポートが明示されていないため，既定のTCP 443へ接続する。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q15",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "Web",
    "topicTags": [
      "Web"
    ],
    "difficulty": 3,
    "question": "WebSocketの説明として，適切なものはどれか。",
    "choices": {
      "ア": "HTTPを拡張したプロトコルであり，通信メッセージはXML形式で記述される。",
      "イ": "URIのスキームにhttp又はhttpsを使用し，HTTPやHTTPSと同じポート番号で通信する。",
      "ウ": "双方向通信を行う仕組みであり，サーバ側からもクライアントにWebSocketの接続開始を要求できる。",
      "エ": "通信はGETメソッドで始まり，クライアントとサーバ間でハンドシェイクをして接続が確立する。"
    },
    "answer": "エ",
    "explanation": "WebSocketは、ブラウザとサーバの両方が、つないだままメッセージを送れる仕組みです。この問題のHTTP/1.1の手順では、ブラウザがGETで通信を開始し、WebSocketへ切り替えたいと伝えます。双方が切替えに合意した後は、同じ接続でチャットなどの情報を送り合えます。",
    "choiceExplanations": {
      "ア": "メッセージはテキストやバイナリを扱え，XMLに限定されない。HTTPによる開始手順とデータ形式を混同しない。",
      "イ": "WebSocketのURIスキームはws又はwssであり，http又はhttpsという記述は誤りである。",
      "ウ": "接続後は双方向に送信できるが，ブラウザからのWebSocket接続はクライアントが開始する。",
      "エ": "HTTP/1.1を使う開始手順ではクライアントがGETによるUpgrade要求を送り，応答を経て接続を確立する。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q16",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "セキュリティ"
    ],
    "difficulty": 3,
    "question": "ICMP Flood攻撃に該当するものはどれか。",
    "choices": {
      "ア": "HTTP GETリクエストを繰り返し送ることによって，攻撃対象のサーバにコンテンツ送信の負荷を掛ける。",
      "イ": "pingコマンドを用いて大量の要求パケットを発信することによって，攻撃対象のサーバに至るまでの回線を過負荷にしてアクセスを妨害する。",
      "ウ": "コネクション開始要求に当たるSYNパケットを大量に送ることによって，攻撃対象のサーバに，接続要求ごとに応答を返すための過大な負荷を掛ける。",
      "エ": "大量のTCPコネクションを確立し，攻撃対象のサーバに接続を維持させ続けることによって，リソースを枯渇させる。"
    },
    "answer": "イ",
    "explanation": "ICMPは、IP通信の到達確認やエラー通知に使う決まりです。ICMP Floodでは、その種類の通信が大量に観測され、回線や機器の処理が圧迫されます。設問ではWebページの要求やTCPの接続要求と区別します。運用では、通信の種類別に量を監視し、異常な増加を確かめます。",
    "choiceExplanations": {
      "ア": "HTTPの要求が多数で、Webページを返す処理に負荷が掛かる説明です。ICMPはHTTPとは別の、IPの通知のための通信です。",
      "イ": "診断やエラー通知に使われるICMPの通信で回線が圧迫される説明です。診断時は、増えている通信の種類を確認します。",
      "ウ": "TCPの接続を始めるときの要求が問題になる説明です。TCPの接続処理が中心なので、ICMPの通信を使うものとは区別します。",
      "エ": "多数のTCP接続を維持する負担が問題になる説明です。この選択肢で使われているのはTCPで、ICMPではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q17",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "認証",
    "topicTags": [
      "認証"
    ],
    "difficulty": 3,
    "question": "認証にクライアント証明書を用いるプロトコルはどれか。",
    "choices": {
      "ア": "EAP-FAST",
      "イ": "EAP-MD5",
      "ウ": "EAP-TLS",
      "エ": "EAP-TTLS"
    },
    "answer": "ウ",
    "explanation": "EAPは、ネットワークへ入る前に利用者や端末を確認するための共通の枠組みです。EAP-TLSでは、サーバに加えてクライアント側も電子証明書を示し、自分が正しい相手であることを確かめます。サーバの証明書で安全な通信を作り、その中で端末がパスワードを出す方式とは区別します。",
    "choiceExplanations": {
      "ア": "EAP-FASTはPACを用いてトンネルを構築する方式であり，クライアント証明書による相互認証を基本とする方式ではない。",
      "イ": "EAP-MD5はチャレンジレスポンスによる認証であり，クライアント証明書を使う方式ではない。",
      "ウ": "TLSでサーバとクライアントの証明書を使い，相互に認証する方式である。",
      "エ": "EAP-TTLSはサーバを証明書で認証し，トンネル内で別方式のクライアント認証を行える。クライアント証明書を必要とする方式ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q18",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "Webセキュリティ",
    "topicTags": [
      "Webセキュリティ"
    ],
    "difficulty": 3,
    "question": "WebサイトがWebブラウザに対して，指定された期間において，当該Webサイトへのアクセスをhttpsで行うように指示するHTTPレスポンスヘッダフィールドはどれか。",
    "choices": {
      "ア": "Content-Security-Policy",
      "イ": "Strict-Transport-Security",
      "ウ": "X-Content-Type-Options",
      "エ": "X-XSS-Protection"
    },
    "answer": "イ",
    "explanation": "HSTSは、ブラウザに「このサイトはこれからもHTTPSで開く」と覚えてもらう機能です。サーバはHTTPSで応答するときに、Strict-Transport-Securityという欄で有効期間を知らせます。有効な間は、利用者がHTTPのURLを開こうとしても、ブラウザは先にHTTPSへ切り替えます。",
    "choiceExplanations": {
      "ア": "CSPは読み込めるリソースやスクリプトの実行元などを制限する仕組みである。",
      "イ": "HSTSを設定するヘッダであり，max-ageで指定する期間，HTTPSでアクセスするようブラウザに伝える。",
      "ウ": "MIMEタイプの推測による解釈を抑止するためのヘッダであり，HTTPSへの固定ではない。",
      "エ": "旧来のブラウザのXSSフィルタに関するヘッダであり，HTTPS利用期間の指定ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q19",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "VPN",
    "topicTags": [
      "VPN"
    ],
    "difficulty": 3,
    "question": "IPsecに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "ESPのトンネルモードを使用すると，暗号化通信の区間において，エンドツーエンドの通信で用いる元のIPヘッダを含めて暗号化できる。",
      "イ": "IKEはIPsecの鍵交換のためのプロトコルであり，ポート番号80が使用される。",
      "ウ": "暗号化アルゴリズムとして，HMAC-SHA1が使用される。",
      "エ": "ホストAとホストBとの間でIPsecによる通信を行う場合，認証や暗号化アルゴリズムを両者で決めるためにESPヘッダではなくAHヘッダを使用する。"
    },
    "answer": "ア",
    "explanation": "ESPは、IPsecでパケットの中身を保護する仕組みです。トンネルモードでは、元のIPの宛先を書いたヘッダまで中に包んで暗号化できます。ルータが途中で通信を届けるために必要な情報は、別の外側のIPヘッダに書きます。中の宛名と外の宛名が分かれます。",
    "choiceExplanations": {
      "ア": "トンネルモードでは元のIPパケット全体をESPの内側に入れるため，元のIPヘッダも暗号化の対象にできる。",
      "イ": "IKEは通常UDP 500を使い，NAT越えではUDP 4500も使う。HTTP用の80ではない。",
      "ウ": "HMAC-SHA1はメッセージ認証に用いる方式であり，データを暗号化するアルゴリズムではない。",
      "エ": "認証・暗号化方式などの合意はIKEによるSAの確立で行う。AHヘッダを交渉用に使うわけではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q20",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "TLS",
    "topicTags": [
      "TLS"
    ],
    "difficulty": 3,
    "question": "TLSに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "TLSで使用するWebサーバのディジタル証明書にはIPアドレスの組込みが必須なので，WebサーバのIPアドレスを変更する場合は，ディジタル証明書を再度取得する必要がある。",
      "イ": "TLSで使用する共通鍵の長さは，128ビット未満で任意に指定する。",
      "ウ": "TLSで使用する個人認証用のディジタル証明書は，ICカードにも格納することができ，利用するPCを特定のPCに限定する必要はない。",
      "エ": "TLSはWebサーバと特定の利用者が通信するためのプロトコルであり，Webサーバへの事前の利用者登録が不可欠である。"
    },
    "answer": "ウ",
    "explanation": "TLSは、ネット上の通信を暗号化し、接続相手を確かめる仕組みです。利用者を証明書で確認する場合、その証明書と対応する秘密鍵をICカードで扱えます。証明書を一台のPCだけに置く場合とは異なり、カードを読み取れる別のPCでも認証に使えます。",
    "choiceExplanations": {
      "ア": "DNS名でサーバを識別する証明書もあるため，IPアドレスの組込みが常に必須とはいえない。",
      "イ": "鍵長は利用する暗号方式で定まり，128ビット未満で任意に指定するものではない。",
      "ウ": "ICカードなどに証明書と対応する秘密鍵を保持し，カードを使える複数のPCでクライアント認証を行う構成にできる。",
      "エ": "サーバ認証だけのTLS接続もあり，利用者の事前登録はTLS自体の必須条件ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q21",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "無線LAN認証",
    "topicTags": [
      "無線LAN認証"
    ],
    "difficulty": 3,
    "question": "利用者認証情報を管理するサーバ1台と複数のアクセスポイントで構成された無線LAN環境を実現したい。PCが無線LAN環境に接続するときの利用者認証とアクセス制御に，IEEE 802.1XとRADIUSを利用する場合の標準的な方法はどれか。",
    "choices": {
      "ア": "PCにはIEEE 802.1Xのサプリカントを実装し，かつ，RADIUSクライアントの機能をもたせる。",
      "イ": "アクセスポイントにはIEEE 802.1Xのオーセンティケータを実装し，かつ，RADIUSクライアントの機能をもたせる。",
      "ウ": "アクセスポイントにはIEEE 802.1Xのサプリカントを実装し，かつ，RADIUSサーバの機能をもたせる。",
      "エ": "サーバにはIEEE 802.1Xのオーセンティケータを実装し，かつ，RADIUSサーバの機能をもたせる。"
    },
    "answer": "イ",
    "explanation": "無線LANの接続では、PCが本人確認を申し出ます。アクセスポイントはネットワークへの入口で、その申出を受けます。利用者の情報を持つサーバに、アクセスポイントがRADIUSで確認を頼みます。このとき、確認を頼むアクセスポイントはRADIUSクライアントです。",
    "choiceExplanations": {
      "ア": "PCはサプリカントだが，RADIUSクライアントとして認証サーバへ要求するのは通常アクセスポイントである。",
      "イ": "アクセスポイントは接続を制御するオーセンティケータであり，RADIUSクライアントとしてサーバに認証を依頼する。",
      "ウ": "アクセスポイントは利用者端末側のサプリカントではなく，接続を制御するオーセンティケータとなる。",
      "エ": "サーバは認証サーバであり，端末の接続を直接制御するオーセンティケータはアクセスポイントである。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q22",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "ネットワーク冗長化",
    "topicTags": [
      "ネットワーク冗長化"
    ],
    "difficulty": 3,
    "question": "ネットワークインタフェースカード（NIC）のチーミングの説明として，適切なものはどれか。",
    "choices": {
      "ア": "処理能力を超えてフレームを受信する可能性があるとき，一時的に送信の中断を要求し，受信バッファがあふれないようにする。",
      "イ": "接続相手のNICが対応している通信規格又は通信モードの違いを自動的に認識し，最適な速度で通信を行うようにする。",
      "ウ": "ソフトウェアでNICをエミュレートし，1台のコンピュータに搭載している物理NICの数以上のネットワークインタフェースを使用できるようにする。",
      "エ": "一つのIPアドレスに複数のNICを割り当て，負荷分散，帯域の有効活用，及び耐障害性の向上を図る。"
    },
    "answer": "エ",
    "explanation": "NICは、コンピュータをネットワークにつなぐ部品です。NICチーミングでは、複数の部品を一つの接続として扱い、同じIPアドレスを使います。利用できる回線に通信を振り分けたり、片方の回線が止まったときにもう一方で通信を続けたりできます。",
    "choiceExplanations": {
      "ア": "受信側が送信を一時停止させるフロー制御の説明であり，複数NICをまとめるチーミングではない。",
      "イ": "通信速度や全二重・半二重などを調整するオートネゴシエーションの説明である。",
      "ウ": "仮想的なネットワークインタフェースを作る説明であり，物理NICを束ねるチーミングとは異なる。",
      "エ": "複数NICを論理的にまとめ，設定に応じて通信分散や障害時の切替えを行う。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q23",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "コンピュータ構成",
    "topicTags": [
      "コンピュータ構成"
    ],
    "difficulty": 3,
    "question": "1台のCPUの性能を1とするとき，そのCPUをn台用いたマルチプロセッサの性能Pが，\n\nP＝n／{1＋(n－1)a}\n\nで表されるとする。ここで，aはオーバヘッドを表す定数である。例えば，a＝0.1，n＝4とすると，P≒3なので，4台のCPUから成るマルチプロセッサの性能は約3になる。この式で表されるマルチプロセッサの性能には上限があり，nを幾ら大きくしてもPはある値以上には大きくならない。a＝0.1の場合，Pの上限は幾らか。",
    "choices": {
      "ア": "5",
      "イ": "10",
      "ウ": "15",
      "エ": "20"
    },
    "answer": "イ",
    "explanation": "CPUの台数をnとし、増やした場合の調整の負担はa＝0.1です。式に入れるとP＝n÷(0.9＋0.1n)です。上下をnで割るとP＝1÷(0.9/n＋0.1)です。台数が増えるほど0.9/nは0に近づきます。残る0.1で1を割った10が上限です。",
    "choiceExplanations": {
      "ア": "a＝0.1の逆数は10であり，5は与えられた式の極限値ではない。",
      "イ": "分母と分子をnで割るとP＝1／{a＋(1－a)/n}となり，nを大きくすると1/a＝10に近づく。",
      "ウ": "a＝0.1ではP＝1／{0.1＋0.9/n}なので，15へは到達できない。",
      "エ": "nを増やしても正のオーバヘッドaが残るため，上限20にはならない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true
  },
  {
    "id": "nw-2018a-am2-q24",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "信頼性",
    "topicTags": [
      "信頼性"
    ],
    "difficulty": 3,
    "question": "全国に分散しているシステムを構成する機器の保守に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "故障発生時に遠隔保守を実施することによって駆付け時間が不要になり，MTBFは長くなる。",
      "イ": "故障発生時に行う機器の修理によって，MTBFは長くなる。",
      "ウ": "保守センタを1か所集中から分散配置に変えて駆付け時間を短縮することによって，MTTRは短くなる。",
      "エ": "予防保守を実施することによって，MTTRは短くなる。"
    },
    "answer": "ウ",
    "explanation": "MTBFは、故障していない期間の平均です。MTTRは、故障してから使える状態へ戻すまでの時間の平均です。保守センタを各地に置けば、担当者が現場へ着くまでを短くできます。故障の起こりやすさを変える対策ではなく、故障後の時間を短くする対策です。",
    "choiceExplanations": {
      "ア": "故障後の駆付け時間の短縮は修復時間に影響する。故障間隔を表すMTBFを直接長くする説明ではない。",
      "イ": "故障した機器の復旧は修理であり，それだけで平均故障間隔が長くなるとはいえない。",
      "ウ": "駆付けに要する時間を短縮すれば，故障から復旧までの平均修復時間MTTRを短くできる。",
      "エ": "予防保守は故障を未然に防ぐための活動であり，故障後の修復時間が短くなるとは限らない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2018a-am2-q25",
    "exam": "nw",
    "session": "am2",
    "year": 2018,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "システム開発",
    "topicTags": [
      "システム開発"
    ],
    "difficulty": 3,
    "question": "ソフトウェアのリファクタリングの説明はどれか。",
    "choices": {
      "ア": "外部から見た振る舞いを変更せずに保守性が高いプログラムに書き直す。",
      "イ": "ソースコードから設計書を再作成する。",
      "ウ": "ソフトウェア部品を組み合わせてシステムを開発する。",
      "エ": "プログラムの修正が他の部分に影響していないかどうかをテストする。"
    },
    "answer": "ア",
    "explanation": "リファクタリングは、プログラムの外から見える動きを変えず、中の書き方を整えることです。例えば同じ計算が何か所にも書かれていれば、一つにまとめます。使う人に返す結果は同じに保ち、後から変更したり調べたりしやすくします。",
    "choiceExplanations": {
      "ア": "外部仕様を保ったまま内部構造を改善し，読みやすさや変更のしやすさを高める。",
      "イ": "ソースコードから設計情報を取り出すのはリバースエンジニアリングの説明である。",
      "ウ": "既存の部品を組み合わせる開発の説明であり，既存コードの内部構造改善ではない。",
      "エ": "変更で既存機能が壊れていないか確認するのは回帰テストの説明である。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  }
];
