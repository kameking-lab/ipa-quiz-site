// IPA公式冊子から転記。原典・照合記録: ../2019-autumn-am2-sources.json
import type { Question } from "@/lib/questions/types";

export const NW_QUESTIONS_2019_AUTUMN_AM2: Question[] = [
  {
    "id": "nw-2019a-am2-q1",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "VPN",
    "topicTags": [
      "VPN"
    ],
    "difficulty": 3,
    "question": "ネットワーク層のパケットを対象としてIPパケットでカプセル化し，トンネリングを行えるプロトコルはどれか。",
    "choices": {
      "ア": "IPsec",
      "イ": "L2TP",
      "ウ": "PPTP",
      "エ": "RSTP"
    },
    "answer": "ア",
    "explanation": "カプセル化は、データを別の通信の入れ物で包むことです。IPsecのトンネルモードは、元のIPパケットを丸ごと包み、外にもう一つIPの宛先を付けます。外側の宛先はトンネルの出口で、出口で包みを外すと元の宛先が分かります。これで元のIPパケットを運べます。",
    "choiceExplanations": {
      "ア": "IPsecのトンネルモードは、元のIPパケットを包みます。外に付けたIPの宛先に従って、トンネルの出口まで運べます。",
      "イ": "L2TPはPPPのフレームというデータリンク層の単位を運ぶ方式です。この設問は元のIPパケットを対象にしています。",
      "ウ": "PPTPもPPPのフレームを運ぶトンネルの方式です。名前にトンネルが含まれますが、対象とする通信の単位が異なります。",
      "エ": "RSTPはスイッチ間で転送が輪にならないようにする方式です。元のIPパケットを新しいIPパケットで包む働きはありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q2",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "ルーティング",
    "topicTags": [
      "ルーティング"
    ],
    "difficulty": 3,
    "question": "図は，OSPFを使用するルータa～iのネットワーク構成を示す。拠点1と拠点3の間の通信はWAN1を，拠点2と拠点3の間の通信はWAN2を通過するようにしたい。xとyに設定するコストとして，適切な組合せはどれか。ここで，図中の数字はOSPFコストを示す。",
    "choices": {
      "ア": "x：20，y：20",
      "イ": "x：30，y：30",
      "ウ": "x：40，y：40",
      "エ": "x：50，y：50"
    },
    "answer": "イ",
    "explanation": "OSPFは、通る区間のコストを足して最も小さい経路を選びます。図でWAN1を通ると、拠点1は30＋100＋30＋10＝170、拠点2は50＋100＋30＋10＝190です。WAN2を通ると、どちらも40＋100＋min(x,y)＋10です。この値を170より大きく190より小さくするので、20＜min(x,y)＜40となり、候補は30と30です。",
    "choiceExplanations": {
      "ア": "xとyが20だとWAN2のコストは150＋20＝170です。拠点1でWAN1と同じになり、WAN1だけを選ぶとは限りません。",
      "イ": "xとyが30だとWAN2は180です。拠点1ではWAN1の170が小さく、拠点2ではWAN2の180がWAN1の190より小さくなります。",
      "ウ": "xとyが40だとWAN2は190です。拠点2ではWAN1も190なので、WAN2だけを選ぶ条件を満たせません。",
      "エ": "xとyが50だとWAN2は200です。拠点2では希望するWAN2よりも、WAN1の190の方が小さくなります。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true,
    "imageUrls": [
      "/images/questions/nw/2019-autumn-am2-q2.png"
    ],
    "imageAltTexts": [
      "拠点1―a，拠点2―c，拠点3―i。a-b：30，a-d：40，c-b：50，c-d：40，b-e（WAN1）：100，d-g（WAN2）：100，e-f：40，e-h：30，g-f：x，g-h：y，f-i：10，h-i：10。"
    ]
  },
  {
    "id": "nw-2019a-am2-q3",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "ルーティング",
    "topicTags": [
      "ルーティング"
    ],
    "difficulty": 3,
    "question": "二つのルーティングプロトコルRIP-2とOSPFを比較したとき，OSPFだけに当てはまる特徴はどれか。",
    "choices": {
      "ア": "可変長サブネットマスクに対応している。",
      "イ": "リンク状態のデータベースを使用している。",
      "ウ": "ルーティング情報の更新にマルチキャストを使用している。",
      "エ": "ルーティング情報の更新を30秒ごとに行う。"
    },
    "answer": "イ",
    "explanation": "ルータは、別のネットワークへ通信を届ける機器です。OSPFではルータ同士がどの区間がつながっているかを伝え合い、同じ地図を持ちます。各ルータはその地図から経路を計算します。RIP-2では接続全体の地図ではなく、宛先への距離などを隣のルータと伝え合います。",
    "choiceExplanations": {
      "ア": "IPアドレスの区切りを変えられる可変長のサブネットマスクには、OSPFとRIP-2の両方が対応しています。",
      "イ": "接続された区間の状態を集めて地図にするのは、リンクステート型のOSPFです。RIP-2では宛先までの距離を伝えます。",
      "ウ": "決まったグループに一度に届けるマルチキャストは、経路情報の更新で両方が利用します。OSPFだけの特徴ではありません。",
      "エ": "30秒ごとの経路情報の更新はRIP-2の特徴です。OSPFでは接続区間の変化に応じて情報が伝わります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q4",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "LAN",
    "topicTags": [
      "LAN"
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
    "explanation": "スイッチを輪になるようにつなぐと、同じフレームが繰り返し転送されることがあります。STPは、基準になる機器から枝分かれする形に転送経路を選ぶ仕組みです。基準となるルートブリッジは、各機器の優先順位とMACアドレスを含む識別番号を比べて選びます。",
    "choiceExplanations": {
      "ア": "STPが調整するのは、機器を結ぶデータリンク層の転送経路です。IPアドレスで経路を選ぶネットワーク層の方式ではありません。",
      "イ": "複数の経路を同時に使うと輪ができるので、STPは一部を転送に使わない状態にします。全部で同時に転送するための規格ではありません。",
      "ウ": "ブロードキャストは同じネットワーク内の相手へ広く送る通信です。STPの目的は繰り返し回ることを防ぐことで、その通信自体を禁止しません。",
      "エ": "優先順位とMACアドレスを含む番号を比べ、最も小さい番号のブリッジを基準に選びます。これはSTPの経路づくりの出発点です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q5",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "ルーティング",
    "topicTags": [
      "ルーティング"
    ],
    "difficulty": 3,
    "question": "ルーティングプロトコルであるBGP-4の説明として，適切なものはどれか。",
    "choices": {
      "ア": "自律システム間で，経路情報に付加されたパス属性を使用し，ポリシーに基づいて経路を選択するパスベクタ方式のプロトコルである。",
      "イ": "全てのノードが同一のリンク状態データベースを用い，コストが最小となる経路を最適経路とするプロトコルである。",
      "ウ": "到達可能な宛先アドレスまでのホップ数が最小となる経路を，最適経路とするプロトコルである。",
      "エ": "パケットが転送される経路のノードを，送信元ノードが明示的に指定するプロトコルである。"
    },
    "answer": "ア",
    "explanation": "自律システムは、通信会社などが一つの方針で管理するネットワークの集まりです。BGP-4は、その集まり同士でどの宛先へ行けるかを伝えます。どの自律システムを通るかなどのパス属性を見て、契約や運用方針に合う経路を選びます。",
    "choiceExplanations": {
      "ア": "BGP-4は別々の管理組織の間で経路を交換します。通過する自律システムなどの属性を使い、組織の方針に合う経路を選びます。",
      "イ": "接続状況の地図を共有して、合計コストの小さい経路を探す説明はOSPFに合います。自律システム間の運用方針は別の判断です。",
      "ウ": "ホップは途中でルータを通る回数です。ホップ数の少なさを基準にするのはRIPで、BGP-4が使う方針や属性とは違います。",
      "エ": "送信元が途中の機器を指定する方式の説明です。BGP-4はルータ同士で交換した経路情報を基に転送の選択を行います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q6",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "TCP/IP",
    "topicTags": [
      "TCP/IP"
    ],
    "difficulty": 3,
    "question": "IPv4のアドレス割当てを行う際に，クラスA～Cといった区分にとらわれずに，ネットワークアドレス部とホストアドレス部を任意のブロック単位に区切り，IPアドレスを無駄なく効率的に割り当てる方式はどれか。",
    "choices": {
      "ア": "CIDR",
      "イ": "DHCP",
      "ウ": "DNS",
      "エ": "NAPT"
    },
    "answer": "ア",
    "explanation": "IPアドレスには、どのネットワークかを示す部分と、その中の機器を示す部分があります。CIDRは、境目を固定したクラスに頼らず、先頭の何ビットをネットワークに使うかを示します。例えば「/24」なら先頭24ビットです。必要な大きさに合わせて範囲を割り当てられます。",
    "choiceExplanations": {
      "ア": "CIDRでは先頭から何ビットをネットワークに使うかを示します。固定されたクラスより、必要な大きさに近い範囲を選べます。",
      "イ": "DHCPは接続してきた端末へIPアドレスなどの設定を自動で渡します。ネットワークの大きさを分類する決まりの名前ではありません。",
      "ウ": "DNSは、名前からIPアドレスなどの登録情報を調べる仕組みです。アドレスの何ビットをネットワークに使うかは決めません。",
      "エ": "NAPTはIPアドレスとポート番号を変換し、複数の端末で外部への通信に使うアドレスを共有する仕組みです。割当て範囲の表記とは違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q7",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "TCP/IP",
    "topicTags": [
      "TCP/IP"
    ],
    "difficulty": 3,
    "question": "DHCPを用いるネットワーク構成において，DHCPリレーエージェントが必要になるのは，ネットワーク間がどの機器で接続されている場合か。",
    "choices": {
      "ア": "スイッチングハブ",
      "イ": "ブリッジ",
      "ウ": "リピータ",
      "エ": "ルータ"
    },
    "answer": "エ",
    "explanation": "DHCPは端末にIPアドレスなどを知らせる仕組みです。端末は最初、サーバの場所が分からないので、同じネットワークの全体に呼び掛けます。ルータは普通、この一斉送信を別のネットワークへ通しません。別の側にサーバがあるなら、DHCPリレーが要求を受け取り、サーバへ中継します。",
    "choiceExplanations": {
      "ア": "同じLANをつなぐスイッチングハブは、一斉送信を同じLAN内に転送します。この条件だけでDHCPリレーは必要になりません。",
      "イ": "ブリッジは同じLANの範囲でフレームを転送し、一斉送信も届けます。ルータのように一斉送信の範囲を区切りません。",
      "ウ": "リピータは届いた信号を整えて延ばす機器です。IPの仕組みを見て、DHCPの一斉送信を別に中継する必要は生じません。",
      "エ": "ルータで区切られた先へは、一斉送信のDHCP要求は通常届きません。リレーが要求を受け取り、サーバまで送り直します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q8",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "DNS",
    "topicTags": [
      "DNS"
    ],
    "difficulty": 3,
    "question": "DNSゾーンデータファイルのNSレコードに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "先頭フィールドには，ネームサーバのホスト名を記述する。",
      "イ": "ゾーン分割を行ってサブドメインに権限委譲する場合は，そのネームサーバをNSレコードで指定する。",
      "ウ": "データ部（RDATA）には，ゾーンのドメイン名を記述する。",
      "エ": "データ部（RDATA）には，ネームサーバの正規のホスト名と別名のいずれも記述できる。"
    },
    "answer": "イ",
    "explanation": "DNSは名前に対応するIPアドレスなどを案内します。ゾーンは、一つの担当者が管理する名前の範囲です。例えば親が学校全体を管理し、クラブの部分を別のサーバに任せるなら、親のNSレコードにそのクラブの担当ネームサーバを書きます。",
    "choiceExplanations": {
      "ア": "先頭に書くのは、このレコードがどのドメインやゾーンを指すかです。その担当サーバの名前は、後ろのデータ部に書きます。",
      "イ": "子のドメインだけ別のネームサーバが担当する場合は、親のNSレコードで子の担当を示します。それが権限委譲の案内になります。",
      "ウ": "データ部は問い合わせに答えるネームサーバの名前です。どのゾーンを案内するかという名前とは、レコードの中で置く場所が違います。",
      "エ": "NSレコードのデータ部には、担当するネームサーバの正規のホスト名を指定します。例えば別名を定義するCNAMEを指す形にはしません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q9",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "電子メール",
    "topicTags": [
      "電子メール"
    ],
    "difficulty": 3,
    "question": "SMTP（ESMTPを含む）のセッション開始を表すコマンドはどれか。",
    "choices": {
      "ア": "DATA",
      "イ": "EHLO",
      "ウ": "MAIL",
      "エ": "RCPT"
    },
    "answer": "イ",
    "explanation": "SMTPはメールをサーバへ送るときの決まりです。ESMTPは拡張機能を使えるSMTPで、接続した後の最初のあいさつにEHLOを送ります。サーバから対応できる機能を教えてもらった後に、送り主、あて先、本文の順に渡します。",
    "choiceExplanations": {
      "ア": "DATAは本文を送るときに使います。すでに送り主やあて先を決めた後の命令で、接続直後のあいさつではありません。",
      "イ": "EHLOは接続した相手へのあいさつです。SMTPの拡張機能に対応しているときは、サーバが使える機能もこの返事で示します。",
      "ウ": "MAILは、メールの送り主のアドレスを伝えて、個々のメールのやり取りを始める命令です。接続後のあいさつとは段階が異なります。",
      "エ": "RCPTは、誰に届けるかをサーバへ知らせるための命令です。メールのあて先が複数なら、受取人に応じて用いられます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q10",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "ネットワーク冗長化",
    "topicTags": [
      "ネットワーク冗長化"
    ],
    "difficulty": 3,
    "question": "IPネットワークにおいて，クライアントの設定を変えることなくデフォルトゲートウェイの障害を回避するために用いられるプロトコルはどれか。",
    "choices": {
      "ア": "RARP",
      "イ": "RSTP",
      "ウ": "RTSP",
      "エ": "VRRP"
    },
    "answer": "エ",
    "explanation": "デフォルトゲートウェイは、端末が別のネットワークへ送るときの最初の出口です。VRRPでは、複数のルータに共通の仮想IPアドレスを持たせ、端末はその値を出口に設定します。担当のルータが故障すると別のルータが同じ値を引き継ぐので、端末側の設定を変えずに使えます。",
    "choiceExplanations": {
      "ア": "RARPは、機器のMACアドレスからIPアドレスを調べる古い仕組みです。故障した出口の役割を別の機器へ移しません。",
      "イ": "RSTPは、スイッチをつなぐ経路が輪にならないようにします。端末の設定にあるゲートウェイのIPアドレスを引き継ぐ方式ではありません。",
      "ウ": "RTSPは映像や音声の再生や停止などを制御する決まりです。別のネットワークへの出口が止まった場合の対策ではありません。",
      "エ": "VRRPでは、出口の仮想IPアドレスを予備のルータが引き継ぎます。端末は同じ宛先へ送り続けることができます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q11",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 11,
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
      "エ": "データグラム方式では，両端を結ぶ仮想の通信路を確立し，以降は全てその経路を通すことによって，経路選択のオーバヘッドを小さくしている。"
    },
    "answer": "ウ",
    "explanation": "通信の送信窓は、返事を受け取っていない状態でも続けて送れる範囲です。例えば一度に3個送れるとします。そのうち最初の2個が届いたと分かれば、窓を2個分先へ進め、次の2個も送れます。毎回1個の返事を待たなくてよいので、流れを保てます。",
    "choiceExplanations": {
      "ア": "TCPには、相手が受け取れる量や回線の混雑に合わせて送る量を調整する仕組みがあります。送信窓が固定という説明は合いません。",
      "イ": "フォワード誤り訂正は、先に付けておいた追加の情報を使い、受信側で誤りを直します。送信側に送り直しを頼む方法とは別です。",
      "ウ": "確認できた分だけ窓を進めて、次のデータを受信側へ送ります。全部の確認を一つずつ待たず、ある範囲をまとめて送れます。",
      "エ": "データグラム方式では、パケットごとに宛先を見て送ります。最初に一つの仮想回線を決め、その回線だけを使う方式とは違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q12",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "SDN",
    "topicTags": [
      "SDN"
    ],
    "difficulty": 3,
    "question": "OpenFlowプロトコルを使用するSDN（Software-Defined Networking）において，コントローラとOpenFlowスイッチ間の通信に関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "オーバヘッドを避けるためにUDPやTCPは使用せずIPを直接使用する。",
      "イ": "信頼性や安全性を確保するためにTCPやTLSを使用する。",
      "ウ": "パラレル伝送を行うためにSANで利用されるファイバチャネル上のSCSIを使用する。",
      "エ": "リアルタイム性に関する要求を満たすためにUDPを使用する。"
    },
    "answer": "イ",
    "explanation": "SDNは、機器ごとに通信経路を決める代わりに、コントローラが全体を見て機器を制御する考え方です。OpenFlowは、このコントローラとスイッチの間で、転送の規則などを伝える決まりです。順に確実に届けるためにTCPを使え、暗号化や認証にはTLSを使えます。",
    "choiceExplanations": {
      "ア": "IPは宛先へ向けてデータを運びます。OpenFlowの制御用の接続では、IPの上でTCPを使い、メッセージを確実に届けます。",
      "イ": "TCPは順に届け、途中で失われた通信を補います。TLSも使えば、転送の規則を伝える途中での盗み見や改変に備えられます。",
      "ウ": "ファイバチャネルやSCSIは主に記憶装置への通信に使います。OpenFlowの決まりを知らせるコントローラとスイッチ間の通信とは別です。",
      "エ": "UDPはTCPのように届いたかを確認しません。OpenFlowで重要な制御の指示を扱う接続では、TCPやTLSが使われます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q13",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "アプリケーションプロトコル",
    "topicTags": [
      "アプリケーションプロトコル"
    ],
    "difficulty": 3,
    "question": "FTPを使ったファイル転送でクライアントが使用するコマンドのうち，データ転送用コネクションをクライアント側から接続するために，サーバ側のデータ転送ポートを要求するものはどれか。",
    "choices": {
      "ア": "ACCT",
      "イ": "MODE",
      "ウ": "PASV",
      "エ": "PORT"
    },
    "answer": "ウ",
    "explanation": "FTPは、命令を送る接続とファイルを送る接続を分けます。パッシブ方式では、ファイル用の接続も端末側から始めます。端末がPASVを送ると、サーバはファイル転送用の接続を受け付ける場所を知らせます。端末はそこにファイル用の接続を作ります。",
    "choiceExplanations": {
      "ア": "ACCTは、必要に応じて利用者のアカウント情報を渡す命令です。ファイル用の接続をどこで受けるかを聞く命令ではありません。",
      "イ": "MODEは、データを流す形式など転送方式を指定します。サーバが接続を受け付けるポート番号を尋ねるための命令とは異なります。",
      "ウ": "PASVではサーバ側が接続を受け付けるようにします。端末が送った要求に対し、サーバがデータ接続先を知らせます。",
      "エ": "PORTは、端末が用意した受け口をサーバへ知らせるときに使います。サーバ側の受け口を端末が尋ねる場合とは向きが逆です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q14",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "Web",
    "topicTags": [
      "Web"
    ],
    "difficulty": 3,
    "question": "HTTPを使って，Webサーバのコンテンツのアップロードや更新を可能にするプロトコルはどれか。",
    "choices": {
      "ア": "CSS",
      "イ": "MIME",
      "ウ": "SSL",
      "エ": "WebDAV"
    },
    "answer": "エ",
    "explanation": "WebのHTTPは、ブラウザとサーバが情報をやり取りする決まりです。WebDAVはHTTPを拡張し、サーバ上の資料を作ったり更新したりできるようにします。例えば同じ資料を複数の人が扱うとき、更新中にほかの人の変更と重ならないよう、一時的にロックする機能もあります。",
    "choiceExplanations": {
      "ア": "CSSは、文字の大きさや色、画面の並べ方などを決めます。サーバ上の資料をアップロードして更新するための通信の決まりではありません。",
      "イ": "MIMEは、送るデータがテキスト、画像などのどの種類かを示す仕組みです。サーバの資料を共同で編集する機能とは別です。",
      "ウ": "SSLは通信を暗号化するための技術です。通信の中身を守りますが、サーバ上の資料を編集するための操作は定めません。",
      "エ": "WebDAVはHTTPを使って、資料の作成や更新、同時に編集しないためのロックなどを行えるようにします。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q15",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "無線通信",
    "topicTags": [
      "無線通信"
    ],
    "difficulty": 3,
    "question": "IoT向けの省電力の無線機器で使用される無線通信に関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "BLE（Bluetooth Low Energy）は従来のBluetoothとの互換性を維持しながら，低消費電力での動作を可能にするために5GHz帯を使用する拡張がされている。",
      "イ": "IEEE 802.11acではIoT向けに920MHz帯が割り当てられている。",
      "ウ": "Wi-SUNではマルチホップを使用して500mを超える通信が可能である。",
      "エ": "ZigBeeでは一つの親ノードに対して最大7個の子ノードをスター型に配置したネットワークを使用する。"
    },
    "answer": "ウ",
    "explanation": "マルチホップは、目的地へ電波が直接届かないとき、間にいる機器が順に通信を渡す仕組みです。Wi-SUNではこれを使い、1回で届く距離を超えられます。例えば離れた場所にある測定器から、途中の測定器などを通して計測値を集められます。",
    "choiceExplanations": {
      "ア": "BLEは少ない電力で通信するBluetoothの方式ですが、使うのは2.4 GHz帯です。5 GHz帯に変更して省電力にしたのではありません。",
      "イ": "IEEE 802.11acで使われるのは5 GHz帯です。IoT向けとして挙げられた920 MHz帯とは異なる周波数帯です。",
      "ウ": "Wi-SUNは間にある機器へ順に通信を渡します。これにより、1回で電波が届く距離を超えて、500 mより遠くまで届けられる場合があります。",
      "エ": "ZigBeeはスター型のほか、複数の機器で中継する形も取れます。一つの親に子を7個までとする説明は合いません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q16",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "セキュリティ"
    ],
    "difficulty": 3,
    "question": "SSL/TLSのダウングレード攻撃に該当するものはどれか。",
    "choices": {
      "ア": "暗号化通信が確立された後に，暗号鍵候補を総当たりで試すことによって暗号化されたデータを解読する。",
      "イ": "暗号化通信中にクライアントPCからサーバに送信するデータを操作して，強制的にサーバのディジタル証明書を失効させる。",
      "ウ": "暗号化通信中にサーバからクライアントPCに送信するデータを操作して，クライアントPCのWebブラウザを古いバージョンのものにする。",
      "エ": "暗号化通信を確立するとき，弱い暗号スイートの使用を強制することによって，解読しやすい暗号化通信を行わせる。"
    },
    "answer": "エ",
    "explanation": "TLSは、通信を始めるときに、双方が使う暗号の組合せを決めます。これを暗号スイートと呼びます。ダウングレード攻撃で問題になるのは、接続の最初に安全性の低い組合せが選ばれてしまうことです。運用では、古く弱い方式を無効にし、適切な設定を保ちます。",
    "choiceExplanations": {
      "ア": "接続ができた後で鍵を当てようとする説明です。暗号を決める段階で、使用する方式の安全性が下がる話とは時点が違います。",
      "イ": "証明書の失効は、証明書を期限の途中で無効にする手続です。接続時に選ばれる暗号の組を弱いものにする説明ではありません。",
      "ウ": "Webブラウザ自体のバージョンが変わる説明です。設問のダウングレードは、ブラウザの入替えではなく通信で選ぶ暗号方式に関わります。",
      "エ": "通信を始めるときに安全性の低い暗号の組合せが選ばれる説明です。この接続で使う暗号の安全性が下がることが問題です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q17",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "Webセキュリティ",
    "topicTags": [
      "Webセキュリティ"
    ],
    "difficulty": 3,
    "question": "CookieにSecure属性を設定しなかったときと比較した，設定したときの動作として，適切なものはどれか。",
    "choices": {
      "ア": "Cookieに設定された有効期間を過ぎると，Cookieが無効化される。",
      "イ": "JavaScriptによるCookieの読出しが禁止される。",
      "ウ": "URL内のスキームがhttpsのときだけ，WebブラウザからCookieが送出される。",
      "エ": "WebブラウザがアクセスするURL内のパスとCookieに設定されたパスのプレフィックスが一致するときだけ，WebブラウザからCookieが送出される。"
    },
    "answer": "ウ",
    "explanation": "Cookieは、ログインの状態などを覚えるために、ブラウザが保管する小さなデータです。Secureを付けると、ブラウザは暗号化されたHTTPSの接続でだけCookieを送ります。暗号化されていないHTTPで誤って送るのを防ぐための印です。",
    "choiceExplanations": {
      "ア": "有効期間の終了を決めるのはExpiresやMax-Ageです。Secureは通信を送るときの条件で、利用できる日数を決めません。",
      "イ": "JavaScriptからCookieを読めるかはHttpOnlyで制限します。Secureは送信する接続が暗号化されているかを区別します。",
      "ウ": "HTTPSの接続だけに送ることがSecureの効果です。同じサイトでもHTTPで接続したときには、そのCookieを送信しません。",
      "エ": "アクセス先のパスが合うかでCookieの利用範囲を制限するのはPathです。SecureはURLの先頭の接続方式に関係します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q18",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "セキュリティ"
    ],
    "difficulty": 3,
    "question": "送信元IPアドレスがA，送信元ポート番号が80/tcpのSYN/ACKパケットを，未使用のIPアドレス空間であるダークネットにおいて大量に観測した場合，推定できる攻撃はどれか。",
    "choices": {
      "ア": "IPアドレスAを攻撃先とするサービス妨害攻撃",
      "イ": "IPアドレスAを攻撃先とするパスワードリスト攻撃",
      "ウ": "IPアドレスAを攻撃元とするサービス妨害攻撃",
      "エ": "IPアドレスAを攻撃元とするパスワードリスト攻撃"
    },
    "answer": "ア",
    "explanation": "ダークネットは、実際には使われていないIPアドレスの範囲です。SYN/ACKは、TCPの接続要求に対する返事です。未使用のアドレスから正規の接続要求は出ていないのに、Aから大量の返事が見えています。そこでAは要求を受けて応答した側で、サービス妨害攻撃の対象と考えられます。",
    "choiceExplanations": {
      "ア": "Aから大量に見えたSYN/ACKは、接続要求への返事です。Aが大量の要求を受けた側と考えると、サービス妨害の対象と判断できます。",
      "イ": "パスワードの照合は接続を作った後に行う処理です。観測された接続開始の返事だけでは、ログインの試行とは判断できません。",
      "ウ": "SYN/ACKは接続を始める要求そのものではなく、要求に対する返事です。観測されたAを要求を送り始めた側とはしません。",
      "エ": "観測したのはAが返した接続開始時の応答です。Aが他のサーバへログインを繰り返したことを示す記録ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q19",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "セキュリティ"
    ],
    "difficulty": 3,
    "question": "脆弱性検査で，対象ホストに対してポートスキャンを行った。対象ポートの状態を判定する方法のうち，適切なものはどれか。",
    "choices": {
      "ア": "対象ポートにSYNパケットを送信し，対象ホストから“RST/ACK”パケットを受信するとき，接続要求が許可されたと判定する。",
      "イ": "対象ポートにSYNパケットを送信し，対象ホストから“SYN/ACK”パケットを受信するとき，接続要求が中断又は拒否されたと判定する。",
      "ウ": "対象ポートにUDPパケットを送信し，対象ホストからメッセージ“ICMP port unreachable”を受信するとき，対象ポートが閉じていると判定する。",
      "エ": "対象ポートにUDPパケットを送信し，対象ホストからメッセージ“ICMP port unreachable”を受信するとき，対象ポートが開いていると判定する。"
    },
    "answer": "ウ",
    "explanation": "通信の診断では、返事が何を表しているかを区別します。ポートとは、端末内でどのサービスに通信を届けるかの番号です。「ICMP port unreachable」は、その番号で通信を受け付けるサービスに届かないという通知です。この通知を受け取った場合は、UDPの対象のポートが閉じていると判断します。",
    "choiceExplanations": {
      "ア": "RST/ACKには接続を拒否する意味があります。診断記録にこの応答があるときは、接続が許可されたという判定とは合いません。",
      "イ": "SYN/ACKはTCPの接続開始に応じた返事です。その記録から接続を明示的に拒否されたとは判断できません。",
      "ウ": "「port unreachable」はUDPの対象番号で受け取れないという通知です。この通知から対象ポートが閉じていると判断します。",
      "エ": "「port unreachable」は番号に対応する受け口へ届かないことを表します。受け口が開いていると解釈するのは逆です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q20",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "セキュリティ"
    ],
    "difficulty": 3,
    "question": "ルートキットの特徴はどれか。",
    "choices": {
      "ア": "OSなどに不正に組み込んだツールを隠蔽する。",
      "イ": "OSの中核であるカーネル部分の脆弱性を分析する。",
      "ウ": "コンピュータがウイルスやワームに感染していないことをチェックする。",
      "エ": "コンピュータやルータのアクセス可能な通信ポートを外部から調査する。"
    },
    "answer": "ア",
    "explanation": "ルートキットは、機器に不正な変更があっても、通常の確認で気付かれにくくするものです。例えばファイルや動作中のプログラムが普段の管理画面から見えなくなる場合があります。感染が疑われるときは、その機器を隔離し、別の信頼できる記録を使って調べます。",
    "choiceExplanations": {
      "ア": "不正なツールや活動が、日常の確認では見つからないようにするのが特徴です。隠されている可能性がある場合は別の情報源でも確認します。",
      "イ": "OSの中核に問題がないか分析するのは調査や検査です。すでに不正に組み込まれたプログラムを隠す働きとは目的が違います。",
      "ウ": "ウイルスなどがいないかを調べるのは、検知や被害対応の作業です。不正な活動が見えないようにするものとは役割が逆です。",
      "エ": "外部から利用できる通信の入口を調べるのはポートの調査です。OSの中にある不正な活動を隠すものの説明ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q21",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "DNSセキュリティ",
    "topicTags": [
      "DNSセキュリティ"
    ],
    "difficulty": 3,
    "question": "DNSの再帰的な問合せを使ったサービス妨害攻撃（DNSリフレクタ攻撃）の踏み台にされることを防止する対策はどれか。",
    "choices": {
      "ア": "DNSサーバをキャッシュサーバとコンテンツサーバに分離し，インターネット側からキャッシュサーバに問合せできないようにする。",
      "イ": "問合せがあったドメインに関する情報をWhoisデータベースで確認してからキャッシュサーバに登録する。",
      "ウ": "一つのDNSレコードに複数サーバのIPアドレスを割り当て，サーバへのアクセスを振り分けて分散させるように設定する。",
      "エ": "ほかのDNSサーバから送られてくるIPアドレスとホスト名の対応情報の信頼性を，ディジタル署名で確認するように設定する。"
    },
    "answer": "ア",
    "explanation": "DNSには、自分が管理する名前を回答する役割と、利用者の代わりに他のDNSへも問い合わせて答えを探す役割があります。後者の再帰問い合わせは、誰からでも受け付けると悪用されるおそれがあります。二つの役割を分け、外部からは再帰問い合わせを受け付けない設定にします。",
    "choiceExplanations": {
      "ア": "外部へ公開する名前の回答と、利用者向けの再帰問い合わせを分けます。再帰問い合わせを内部の利用者などに限定する対策です。",
      "イ": "Whoisはドメインの登録情報などを調べる仕組みです。名前の登録情報を調べても、外部の利用者からの再帰問い合わせは止まりません。",
      "ウ": "複数のIPアドレスを案内して負荷を分けるのは分散の対策です。利用者が再帰問い合わせを使える範囲は変わりません。",
      "エ": "DNSの回答が改変されていないかを署名で確かめるのはDNSSECです。再帰問い合わせを外部から受け付けるかは別の設定です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q22",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "コンピュータ構成",
    "topicTags": [
      "コンピュータ構成"
    ],
    "difficulty": 3,
    "question": "図はプロセッサによってフェッチされた命令の格納順序を表している。aに該当するプロセッサの構成要素はどれか。",
    "choices": {
      "ア": "アキュムレータ",
      "イ": "データキャッシュ",
      "ウ": "プログラムレジスタ（プログラムカウンタ）",
      "エ": "命令レジスタ"
    },
    "answer": "エ",
    "explanation": "CPUが仕事をするには、まず主記憶から次の命令を読みます。この読み出しをフェッチといいます。読み出した命令はいったん命令レジスタに置きます。その後、命令デコーダが中身を読み解いて、足し算などどの処理を行うかを判断します。図のaは命令を一時的に置く場所です。",
    "choiceExplanations": {
      "ア": "アキュムレータは演算の途中結果などを保存する場所です。主記憶から読んだ命令を解読する前に置く場所とは用途が違います。",
      "イ": "キャッシュは、主記憶にあるデータなどを素早く使うための記憶です。図のaは1件の命令を次の解読部へ渡す場所です。",
      "ウ": "プログラムカウンタには、次の命令が主記憶のどこにあるかを示す値を置きます。読み出した命令本体は別の場所に入れます。",
      "エ": "命令レジスタは、主記憶から読んだ命令そのものを保持します。解読する装置へ、読み出した命令を渡す位置にあります。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "imageUrls": [
      "/images/questions/nw/2019-autumn-am2-q22.png"
    ],
    "imageAltTexts": [
      "主記憶からプロセッサ内部のaへ，aから命令デコーダへ順に矢印がつながる。"
    ]
  },
  {
    "id": "nw-2019a-am2-q23",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "システム構成",
    "topicTags": [
      "システム構成"
    ],
    "difficulty": 3,
    "question": "ピアツーピアシステムの特徴として，適切なものはどれか。",
    "choices": {
      "ア": "アカウントの管理やセキュリティの管理をすることが難しく，不特定多数の利用者が匿名で接続利用できるなどの隠匿性が高い。",
      "イ": "サービスの提供や管理を特定のコンピュータが行い，他のコンピュータはそのサービスを利用するという，役割分担を明確にしたシステムを簡単に作成できる。",
      "ウ": "システム利用者の拡大に伴い，データアクセスの負荷がシステム全体を監視するコンピュータに集中するために，高性能なコンピュータが必要である。",
      "エ": "目的のデータの存在場所が明確なので，高速なデータ検索や，目的とするデータの更新や削除も容易である。"
    },
    "answer": "ア",
    "explanation": "ピアツーピアでは、端末がサービスを使う側にも、提供する側にもなれます。決まったサーバにすべての仕事が集まらないので、中央で利用者やデータの場所をまとめて管理しない構成もあります。その場合は、どの端末から利用しているかを把握し、安全を保つ仕組みを別に考える必要があります。",
    "choiceExplanations": {
      "ア": "端末同士が直接サービスをやり取りする構成では、利用者を一か所で記録して管理するのが難しい場合があります。各端末に役割が分かれます。",
      "イ": "特定の機器が提供したサービスを、残りの端末が利用するのはクライアントサーバ方式です。提供する側の役割が固定されています。",
      "ウ": "全体を監視する機器にアクセスが集中するのは、中央へ機能を集めた構成で起こりやすいことです。ピアツーピアに必須の機器ではありません。",
      "エ": "データが各端末に分かれる場合、その場所の検索や更新を調整する仕組みが必要です。データの場所が常にはっきりするわけではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q24",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "システム開発",
    "topicTags": [
      "システム開発"
    ],
    "difficulty": 3,
    "question": "UMLのユースケース図の説明はどれか。",
    "choices": {
      "ア": "外部からのトリガに応じて，オブジェクトの状態がどのように遷移するかを表現する。",
      "イ": "クラスと関連から構成され，システムの静的な構造を表現する。",
      "ウ": "システムとアクタの相互作用を表現する。",
      "エ": "データの流れに注目してシステムの機能を表現する。"
    },
    "answer": "ウ",
    "explanation": "ユースケース図は、誰がシステムを何のために使うかを示すUMLの図です。例えば図書室なら、利用者と「本を借りる」という機能を線で結びます。利用者や外部のシステムなど、対象のシステムとやり取りする相手をアクタと呼びます。",
    "choiceExplanations": {
      "ア": "出来事によって、閉館中から開館中などへ状態が変わる様子を描くのは状態機械図です。誰がどの機能を使うかを描く図とは違います。",
      "イ": "クラスとそれらのつながりによってシステムの構造を表すのはクラス図です。例えば貸出しで利用者がどんな操作をするかを示す図ではありません。",
      "ウ": "システムの外のアクタと、その相手が使う機能を関連付けます。利用者から見たシステムの使い方が分かります。",
      "エ": "情報がどこから入り、加工され、どこへ出るかを見るのはデータフロー図です。相手と機能の関係を表す図とは視点が異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2019a-am2-q25",
    "exam": "nw",
    "session": "am2",
    "year": 2019,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "著作権保護技術",
    "topicTags": [
      "著作権保護技術"
    ],
    "difficulty": 3,
    "question": "SDメモリカードに使用される著作権保護技術はどれか。",
    "choices": {
      "ア": "CPPM（Content Protection for Pre-Recorded Media）",
      "イ": "CPRM（Content Protection for Recordable Media）",
      "ウ": "DTCP（Digital Transmission Content Protection）",
      "エ": "HDCP（High-bandwidth Digital Content Protection）"
    },
    "answer": "イ",
    "explanation": "著作権保護の技術は、どこでコンテンツを守るかで分かれます。この問題はSDカードへ記録する場合です。CPRMは記録できる媒体向けの保護方式で、対応するSDカードにも使われます。機器の間で映像を送る途中を守る方式とは対象が違います。",
    "choiceExplanations": {
      "ア": "CPPMは、あらかじめ内容が記録されている媒体向けの保護です。利用者が書き込める記録媒体向けのCPRMとは用途が違います。",
      "イ": "CPRMは、書き込みできる媒体に保存する内容を守ります。出題のSDメモリカードには、この媒体向けの方式が対応します。",
      "ウ": "DTCPは、機器の間でデジタルの映像などを送るときに内容を守る仕組みです。SDカードの中に記録するための保護方式とは別です。",
      "エ": "HDCPは、再生機器から表示機器へ映像を送る接続などで使います。SDカードのような記録場所の保護を示していません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000dict-att/2019r01a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  }
];
