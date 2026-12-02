import type { Question } from "@/lib/questions/types";

export const CHUSHO_2025_F_QUESTIONS: Question[] = [
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q1",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 1,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "USB",
    "topicTags": [
      "USB"
    ],
    "difficulty": 3,
    "question": "PC やスマートフォンなどに周辺機器を接続するUSB に関する記述の正誤の組み合わせとして、最も適切なものを下記の解答群から選べ。ａ　USB は、上位規格のポートに下位規格のケーブルを介して下位規格の周辺機器を接続する場合、通信速度は最も上位の規格に依存する。ｂ　USB は、PC やスマートフォンなどの電源を入れたまま周辺機器が接続できるホットプラグ対応のシリアルインタフェースである。ｃ　USB Type-C のコネクタは、PC やスマートフォンなどのUSB Type-C のポートに上下どちらの向きでも差し込むことができる。ｄ　すべてのUSB Type-C のポートは、USB Power Delivery 規格に対応しているので、USB Type-C のケーブルを介して外部ディスプレイモニタに映像を出力することができる。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：誤　　ｄ：正",
      "イ": "ａ：正　　ｂ：誤　　ｃ：正　　ｄ：誤",
      "ウ": "ａ：誤　　ｂ：正　　ｃ：正　　ｄ：誤",
      "エ": "ａ：誤　　ｂ：正　　ｃ：誤　　ｄ：正",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：正"
    },
    "answer": "ウ",
    "explanation": "USBは、パソコンなどと周辺機器を接続し、データを順に送る規格です。端子、ケーブル、機器のそれぞれが使える速度のうち、実際に使えるのは共通する範囲です。電源を入れたまま接続でき、Type-C端子は上下を気にせず差せます。ただし、Type-Cという形だけでは、電力供給や映像出力への対応までは分かりません。",
    "choiceExplanations": {
      "ア": "ｂは正しいです。ａは速い側だけで通信速度を決める点が違います。ｃのType-C端子は上下どちらでも差せ、ｄの給電・映像機能は機器ごとに対応を確認します。",
      "イ": "ｃとｄの判定は合います。ａは通信の速さを遅い機器やケーブルにも合わせるため誤りで、ｂの電源を入れたまま差せる性質は正しいです。",
      "ウ": "ａは共通して使える速度が上限、ｂは電源を入れたまま接続可、ｃは上下両方可、ｄはType-C端子があっても給電規格や映像出力が使えるとは限りません。",
      "エ": "ａとｂは合います。ｃのType-Cは端子の上下を選ばず使えます。ｄは端子の形と、機器がサポートする機能を混同しています。",
      "オ": "ｃは正しいです。ｂのホットプラグとは電源を入れたまま差せることです。また、映像出力や給電は、同じ形の端子があるだけでは保証されません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q2",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 2,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "仮想化",
    "topicTags": [
      "仮想化"
    ],
    "difficulty": 3,
    "question": "クラウドコンピューティングにおいて、仮想化技術はIT リソースの効率的な活用を支えている。仮想化技術に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "コンテナは、物理マシン上に直接、仮想化ソフトウェアを動作させ、その上で1 つ以上のゲストOS を稼働させる技術である。",
      "イ": "コンテナは、ホストOS 上に仮想化ソフトウェアを動作させ、その上で1 つ以上のゲストOS を稼働させる技術である。",
      "ウ": "ハイパーバイザは、アプリケーションやライブラリなどをパッケージ化し、ホストOS のカーネルを直接利用することで、ゲストOS なしでアプリケーションを稼働させる技術である。",
      "エ": "ハイパーバイザは、単一の物理マシン上に1 つ以上の仮想マシンを稼働させる技術である。"
    },
    "answer": "エ",
    "explanation": "一台の物理的なコンピュータの中で複数の仮想マシンを動かす仕組みを管理するのが、ハイパーバイザです。仮想マシンには、それぞれ独立したOSを動かせます。コンテナではアプリと必要な部品をまとめ、土台となるOSの中核部分を共用します。",
    "choiceExplanations": {
      "ア": "物理マシンの上で直接仮想化ソフトを動かし、仮想マシンごとにOSを動かすのは、ハイパーバイザを使った仮想マシンの方式です。",
      "イ": "OSの上に仮想化ソフトウェアを入れ、その上で別のOSを稼働させるのは「ホスト型」の仮想マシンです。コンテナはOSの中核を共用します。",
      "ウ": "アプリと部品をひとまとめにし、ホストOSのカーネルを使うのはコンテナの特徴です。ハイパーバイザは仮想マシンを動かす側です。",
      "エ": "ハイパーバイザを使うと、単一の物理マシンの計算能力や記憶領域を分け、複数の仮想マシンで使えます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q3",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 3,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "RFID",
    "topicTags": [
      "RFID"
    ],
    "difficulty": 3,
    "question": "RFID は、検品や棚卸などの業務で商品の識別に用いられる技術である。RFIDに関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "RF タグのメモリの型には、リードオンリー型、ライトワンス・リードメニー型、リード・ライト型がある。",
      "イ": "カメラによる画像処理を利用して、複数のRF タグのデータを一括して読み取ることができる。",
      "ウ": "赤外線を利用して、複数のRF タグのデータを一括して読み取ることができる。",
      "エ": "パッシブタグは、内蔵電源を用いて無線信号を発信できる。"
    },
    "answer": "ア",
    "explanation": "RFIDは、商品などに付けた小さなRFタグと、読み取り機を電波でやり取りさせて物を識別するしくみです。タグのメモリには、読むだけのもの、最初の一度だけ書けるもの、何度も読み書きできるものがあります。",
    "choiceExplanations": {
      "ア": "リードオンリーは読取専用、ライトワンス・リードメニーは一度書いた後は何度も読める型、リード・ライトは読み書きできる型です。",
      "イ": "一度に複数のタグを読むことは可能ですが、RFIDはカメラではなく、電波を使ってタグに記録された情報を読みます。",
      "ウ": "RFIDで使うのは、読み取り機とタグの間で送受信する電波です。赤外線を当てる方式の説明ではありません。",
      "エ": "パッシブタグは電池を内蔵せず、読み取り機からの電波で得た電力を利用します。内蔵電源を用いるのはアクティブタグです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q4",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 4,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "Web API",
    "topicTags": [
      "Web API"
    ],
    "difficulty": 3,
    "question": "Web アプリケーションにおいて、クライアントとサーバ間のデータ交換に関する記述の正誤の組み合わせとして、最も適切なものを下記の解答群から選べ。ａ　REST は、HTTP メソッドを用いることなく、Web アプリケーションを通じてサーバOS が提供する各機能を利用する仕組みである。ｂ　Web API は、HTML とCSS を使用して、クライアント上で動的なWeb ページ表示を可能にする仕組みである。ｃ　JSON は、Web アプリケーションのデータ交換に使用されているデータ形式の1 つである。ｄ　HTTP は、リクエストを送信するクライアントとレスポンスを返すサーバが、HTML 文書などをやり取りするために用いられるプロトコルである。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：誤　　ｄ：正",
      "イ": "ａ：正　　ｂ：誤　　ｃ：正　　ｄ：正",
      "ウ": "ａ：正　　ｂ：誤　　ｃ：誤　　ｄ：誤",
      "エ": "ａ：誤　　ｂ：正　　ｃ：正　　ｄ：誤",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：正"
    },
    "answer": "オ",
    "explanation": "ブラウザなどのクライアントがサーバへ要求を送り、サーバが返す通信の約束がHTTPです。データの書き方にはJSONなどがあります。RESTはWebでたとえばGETなどを使って情報を扱う設計の考え方で、Web APIはアプリがほかのシステムの機能やデータを使うための窓口です。正しいのはｃとｄです。",
    "choiceExplanations": {
      "ア": "ｄのHTTPは正しいですが、ａはHTTPメソッドを使わないとする点が違います。また、JSONはデータ交換に使えるのでｃは正しいです。",
      "イ": "ｂ・ｃ・ｄの判断は合います。ａのRESTをHTTPで使う場合、GETなど、何をするかを指定するメソッドを利用します。",
      "ウ": "ａのRESTをHTTPメソッドなしの仕組みとする点が違います。ｃのJSONはデータ形式、ｄのHTTPは文書などをやり取りする決まりです。",
      "エ": "ｃは正しいです。ｂのWeb APIはデータなどを利用する窓口で、HTMLとCSSでページを表示する仕組みという意味ではありません。ｄも正しいです。",
      "オ": "ａとｂはRESTとWeb APIの説明が合いません。ｃは交換するデータの書き方、ｄは要求と応答をやり取りする通信の決まりなので正しいです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q5",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 5,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "通信プロトコル",
    "topicTags": [
      "通信プロトコル"
    ],
    "difficulty": 3,
    "question": "情報ネットワークで用いられる通信プロトコルに関する記述とその用語の組み合わせとして、最も適切なものを下記の解答群から選べ。ａ　データ転送において信頼性よりも速度を重視し、通信の確認や再送制御を行わず、リアルタイム性が求められる場面で用いられる通信プロトコル。ｂ　ネットワークに接続する機器に、IP アドレスなど通信に必要な設定情報を自動的に割り当てるために用いられる通信プロトコル。ｃ　ネットワーク上で、正しい宛先にデータパケットを届けるために必要な経路選択およびアドレス指定を行うために用いられる通信プロトコル。",
    "choices": {
      "ア": "ａ：TCPｂ：SNMPｃ：ARP",
      "イ": "ａ：TCPｂ：SNMPｃ：IP",
      "ウ": "ａ：UDPｂ：DHCPｃ：ARP",
      "エ": "ａ：UDPｂ：DHCPｃ：IP",
      "オ": "ａ：UDPｂ：SNMPｃ：ARP"
    },
    "answer": "エ",
    "explanation": "プロトコルとは、機器同士が通信するための約束です。UDPは到着の確認や再送をせず、音声や映像など速さが大切な場面に向きます。DHCPは機器が通信できるようIPアドレスなどを自動で渡します。IPは、送り先のアドレスに向けて、データの小さなまとまりをネットワーク間で届けるのに使われます。",
    "choiceExplanations": {
      "ア": "TCPは届いたことの確認などを行い、SNMPは機器の監視や管理に使います。ARPは、同じネットワークでIPアドレスから機器のMACアドレスを調べる仕組みです。",
      "イ": "ｃのIPは合います。ａは確認や再送を行わないUDP、ｂは通信の設定を自動で渡すDHCPなので、TCPとSNMPではありません。",
      "ウ": "ａのUDPとｂのDHCPは合います。ｃはネットワークをまたいで宛先へ届けるIPです。ARPは近くのネットワーク内で相手の機器のアドレスを調べるのに使います。",
      "エ": "ａは速さを優先するUDP、ｂは設定を配るDHCP、ｃは宛先の指定にIPアドレスを使うIPです。",
      "オ": "UDPは合います。SNMPは機器の管理に使うもので、ｂの設定の自動配布はDHCPです。ｃもARPではなくIPです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q6",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 6,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "ブロックチェーン",
    "topicTags": [
      "ブロックチェーン"
    ],
    "difficulty": 3,
    "question": "ブロックチェーン技術に関する記述の正誤の組み合わせとして、最も適切なものを下記の解答群から選べ。ａ　コンソーシアム型ブロックチェーンでは、誰もがブロックチェーン上のデータを読むことも書き込むこともできる。ｂ　パブリック型ブロックチェーンでは、ブロックチェーンにデータを書き込むために、コンセンサスアルゴリズムによる正当性の承認が必要になる。ｃ　プライベート型ブロックチェーンでは、ブロックチェーンにデータを書き込むために、ネットワーク参加者全員による承認が必ず必要になる。ｄ　NFT は、契約または合意の条件に基づき、ブロックチェーン上で自動的に取引を処理・実行・記録するコンピュータプログラムである。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：正　　ｄ：誤",
      "イ": "ａ：正　　ｂ：誤　　ｃ：誤　　ｄ：正",
      "ウ": "ａ：誤　　ｂ：正　　ｃ：誤　　ｄ：誤",
      "エ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：正",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：誤"
    },
    "answer": "ウ",
    "explanation": "ブロックチェーンは、取引などの記録をブロックごとにつなぎ、参加者で共有する仕組みです。誰でも参加できるパブリック型でも、どの記録を正しいとみなすかを決める共通の仕組みが必要です。これをコンセンサスアルゴリズムといいます。正しい記述はｂだけです。",
    "choiceExplanations": {
      "ア": "コンソーシアム型は、複数の組織などが運営し、参加や書き込みを制限できます。プライベート型でも参加者全員の承認をいつも必要とするわけではありません。",
      "イ": "ｂのパブリック型でも共通の合意の仕組みを使います。ｄの自動で取引の条件を実行するプログラムはスマートコントラクトです。",
      "ウ": "ａは参加者が制限されるため誤り、ｂは記録に共通の承認手順があるため正しいです。ｃには全員承認の決まりがなく、ｄはNFTではなくスマートコントラクトです。",
      "エ": "ｃの承認の方法は、プライベート型で決めた運営ルールによります。全員の承認が必須とはいえません。ｄのNFTは個々を見分けられるトークンです。",
      "オ": "ａとｄの判定は合います。ｂは、広く参加できる方式であるほど、どの書き込みを認めるかの共通ルールが必要です。ｃの全員承認は必須ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q7",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 7,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "ソフトウェアテスト",
    "topicTags": [
      "ソフトウェアテスト"
    ],
    "difficulty": 3,
    "question": "利用者に品質の高い情報システムを提供するために、ソフトウェアのテストは欠かせない。テストに関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "アルファテストでは、システム開発の最終段階で、開発中のソフトウェアを利用者に提供し、実際に使用してもらって、システム要件を満たしているかを検証する。",
      "イ": "回帰テストでは、大量アクセスなどの負荷をかけて応答時間や資源利用状況などを測定し、高負荷状況でのソフトウェアの振る舞いを検証する。",
      "ウ": "境界値分析とは、データを有効値と無効値のグループに分け、おのおののグループから代表値を1 つずつ選んでテストする技法である。",
      "エ": "ドライバとは、上位モジュールから下位モジュールへと順に結合してテストを実施する際、呼び出し先の下位のモジュールが未完成の場合、その代わりとなるテスト用ダミーモジュールのことである。",
      "オ": "ホワイトボックステストでは、モジュール内の分岐や繰り返しなど、内部ロジックの正しさを検証する。"
    },
    "answer": "オ",
    "explanation": "ソフトウェアのテストは、使う人から見た入力と結果を調べる方法と、プログラムの中も見て調べる方法に分けられます。ホワイトボックステストでは中身を見て、条件による分かれ道や、処理を繰り返す部分が、狙いどおりに働くかを確かめます。",
    "choiceExplanations": {
      "ア": "開発の終盤に一般の利用者などへ試用版を提供し、実際に使ってもらうのは通常ベータテストです。アルファテストはそれより早い段階で開発側の管理下などで行います。",
      "イ": "多くのアクセスがある場面で応答時間などを見るのは負荷テストです。回帰テストでは、変更によって既存の機能が壊れていないかを再確認します。",
      "ウ": "有効・無効のグループを分けて代表値を試すのは同値分割法です。境界値分析では、例えば入力可能な上限の直前、ちょうど、直後などを試します。",
      "エ": "下位の呼び出し先の代わりをするのがスタブです。ドライバは、テストする機能を呼び出す上位の側の代わりをします。",
      "オ": "ホワイトボックステストでは、ソフトウェアの内部を見て、条件が真と偽の両方で処理が正しいかや、繰り返しの動作を確認します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q8",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 8,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "IoT",
    "topicTags": [
      "IoT"
    ],
    "difficulty": 3,
    "question": "IoT に関する記述の正誤の組み合わせとして、最も適切なものを下記の解答群から選べ。ａ　エッジコンピューティングは、IoT 機器や、その近くに配置したコンピュータでデータを処理する技術である。ｂ　IoT 機器に使用されるすべてのワンボードマイコンには、OS としてLinux が組み込まれている。ｃ　IoT 機器の構成要素の1 つであるサーミスタは、方位センサーである。ｄ　LPWA（Low Power Wide Area）は、広範囲をカバーし、低消費電力で運用できる通信技術である。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：誤　　ｄ：正",
      "イ": "ａ：正　　ｂ：誤　　ｃ：正　　ｄ：誤",
      "ウ": "ａ：正　　ｂ：誤　　ｃ：誤　　ｄ：正",
      "エ": "ａ：誤　　ｂ：正　　ｃ：誤　　ｄ：誤",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：正"
    },
    "answer": "ウ",
    "explanation": "IoT機器は、測った情報を通信で送れる機器です。データを機器の近くで先に処理すれば、遠いコンピュータに全部を送る必要が減ります。これがエッジコンピューティングです。電力が少なくても遠くと通信できるLPWAもIoTで使われます。正しい記述はａとｄです。",
    "choiceExplanations": {
      "ア": "ａとｄは合いますが、ｂのマイコンがすべてLinuxを使うという点が違います。別のOSを使うものや、OSを使わないものもあります。",
      "イ": "ａ・ｂは合います。ｃのサーミスタは温度で抵抗が変わる部品です。ｄのLPWAは少ない電力で広い範囲をカバーするので正しいです。",
      "ウ": "ａは機器の近くで処理するため正しく、ｂはすべてLinuxとするので誤りです。ｃは温度と方位を混同し、ｄは少ない電力で広範囲をカバーする説明なので正しいです。",
      "エ": "ａはセンサーなどがある機器に近いところで処理するので正しいです。また、ｄのLPWAも、広い地域に設置した機器と少ない電力で通信するために使えます。",
      "オ": "ｄは正しいです。ａの機器の近くで処理する方法も正しく、ｃのサーミスタが測るのは方位ではなく温度です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q9",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 9,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "稼働率",
    "topicTags": [
      "稼働率"
    ],
    "difficulty": 3,
    "question": "稼働率が同じ装置Ｘを3 台組み合わせたシステムを以下のａ～ｃに示す。システ\nム全体の稼働率を高い順に並べたものとして、最も適切なものを下記の解答群から\n選べ。\n　ただし、装置Ｘの稼働率は0 より大きく1 未満であり、直列で接続されている部\n分はそれらの装置が同時に稼働しているときだけ稼働しているとみなし、並列に接\n続されている部分はどちらか一方が稼働していれば稼働しているとみなす。\nａ　\nｂ　\nｃ",
    "choices": {
      "ア": "ａ、ｂ、ｃ",
      "イ": "ｂ、ａ、ｃ",
      "ウ": "ｂ、ｃ、ａ",
      "エ": "ｃ、ａ、ｂ",
      "オ": "ｃ、ｂ、ａ"
    },
    "answer": "オ",
    "explanation": "1台の稼働率をｐとし、装置の稼働が互いに独立の場合の通常の計算を使います。直列では全部が動く確率を掛け、並列では「全部が止まる確率」を1から引きます。ａは3台直列でｐ³です。ｂは2台並列の部分と1台が直列なので、｛1−（1−ｐ）²｝×ｐ＝2ｐ²−ｐ³です。ｃは「2台直列」と「単独1台」の二つが並列なので、1−（1−ｐ²）（1−ｐ）＝ｐ＋ｐ²−ｐ³です。\n\nｂ−ａは2ｐ²（1−ｐ）、ｃ−ｂはｐ（1−ｐ）です。どちらも0＜ｐ＜1のとき正なので、ｃ、ｂ、ａの順です。",
    "choiceExplanations": {
      "ア": "ａは3台すべてが動くときだけ動くので、並列部分があるほかの二つより稼働率は低くなります。",
      "イ": "ｃは下の1台だけが動いても全体が動くので、ａより稼働率が高くなります。ｃを最下位とはできません。",
      "ウ": "ｂは並列部分が動いても、後ろの1台が止まれば全体が止まります。ｃには下の1台だけで動く経路もあり、計算するとｃの方が高いです。",
      "エ": "ｃが一番高い点は合っています。ａの3台直列では、どれか1台が止まるだけで全体が止まるため、ｂより低くなります。",
      "オ": "ｃ、ｂ、ａです。例えば1台の稼働率を0.5とすれば、ｃは0.625、ｂは0.375、ａは0.125です。差の式から、ほかの0と1の間の値でも順番は同じです。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/keiei-joho/2025-F-q9-p9.png"
    ],
    "imageAltTexts": [
      "公式問題PDFの第9ページ。第9問の表・図・解答群を含む。"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q10",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 10,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "信頼性設計",
    "topicTags": [
      "信頼性設計"
    ],
    "difficulty": 3,
    "question": "情報システムの信頼性設計に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "フェイルオーバとは、故障や障害が発生したときに、一部の機能を低下させても、限定的ながら重要な機能だけでも稼働し続けるように設計することである。",
      "イ": "フォールトアボイダンスとは、部品一つ一つの信頼性を高めることで、故障や障害が発生しないように設計することである。",
      "ウ": "フォールトトレランスとは、人為的な操作ミスがあっても危険が生じず、システムに異常が起こらないように設計することである。",
      "エ": "フォールトマスキングとは、故障や障害が発生したときに、システムの被害を最小限にとどめるように設計することである。",
      "オ": "フォールバックとは、故障や障害が発生したときに、待機系システムが処理を継続するように設計することである。"
    },
    "answer": "イ",
    "explanation": "システムの信頼性を高める方法には、故障そのものを起こりにくくする方法と、故障が起きてもサービスを続けられるようにする方法があります。信頼できる部品を選ぶなどして故障を未然に避けるのがフォールトアボイダンスです。",
    "choiceExplanations": {
      "ア": "機能を減らしても大切な処理を続ける考え方は、フェイルソフトや縮退運転です。フェイルオーバは予備の機器などへの切替えです。",
      "イ": "故障しにくい部品を使うなど、故障が起きる可能性そのものを下げるのがフォールトアボイダンスです。",
      "ウ": "操作を誤ったときでも危険にならない仕組みはフールプルーフです。フォールトトレランスは、一部が故障しても処理を続けられるようにする考え方です。",
      "エ": "フォールトマスキングは、一部の異常を予備の回路や多数決などで隠し、外から見た出力を正しく保つ方法です。被害を小さくするという説明だけでは、この用語を表せません。",
      "オ": "待機していた機器に処理を切り替えるのはフェイルオーバです。フォールバックは、制限のある代わりの動作などに切り替えて処理を続けることです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q11",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 11,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "正規化",
    "topicTags": [
      "正規化"
    ],
    "difficulty": 3,
    "question": "以下に示す表は、ある学校における特定の期間中の開講講座の一覧である。この\n表に関する正規化の観点からの記述の正誤の組み合わせとして、最も適切なものを\n下記の解答群から選べ。なお、この表の主キーは「開講コード」であり、また、それ\nぞれの講師は開講コードの異なる同一名の講座を担当することがある。\n開講コード\n講座コード\n講座名\n講師コード\n講師\nMIS01\nC01\n経営情報システム入門\nT01\n中小　太郎\nMIS02\nC01\n経営情報システム入門\nT01\n中小　太郎\nMIS03\nC01\n経営情報システム入門\nT02\n診断　次郎\nMIS04\nC01\n経営情報システム入門\nT02\n診断　次郎\nMIS05\nC01\n経営情報システム入門\nT03\n連合　三郎\nMIS06\nC01\n経営情報システム入門\nT03\n連合　三郎\nMIS07\nC02\n経営情報システム実践\nT01\n中小　太郎\nMIS08\nC02\n経営情報システム実践\nT02\n診断　次郎\nMIS09\nC02\n経営情報システム実践\nT03\n連合　三郎\nａ　第1 正規形である。\nｂ　第2 正規形である。\nｃ　第3 正規形である。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：正",
      "イ": "ａ：正　　ｂ：正　　ｃ：誤",
      "ウ": "ａ：正　　ｂ：誤　　ｃ：正",
      "エ": "ａ：正　　ｂ：誤　　ｃ：誤",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：誤"
    },
    "answer": "イ",
    "explanation": "正規化は、表に同じ説明を何度も書いて更新の食い違いが起こるのを防ぐための整理です。この表は、1つの欄に1つの値しかないので第1正規形を満たします。どの行かを決める主キーが開講コード一つなので、主キーの一部だけで決まる項目はなく、第2正規形も満たします。\n\nただし、講座名は講座コード、講師名は講師コードで決まります。主キーから別の項目を経由して名前が決まるため、第3正規形ではありません。",
    "choiceExplanations": {
      "ア": "ａ・ｂは正しいです。講座コードＣ01の講座名が複数の開講に繰り返し書かれているように、主キー以外のコードで決まる名前があるため、第3正規形ではありません。",
      "イ": "ａは各欄に一つの値があるので正しく、ｂは主キーに一部だけという部分がないので正しいです。講師コードから講師名が決まるなどの関係が残るのでｃは誤りです。",
      "ウ": "第3正規形では第2正規形の条件も満たす必要があります。また、この表ではｂが正しく、ｃが誤りです。",
      "エ": "開講コードという一つの項目が主キーです。複数の項目を組み合わせた主キーの一部だけで決まるという問題がないため、第2正規形を満たします。",
      "オ": "開講コードや講師名など、どの欄にもそれぞれ一つの値が入っています。したがって、第1正規形のａは正しいです。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/keiei-joho/2025-F-q11-p11.png"
    ],
    "imageAltTexts": [
      "公式問題PDFの第11ページ。第11問の表・図・解答群を含む。"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q12",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 12,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "SQL",
    "topicTags": [
      "SQL"
    ],
    "difficulty": 3,
    "question": "あるメーカーでは、カスタマーサポートや新製品のプロモーションなどのため\nに、Web サイトを通じて顧客にユーザ登録と購入した商品の登録を働きかけてい\nる。以下に示す「登録ユーザ」表は、ユーザ登録済みの顧客に関するデータを表し、\nまた「商品登録管理」表は、ユーザ登録済みの顧客が自身で登録した、購入済み商品\nに関するデータを表している。なお、ユーザ登録をしている顧客の中には、商品登\n録を行っていない者もいる。\n登録ユーザ\n顧客ID\nアカウント名\n氏名\nC0001\nkeizai.ichiro\n経済 一郎\nC0002\nseisaku.jiro\n政策 次郎\nC0003\nzaimu.saburo\n財務 三郎\nC0004\nkaikei.haruka\n会計 春香\nC0005\nkeiei.natsumi\n経営 夏美\nC0006\nun-ei.akiko\n運営 秋子\nC0007\nhomu.fuyumi\n法務 冬美\n…\n…\n…\n商品登録管理\n管理番号\n顧客ID\n商品コード\n製造番号\n1\nC0004\nP102\n2001U\n2\nC0003\nP103\n3020A\n3\nC0004\nP102\n2012X\n4\nC0006\nP101\n1098Z\n5\nC0001\nP101\n1051B\n6\nC0007\nP104\n4035K\n7\nC0006\nP103\n3077C\n8\nC0004\nP102\n2073Y\n9\nC0006\nP103\n3099G\n10\nC0004\nP101\n1022S\n…\n…\n…\n…\n　この2 つのデータから、登録ユーザごとの商品登録状況を確認するために、次に\n示す「購入商品登録状況」表を得ることを考える。\n\n購入商品登録状況\n顧客ID\nアカウント名\n商品コード\n登録台数\nC0001\nkeizai.ichiro\nP101\n1\nC0002\nseisaku.jiro\n0\nC0003\nzaimu.saburo\nP103\n1\nC0004\nkaikei.haruka\nP102\n3\nC0004\nkaikei.haruka\nP101\n1\nC0005\nkeiei.natsumi\n0\nC0006\nun-ei.akiko\nP103\n2\nC0006\nun-ei.akiko\nP101\n1\nC0007\nhomu.fuyumi\nP104\n1\n…\n…\n…\n…\n　以下のSQL 文の空欄①と②に入る語句の組み合わせとして、最も適切なものを\n下記の解答群から選べ。ただし、「購入商品登録状況」表の空欄は、データがないこ\nとを意味する。\n【SQL 文】\nSELECT\n　登録ユーザ. 顧客ID，\n　登録ユーザ. アカウント名，\n　商品登録管理. 商品コード，\n　COUNT（商品登録管理. 商品コード）　AS　登録台数\nFROM\n　登録ユーザ \n①\n 商品登録管理\n　　ON　登録ユーザ. 顧客ID = 商品登録管理. 顧客ID\nGROUP BY \n②\nORDER BY　登録ユーザ. 顧客ID　ASC，登録台数　DESC;",
    "choices": {
      "ア": "①：INNER JOIN　　②：登録ユーザ. 顧客ID，商品登録管理. 商品コード",
      "イ": "①：INNER JOIN　　②：登録ユーザ. 顧客ID，登録台数",
      "ウ": "①：RIGHT OUTER JOIN　　②：登録ユーザ. 顧客ID",
      "エ": "①：LEFT OUTER JOIN　　②：登録ユーザ. 顧客ID，商品登録管理. 商品コード",
      "オ": "①：LEFT OUTER JOIN　　②：登録ユーザ. 顧客ID，登録台数"
    },
    "answer": [
      "ア",
      "イ",
      "ウ",
      "エ",
      "オ"
    ],
    "explanation": "2025年9月2日の公式訂正で、問題が不適切だったとして全受験者の解答を正解とする扱いになりました。どの選択肢を選んでも得点します。集計の考え方としては、購入品を一つも登録していない人も左の登録ユーザ表に残す必要があるため、左外部結合を使います。登録者と商品ごとに分け、右の表にある商品コードだけを数えると、未登録者を0件で残せます。\n\nエは結合と集計の単位が目的に近いものです。ただし、選び出すアカウント名を集計項目に明示していないなど、SQLの実行環境や制約によっては同じように扱えません。特定の肢だけを公式正答とすることはできません。",
    "choiceExplanations": {
      "ア": "採点上は正解です。集計方法としての内部結合は、商品登録がないＣ0002などを結果から落としてしまいます。",
      "イ": "採点上は正解です。内部結合では登録のない人が消えます。また登録台数は件数を数えた結果なので、それを商品コードの代わりにして商品ごとにまとめることはできません。",
      "ウ": "採点上は正解です。右外部結合は右側の商品登録表を残すため、左の登録ユーザ表だけに載っている人を残す目的と合いません。",
      "エ": "採点上は正解です。左外部結合と顧客・商品コードでの区分は目的に近いです。表示するアカウント名の扱いは、データベースがどの項目が他の項目によって決まるとみなすかに関わります。",
      "オ": "採点上は正解です。左外部結合なら商品登録がない人も残りますが、登録台数は計算した結果です。商品コード別に分けるための項目にはなりません。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "officialReferenceUrls": [
      "https://www.jf-cmca.jp/attach/test/r07/seikai_teisei_20250902.pdf"
    ],
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/keiei-joho/2025-F-q12-p12.png",
      "/images/questions/chusho-kigyo-shindanshi/2025/keiei-joho/2025-F-q12-p13.png",
      "/images/questions/chusho-kigyo-shindanshi/2025/keiei-joho/2025-F-q12-p14.png"
    ],
    "imageAltTexts": [
      "公式問題PDFの第12ページ。第12問の表・図・解答群を含む。",
      "公式問題PDFの第13ページ。第12問の表・図・解答群を含む。",
      "公式問題PDFの第14ページ。第12問の表・図・解答群を含む。"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q13",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 13,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "開発手法",
    "topicTags": [
      "開発手法"
    ],
    "difficulty": 3,
    "question": "システム開発手法に関する記述の正誤の組み合わせとして、最も適切なものを下記の解答群から選べ。ａ　デイリースクラムでは、スプリントの成果をステークホルダーに提示し、フィードバックを得る。ｂ　ローコード開発では、システムの全体像をモデル化し、優先度を付けた機能単位で計画、設計、構築を反復的に行う。ｃ　DevOps では、開発と運用のフェーズを明確に分離して、システムの導入や更新を柔軟かつ迅速に行う。ｄ　XP におけるペアプログラミングでは、2 人のプログラマがペアとなり、相談やレビューを行いながら、協力してプログラムの開発を行う。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：誤　　ｄ：誤",
      "イ": "ａ：正　　ｂ：誤　　ｃ：正　　ｄ：正",
      "ウ": "ａ：誤　　ｂ：正　　ｃ：誤　　ｄ：正",
      "エ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：誤",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：誤　　ｄ：正"
    },
    "answer": "オ",
    "explanation": "開発手法の名前は、その方法が何をしやすくするかで区別できます。XPでは、二人が一緒にプログラムを書き、その場でもう一人が確認や相談をしながら進める方法があります。これがペアプログラミングで、ｄが正しいです。ａからｃは別の会議や開発方法の特徴を取り違えています。",
    "choiceExplanations": {
      "ア": "ａの成果を関係者に見せる会はスプリントレビューです。ｂの反復開発と、画面部品などを使ってコード記述を減らすローコードは別です。",
      "イ": "ａは成果の説明をする会と日次の確認を混同しています。ｃのDevOpsは開発と運用を切り離すのではなく、連携させます。",
      "ウ": "ｄのペアプログラミングは正しいです。ｂの反復的な開発の進め方だけで、少ないコードで作れるローコードとはいえません。",
      "エ": "DevOpsのｃは、開発と運用が連携するので誤りです。ｄは二人で見直しながら進めるXPの実践方法に合います。",
      "オ": "ａの成果を見せる会はスプリントレビュー、ｂは反復型開発の説明、ｃは開発と運用の協力がポイントです。ｄだけが各手法の説明に合っています。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q14",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 14,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "情報倫理",
    "topicTags": [
      "情報倫理"
    ],
    "difficulty": 3,
    "question": "SNS などで見られるエコーチェンバーと呼ばれる現象に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "AI 技術を利用して本物そっくりの偽の映像や音声を作成することで、人々が虚偽の情報を真実と信じ込むリスクが高まることが懸念されている。",
      "イ": "Web サイト間で個人の閲覧履歴が共有、追跡される仕組みにより、意図しない形で広告や情報が提示されることが懸念されている。",
      "ウ": "オンライン活動への監視が広がる中で、個人の行動や発言が常に記録されることで、プライバシーの侵害や自由な発言の抑制が懸念されている。",
      "エ": "特定の意見や価値観を持つ集団内でのみ情報が共有されることで、異なる視点が排除され、偏った情報が強化されることが懸念されている。",
      "オ": "人の認知の隙を突き、熟考を妨げることで、不利な条件を見落とさせるリスクが懸念されている。"
    },
    "answer": "エ",
    "explanation": "エコーチェンバーでは、同じような考えを持つ人の間で、似た意見が何度もやり取りされます。違う考えが届きにくい中で、同じ意見が繰り返し聞こえ、本当は一部の人の考えでも、多くの人が賛成しているように感じやすくなります。",
    "choiceExplanations": {
      "ア": "本物のような偽の映像や音声は、ディープフェイクと呼ばれます。同じ考えの人の間で情報が繰り返し共有される現象とは区別します。",
      "イ": "サイトをまたいで閲覧履歴などを追い、広告を出すのはトラッキングなどの問題です。エコーチェンバーは同じ意見の人の間で内容が繰り返される現象です。",
      "ウ": "行動が監視されて発言を控えてしまう問題です。異なる考えが届きにくく、似た意見を何度も聞く現象とは別です。",
      "エ": "似た考えを持つ集団の中で情報が共有され、違う視点が入らず偏りが強まる説明です。この現象をエコーチェンバーといいます。",
      "オ": "よく考えないまま不利な選択をするよう誘導する画面設計などは、ダークパターンと呼ばれます。意見の共有が偏る現象を指す語ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q15",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 15,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "システム監査",
    "topicTags": [
      "システム監査"
    ],
    "difficulty": 3,
    "question": "IT システムの信頼性などを確保することで企業の信用を高めることは重要である。　以下に示す、経済産業省の「システム監査基準」（2023 年4 月26 日改訂）の「システム監査の意義と目的」について、空欄Ａ～Ｃに入る語句の組み合わせとして、最も適切なものを下記の解答群から選べ。　システム監査とは、専門性とＡを備えた監査人が、一定の基準に基づいてIT システムの利活用に係る検証・評価を行い、監査結果の利用者にこれらのガバナンス、マネジメント、Ｂの適切性等に対する保証を与える、又は改善のための助言を行う監査である。　また、システム監査の目的は、IT システムに係るＣに適切に対応しているかどうかについて、監査人が検証・評価し、もって保証や助言を行うことを通じて、組織体の経営活動と業務活動の効果的かつ効率的な遂行、さらにはそれらの変革を支援し、組織体の目標達成に寄与すること、及び利害関係者に対する説明責任を果たすことである。",
    "choices": {
      "ア": "Ａ：客観性　　Ｂ：コントロール　　　　Ｃ：セキュリティ",
      "イ": "Ａ：客観性　　Ｂ：コントロール　　　　Ｃ：リスク",
      "ウ": "Ａ：客観性　　Ｂ：コンプライアンス　　Ｃ：セキュリティ",
      "エ": "Ａ：倫理観　　Ｂ：コントロール　　　　Ｃ：セキュリティ",
      "オ": "Ａ：倫理観　　Ｂ：コンプライアンス　　Ｃ：リスク"
    },
    "answer": "イ",
    "explanation": "システム監査は、ITの使い方や管理が組織の目的に合うかを、立場に偏らない人が基準に照らして確かめることです。2023年改訂の基準では、監査人に必要なのは客観性です。組織が決めた確認や管理の仕組みであるコントロールが適切か、ITに関わるリスクに対応しているかを調べます。",
    "choiceExplanations": {
      "ア": "Ａの客観性とＢのコントロールは合います。Ｃはセキュリティだけではなく、ITに関わるさまざまなリスクです。",
      "イ": "Ａは偏らず評価する客観性、Ｂは管理の仕組みを指すコントロール、Ｃは対応すべきリスクです。",
      "ウ": "ルールを守るコンプライアンスも大切ですが、Ｂは管理や確認の仕組みを指すコントロールです。Ｃもセキュリティより広い意味です。",
      "エ": "倫理観も監査人に求められるものですが、Ａに入る基準の語は客観性です。Ｃはセキュリティに限らずリスク全般です。",
      "オ": "Ｃのリスクは合っています。Ａには立場に偏らず判断する客観性が、Ｂには実際の管理や確認の仕組みを指すコントロールが入ります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q16",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 16,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "データウェアハウス",
    "topicTags": [
      "データウェアハウス"
    ],
    "difficulty": 3,
    "question": "データウェアハウスに関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "ETL とは、さまざまなデータソースからデータを抽出し、扱いやすいフォーマットに変換して、データウェアハウスに統合して格納する処理のことである。",
      "イ": "OLTP は、データウェアハウスに蓄積されたデータをスライシング、ドリルダウンなどの操作により多次元分析するために用いられる分析ツールである。",
      "ウ": "データウェアハウスは、データを主題ごとに分解・整理するオブジェクト指向という特性を持つデータベースである。",
      "エ": "データスワンプとは、データウェアハウスから必要なデータを抽出し、利用しやすい形式で格納したデータベースのことである。",
      "オ": "データマートとは、データウェアハウスに蓄積する構造化されたデータや、IoT 機器やSNS などからの構造化されていないデータを、そのままの形式で格納するデータベースのことである。"
    },
    "answer": "ア",
    "explanation": "データウェアハウスは、売上など複数の場所にあるデータを集め、あとで分析しやすくしたデータの保管場所です。集めるときは、必要なデータを取り出し、日付や商品名などの形式をそろえ、保管場所に入れます。英語でExtract・Transform・Loadの頭文字からETLといいます。",
    "choiceExplanations": {
      "ア": "各システムからデータを抽出し、使いやすい形式に変換して保管するまでがETLです。三つの処理の順番も合っています。",
      "イ": "分析のために地域や期間で切り分け、細かい内訳に掘り下げるのはOLAPです。OLTPは注文や入金などの日々の取引を処理します。",
      "ウ": "分析したい商品や顧客などのテーマごとにまとめるのは「主題指向」です。オブジェクト指向という用語に置き換える点が違います。",
      "エ": "たとえば全社のデータから販売部門が使う分を取り出したものはデータマートです。整理や管理が不足し、使いにくくなった蓄積をデータスワンプと呼びます。",
      "オ": "加工前のさまざまなデータを形式を限定せずためるのはデータレイクです。データマートは、用途を決めて使うデータを絞ります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q17",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 17,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "業務システム",
    "topicTags": [
      "業務システム"
    ],
    "difficulty": 3,
    "question": "情報システムの概念やそれに使われる技術に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "AR とは、現実世界をコンピュータによって創り出された仮想空間に完全に置き換えることで、あたかも現実であるかのように疑似体験できる技術のことである。",
      "イ": "CTI とは、クラウドコンピューティングを利用した財務会計専用システムのことである。",
      "ウ": "RPA とは、自律走行ロボットを使った工場・倉庫用の自動搬送システムのことである。",
      "エ": "SEO とは、顧客データを一元管理することで、顧客に合った商品やサービスを提案するOne to One マーケティングシステムのことである。",
      "オ": "SFA とは、営業支援システムのことであり、営業担当者の行動管理や商談の進捗状況管理などの機能を有する。"
    },
    "answer": "オ",
    "explanation": "SFAは、営業担当者がどの顧客といつ連絡し、契約に向けた話がどこまで進んでいるかなどを管理する仕組みです。情報をチームで共有すれば、次に行うことや、対応が止まっている案件も確認できます。こうした営業活動を支援するのがSFAです。",
    "choiceExplanations": {
      "ア": "現実を仮想の空間に置き換えて体験するのはVRです。ARは、例えばカメラに映る現実の景色に案内を重ねて見せます。",
      "イ": "CTIは電話とコンピュータをつなぐ仕組みです。着信した際に顧客の記録を画面に出すなどの用途があり、財務会計に限定されません。",
      "ウ": "RPAでいうロボットは、定型的なパソコン操作を行うソフトウェアなどです。倉庫で荷物を運ぶ自律走行ロボットの仕組みとは別です。",
      "エ": "SEOは、サイトが検索結果で見つかりやすくなるよう整えることです。顧客のデータから一人ひとりに商品を提案する仕組みを指しません。",
      "オ": "SFAは営業活動の記録や商談の進み具合を共有します。営業担当者が次に何をするかの判断を助けるシステムです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q18",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 18,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "WBS",
    "topicTags": [
      "WBS"
    ],
    "difficulty": 3,
    "question": "WBS（Work Breakdown Structure）に関する記述の正誤の組み合わせとして、最も適切なものを下記の解答群から選べ。ａ　WBS 辞書とは、プロジェクト全体の範囲、成果物、前提条件や制約条件などを記述した文書のことである。ｂ　ワークパッケージとは、WBS の最下位レベルの作業群のことで、進捗状況などをコントロールする際の最小単位である。ｃ　100％ルールとは、WBS の階層構造において、上位の作業を過不足なく下位の複数の作業に展開するルールのことである。ｄ　イテレーションとは、WBS を作成する際、早期に完了しなければならない作業は詳細に計画し、将来の作業は概略にとどめておいて、時期がきたら詳細化を繰り返す反復計画技法のことである。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：正　　ｄ：誤",
      "イ": "ａ：正　　ｂ：正　　ｃ：誤　　ｄ：正",
      "ウ": "ａ：正　　ｂ：誤　　ｃ：誤　　ｄ：誤",
      "エ": "ａ：誤　　ｂ：正　　ｃ：正　　ｄ：誤",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：正"
    },
    "answer": "エ",
    "explanation": "WBSは、プロジェクト全体で行う仕事を、成果を管理できる大きさまで階層的に分けたものです。一番下の管理単位をワークパッケージといいます。また、下に分けた仕事を合わせると、上の仕事が抜けや重なりなく全部含まれるという決まりが100％ルールです。正しいのはｂとｃです。",
    "choiceExplanations": {
      "ア": "ｂ・ｃ・ｄの判定は合います。ａのようにプロジェクト全体の範囲を示すのはスコープ記述書などです。WBS辞書は分けた項目ごとの内容を補足します。",
      "イ": "ａの全体計画の説明はWBS辞書とは異なり、ｃでは上の仕事を漏れなく分ける100％ルールが正しいです。ｄの手法はローリングウェーブ計画です。",
      "ウ": "ｂのワークパッケージは進み具合などを管理する最小の作業群です。また、ｃのように上の仕事を過不足なく分ける必要があります。",
      "エ": "ａはWBS辞書の説明として違い、ｂの最下位の作業群とｃの過不足なく分けるルールは正しいです。ｄは先の作業を後で具体化するローリングウェーブ計画です。",
      "オ": "ｃは正しいです。ｂも最下位の作業群の説明に合います。ｄのイテレーションは開発などで繰り返す一つの作業期間を指す語です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q19",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 19,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "ランサムウェア",
    "topicTags": [
      "ランサムウェア"
    ],
    "difficulty": 3,
    "question": "近年、中小企業においてもランサムウェアによる被害が増加している。ランサムウェアに関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "EDR（Endpoint Detection and Response）は、マルウェア感染防止や外部からの攻撃通信ブロックなど、ランサムウェア攻撃による侵入の事前防止を担う。",
      "イ": "EPP（Endpoint Protection Platform）は、PC やサーバに侵入してしまったランサムウェアを検知し、異常や不審な挙動があればシステム担当者に通知するなど侵入後の事後対処を担う。",
      "ウ": "ランサムウェアに感染した際に早期復旧できるように、バックアップデータを保存した機器は、常にネットワークに接続しておく。",
      "エ": "ランサムウェアに感染した場合は、速やかに感染した端末の電源を切り、システム担当者やセキュリティベンダに報告する。",
      "オ": "ランサムウェアの主要な侵入経路は、VPN 機器、リモートデスクトップ、不審メールやその添付ファイルである。"
    },
    "answer": "オ",
    "explanation": "ランサムウェアは、ファイルなどを使えなくし、その回復と引き換えに金銭を要求する悪意あるソフトウェアです。対策には、侵入を防ぐこと、侵入した兆候に気付くこと、被害から復旧することがあります。公的な被害調査で侵入経路として挙がるのは、VPN機器、リモートデスクトップ、不審なメールなどです。",
    "choiceExplanations": {
      "ア": "EDRは端末の不審な動きを検知し、調査や隔離などの対応に使います。侵入前に止めることを主な役割とする説明はEPPに近いです。",
      "イ": "EPPは端末を保護し、マルウェアなどを事前に止めることに重点を置きます。端末に入った後の挙動を調べて対応するのはEDRの主な役割です。",
      "ウ": "バックアップが常につながっていると、元のデータと一緒に影響を受けることがあります。通信から切り離した複製などを持つことが復旧に役立ちます。",
      "エ": "発生時は端末をネットワークから隔離し、担当者に速やかに連絡します。むやみに電源を切ると調査に必要な記録を失うことがあるため、電源の扱いは組織の手順や担当者の指示に従います。",
      "オ": "VPN機器やリモートデスクトップは外部から接続する仕組みで、被害調査上の主な侵入経路として挙がります。不審メールやその添付ファイルも感染の入口となり得ます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q20",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 20,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "AIセキュリティ",
    "topicTags": [
      "AIセキュリティ"
    ],
    "difficulty": 3,
    "question": "AI の普及に伴い、AI システムに対してさまざまな攻撃がなされるようになった。これらの攻撃に関する以下の文章の空欄Ａ～Ｃに入る用語の組み合わせとして、最も適切なものを下記の解答群から選べ。　データポイズニング攻撃は、強いバイアス（偏り）を持ったデータを意図的に学習させることで、機械学習モデル自体を汚染させ、推論結果を誤らせる攻撃である。Ａは、機械学習済みモデルへの入力データに、攻撃者の意図した結果を引き起こすように計算されたノイズや微小な変化を含める攻撃である。そのため、データポイズニング攻撃と同様に、機械学習モデルの推論結果を操作することができる。Ｂは、機械学習済みモデルへの入力データと推論結果である出力データを分析することによって、当初の学習データを推測する攻撃である。　生成AI に対しては、特殊な指示を与えて、意図しない挙動を引き起こすＣという攻撃がある。この攻撃により、生成AI は不適切な回答をしたり、意図しない情報を開示してしまうことがある。",
    "choices": {
      "ア": "Ａ：敵対的サンプル攻撃　　　　　　　　　Ｂ：ブルートフォース攻撃　　Ｃ：プロンプト・インジェクション",
      "イ": "Ａ：敵対的サンプル攻撃　　　　　　　　　Ｂ：モデル反転攻撃　　Ｃ：クロスサイト・スクリプティング",
      "ウ": "Ａ：敵対的サンプル攻撃　　　　　　　　　Ｂ：モデル反転攻撃　　Ｃ：プロンプト・インジェクション",
      "エ": "Ａ：中間者攻撃　　　　　　　　　　　　　Ｂ：ブルートフォース攻撃　　Ｃ：クロスサイト・スクリプティング",
      "オ": "Ａ：中間者攻撃　　　　　　　　　　　　　Ｂ：モデル反転攻撃　　Ｃ：プロンプト・インジェクション"
    },
    "answer": "ウ",
    "explanation": "問題は、AIに関するリスクを、どの段階で何が起きるかで区別しています。学習済みモデルへの入力のわずかな変化で誤判定が起きる問題が敵対的サンプル攻撃、出力に現れた手がかりから学習に使った情報が推測される問題がモデル反転攻撃です。生成AIが外部からの情報に含まれた指示を誤って優先する問題を、プロンプト・インジェクションといいます。",
    "choiceExplanations": {
      "ア": "ＡとＣは合います。Ｂは候補を総当たりするブルートフォースではなく、モデルの出力と入力の関係から学習時の情報を推測するモデル反転です。",
      "イ": "ＡとＢは合います。クロスサイト・スクリプティングはWebページの閲覧時に意図しないスクリプトが実行される問題です。生成AIが指示を取り違えるＣとは区別します。",
      "ウ": "Ａは学習済みモデルの入力の変化、Ｂは出力からの学習情報の推測、Ｃは生成AIが意図しない指示に従う問題です。三つの名称が対応します。",
      "エ": "中間者攻撃は通信する当事者の間に入り込む問題です。ＡはAIの判定への入力の問題、Ｂは学習情報が推測される問題、ＣはAIの指示の扱いの問題です。",
      "オ": "ＢとＣは合います。Ａは、通信の途中で第三者が間に入ることを指すのではなく、入力の微小な違いでモデルの判定が変わることに関わります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q21",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 21,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "DXガバナンス",
    "topicTags": [
      "DXガバナンス"
    ],
    "difficulty": 3,
    "question": "2024 年9 月に、経済産業省は「デジタルガバナンス・コード3.0 ～DX 経営による企業価値向上に向けて～」を公開した。デジタルガバナンス・コード3.0 では、デジタルガバナンス・コード2.0 の柱立てを見直し、DX（Digital Transformation）経営に求められる5 つの柱を示している。以下に示す5 つの柱の空欄Ａ～Ｃに入る語句の組み合わせとして、最も適切なものを下記の解答群から選べ。1 ．経営ビジョン・ビジネスモデルの策定2 ．DX 戦略の策定3 ．Ａ　3 －1 ．組織づくり　3 －2 ．Ｂ　3 －3 ．IT システム・サイバーセキュリティ4 ．成果指標の設定・DX 戦略の見直し5 ．Ｃ",
    "choices": {
      "ア": "Ａ：DX 戦略の推進　　　　　　　　　Ｂ：デジタル技術活用環境の整備　　　Ｃ：経営者の情報発信",
      "イ": "Ａ：DX 戦略の推進　　　　　　　　　Ｂ：デジタル技術活用環境の整備　　　Ｃ：ステークホルダーとの対話",
      "ウ": "Ａ：DX 戦略の推進　　　　　　　　　Ｂ：デジタル人材の育成・確保　　　Ｃ：ステークホルダーとの対話",
      "エ": "Ａ：企業文化に関する方策　　　　　Ｂ：DX 戦略の推進　　Ｃ：経営者の情報発信",
      "オ": "Ａ：企業文化に関する方策　　　　　Ｂ：デジタル人材の育成・確保　　Ｃ：経営者の情報発信"
    },
    "answer": "ウ",
    "explanation": "DXは、デジタルの技術やデータを使って、会社の仕事の進め方や事業を変えることです。デジタルガバナンス・コード3.0では、戦略を立てた後はそれを進める仕組みを整え、組織づくりや人材の育成・確保を行います。経営者が情報を伝えるだけでなく、株主などの利害関係者と対話することも柱の一つです。",
    "choiceExplanations": {
      "ア": "Ａの「DX戦略の推進」は合います。Ｂは技術を使う環境だけでなく、技術を使いこなす人を育てて確保することです。Ｃは対話です。",
      "イ": "ＡとＣは合います。Ｂは組織の中に必要な能力を持つ人をそろえる「デジタル人材の育成・確保」です。",
      "ウ": "Ａは立てた戦略を実行する「DX戦略の推進」、Ｂは「デジタル人材の育成・確保」、Ｃは関係する人と意見を交わす「ステークホルダーとの対話」です。",
      "エ": "Ａには、組織・人材・システムを含めたDX戦略の推進が入ります。Ｂはその中の人材、Ｃは経営者からの発信だけでなく関係者との対話です。",
      "オ": "Ｂは合います。Ａは会社文化だけでなくDX戦略全体の実行、Ｃは一方的に伝えるだけでなく関係者と意見を交わすことです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q22",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 22,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "製造DX",
    "topicTags": [
      "製造DX"
    ],
    "difficulty": 3,
    "question": "情報処理推進機構（IPA）が公開している「中小規模製造業者の製造分野におけるデジタルトランスフォーメーション（DX）推進のためのガイド」では、自社の課題を把握し、その解決策を導くツールとして「製造分野DX 度チェック」が提供されている。このツールでは、以下に示す9 つのチェック項目について、レベル0 からレベル3 までの進展レベルで評価する。　9 つのチェック項目のいずれかに該当する進展レベル3 を表現している記述として、最も適切なものを下記の解答群から選べ。＜チェック項目＞＜DX 推進の進展レベル＞競争優位性の確立レベル0 ：取り組みができていない。業務プロセスの最適化レベル1 ：課題が明確になっている。システムの構築・見直しの中長期計画レベル2 ：取り組みを実行している。データの収集と可視化レベル3 ：変化に対応できる仕組みが構築できている。データ活用・分析データ連携プライバシー、データセキュリティ外部資源の活用人材の育成・確保",
    "choices": {
      "ア": "企業間でシステム・設備のデジタルデータのやり取りが可能な状態となっており、データを活用している。",
      "イ": "競争領域・協調領域の定義・特定ができ、さらに競争領域においてビジョン実現に向けた戦略が立てられている。",
      "ウ": "製造分野の業務プロセスの見直し・改善は実施しているが、部門や個人に閉じた範囲で個別に対応している。",
      "エ": "プライバシー、データセキュリティ等に関しての課題は明確になっている。",
      "オ": "変革に向け必要となるスキル、人的リソース、資金は明確になっている。"
    },
    "answer": "ア",
    "explanation": "IPAのチェックでは、課題に取り組んでいない状態から、課題が分かる、取り組みを実行する、変化に応じて動ける仕組みができる、という順に段階が上がります。企業をまたいで設備データなどをやり取りでき、実際の仕事にも使っているアは、連携が仕組みになっているためレベル3です。",
    "choiceExplanations": {
      "ア": "会社間で設備などのデータが行き来し、実際に使われています。個々の改善案を実行するだけでなく、継続してデータを連携できる仕組みが整っています。",
      "イ": "どの分野を自社の強みにするかを決め、戦略を立てた状態です。その戦略に沿って変化に対応する仕組みまで動いているとは書かれていません。",
      "ウ": "業務の改善を実施しているので、課題を特定しただけではありません。ただし、部門や人ごとに対応しており、全体で変化に対応する仕組みは示されていません。",
      "エ": "個人情報やデータの安全に関する課題が見つかった状態はレベル1です。対策を継続して動かせる仕組みがそろうレベル3とは違います。",
      "オ": "必要な能力、人員、お金が分かった段階です。それらを確保して変化に対応できる仕組みを作り、使っているとはいえません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q23",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 23,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "EVM",
    "topicTags": [
      "EVM"
    ],
    "difficulty": 3,
    "question": "ある中小企業では、完成時総予算が1,080 万円で、期間が半年の4 つのプロジェ\nクトＡ、Ｂ、Ｃ、Ｄが実施されている。プロジェクト期間がちょうど半分を経過し\nた時点で、各プロジェクトの進捗をまとめたところ、次の表が得られた。\n（単位：万円）\nプロジェクト\nＡ\nＢ\nＣ\nＤ\n完成時総予算（BAC）\n1,080\n1,080\n1,080\n1,080\n出来高計画値（PV）\n432\n450\n480\n500\nコスト実績値（AC）\n600\n400\n512\n512\n出来高実績値（EV）\n540\n432\n540\n480\n　このままのコスト効率でプロジェクトが進んでいくとすると、プロジェクト完了\n時の総コストは、いくらになると予測されるか。予測される総コストを小さい順に\n並べたものとして、最も適切なものを選べ。",
    "choices": {
      "ア": "Ａ、Ｂ、Ｃ、Ｄ",
      "イ": "Ａ、Ｂ、Ｄ、Ｃ",
      "ウ": "Ｂ、Ａ、Ｃ、Ｄ",
      "エ": "Ｂ、Ｃ、Ａ、Ｄ",
      "オ": "Ｂ、Ｃ、Ｄ、Ａ"
    },
    "answer": "オ",
    "explanation": "出来高の実績値（EV）は、終えた作業に本来かける予定だった金額です。支出した実績（AC）をEVで割ると、予定額1円分の作業を終えるために何円かかったかが出ます。この割合が最後まで同じと考え、全作業の予算1,080万円に掛けます。\n\nＡは1,080×600÷540＝1,200万円、Ｂは1,080×400÷432＝1,000万円、Ｃは1,080×512÷540＝1,024万円、Ｄは1,080×512÷480＝1,152万円です。安い順にＢ、Ｃ、Ｄ、Ａです。",
    "choiceExplanations": {
      "ア": "Ａを最初にしていますが、Ａは1,200万円で最も高くなります。最も安いのは1,000万円のＢです。",
      "イ": "Ａを最初にしていますが、Ａは最も高いです。また、Ｃは1,024万円でＤの1,152万円より安くなります。",
      "ウ": "Ｂが最初なのは合いますが、ＡはＣやＤより高いので、2番目ではなく最後です。",
      "エ": "Ｂ、Ｃまでは合っています。第3位は1,152万円のＤで、第4位が1,200万円のＡです。",
      "オ": "Ｂは1,000万円、Ｃは1,024万円、Ｄは1,152万円、Ａは1,200万円です。予定より早いかどうかではなく、支出と出来高の比率で比べます。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/keiei-joho/2025-F-q23-p25.png"
    ],
    "imageAltTexts": [
      "公式問題PDFの第25ページ。第23問の表・図・解答群を含む。"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q24",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 24,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "SLA",
    "topicTags": [
      "SLA"
    ],
    "difficulty": 3,
    "question": "ある中小企業では、顧客企業からインターネット経由で注文を受け付けるシステムを開発し、IT サービスとして提供する計画を立てている。このIT サービスのサービスレベル項目の1 つである稼働率として、以下のようなサービスレベル目標を設定した。＜稼働率に関するサービスレベル目標＞　当該サービスは、基本的に常時利用可能とする。メンテナンスなどの計画停止は、毎月第1 土曜日と第3 土曜日の22 時から翌日曜日の8 時までとする。計画停止以外のサービス停止は、年間142 時間以内とする。　上記のサービスレベル目標を達成するための最低稼働率を、小数点以下第2 位を四捨五入して表したものはどれか。最も適切なものを選べ。ただし、1 年は365 日（8,760 時間）とし、また、計画停止時間は、合意済みサービス時間に含まれないものとする。",
    "choices": {
      "ア": "94.5％",
      "イ": "95.6％",
      "ウ": "97.3％",
      "エ": "98.3％",
      "オ": "99.8％"
    },
    "answer": "エ",
    "explanation": "稼働率は、使えると約束した時間のうち、実際に使えた時間の割合です。計画停止は午後10時から翌朝8時までの10時間、月に2回で、年に10×2×12＝240時間です。約束した時間は8,760−240＝8,520時間です。停止が許される最大の142時間を引くと、稼働時間は8,378時間です。8,378÷8,520×100＝98.333…％を丸め、98.3％です。",
    "choiceExplanations": {
      "ア": "94.5％は、計画停止を除いた約束の時間のうち、142時間だけ止まる場合より低すぎます。",
      "イ": "95.6％の場合の停止割合は4.4％です。8,520時間の4.4％は約375時間で、142時間を超えます。",
      "ウ": "97.3％の場合の停止割合は2.7％で、8,520×0.027≒230時間です。これでは年間の停止時間の条件を満たしません。",
      "エ": "約束した8,520時間から予定外の停止142時間を引き、8,378時間です。これを8,520時間で割って百分率にし、98.3％とします。",
      "オ": "99.8％なら停止は約17時間しか許されません。目標は142時間まで許すので、その条件を満たす最低の稼働率としては高すぎます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-keiei-joho-q25",
    "exam": "chusho-kigyo-shindanshi",
    "session": "keiei-joho",
    "season": "annual",
    "year": 2025,
    "qNumber": 25,
    "subject": "経営情報システム",
    "type": "multiple-choice",
    "category": "機械学習評価",
    "topicTags": [
      "機械学習評価"
    ],
    "difficulty": 3,
    "question": "機械学習における回帰タスクに関する以下の記述の空欄①～④に入る語句の組み合わせとして、最も適切なものを下記の解答群から選べ。　機械学習における回帰タスクは、　　①　　学習に分類される。回帰タスクに対するモデルの評価指標には、誤差の二乗の平均である　　②　　や、その平方根である　　③　　、誤差の絶対値の平均である　　④　　などがある。",
    "choices": {
      "ア": "①：教師あり②：MAE③：RMSE④：MSE",
      "イ": "①：教師あり②：MSE③：RMSE④：MAE",
      "ウ": "①：教師なし②：MAPE③：WAPE④：MSE",
      "エ": "①：教師なし②：MSE③：MAPE④：MAE",
      "オ": "①：教師なし②：MSE③：RMSE④：MAE"
    },
    "answer": "イ",
    "explanation": "回帰は、過去の例を使い、家の価格など数で表される値を予測する課題です。学習時に正しい値も与えるので教師あり学習です。予測と正しい値の差を、二乗して平均するのがMSE、その平方根がRMSEです。差の符号だけ取って大きさを平均するのがMAEです。",
    "choiceExplanations": {
      "ア": "教師ありとRMSEは合いますが、誤差を二乗して平均する②はMSEで、絶対値を平均する④がMAEです。",
      "イ": "①で正しい値を与えて学び、②では誤差の二乗の平均、③ではその平方根、④では誤差の絶対値の平均を求めます。",
      "ウ": "回帰は正しい値を例として学ぶ教師あり学習です。MAPEなどの割合で誤差を測る指標は、②の二乗の平均という説明には合いません。",
      "エ": "②と④は合います。①は教師あり学習であり、③はMSEの平方根を取るRMSEです。MAPEは割合で誤差を表す別の指標です。",
      "オ": "MSE、RMSE、MAEの並びは合います。①では正しい数値を手本として学ぶため、教師なしではなく教師ありです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/F1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/f_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度第1次試験",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  }
];
