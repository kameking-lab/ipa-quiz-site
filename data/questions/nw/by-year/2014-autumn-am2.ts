// IPA公式冊子から転記。原典・照合記録: ../2014-autumn-am2-sources.json
import type { Question } from "@/lib/questions/types";

export const NW_QUESTIONS_2014_AUTUMN_AM2: Question[] = [
  {
    "id": "nw-2014a-am2-q1",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "IPv6",
    "topicTags": [
      "IPv6"
    ],
    "difficulty": 3,
    "question": "IPv6が利用できるネットワークに接続したPCにおいて，二つのIPv6アドレスが割り当てられていた。\n\n(1) 2001:db8::b083:ba94:60c7:7c36\n(2) fe80::200:c0ff:fea8:2\n\nこのうち，(2)はリンクローカルユニキャストアドレスである。この説明として適切なものはどれか。",
    "choices": {
      "ア": "下位のビットにこのPCのIPv4アドレスを埋め込み，IPv6アドレスとIPv4アドレスを関連付けて管理を容易にするアドレスである。",
      "イ": "グローバルユニキャストアドレスが取得できなかったときだけに有効なアドレスである。",
      "ウ": "このアドレスを使った場合，パケットはネットワークには送信されず，自分自身のPC内で動作しているプログラムとだけ通信できる。",
      "エ": "このアドレスをもつネットワークインタフェースからルータを介さずに直接接続できる相手との通信にだけ使用できるアドレスである。"
    },
    "answer": "エ",
    "explanation": "リンクとは、同じLANなど、ルータに転送してもらわなくても相手に届く通信の範囲です。IPv6では、fe80::で始まる設問のようなリンクローカルアドレスを、その範囲の相手との通信に使います。同じPCが用途の違う別のIPv6アドレスを持っていても使えます。自分のPC内だけで通信するときはループバックアドレスを使います。",
    "choiceExplanations": {
      "ア": "リンクローカルアドレスはIPv4アドレスとの対応を埋め込むためのアドレスではなく，同一リンク内の通信に使う。",
      "イ": "グローバルアドレスと併存できる。グローバルアドレスを取得できない場合だけに限定されない。",
      "ウ": "自分自身との通信だけに使うのはループバックアドレスであり，リンクローカルとは範囲が異なる。",
      "エ": "ルータを介さず到達できる同一リンク内の相手との通信に使う，というスコープの説明に合う。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q2",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "伝送技術",
    "topicTags": [
      "伝送技術"
    ],
    "difficulty": 3,
    "question": "通信技術の一つであるPLCの説明として，適切なものはどれか。",
    "choices": {
      "ア": "音声データをIPネットワークで伝送する技術",
      "イ": "電力線を通信回線として利用する技術",
      "ウ": "無線LANの標準規格であるIEEE 802.11シリーズの総称",
      "エ": "無線通信における暗号化技術"
    },
    "answer": "イ",
    "explanation": "PLCは、別の通信ケーブルを引く代わりに、電気を送るために設置済みの配線をデータの通り道にも使う技術です。電力を送る波とは別の周波数の信号を配線に載せ、受け取る装置がそこからデータを取り出します。電波を使う無線LANや、音声をIPのデータとして送るVoIPとは、何を指す用語かが異なります。",
    "choiceExplanations": {
      "ア": "IPネットワークで音声を伝える技術はVoIPであり，電力線を利用するPLCの定義とは異なる。",
      "イ": "PLCは電力線通信を意味し，電力を供給する配線を通信にも利用する技術である。",
      "ウ": "IEEE 802.11シリーズは無線LANの規格であり，電力線を伝送路にするPLCとは異なる。",
      "エ": "PLCは伝送路を表す技術であり，無線通信の暗号化方式の名称ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q3",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "トラフィック理論",
    "topicTags": [
      "トラフィック理論"
    ],
    "difficulty": 3,
    "question": "180台の電話機のトラフィックを調べたところ，電話機1台当たりの呼の発生頻度（発着呼の合計）は3分に1回，平均回線保留時間は80秒であった。このときの呼量は何アーランか。",
    "choices": {
      "ア": "4",
      "イ": "12",
      "ウ": "45",
      "エ": "80"
    },
    "answer": "エ",
    "explanation": "平均して回線が何本使われているかを表すのが呼量で、1アーランは平均1本分の利用に当たります。180台がそれぞれ180秒に1回発信または着信するので、全体で180÷180＝毎秒1回です。1回ごとに平均80秒間回線を使うので、1回/秒×80秒＝80アーランです。発信と着信を合わせた回数が与えられています。",
    "choiceExplanations": {
      "ア": "呼量は呼の発生頻度と平均保留時間の積であり，180台分を計算すると4にはならない。",
      "イ": "3分を180秒にそろえて計算する。180÷180×80＝80であり，12ではない。",
      "ウ": "発着呼の合計頻度が既に与えられている。全体で毎秒1回の呼に80秒を掛ける。",
      "エ": "180台×1回/180秒×80秒＝80アーラン。発着呼を改めて2倍にする必要はない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true
  },
  {
    "id": "nw-2014a-am2-q4",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 4,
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
      "エ": "マルチキャストパケットは，ネットワーク上の全てのホストによって受信され，IPより上位の層で，必要なデータか否かが判断される。"
    },
    "answer": "イ",
    "explanation": "マルチキャストは、例えば映像を受け取りたい人のグループに向けて、一つの宛先でデータを送る方法です。IPv4では先頭の4ビットが1110のグループ用アドレスを使います。先頭のバイトは二進数の11100000から11101111、十進数で224から239なので、範囲は224.0.0.0〜239.255.255.255です。これを以前の分類ではクラスDと呼びます。",
    "choiceExplanations": {
      "ア": "用途が予約されたアドレスはあるが，全てのマルチキャストアドレスの用途が固定されているわけではない。",
      "イ": "IPv4のマルチキャストにはクラスDに相当する224.0.0.0〜239.255.255.255を使う。",
      "ウ": "マルチキャストでもTTLによって転送範囲を制御するため，TTLに関係なく中継されるとはいえない。",
      "エ": "IP層などで参加グループに応じた受信処理を行う。全ホストで上位層だけが選別する仕組みではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q5",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "スパニングツリー",
    "topicTags": [
      "スパニングツリー"
    ],
    "difficulty": 3,
    "question": "スパニングツリープロトコルに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "OSI基本参照モデルにおけるネットワーク層のプロトコルである。",
      "イ": "ブリッジ間に複数経路がある場合，同時にフレーム転送することを可能にするプロトコルである。",
      "ウ": "ブロードキャストフレームを，ブリッジ間で転送しない利点がある。",
      "エ": "ルートブリッジの決定には，ブリッジの優先順位とMACアドレスが使用される。"
    },
    "answer": "エ",
    "explanation": "スイッチの間に予備の回線を作ると、つなぎ方によっては一斉送信のデータが回り続けます。STPは、輪ができないよう一部の経路を待機させ、木の枝のように転送経路を組み立てます。最初に各スイッチの優先度やMACアドレスから成るブリッジIDを比べ、小さいIDの機器を転送経路の基準となるルートブリッジに選びます。",
    "choiceExplanations": {
      "ア": "ブリッジによるフレーム転送を制御するデータリンク層のプロトコルであり，ネットワーク層ではない。",
      "イ": "冗長経路の一部を転送に使わない状態にし，ループのない構成を作る点が主目的である。",
      "ウ": "ブロードキャストを一切転送しなくする仕組みではなく，ループによるフレームの循環を防ぐ。",
      "エ": "優先順位とMACアドレスを含むブリッジIDを比較して，ルートとなるブリッジを決める。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q6",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "DNS",
    "topicTags": [
      "DNS"
    ],
    "difficulty": 3,
    "question": "DNSサーバにおいて，IPv6のアドレス情報を登録するレコードはどれか。",
    "choices": {
      "ア": "AAAAレコード",
      "イ": "CNAMEレコード",
      "ウ": "MXレコード",
      "エ": "SOAレコード"
    },
    "answer": "ア",
    "explanation": "DNSのレコードは、ある名前について何を登録したかを示す種類付きの項目です。IPv4のアドレスはAレコード、IPv6のアドレスはAAAAレコードに直接記録します。たとえば、同じWebサイトがIPv4とIPv6の両方で公開されていれば、同じ名前にAとAAAAを登録できます。CNAMEは別名、MXはメールの届け先、SOAはDNSで管理する範囲の管理情報を表します。",
    "choiceExplanations": {
      "ア": "AAAAレコードにはIPv6アドレスを格納するため，設問のアドレス情報の登録に用いる。",
      "イ": "CNAMEレコードは別名から正規名への対応を記すもので，IPv6アドレスを直接登録するものではない。",
      "ウ": "MXレコードはメール配送先となるサーバの情報を記すもので，IPv6アドレス自体の登録ではない。",
      "エ": "SOAレコードはゾーンの管理情報を記すもので，個別のホストのIPv6アドレスはAAAAで登録する。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q7",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "ルーティング",
    "topicTags": [
      "ルーティング"
    ],
    "difficulty": 3,
    "question": "ルーティングプロトコルであるBGP-4の説明として，適切なものはどれか。",
    "choices": {
      "ア": "自律システム間で，経路情報に付加されたパス属性を使用し，ポリシに基づいて経路を選択するパスベクタ方式のプロトコルである。",
      "イ": "全てのノードが同一のリンク状態データベースを用い，コストが最小となる経路を最適経路とするプロトコルである。",
      "ウ": "到達可能な宛先アドレスまでのホップ数が最小となる経路を，最適経路とするプロトコルである。",
      "エ": "パケットが転送される経路のノードを，送信元ノードが明示的に指定するプロトコルである。"
    },
    "answer": "ア",
    "explanation": "一つの組織の方針で経路を管理する範囲をASといいます。BGP-4は、他のASに「この宛先へはこれらのASを通って行ける」と教えます。通るASの列や経路の属性をもとに、運用上の取り決めに合う道を選ぶので、物理的に最短の道が選ばれるとは限りません。このように経路の情報を添えて交換する方式をパスベクタ方式と呼びます。",
    "choiceExplanations": {
      "ア": "AS間の経路選択でパス属性とポリシを使うパスベクタ方式，という説明がBGP-4に合う。",
      "イ": "リンク状態データベースを使って最短経路を計算する説明は，OSPFなどのリンクステート方式に当たる。",
      "ウ": "ホップ数を主な尺度として経路を選ぶ説明はRIPに相当し，BGP-4の選択基準を表していない。",
      "エ": "送信元が経路を明示指定するのはソースルーティングの考え方であり，BGP-4の説明ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q8",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 8,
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
    "explanation": "DNSは同じ名前に複数のIPアドレスを登録できます。たとえば、一つのサービス名で複数のサーバに接続できるようにするときに使います。反対に、同じサーバが二つのサイトを提供していれば、それぞれのサイト名に同じIPアドレスを登録できます。名前とアドレスの対応は、どちらの向きも複数にできます。",
    "choiceExplanations": {
      "ア": "一つの名前に複数アドレスを登録できる前半は正しいが，複数名を同じアドレスに対応させることも可能である。",
      "イ": "一つの名前から複数のIPアドレスへの対応も，複数の名前から一つのIPアドレスへの対応も可能である。",
      "ウ": "複数の名前に同一アドレスを設定できるが，一つの名前に複数アドレスを設定できないという後半が誤りである。",
      "エ": "DNSの名前とアドレスの関係は1対1に限定されず，複数のレコードを用いて対応付けられる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q9",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "IPv6",
    "topicTags": [
      "IPv6"
    ],
    "difficulty": 3,
    "question": "IPv4におけるARPのMACアドレス解決機能をIPv6で実現するプロトコルはどれか。",
    "choices": {
      "ア": "DHCPv6",
      "イ": "ICMPv6",
      "ウ": "IGMPv2",
      "エ": "RIPng"
    },
    "answer": "イ",
    "explanation": "同じLANの機器にデータを渡すには、相手のIPアドレスに加え、LAN上の届け先を表すMACアドレスが必要です。IPv4ではARPでその対応を調べます。IPv6ではICMPv6の近隣探索メッセージを使い、相手のIPv6アドレスを示した問いかけに対して、相手がそのMACアドレスを知らせます。",
    "choiceExplanations": {
      "ア": "DHCPv6はアドレスなどの構成情報を提供する仕組みであり，ARPに相当するMACアドレス解決ではない。",
      "イ": "ICMPv6の近隣要請・近隣広告メッセージなどを使って，近隣ノードのリンク層アドレスを解決する。",
      "ウ": "IGMPv2はIPv4のマルチキャストグループ管理に使うもので，IPv6のアドレス解決ではない。",
      "エ": "RIPngはIPv6用の経路制御プロトコルであり，同一リンク上のMACアドレス解決とは役割が異なる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q10",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "サブネット",
    "topicTags": [
      "サブネット"
    ],
    "difficulty": 3,
    "question": "可変長サブネットマスクを利用できるルータを用いた図のネットワークにおいて，全てのセグメント間で通信を可能としたい。セグメントAに割り当てるサブネットワークアドレスとして，適切なものはどれか。ここで，図中の各セグメントの数値は，上段がネットワークアドレス，下段がサブネットマスクを表す。",
    "choices": {
      "ア": "ネットワークアドレス：172.16.1.0，サブネットマスク：255.255.255.128",
      "イ": "ネットワークアドレス：172.16.1.128，サブネットマスク：255.255.255.128",
      "ウ": "ネットワークアドレス：172.16.1.128，サブネットマスク：255.255.255.192",
      "エ": "ネットワークアドレス：172.16.1.192，サブネットマスク：255.255.255.192"
    },
    "answer": "ウ",
    "explanation": "ルータが届け先を区別できるように、Aのアドレス範囲をB、C、Dと重ならないようにします。上3区切りは共通なので、最後の数だけを見ます。例えばマスク末尾192は二進数で11000000です。自由に変えられる下6桁で2⁶＝64個の範囲を作ります。同じように数えると、Bは32〜63、Cは224〜227、Dは64〜127です。ウは128から始まる64個、つまり128〜191なので、既存の範囲と重なりません。",
    "choiceExplanations": {
      "ア": "末尾0〜127を含む/25なので，Bの32〜63とDの64〜127のアドレス範囲に重なる。",
      "イ": "末尾128〜255を含む/25なので，Cの224〜227のアドレス範囲に重なる。",
      "ウ": "末尾128〜191の/26であり，B・C・Dのどのアドレス範囲とも重ならずに割り当てられる。",
      "エ": "末尾192〜255を含む/26なので，Cの224〜227のアドレス範囲に重なる。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true,
    "imageUrls": [
      "/images/questions/nw/2014-autumn-am2-q10.png"
    ],
    "imageAltTexts": [
      "セグメントA・Bを左のルータ，セグメントDを右のルータに接続し，ルータ間をCで結ぶ。Bは172.16.1.32/27，Cは172.16.1.224/30，Dは172.16.1.64/26。"
    ]
  },
  {
    "id": "nw-2014a-am2-q11",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ルーティング",
    "topicTags": [
      "ルーティング"
    ],
    "difficulty": 3,
    "question": "RIP（Routing Information Protocol）における，宛先に到達可能な最大ホップ数は幾つか。",
    "choices": {
      "ア": "15",
      "イ": "31",
      "ウ": "63",
      "エ": "127"
    },
    "answer": "ア",
    "explanation": "RIPは、目的のネットワークに着くまでに通るルータの数を尺度にして経路を選びます。この数をホップ数と呼びます。RIPには16を「届く経路はない」と見なす取り決めがあるので、届くと判断できる最大値は、その一つ手前の15ホップです。",
    "choiceExplanations": {
      "ア": "RIPでは16を到達不能の値と定めるため，到達可能として扱える最大値はその一つ手前の15である。",
      "イ": "RIPで31ホップを到達可能とは扱わない。16以上になる経路は到達可能な経路の範囲外である。",
      "ウ": "RIPの有効なホップ数上限は15なので，63ホップという値はこの上限を超える。",
      "エ": "RIPのメトリックで到達可能とされるのは15までであり，127ホップは利用できない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q12",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "QoS",
    "topicTags": [
      "QoS"
    ],
    "difficulty": 3,
    "question": "RSVPの説明として，適切なものはどれか。",
    "choices": {
      "ア": "QoSを実現するために，IPパケットに優先度情報を付加することによって，インターネットを流れるトラフィックを制御する。",
      "イ": "オーディオ情報・ビジュアル情報などの連続した情報の発生源を遠隔制御する。",
      "ウ": "シーケンス番号とタイムスタンプを付加することによって，リアルタイム情報を伝送するパケット間の時間差を保証する。",
      "エ": "ネットワーク資源の予約を行い，ノード間でのマルチメディア情報などのリアルタイム通信を実現する。"
    },
    "answer": "エ",
    "explanation": "音声や映像を途切れにくくするには、他の通信が混み合っても一定の通信量を通せるようにしたいことがあります。RSVPは、そのために経路上の機器へ「この通信のために必要な帯域を確保してほしい」と伝え、資源を予約するプロトコルです。個々のパケットに優先度を付ける仕組みや、パケットに時刻を記録する仕組みとは別の役割です。",
    "choiceExplanations": {
      "ア": "パケットに優先度を付ける方式の説明であり，資源予約のためにシグナリングを行うRSVPの説明ではない。",
      "イ": "情報の発生源の遠隔制御は，通信フローの帯域などを予約するRSVPの役割とは異なる。",
      "ウ": "シーケンス番号やタイムスタンプはRTPなどで使う情報であり，付加するだけで伝送時間差は保証できない。",
      "エ": "ネットワーク資源を予約してリアルタイム通信の品質確保を支援する，というRSVPの役割に合う。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q13",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "サブネット",
    "topicTags": [
      "サブネット"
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
    "explanation": "サブネットマスクでは、1のビットがネットワークを表し、0のビットが機器ごとに変えられる場所です。16進数の80は二進数の10000000なので、FFFFFF80の末尾には0が7個あります。2⁷＝128通りのうち、末尾が全て0のネットワーク用と全て1の一斉送信用を除き、機器に割り当てられるのは128−2＝126個です。",
    "choiceExplanations": {
      "ア": "ホスト部7ビットの128通りからネットワーク用とブロードキャスト用の2通りを除き，126台となる。",
      "イ": "128通りから除くのは1通りではなく2通りなので，利用可能なホスト数は127台ではない。",
      "ウ": "254台になるのは一般的な/24のホスト数であり，設問の/25よりホスト部が1ビット多い。",
      "エ": "255台という値は/25の全アドレス数128も超えており，ホスト数にはならない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true
  },
  {
    "id": "nw-2014a-am2-q14",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "通信制御",
    "topicTags": [
      "通信制御"
    ],
    "difficulty": 3,
    "question": "ネットワークの制御に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "TCPでは，ウィンドウサイズが固定で輻輳回避ができないので，輻輳が起きると，データに対してタイムアウト処理が必要になる。",
      "イ": "誤り制御方式の一つであるフォワード誤り訂正方式は，受信側で誤りを検出し，送信側にデータの再送を要求する方式である。",
      "ウ": "ウィンドウによるフロー制御では，応答確認があったブロック数だけウィンドウをずらすことによって，複数のデータをまとめて送ることができる。",
      "エ": "データグラム方式では，両端を結ぶ仮想の通信路を確立し，以降は全てその経路を通過させて，経路選択のオーバヘッドを小さくしている。"
    },
    "answer": "ウ",
    "explanation": "データの受け取りを1件ずつ待つと、通信路に何も載せられない時間が増えます。スライディングウィンドウでは、確認が戻る前でも、あらかじめ決めた量の範囲で先のデータを送れます。例えば3件まで送れるとき、第1件の確認が戻れば未確認は2件になり、第4件を送れます。このように確認済みの分だけ送信可能な範囲が前へ移動します。",
    "choiceExplanations": {
      "ア": "TCPのウィンドウは固定ではなく，受信側の状態や輻輳に応じた送信量の制御を行える。",
      "イ": "再送要求による訂正はARQの説明である。FECは冗長な情報を使って受信側で誤りを訂正する。",
      "ウ": "確認が届いた分だけウィンドウを進めることで，複数のデータを確認待ちの範囲内で送信できる。",
      "エ": "仮想通信路を確立するのは仮想回線方式の説明であり，データグラム方式の説明とは異なる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q15",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "DNS",
    "topicTags": [
      "DNS"
    ],
    "difficulty": 3,
    "question": "インターネットの国際化ドメイン名（IDN：Internationalized Domain Name）の説明として，適切なものはどれか。",
    "choices": {
      "ア": "IDNでは，全角英数字を含むドメイン名（例：ＥＸＡＭＰＬＥ１.jp）と半角英数字によるドメイン名（例：EXAMPLE1.jp）は異なるドメイン名として扱われる。",
      "イ": "IDNでは，通信する際に，漢字やアラビア文字などのドメイン名を，ASCII文字だけから成る文字列のドメイン名に一定の規則で変換する。",
      "ウ": "IDNとは，“.com”や“.net”などの，どの国からも取得できるトップレベルドメイン名のことである。",
      "エ": "IDNとは，“.jp”や“.uk”などの，国別トップレベルドメインを使ったドメイン名のことである。"
    },
    "answer": "イ",
    "explanation": "ドメイン名は、Webサイトなどを人に分かりやすい文字で指定するための名前です。国際化ドメイン名では、日本語などを含む名前の各部分を、DNSで扱える英数字などの並びに変換します。例えば日本語のラベルはxn--で始まる形式に変換できます。.comや.jpのような末尾の分類は、名前の部分に日本語などを使えるかとは別の話です。",
    "choiceExplanations": {
      "ア": "出題当時のIDNA2003では全角英数字を半角へ正規化するため，例の二つを別ドメインとする説明は誤りである。",
      "イ": "漢字などを含むラベルを一定の規則でASCII互換の形式に変換する，という国際化ドメイン名の説明である。",
      "ウ": ".comや.netというトップレベルドメインの分類は，国際化ドメイン名かどうかとは別の観点である。",
      "エ": ".jpや.ukという国別トップレベルドメインの分類は，文字列の国際化そのものを意味しない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "officialReferenceUrls": [
      "https://www.rfc-editor.org/rfc/rfc3490.html",
      "https://www.rfc-editor.org/rfc/rfc3491.html"
    ]
  },
  {
    "id": "nw-2014a-am2-q16",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "DNSSEC",
    "topicTags": [
      "DNSSEC"
    ],
    "difficulty": 3,
    "question": "DNSSECの機能はどれか。",
    "choices": {
      "ア": "DNSキャッシュサーバの設定によって再帰的な問合せの受付範囲が最大になるようにする。",
      "イ": "DNSサーバから受け取るリソースレコードに対するディジタル署名を利用して，リソースレコードの送信者の正当性とデータの完全性を検証する。",
      "ウ": "ISPなどのセカンダリDNSサーバを利用してDNSコンテンツサーバを二重化することによって名前解決の可用性を高める。",
      "エ": "共通鍵暗号技術とハッシュ関数を利用したセキュアな方法によって，DNS更新要求が許可されているエンドポイントを特定し認証する。"
    },
    "answer": "イ",
    "explanation": "DNSはサイト名などに対応するアドレスを返します。偽の情報を本物として受け取ると、利用者が別の接続先へ案内されてしまいます。DNSSECでは、DNSデータに付いたディジタル署名を公開鍵で確かめ、正当な管理者から来たことと、途中で書き換えられていないことを確認します。DNSの内容を秘密にする仕組みとは役割が異なります。",
    "choiceExplanations": {
      "ア": "再帰問合せを受け付けるクライアントの範囲の設定は，DNSSECの署名検証の機能とは異なる。",
      "イ": "署名によってDNSデータの出所の正当性と完全性を検証する点が，DNSSECの機能に一致する。",
      "ウ": "DNSサーバの冗長化は可用性を高める運用であり，DNSSECによる署名検証とは別の仕組みである。",
      "エ": "共通鍵とハッシュを利用して更新要求などを認証する仕組みの説明であり，DNSSECの公開鍵署名検証とは異なる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q17",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "ディジタル証明書",
    "topicTags": [
      "ディジタル証明書"
    ],
    "difficulty": 3,
    "question": "ディジタル証明書に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "S/MIMEやTLSで利用するディジタル証明書の規格は，ITU-T X.400で規定されている。",
      "イ": "ディジタル証明書は，SSL/TLSプロトコルにおいて通信データの暗号化のための鍵交換や通信相手の認証に利用されている。",
      "ウ": "認証局が発行するディジタル証明書は，申請者の秘密鍵に対して認証局がディジタル署名したものである。",
      "エ": "ルート認証局は，下位の認証局の公開鍵にルート認証局の公開鍵でディジタル署名したディジタル証明書を発行する。"
    },
    "answer": "イ",
    "explanation": "公開鍵は誰でも入手できるので、鍵を受け取っただけでは誰のものか分かりません。ディジタル証明書は、公開鍵と持ち主の情報を結び付け、認証局の署名を付けたものです。認証局は自分の秘密鍵で署名し、受け取る側は認証局の公開鍵で確認します。TLSでは、この仕組みを通信相手の確認などに使います。",
    "choiceExplanations": {
      "ア": "公開鍵証明書の規格はX.509であり，X.400を証明書の規格とする説明は誤りである。",
      "イ": "証明書によって通信相手と公開鍵の対応を確かめ，認証や暗号化通信に必要な鍵交換を支える。",
      "ウ": "証明書に含めるのは公開鍵などの情報であり，申請者の秘密鍵を認証局が証明するものではない。",
      "エ": "認証局の署名は認証局の秘密鍵で作成する。認証局の公開鍵は署名を検証する側が使う。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q18",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "無線LAN認証",
    "topicTags": [
      "無線LAN認証"
    ],
    "difficulty": 3,
    "question": "利用者認証情報を管理するサーバ1台と複数のアクセスポイントで構成された無線LAN環境がある。PCが無線LANに接続されるときの利用者認証とアクセス制御に，IEEE 802.1XとRADIUSを利用する場合の実装方法はどれか。",
    "choices": {
      "ア": "PCにはIEEE 802.1Xのサプリカントを実装し，かつ，RADIUSクライアントの機能をもたせる。",
      "イ": "アクセスポイントにはIEEE 802.1Xのオーセンティケータを実装し，かつ，RADIUSクライアントの機能をもたせる。",
      "ウ": "アクセスポイントにはIEEE 802.1Xのサプリカントを実装し，かつ，RADIUSサーバの機能をもたせる。",
      "エ": "サーバにはIEEE 802.1Xのオーセンティケータを実装し，かつ，RADIUSサーバの機能をもたせる。"
    },
    "answer": "イ",
    "explanation": "この構成では、接続を求めるPC、接続を制御するアクセスポイント、利用者の情報を確認する認証サーバが別々にあります。802.1Xの用語では、PCがサプリカント、アクセスポイントがオーセンティケータです。アクセスポイントはRADIUSのクライアントとなって認証サーバへ確認を依頼し、その結果によってPCの通常の通信を許可します。",
    "choiceExplanations": {
      "ア": "PCはサプリカントとなるが，この構成でRADIUSクライアントとなるのはPCではなくアクセスポイントである。",
      "イ": "アクセスポイントが接続を制御するオーセンティケータとなり，RADIUSクライアントとして認証要求をサーバへ送る。",
      "ウ": "アクセスポイントは利用者として認証を受けるサプリカントではなく，接続を制御するオーセンティケータである。",
      "エ": "認証情報を管理するサーバは認証サーバとなる。無線LANの接続を制御するオーセンティケータはアクセスポイントである。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q19",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "インシデント対応",
    "topicTags": [
      "インシデント対応"
    ],
    "difficulty": 3,
    "question": "CSIRTの説明として，適切なものはどれか。",
    "choices": {
      "ア": "IPアドレスの割当て方針の決定，DNSルートサーバの運用監視，DNS管理に関する調整などを世界規模で行う組織である。",
      "イ": "インターネットに関する技術文書を作成し，標準化のための検討を行う組織である。",
      "ウ": "企業・組織内や政府機関に設置され，コンピュータセキュリティインシデントに関する報告を受け取り，調査し，対応活動を行う組織の総称である。",
      "エ": "情報技術を利用し，宗教的又は政治的な目標を達成するという目的をもった人や組織の総称である。"
    },
    "answer": "ウ",
    "explanation": "セキュリティインシデントとは、情報漏えいやウイルス感染など、情報やシステムの安全を損なう出来事です。CSIRTはその報告を受け付け、何が起きたか、被害がどこまで及んでいるかを調べ、担当者と連携して被害の拡大防止や復旧を進めるチームです。インターネットの規格を作る組織や、ネット上の名前や番号を管理する組織とは役割が違います。",
    "choiceExplanations": {
      "ア": "インターネットのアドレス資源や名前空間の管理・調整の説明であり，インシデント対応を担うCSIRTとは役割が異なる。",
      "イ": "インターネット技術の標準化に取り組む組織の説明であり，インシデント対応を担うCSIRTではない。",
      "ウ": "セキュリティインシデントに関する報告を受け付け，調査・対応する組織というCSIRTの役割に合う。",
      "エ": "政治的・宗教的目的をもつ行為主体の説明であり，組織のセキュリティ対応を担うCSIRTの定義ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q20",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "マルウェア対策",
    "topicTags": [
      "マルウェア対策"
    ],
    "difficulty": 3,
    "question": "ウイルス検知手法の一つであるビヘイビア法を説明したものはどれか。",
    "choices": {
      "ア": "ウイルスの特徴的なコード列が検査対象プログラム内に存在するかどうかを調べて，もし存在していればウイルスとして検知する。",
      "イ": "各ファイルに，チェックサム値などウイルスではないことを保証する情報を付加しておき，もし保証する情報が検査対象ファイルに付加されていないか無効ならば，ウイルスとして検知する。",
      "ウ": "検査対象ファイルのハッシュ値と，安全な場所に保管してあるその対象の原本のハッシュ値を比較して，もし異なっていればウイルスとして検知する。",
      "エ": "検査対象プログラムを動作させてその挙動を観察し，もしウイルスによく見られる行動を起こせばウイルスとして検知する。"
    },
    "answer": "エ",
    "explanation": "ビヘイビアは「振る舞い」という意味です。ビヘイビア法では、プログラムが動いているときに実際に何をするかを観察し、普段は書き換えない場所にファイルを作るなど、不審な一連の動作が見つかれば警告します。ファイルの中身を既知の特徴と照合する方法と違い、同じ動作をする別のプログラムも検知の対象になります。",
    "choiceExplanations": {
      "ア": "特徴的なコード列との照合はシグネチャによる検知であり，動作を観察するビヘイビア法とは異なる。",
      "イ": "正常性を示す情報の有無や有効性を確認する方式であり，実行中の挙動に着目した説明ではない。",
      "ウ": "原本とのハッシュ値の違いで変更を検出する方法であり，プログラムの行動を観察する方式ではない。",
      "エ": "実行中の振る舞いを観察し，ウイルスに特徴的な動作から検知する点がビヘイビア法に合う。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q21",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "電子メール",
    "topicTags": [
      "電子メール"
    ],
    "difficulty": 3,
    "question": "利用者が別の機能によって認証された後，一定時間に限ってメールの送信を許可する仕組みはどれか。",
    "choices": {
      "ア": "DKIM",
      "イ": "MIME",
      "ウ": "POP before SMTP",
      "エ": "SMTP-AUTH"
    },
    "answer": "ウ",
    "explanation": "POPはサーバに届いたメールを受け取るための仕組みで、SMTPは送るための仕組みです。POP before SMTPでは、まず利用者がPOPで認証され、その認証を根拠に一定時間だけSMTPでの送信を許可します。設問の「別の機能」は、この受信用のPOPのことです。SMTP-AUTHでは、送信に使うSMTPの通信の中で本人を確認します。",
    "choiceExplanations": {
      "ア": "DKIMはメールに付けた署名を検証する仕組みであり，利用者の受信認証後に送信を許可する方式ではない。",
      "イ": "MIMEはメールで扱うデータ形式を拡張する仕組みであり，送信を許可するための利用者認証ではない。",
      "ウ": "POPの認証に成功した後，一定時間SMTPによる送信を許可するという順序が設問に一致する。",
      "エ": "SMTP-AUTHはSMTPの通信内で利用者認証を行うため，別の機能による事前認証とは異なる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q22",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "コンピュータ構成",
    "topicTags": [
      "コンピュータ構成"
    ],
    "difficulty": 3,
    "question": "メモリインタリーブの説明として，適切なものはどれか。",
    "choices": {
      "ア": "主記憶と外部記憶を一元的にアドレス付けし，主記憶の物理容量を超えるメモリ空間を提供する。",
      "イ": "主記憶と磁気ディスク装置との間にバッファメモリを置いて，双方のアクセス速度の差を補う。",
      "ウ": "主記憶と入出力装置との間でCPUとは独立にデータ転送を行う。",
      "エ": "主記憶の連続したアドレスを複数のブロックに分けて，並列的にアクセスすることでアクセスを高速化する。"
    },
    "answer": "エ",
    "explanation": "主記憶を一つのまとまりとして扱うと、ある場所の読み出しを始めてから次の読み出しを始めるまでに待ち時間が生まれます。メモリインタリーブでは、たとえば連続するアドレスをバンクA、B、C、Dに順番に振り分けます。Aが読み出し中でもBへの操作を始められるので、連続するデータをまとめて読むときの実効速度が上がります。",
    "choiceExplanations": {
      "ア": "物理容量を超えるアドレス空間を提供する説明は仮想記憶であり，メモリインタリーブではない。",
      "イ": "記憶装置間の速度差をバッファで吸収する方法であり，複数バンクを使うインタリーブとは異なる。",
      "ウ": "CPUとは独立して主記憶と入出力装置の間を転送する説明はDMAに相当する。",
      "エ": "連続アドレスを複数のブロックへ分散し，並列的なアクセスで実効速度を高める説明に合う。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2014a-am2-q23",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "通信時間",
    "topicTags": [
      "通信時間"
    ],
    "difficulty": 3,
    "question": "端末から400バイトの電文を送信し，ホストコンピュータが600バイトの電文を返すトランザクション処理システムがある。回線速度を1×10^6ビット/秒，回線の伝送効率を80%，ホストコンピュータのトランザクション当たりの処理時間を40ミリ秒とする。ホストコンピュータでの処理待ち時間，伝送制御のための処理時間などは無視できる場合，端末における電文の送信開始から受信完了までの時間は何ミリ秒か。ここで，1バイトは8ビットであるものとする。",
    "choices": {
      "ア": "10",
      "イ": "44",
      "ウ": "46",
      "エ": "50"
    },
    "answer": "エ",
    "explanation": "応答までの時間は、端末から送る時間、ホストで処理する時間、端末に返す時間の合計です。回線で実際に使える速度は毎秒1,000,000×0.8＝800,000ビット。1バイトは8ビットなので、送信は400×8÷800,000秒＝4ミリ秒、返信は600×8÷800,000秒＝6ミリ秒です。ホスト処理の40ミリ秒を加えて4＋40＋6＝50ミリ秒です。",
    "choiceExplanations": {
      "ア": "10ミリ秒は送受信の通信時間だけであり，ホストコンピュータでの処理時間40ミリ秒が含まれていない。",
      "イ": "400バイト分だけなら4ミリ秒だが，返信600バイトも伝送するため，44ミリ秒では足りない。",
      "ウ": "返信600バイト分だけなら6ミリ秒だが，送信400バイト分も必要なので46ミリ秒ではない。",
      "エ": "送信4ミリ秒，処理40ミリ秒，返信6ミリ秒を合計して50ミリ秒となる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true
  },
  {
    "id": "nw-2014a-am2-q24",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "ソフトウェアテスト",
    "topicTags": [
      "ソフトウェアテスト"
    ],
    "difficulty": 3,
    "question": "エラー埋込み法において，埋め込まれたエラー数をS，埋め込まれたエラーのうち発見されたエラー数をm，埋め込まれたエラーを含まないテスト開始前の潜在エラー数をT，発見された総エラー数をnとしたとき，S，T，m，nの関係を表す式はどれか。",
    "choices": {
      "ア": "m/S = (n−m)/T",
      "イ": "m/S = T/(n−m)",
      "ウ": "m/S = n/T",
      "エ": "m/S = T/n"
    },
    "answer": "ア",
    "explanation": "エラー埋込み法では、わざと加えたエラーが何割見つかったかを手掛かりに、元からあったエラーの個数を推定します。埋込み分の発見率は、加えたS個のうちm個なのでm/Sです。発見した全n個から埋込み分m個を引くと、元のエラーを見つけた数はn−m個です。元の全T個の発見率は(n−m)/Tなので、両者の見つかりやすさが同程度と仮定してm/S＝(n−m)/Tと置きます。",
    "choiceExplanations": {
      "ア": "埋込みエラーの発見率m/Sと，元のエラーの発見率(n−m)/Tを等しいとする関係を表している。",
      "イ": "元のエラーの発見率は(n−m)/Tである。T/(n−m)では分子と分母が逆になる。",
      "ウ": "総発見数nには埋込みエラーmが含まれるので，元のエラーの発見率に使うにはmを引く必要がある。",
      "エ": "元のエラーの発見率は(n−m)/Tであり，T/nでは逆数である上に埋込み分も取り除けていない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true
  },
  {
    "id": "nw-2014a-am2-q25",
    "exam": "nw",
    "session": "am2",
    "year": 2014,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "ソフトウェア開発",
    "topicTags": [
      "ソフトウェア開発"
    ],
    "difficulty": 3,
    "question": "ソフトウェアのリバースエンジニアリングの説明はどれか。",
    "choices": {
      "ア": "開発支援ツールなどを用いて，設計情報からソースコードを自動生成する。",
      "イ": "外部から見たときの振る舞いを変えずに，ソフトウェアの内部構造を変える。",
      "ウ": "既存のソフトウェアを解析して，その仕様や構造を明らかにする。",
      "エ": "既存のソフトウェアを分析し理解した上で，ソフトウェア全体を新しく構築し直す。"
    },
    "answer": "ウ",
    "explanation": "普通は仕様や設計を決め、それをもとにプログラムを作ります。リバースエンジニアリングでは、既にあるプログラムの構成や動作を調べ、元に当たる仕様や設計を読み取ります。例えば、設計書の残っていない自社の業務システムを引き継ぐために使えます。調べた後にシステム全体を作り直す場合は、解析より広い範囲の作業です。",
    "choiceExplanations": {
      "ア": "設計からコードを作るのは通常の開発方向であり，既存ソフトウェアから仕様を読み解く方向とは逆である。",
      "イ": "外部への振る舞いを保ちながら内部構造を改善する説明はリファクタリングに相当する。",
      "ウ": "既存ソフトウェアを解析し，仕様や構造を明らかにするというリバースエンジニアリングの説明に合う。",
      "エ": "解析した上で全体を再構築する説明はリエンジニアリングに相当し，解析そのものより範囲が広い。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000000ye5-att/2014h26a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  }
];
