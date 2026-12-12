import type { ExamCode } from "@/lib/questions/types";

export interface GlossaryTerm {
  /** 用語名 */
  term: string;
  /** よみ（五十音順ソート用） */
  reading: string;
  /** 英語表記 */
  english?: string;
  /** 短い定義 */
  short: string;
  /** 詳細説明（2-4 文） */
  detail: string;
  /** 関連トピックタグ（/topics へリンク） */
  relatedTopics?: string[];
  /** 資格ごとの出題例。公開中の正規問題ページのみ。 */
  examples?: { exam: ExamCode; href: `/q/${string}` }[];
  /** カテゴリ */
  category:
    | "basics"
    | "algorithm"
    | "hardware"
    | "system"
    | "network"
    | "database"
    | "security"
    | "development"
    | "management"
    | "strategy"
    | "law"
    | "property"
    | "finance"
    | "tax"
    | "labor"
    | "health"
    | "electric"
    | "fire";
}

export const GLOSSARY_CATEGORY_LABELS: Record<GlossaryTerm["category"], string> =
  {
    basics: "基礎理論",
    algorithm: "アルゴリズム",
    hardware: "ハードウェア",
    system: "システム構成",
    network: "ネットワーク",
    database: "データベース",
    security: "セキュリティ",
    development: "開発技術",
    management: "マネジメント",
    strategy: "戦略・経営",
    law: "法務",
    property: "宅建・不動産取引",
    finance: "保険・金融商品",
    tax: "税金・相続",
    labor: "労働法・社会保険",
    health: "労働衛生・人体",
    electric: "電気理論・電気設備",
    fire: "危険物・物質の性質",
  };

export const GLOSSARY: GlossaryTerm[] = [
  {
    term: "ACID",
    reading: "あしっど",
    english: "Atomicity, Consistency, Isolation, Durability",
    category: "database",
    short: "信頼できるトランザクションが満たすべき 4 性質。",
    detail:
      "原子性（Atomicity）/ 一貫性（Consistency）/ 独立性（Isolation）/ 永続性（Durability）の 4 つを指す。RDBMS の基本要件で、SC/DB 試験で頻出。BASE と対比される。",
    relatedTopics: ["トランザクション", "ロック"],
  },
  {
    term: "B木 / B+木",
    reading: "びーき",
    english: "B-tree / B+-tree",
    category: "database",
    short: "ディスクアクセスを最小化する平衡多分木索引構造。",
    detail:
      "RDBMS の索引（インデックス）として広く使われる。B+ 木は葉ノードが連結リストを構成し、範囲検索に強い。MySQL InnoDB や PostgreSQL の B-tree 索引はこの構造。",
    relatedTopics: ["インデックス", "正規化"],
  },
  {
    term: "CIDR",
    reading: "さいだー",
    english: "Classless Inter-Domain Routing",
    category: "network",
    short: "クラスフルアドレス制を廃したサブネット表記方式。",
    detail:
      "IP アドレスを `192.168.0.0/24` のようにプレフィックス長で表現する。サブネット計算が頻出問題。NW・SC 試験で必須知識。",
    relatedTopics: ["サブネット", "TCP/IP", "IPv4"],
  },
  {
    term: "DNS",
    reading: "でぃーえぬえす",
    english: "Domain Name System",
    category: "network",
    short: "ドメイン名と IP アドレスを変換する階層型分散システム。",
    detail:
      "再帰問合せ・反復問合せの違いや、A/AAAA/CNAME/MX/TXT などのレコード種類が頻出。DNSSEC・DoH/DoT などのセキュア化方式も近年の出題ポイント。",
    relatedTopics: ["TCP/IP", "セキュリティ"],
  },
  {
    term: "EVM",
    reading: "いーぶいえむ",
    english: "Earned Value Management",
    category: "management",
    short: "進捗・コスト・実績を統合的に管理する PM 手法。",
    detail:
      "PV (計画値) / EV (出来高) / AC (実コスト) と、SV/CV/SPI/CPI を計算する設問が PM 試験で頻出。差異分析と完成時総コスト予測に使う。",
    relatedTopics: ["PMBOK", "進捗管理"],
  },
  {
    term: "ITIL",
    reading: "あいてぃる",
    english: "Information Technology Infrastructure Library",
    category: "management",
    short: "IT サービスマネジメントのベストプラクティス集。",
    detail:
      "現行は ITIL 4。サービスバリューシステム（SVS）・34 のプラクティスを定義。SM 試験で必須、AU・SC 試験でも周辺知識として頻出。",
    relatedTopics: ["サービスマネジメント", "SLA"],
  },
  {
    term: "JIT (Just-In-Time)",
    reading: "じゃすといんたいむ",
    english: "Just-In-Time",
    category: "strategy",
    short: "必要な時に必要な量だけ生産・調達する手法。",
    detail:
      "トヨタ生産方式の中核概念。在庫を減らしリードタイムを短縮する。ストラテジ系・経営戦略マネジメントで出題されることがある。",
    relatedTopics: ["在庫管理"],
  },
  {
    term: "OAuth 2.0",
    reading: "おーおーす",
    english: "OAuth 2.0",
    category: "security",
    short: "アクセス権限を委譲するための業界標準プロトコル。",
    detail:
      "クライアントがリソースサーバーにアクセスする許可を、リソースオーナーから取得するための仕組み。SC・AP・SG 試験で頻出。Authorization Code Flow が中心。",
    relatedTopics: ["認証", "OAuth", "OIDC"],
  },
  {
    term: "OWASP Top 10",
    reading: "おわすぷとっぷてん",
    english: "OWASP Top 10",
    category: "security",
    short: "Web アプリで最重要の脆弱性 10 種を OWASP が公表するリスト。",
    detail:
      "SQL インジェクション・XSS・CSRF・認証不備などが含まれ、SC 試験の必須知識。最新版は 2025 年版（2026 年 1 月公開）で、数年ごとに更新される。",
    relatedTopics: ["XSS", "CSRF", "SQLインジェクション", "OWASP"],
  },
  {
    term: "PMBOK",
    reading: "ぴんぼっく",
    english: "Project Management Body of Knowledge",
    category: "management",
    short: "PM の知識体系標準。PMI が発行する。",
    detail:
      "現行は第 7 版で、原則ベースのアプローチに転換した。10 知識エリアと 5 プロセス群（旧版）の対応関係は PM 試験で頻出。",
    relatedTopics: ["PMBOK", "WBS", "EVM"],
  },
  {
    term: "RAID",
    reading: "れいど",
    english: "Redundant Array of Independent Disks",
    category: "system",
    short: "複数ディスクを束ねて性能・信頼性を高める方式。",
    detail:
      "RAID 0/1/5/6/10 の特徴と必要ディスク数・実効容量・耐故障数を覚える。AP・FE 試験で必須、NW・DB でも周辺知識として出る。",
    relatedTopics: ["可用性", "ストレージ"],
  },
  {
    term: "SLA",
    reading: "えすえるえー",
    english: "Service Level Agreement",
    category: "management",
    short: "サービス提供者と利用者の間で結ぶ品質保証契約。",
    detail:
      "稼働率・応答時間・サポート対応時間などを数値で合意する。SLO（社内目標）・OLA（社内合意）との違いに注意。SM・SC・AU 試験で頻出。",
    relatedTopics: ["サービスマネジメント"],
  },
  {
    term: "SQL インジェクション",
    reading: "えすきゅーえるいんじぇくしょん",
    english: "SQL Injection",
    category: "security",
    short: "入力値経由で意図しない SQL を実行させる攻撃。",
    detail:
      "対策はプリペアドステートメント（バインド機構）の使用が基本。入力エスケープのみは不完全。SC・SG・AP で頻出。",
    relatedTopics: ["SQLインジェクション", "OWASP", "XSS"],
  },
  {
    term: "TCP/IP",
    reading: "てぃーしーぴーあいぴー",
    english: "TCP/IP",
    category: "network",
    short: "インターネットの基本通信プロトコル群。",
    detail:
      "リンク層・インターネット層・トランスポート層・アプリケーション層の 4 層モデル。OSI 参照モデルとの対比が頻出。NW 試験で必須。",
    relatedTopics: ["TCP/IP", "OSI"],
  },
  {
    term: "WBS",
    reading: "だぶりゅびーえす",
    english: "Work Breakdown Structure",
    category: "management",
    short: "プロジェクトの作業を階層的に分解した構造図。",
    detail:
      "成果物指向（Deliverable-oriented）に分解するのが基本。最下層がワークパッケージ。PM 試験で必須。",
    relatedTopics: ["PMBOK", "WBS"],
  },
  {
    term: "XSS",
    reading: "くろすさいとすくりぷてぃんぐ",
    english: "Cross-Site Scripting",
    category: "security",
    short: "他サイトの利用者ブラウザに不正スクリプトを実行させる攻撃。",
    detail:
      "反射型・蓄積型・DOM 型の 3 種類。対策は出力エスケープと CSP（Content-Security-Policy）。SC・SG で頻出。",
    relatedTopics: ["XSS", "OWASP", "CSRF"],
  },
  {
    term: "アジャイル",
    reading: "あじゃいる",
    english: "Agile",
    category: "development",
    short: "短い反復で漸進的にソフトウェアを開発する手法群。",
    detail:
      "スクラム・XP・カンバンなどの実装。ウォーターフォールとの対比、アジャイル宣言の 4 つの価値・12 の原則が頻出。",
    relatedTopics: ["アジャイル", "スクラム"],
  },
  {
    term: "公開鍵暗号",
    reading: "こうかいかぎあんごう",
    english: "Public-key Cryptography",
    category: "security",
    short: "公開鍵と秘密鍵のペアで暗号化・署名を行う方式。",
    detail:
      "RSA・楕円曲線暗号（ECC）が代表。共通鍵暗号との速度比較・鍵配送問題の解決手段としての役割が頻出。",
    relatedTopics: ["公開鍵暗号", "ハッシュ", "デジタル署名"],
  },
  {
    term: "クラウドコンピューティング",
    reading: "くらうどこんぴゅーてぃんぐ",
    english: "Cloud Computing",
    category: "system",
    short: "ネットワーク経由でコンピューティング資源を利用する形態。",
    detail:
      "IaaS / PaaS / SaaS のサービスモデルと、パブリック / プライベート / ハイブリッドの配備モデルの組合せが頻出。",
    relatedTopics: ["仮想化", "IaaS", "PaaS", "SaaS"],
  },
  {
    term: "正規化",
    reading: "せいきか",
    english: "Normalization",
    category: "database",
    short: "データの冗長を除去するスキーマ整理手順。",
    detail:
      "1NF/2NF/3NF/BCNF/4NF/5NF の段階を理解する。3NF まで解けることが DB 試験合格の最低ラインとされる。",
    relatedTopics: ["正規化", "ER図"],
  },
  {
    term: "デジタル署名",
    reading: "でじたるしょめい",
    english: "Digital Signature",
    category: "security",
    short: "メッセージに対して送信者の本人性と完全性を保証する暗号技術。",
    detail:
      "送信者の秘密鍵で署名し、受信者は公開鍵で検証。ハッシュ関数と組合せて使う。否認防止に有効。",
    relatedTopics: ["公開鍵暗号", "ハッシュ", "デジタル署名"],
  },
  {
    term: "ハッシュ関数",
    reading: "はっしゅかんすう",
    english: "Hash Function",
    category: "security",
    short: "任意長入力から固定長の出力を計算する一方向関数。",
    detail:
      "SHA-256・SHA-3・MD5 など。MD5/SHA-1 は安全でないとされる。パスワード保存にはソルト + 反復ハッシュが必須。",
    relatedTopics: ["ハッシュ", "公開鍵暗号"],
  },
  {
    term: "プロセス",
    reading: "ぷろせす",
    english: "Process",
    category: "system",
    short: "実行中のプログラムを表す OS の管理単位。",
    detail:
      "プロセス間でアドレス空間が独立しており、スレッドは同一アドレス空間を共有する。コンテキストスイッチのコストが性能に影響する。",
    relatedTopics: ["プロセス", "スレッド"],
  },
  {
    term: "ベンチマーク",
    reading: "べんちまーく",
    english: "Benchmark",
    category: "system",
    short: "性能を評価するための標準化された試験。",
    detail:
      "TPC-C・SPEC・LINPACK などが代表。AP・FE で名前と対象（DB/CPU/HPC など）の対応が頻出。",
    relatedTopics: ["性能評価"],
  },
  {
    term: "マシン学習",
    reading: "ましんがくしゅう",
    english: "Machine Learning",
    category: "basics",
    short: "データから自動的にパターンを学習する技術分野。",
    detail:
      "教師あり / 教師なし / 強化学習に大別される。AI ブームで近年 IT パスポート・基本情報・応用情報での出題比率が増えている。",
    relatedTopics: ["AI", "ニューラルネットワーク"],
  },
  {
    term: "個人情報保護法",
    reading: "こじんじょうほうほごほう",
    english: "Act on the Protection of Personal Information",
    category: "law",
    short: "個人情報の取扱いを規定する日本の法律。",
    detail:
      "2022 年改正で漏えい時の報告義務化、仮名加工情報の創設などが加わった。SG・SC・IP で頻出。",
    relatedTopics: ["個人情報保護法", "コンプライアンス"],
  },
  {
    term: "著作権",
    reading: "ちょさくけん",
    english: "Copyright",
    category: "law",
    short: "創作物に対して著作者が持つ独占的権利。",
    detail:
      "プログラム・データベースは著作物として保護される。職務著作の要件、引用の要件は IP・SG・AP で頻出。",
    relatedTopics: ["著作権", "知的財産権"],
  },
  {
    term: "二分探索",
    reading: "にぶんたんさく",
    english: "Binary Search",
    category: "algorithm",
    short: "ソート済み配列で中央値と比較する探索アルゴリズム。",
    detail:
      "計算量は O(log n)。線形探索 O(n) と比較する設問が頻出。FE・AP で計算量比較が出る。",
    relatedTopics: ["計算量", "二分探索"],
  },
  {
    term: "計算量 (O 記法)",
    reading: "けいさんりょう",
    english: "Big-O Notation",
    category: "algorithm",
    short: "アルゴリズムの実行時間/空間を入力サイズの関数で表す記法。",
    detail:
      "O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n) の比較が頻出。FE 科目 B でアルゴリズム解析に必須。",
    relatedTopics: ["計算量"],
  },
  {
    term: "プロジェクト憲章",
    reading: "ぷろじぇくとけんしょう",
    english: "Project Charter",
    category: "management",
    short: "プロジェクトを正式に承認し、PM の権限を文書化する文書。",
    detail:
      "立ち上げプロセスの主要成果物。PMBOK の中で最初に作成される。PM 試験で頻出。",
    relatedTopics: ["PMBOK"],
  },
  {
    term: "システム",
    reading: "しすてむ",
    category: "system",
    short: "目的に沿って要素が連携する仕組み。",
    detail:
      "構成要素の間で情報や資源を受け渡す。全体の性能は最も処理の遅い部分に制約されることがある。",
    examples: [
      { exam: "ip", href: "/q/ip/2010-spring/am/q89" },
      { exam: "fe", href: "/q/fe/2011-autumn/am/q15" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q37" },
      { exam: "ap", href: "/q/ap/2025-spring/pm/q11" },
    ],
  },
  {
    term: "情報システム",
    reading: "じょうほうしすてむ",
    category: "system",
    short: "情報を収集・処理・提供する仕組み。",
    detail:
      "機器やソフトに加え、人や業務手順も含めて考える。要件を整理するときは業務の目的から必要な機能を導く。",
    examples: [
      { exam: "ip", href: "/q/ip/2014-autumn/am/q30" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q59" },
      { exam: "sg", href: "/q/sg/2024-cbt/kamoku-a/q15" },
      { exam: "ap", href: "/q/ap/2013-spring/am/q61" },
    ],
  },
  {
    term: "ソフトウェア",
    reading: "そふとうぇあ",
    category: "system",
    short: "コンピュータの処理を定めるプログラムや関連データ。",
    detail:
      "OSなどの基本ソフトは機器を管理する。文書作成など利用者の目的に応じた処理は応用ソフトが担う。",
    examples: [
      { exam: "ip", href: "/q/ip/2010-spring/am/q50" },
      { exam: "fe", href: "/q/fe/2019-spring/am/q20" },
      { exam: "sg", href: "/q/sg/2018-spring/am/q17" },
      { exam: "ap", href: "/q/ap/2018-spring/am/q46" },
    ],
  },
  {
    term: "ファイル",
    reading: "ふぁいる",
    category: "system",
    short: "名前を付けて管理するデータのまとまり。",
    detail:
      "ディレクトリを使って階層的に整理できる。同名でも格納場所が違えばパスで区別できる。",
    examples: [
      { exam: "ip", href: "/q/ip/2020-autumn/am/q85" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q40" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q14" },
      { exam: "ap", href: "/q/ap/2009-autumn/am/q20" },
    ],
  },
  {
    term: "OS",
    reading: "おーえす",
    category: "system",
    short: "コンピュータの資源を管理する基本ソフト。",
    detail:
      "CPUの使用時間やメモリを各処理に割り当てる。アプリケーションに機器を操作する共通の手段も提供する。",
    examples: [
      { exam: "ip", href: "/q/ip/2010-spring/am/q56" },
      { exam: "fe", href: "/q/fe/2009-spring/am/q57" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q6" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q37" },
    ],
  },
  {
    term: "バックアップ",
    reading: "ばっくあっぷ",
    category: "system",
    short: "復元に備えて保存するデータの複製。",
    detail:
      "増分方式は前回のバックアップ以降の変更を保存する。差分方式では直近の完全バックアップを基準にする。",
    examples: [
      { exam: "ip", href: "/q/ip/2012-spring/am/q81" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q19" },
      { exam: "sg", href: "/q/sg/2024-cbt/kamoku-a/q14" },
      { exam: "ap", href: "/q/ap/2021-spring/am/q57" },
    ],
  },
  {
    term: "データ",
    reading: "でーた",
    category: "basics",
    short: "処理や伝達に適した形で表した事実や値。",
    detail:
      "同じビット列でも解釈の規則によって意味が変わる。文字として読むには文字符号化方式の確認が必要になる。",
    examples: [
      { exam: "ip", href: "/q/ip/2014-spring/am/q85" },
      { exam: "fe", href: "/q/fe/2024-cbt/kamoku-a/q15" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q15" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q26" },
    ],
  },
  {
    term: "ビット",
    reading: "びっと",
    category: "basics",
    short: "二つの状態を区別する情報の単位。",
    detail:
      "それぞれの状態を通常は0と1で表す。ビット数が一つ増えると表現できる組合せは倍になる。",
    examples: [
      { exam: "ip", href: "/q/ip/2012-autumn/am/q95" },
      { exam: "fe", href: "/q/fe/2019-spring/am/q2" },
      { exam: "ap", href: "/q/ap/2010-spring/am/q5" },
    ],
  },
  {
    term: "関数",
    reading: "かんすう",
    category: "basics",
    short: "入力に対して値を返す処理の単位。",
    detail:
      "呼出し時に渡す値を引数という。入れ子の式では内側の戻り値が外側の引数になる。",
    examples: [
      { exam: "fe", href: "/q/fe/2016-spring/am/q7" },
      { exam: "ap", href: "/q/ap/2018-autumn/am/q19" },
    ],
  },
  {
    term: "プログラム",
    reading: "ぷろぐらむ",
    category: "development",
    short: "コンピュータに実行させる手順を記述したもの。",
    detail:
      "条件分岐で実行する命令を選び、反復で処理を繰り返す。処理結果を追うときは変数の更新順に注意する。",
    examples: [
      { exam: "ip", href: "/q/ip/2013-autumn/am/q55" },
      { exam: "fe", href: "/q/fe/2013-spring/am/q19" },
      { exam: "sg", href: "/q/sg/2018-spring/am/q34" },
      { exam: "ap", href: "/q/ap/2017-spring/am/q7" },
    ],
  },
  {
    term: "テスト",
    reading: "てすと",
    category: "development",
    short: "ソフトウェアの振る舞いを確かめる作業。",
    detail:
      "実行結果をあらかじめ決めた期待結果と比較する。境界値分析では条件が切り替わる値とその前後を調べる。",
    examples: [
      { exam: "ip", href: "/q/ip/2010-autumn/am/q48" },
      { exam: "fe", href: "/q/fe/2016-spring/am/q21" },
      { exam: "sg", href: "/q/sg/2017-spring/am/q37" },
      { exam: "ap", href: "/q/ap/2016-spring/am/q50" },
    ],
  },
  {
    term: "要件定義",
    reading: "ようけんていぎ",
    category: "development",
    short: "システムが満たす条件を明確にする工程。",
    detail:
      "利用者に提供する処理を機能要件として整理する。応答時間や可用性の目標は非機能要件に当たる。",
    examples: [
      { exam: "ip", href: "/q/ip/2013-spring/am/q23" },
      { exam: "fe", href: "/q/fe/2018-autumn/am/q65" },
      { exam: "ap", href: "/q/ap/2013-spring/am/q65" },
    ],
  },
  {
    term: "配列",
    reading: "はいれつ",
    category: "algorithm",
    short: "添字で要素を指定するデータ構造。",
    detail:
      "添字の範囲は先頭の番号と要素数で決まる。先頭が0なら末尾の添字は要素数から1を引いた値になる。",
    examples: [
      { exam: "fe", href: "/q/fe/2014-spring/am/q8" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q7" },
    ],
  },
  {
    term: "アルゴリズム",
    reading: "あるごりずむ",
    category: "algorithm",
    short: "問題を解くための明確な手順。",
    detail:
      "同じ結果を得る手順でも必要な時間や記憶量は異なる。探索では入力の並び方が手法の選択に関わる。",
    examples: [
      { exam: "fe", href: "/q/fe/2012-spring/am/q41" },
      { exam: "sg", href: "/q/sg/2018-spring/am/q26" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q3" },
    ],
  },
  {
    term: "CPU",
    reading: "しーぴーゆー",
    category: "hardware",
    short: "命令を解釈して実行する中央処理装置。",
    detail:
      "制御装置が命令に従って各部を動かし、演算装置が計算を担う。処理時間には命令数と命令当たりのクロック数も関係する。",
    examples: [
      { exam: "ip", href: "/q/ip/2022-cbt/am/q81" },
      { exam: "fe", href: "/q/fe/2018-spring/am/q16" },
      { exam: "ap", href: "/q/ap/2016-autumn/am/q17" },
    ],
  },
  {
    term: "メモリ",
    reading: "めもり",
    category: "hardware",
    short: "命令やデータを記憶する装置。",
    detail:
      "電源を切ると内容を失う性質を揮発性という。主記憶に使うDRAMは揮発性で、記憶の保持にリフレッシュを要する。",
    examples: [
      { exam: "ip", href: "/q/ip/2016-autumn/am/q84" },
      { exam: "fe", href: "/q/fe/2016-spring/am/q11" },
      { exam: "sg", href: "/q/sg/2016-spring/am/q25" },
      { exam: "ap", href: "/q/ap/2011-autumn/am/q12" },
    ],
  },
  {
    term: "主記憶",
    reading: "しゅきおく",
    category: "hardware",
    short: "実行中の命令やデータを置く記憶装置。",
    detail:
      "CPUはアドレスを指定して内容を読み書きする。補助記憶とのデータの移動は処理時間に影響する。",
    examples: [
      { exam: "ip", href: "/q/ip/2019-autumn/am/q60" },
      { exam: "fe", href: "/q/fe/2013-spring/am/q19" },
      { exam: "ap", href: "/q/ap/2018-spring/am/q19" },
    ],
  },
  {
    term: "ハードウェア",
    reading: "はーどうぇあ",
    category: "hardware",
    short: "コンピュータを構成する物理的な機器。",
    detail:
      "演算・制御・記憶・入力・出力の機能に分けて考えられる。タッチパネル付き画面は入力と出力を兼ねる。",
    examples: [
      { exam: "ip", href: "/q/ip/2019-autumn/am/q57" },
      { exam: "fe", href: "/q/fe/2018-autumn/am/q65" },
      { exam: "sg", href: "/q/sg/2018-autumn/am/q49" },
      { exam: "ap", href: "/q/ap/2012-autumn/am/q9" },
    ],
  },
  {
    term: "アドレス",
    reading: "あどれす",
    category: "hardware",
    short: "記憶場所や通信先を識別する値。",
    detail:
      "メモリでは読み書きする位置を指定する。通信ではIPアドレスとMACアドレスで使われる階層が異なる。",
    examples: [
      { exam: "ip", href: "/q/ip/2016-autumn/am/q72" },
      { exam: "fe", href: "/q/fe/2018-autumn/am/q45" },
      { exam: "sg", href: "/q/sg/2016-autumn/am/q47" },
      { exam: "ap", href: "/q/ap/2014-spring/am/q10" },
    ],
  },
  {
    term: "レジスタ",
    reading: "れじすた",
    category: "hardware",
    short: "CPU内部の高速な記憶領域。",
    detail:
      "演算の対象や途中結果などを保持する。プログラムカウンタは次に取り出す命令の位置を示す。",
    examples: [
      { exam: "fe", href: "/q/fe/2016-spring/am/q1" },
    ],
  },
  {
    term: "キャッシュメモリ",
    reading: "きゃっしゅめもり",
    category: "hardware",
    short: "主記憶へのアクセスを減らす高速な記憶装置。",
    detail:
      "再利用が見込まれるデータを保持する。平均アクセス時間の計算ではヒット時とミス時の所要時間を確率で重み付けする。",
    examples: [
      { exam: "fe", href: "/q/fe/2016-spring/am/q11" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q10" },
    ],
  },
  {
    term: "ネットワーク",
    reading: "ねっとわーく",
    category: "network",
    short: "機器を接続してデータを交換する仕組み。",
    detail:
      "同一の構内などの限られた範囲を結ぶものをLANという。離れた拠点間を結ぶ広域網はWANに分類される。",
    examples: [
      { exam: "ip", href: "/q/ip/2017-spring/am/q84" },
      { exam: "fe", href: "/q/fe/2014-autumn/am/q40" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q8" },
      { exam: "ap", href: "/q/ap/2021-autumn/am/q45" },
    ],
  },
  {
    term: "サーバ",
    reading: "さーば",
    category: "network",
    short: "要求に応じて機能やデータを提供する側の仕組み。",
    detail:
      "Webサーバは要求されたページなどを返す。一つの機器が複数のサーバ機能を担うこともある。",
    examples: [
      { exam: "ip", href: "/q/ip/2012-autumn/am/q100" },
      { exam: "fe", href: "/q/fe/2018-autumn/am/q13" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q16" },
      { exam: "ap", href: "/q/ap/2012-spring/am/q35" },
    ],
  },
  {
    term: "クライアント",
    reading: "くらいあんと",
    category: "network",
    short: "サーバにサービスを要求する側のソフトや機器。",
    detail:
      "Webの閲覧ではブラウザがこの役割を担う。通信のどちら側が要求を出すかで判断できる。",
    examples: [
      { exam: "ip", href: "/q/ip/2020-autumn/am/q63" },
      { exam: "fe", href: "/q/fe/2009-autumn/am/q14" },
      { exam: "sg", href: "/q/sg/2019-spring/am/q29" },
      { exam: "ap", href: "/q/ap/2012-autumn/am/q33" },
    ],
  },
  {
    term: "インターネット",
    reading: "いんたーねっと",
    category: "network",
    short: "IPを使って世界中のネットワークを相互接続した通信網。",
    detail:
      "異なる組織のネットワークを経由して通信できる。Webや電子メールはこの通信網上で利用できるサービスである。",
    examples: [
      { exam: "ip", href: "/q/ip/2013-spring/am/q68" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q33" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q8" },
      { exam: "ap", href: "/q/ap/2019-autumn/am/q37" },
    ],
  },
  {
    term: "電子メール",
    reading: "でんしめーる",
    category: "network",
    short: "通信網を通じてメッセージを届ける仕組み。",
    detail:
      "サーバ間の転送にはSMTPを使う。受信者がサーバ上のメールを管理する方式にはIMAPがある。",
    examples: [
      { exam: "ip", href: "/q/ip/2013-spring/am/q1" },
      { exam: "fe", href: "/q/fe/2018-autumn/am/q45" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q7" },
      { exam: "ap", href: "/q/ap/2014-autumn/am/q43" },
    ],
  },
  {
    term: "IPアドレス",
    reading: "あいぴーあどれす",
    category: "network",
    short: "IPネットワーク上で通信先などを識別する番号。",
    detail:
      "ネットワーク部の長さはプレフィックス長で示せる。同じネットワークに属するかはその部分の一致で判断する。",
    examples: [
      { exam: "ip", href: "/q/ip/2017-spring/am/q66" },
      { exam: "fe", href: "/q/fe/2017-spring/am/q32" },
      { exam: "sg", href: "/q/sg/2019-spring/am/q17" },
      { exam: "ap", href: "/q/ap/2023-autumn/am/q32" },
    ],
  },
  {
    term: "プロトコル",
    reading: "ぷろとこる",
    category: "network",
    short: "通信の手順やデータ形式の取り決め。",
    detail:
      "通信する双方が共通の規則に従う。WebのHTTPとメール転送のSMTPは用途の違う応用層の規約である。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q68" },
      { exam: "fe", href: "/q/fe/2012-spring/am/q38" },
      { exam: "sg", href: "/q/sg/2019-spring/am/q46" },
      { exam: "ap", href: "/q/ap/2010-autumn/am/q36" },
    ],
  },
  {
    term: "ルータ",
    reading: "るーた",
    category: "network",
    short: "異なるネットワーク間でパケットを中継する機器。",
    detail:
      "宛先IPアドレスと経路表から転送先を選ぶ。複数の経路が一致するときは最も長いプレフィックスの一致を優先する。",
    examples: [
      { exam: "ip", href: "/q/ip/2022-cbt/am/q68" },
      { exam: "fe", href: "/q/fe/2010-autumn/am/q37" },
      { exam: "ap", href: "/q/ap/2011-spring/am/q35" },
    ],
  },
  {
    term: "パケット",
    reading: "ぱけっと",
    category: "network",
    short: "通信網で転送するデータの単位。",
    detail:
      "ヘッダには宛先などの制御情報が入る。転送量を計算するときは分割した各単位に付くヘッダも数える。",
    examples: [
      { exam: "ip", href: "/q/ip/2019-spring/am/q64" },
      { exam: "fe", href: "/q/fe/2015-autumn/am/q44" },
      { exam: "sg", href: "/q/sg/2018-spring/am/q18" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q32" },
    ],
  },
  {
    term: "データベース",
    reading: "でーたべーす",
    category: "database",
    short: "共有や検索のために体系的に整理したデータの集合。",
    detail:
      "関係モデルではデータを表として扱う。主キーは各行を一意に識別する。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q86" },
      { exam: "fe", href: "/q/fe/2009-autumn/am/q35" },
      { exam: "sg", href: "/q/sg/2024-cbt/kamoku-a/q14" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q26" },
    ],
  },
  {
    term: "SQL",
    reading: "えすきゅーえる",
    category: "database",
    short: "関係データベースの定義や操作に使う言語。",
    detail:
      "SELECT文で条件に合うデータを取り出す。集計前の行はWHERE句、集計後のグループはHAVING句で絞る。",
    examples: [
      { exam: "fe", href: "/q/fe/2009-spring/am/q31" },
      { exam: "sg", href: "/q/sg/2016-spring/am/q13" },
      { exam: "ap", href: "/q/ap/2024-autumn/am/q30" },
    ],
  },
  {
    term: "トランザクション",
    reading: "とらんざくしょん",
    category: "database",
    short: "一まとまりとして確定または取消しを行う処理単位。",
    detail:
      "振替では出金と入金をまとめて扱う。コミットで変更を確定し、ロールバックで未確定の変更を取り消す。",
    examples: [
      { exam: "fe", href: "/q/fe/2013-autumn/am/q32" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q46" },
      { exam: "ap", href: "/q/ap/2017-autumn/am/q29" },
    ],
  },
  {
    term: "プロジェクト",
    reading: "ぷろじぇくと",
    category: "management",
    short: "独自の成果を生み出すための期限のある活動。",
    detail:
      "開始と終了があり、達成すべき目標を持つ。範囲を変更するときは費用や日程への影響も検討する。",
    examples: [
      { exam: "ip", href: "/q/ip/2017-autumn/am/q43" },
      { exam: "fe", href: "/q/fe/2010-autumn/am/q51" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q43" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q51" },
    ],
  },
  {
    term: "リスク",
    reading: "りすく",
    category: "management",
    short: "目的に対する不確かさの影響。",
    detail:
      "損失を評価する方法の一つに発生確率と損失額の積がある。対策を講じた後にも残るものを残留リスクという。",
    examples: [
      { exam: "ip", href: "/q/ip/2025-cbt/am/q91" },
      { exam: "fe", href: "/q/fe/2017-autumn/am/q43" },
      { exam: "sg", href: "/q/sg/2017-spring/am/q6" },
      { exam: "ap", href: "/q/ap/2022-autumn/am/q41" },
    ],
  },
  {
    term: "監査",
    reading: "かんさ",
    category: "management",
    short: "独立した立場で証拠に基づき対象を評価する活動。",
    detail:
      "基準と実態を照合して判断する。監査対象の業務を自ら担当すると客観性を損なうおそれがある。",
    examples: [
      { exam: "ip", href: "/q/ip/2016-autumn/am/q40" },
      { exam: "fe", href: "/q/fe/2017-spring/am/q60" },
      { exam: "sg", href: "/q/sg/2019-spring/am/q40" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q11" },
    ],
  },
  {
    term: "システム監査",
    reading: "しすてむかんさ",
    category: "management",
    short: "情報システムの管理や統制を独立した立場から評価する活動。",
    detail:
      "監査人は証拠を集めて結論を報告する。改善策の実施責任は対象業務を管理する側にある。",
    examples: [
      { exam: "ip", href: "/q/ip/2016-autumn/am/q54" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q59" },
      { exam: "sg", href: "/q/sg/2019-spring/am/q37" },
      { exam: "ap", href: "/q/ap/2022-autumn/am/q60" },
    ],
  },
  {
    term: "マネジメントシステム",
    reading: "まねじめんとしすてむ",
    category: "management",
    short: "方針と目標を定めて達成するための組織の仕組み。",
    detail:
      "責任分担や業務の進め方を定める。運用結果の評価を改善につなげる点が重要になる。",
    examples: [
      { exam: "ip", href: "/q/ip/2018-spring/am/q32" },
      { exam: "sg", href: "/q/sg/2017-autumn/am/q41" },
    ],
  },
  {
    term: "セキュリティ",
    reading: "せきゅりてぃ",
    category: "security",
    short: "資産を脅威から守るための対策や状態。",
    detail:
      "守る対象と想定する被害を明らかにする。入退室管理は物理的対策、アクセス制御は技術的対策の例である。",
    examples: [
      { exam: "ip", href: "/q/ip/2014-autumn/am/q61" },
      { exam: "fe", href: "/q/fe/2017-spring/am/q39" },
      { exam: "sg", href: "/q/sg/2018-spring/am/q5" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q1" },
    ],
  },
  {
    term: "情報セキュリティ",
    reading: "じょうほうせきゅりてぃ",
    category: "security",
    short: "情報の機密性・完全性・可用性を保つこと。",
    detail:
      "紙の書類も保護の対象になる。漏えい、改ざん、利用不能のどれが起きたかで損なわれた性質を判断する。",
    examples: [
      { exam: "ip", href: "/q/ip/2014-autumn/am/q61" },
      { exam: "fe", href: "/q/fe/2016-spring/am/q42" },
      { exam: "sg", href: "/q/sg/2018-spring/am/q5" },
      { exam: "ap", href: "/q/ap/2021-autumn/am/q57" },
    ],
  },
  {
    term: "暗号化",
    reading: "あんごうか",
    category: "security",
    short: "平文を鍵とアルゴリズムで暗号文に変換する処理。",
    detail:
      "正しい鍵で元に戻す処理を復号という。共通鍵方式では送信側と受信側が同じ秘密の鍵を共有する。",
    examples: [
      { exam: "ip", href: "/q/ip/2016-autumn/am/q79" },
      { exam: "fe", href: "/q/fe/2012-spring/am/q41" },
      { exam: "sg", href: "/q/sg/2018-autumn/am/q26" },
      { exam: "ap", href: "/q/ap/2016-autumn/am/q39" },
    ],
  },
  {
    term: "認証",
    reading: "にんしょう",
    category: "security",
    short: "相手が主張する本人であることなどを確かめる手続。",
    detail:
      "パスワードや生体情報などを使う。認証後に許す操作を決める処理は認可という。",
    examples: [
      { exam: "ip", href: "/q/ip/2014-autumn/am/q60" },
      { exam: "fe", href: "/q/fe/2012-autumn/am/q39" },
      { exam: "sg", href: "/q/sg/2016-spring/am/q18" },
      { exam: "ap", href: "/q/ap/2021-spring/am/q39" },
    ],
  },
  {
    term: "パスワード",
    reading: "ぱすわーど",
    category: "security",
    short: "本人確認のために秘密にする文字列。",
    detail:
      "知識による認証要素に分類される。暗証番号と組み合わせても要素の種類は増えない。",
    examples: [
      { exam: "ip", href: "/q/ip/2015-spring/am/q54" },
      { exam: "fe", href: "/q/fe/2011-autumn/am/q42" },
      { exam: "sg", href: "/q/sg/2018-spring/am/q15" },
      { exam: "ap", href: "/q/ap/2015-spring/am/q39" },
    ],
  },
  {
    term: "マルウェア",
    reading: "まるうぇあ",
    category: "security",
    short: "不正な動作を目的とするソフトウェアの総称。",
    detail:
      "自己増殖して広がるワームなどがある。データを使えなくして身代金を要求するものはランサムウェアに分類される。",
    examples: [
      { exam: "ip", href: "/q/ip/2018-autumn/am/q84" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q36" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q22" },
      { exam: "ap", href: "/q/ap/2019-spring/am/q41" },
    ],
  },
  {
    term: "脆弱性",
    reading: "ぜいじゃくせい",
    category: "security",
    short: "脅威によって悪用され得る弱点。",
    detail:
      "ソフトウェアの欠陥や設定の誤りなどが該当する。弱点を利用して被害をもたらす要因は脅威と呼ぶ。",
    examples: [
      { exam: "ip", href: "/q/ip/2014-spring/am/q72" },
      { exam: "fe", href: "/q/fe/2017-autumn/am/q45" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q5" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q40" },
    ],
  },
  {
    term: "アクセス制御",
    reading: "あくせすせいぎょ",
    category: "security",
    short: "資源に対する操作を権限に応じて制限する仕組み。",
    detail:
      "読取りと書込みは別々に許可できる。最小権限の原則では業務に必要な操作だけを認める。",
    examples: [
      { exam: "ip", href: "/q/ip/2017-autumn/am/q92" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q40" },
    ],
  },
  {
    term: "情報資産",
    reading: "じょうほうしさん",
    category: "security",
    short: "組織にとって価値がある情報や関連する資源。",
    detail:
      "顧客名簿やそれを保管する媒体などが含まれる。重要度を評価して必要な保護対策を決める。",
    examples: [
      { exam: "ip", href: "/q/ip/2019-spring/am/q50" },
      { exam: "sg", href: "/q/sg/2019-spring/am/q9" },
    ],
  },
  {
    term: "機密性",
    reading: "きみつせい",
    category: "security",
    short: "許可された相手だけが情報を利用できる性質。",
    detail:
      "無断閲覧や誤送信で損なわれる。閲覧権限の制限や暗号化が保護に役立つ。",
    examples: [
      { exam: "ip", href: "/q/ip/2015-spring/am/q56" },
      { exam: "sg", href: "/q/sg/2018-spring/am/q6" },
    ],
  },
  {
    term: "完全性",
    reading: "かんぜんせい",
    category: "security",
    short: "情報が正確で欠落のない状態に保たれる性質。",
    detail:
      "不正な書換えや誤削除で損なわれる。信頼できる元のハッシュ値との照合は変更の検出に役立つ。",
    examples: [
      { exam: "ip", href: "/q/ip/2015-spring/am/q56" },
      { exam: "sg", href: "/q/sg/2016-autumn/am/q21" },
    ],
  },
  {
    term: "可用性",
    reading: "かようせい",
    category: "security",
    short: "必要なときに許可された利用者が使える性質。",
    detail:
      "障害によるサービス停止で損なわれる。機器の冗長化や復旧時間の短縮が向上に役立つ。",
    examples: [
      { exam: "ip", href: "/q/ip/2024-cbt/am/q75" },
      { exam: "fe", href: "/q/fe/2018-spring/am/q60" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q13" },
      { exam: "ap", href: "/q/ap/2015-spring/am/q55" },
    ],
  },
  {
    term: "ファイアウォール",
    reading: "ふぁいあうぉーる",
    category: "security",
    short: "規則に従って通信を許可または遮断する仕組み。",
    detail:
      "パケットフィルタリングではアドレスやポート番号などを照合する。許可された通信にも有害な内容が含まれる可能性がある。",
    examples: [
      { exam: "ip", href: "/q/ip/2013-spring/am/q68" },
      { exam: "fe", href: "/q/fe/2017-spring/am/q43" },
      { exam: "sg", href: "/q/sg/2018-autumn/am/q18" },
    ],
  },
  {
    term: "不正アクセス",
    reading: "ふせいあくせす",
    category: "security",
    short: "正当な権限を持たずにシステムを利用する行為。",
    detail:
      "他人の認証情報を無断で使うなりすましが一例である。多要素認証はパスワード漏えい時の被害を抑える。",
    examples: [
      { exam: "ip", href: "/q/ip/2011-autumn/am/q27" },
      { exam: "fe", href: "/q/fe/2017-spring/am/q43" },
      { exam: "sg", href: "/q/sg/2016-autumn/am/q35" },
      { exam: "ap", href: "/q/ap/2022-spring/am/q78" },
    ],
  },
  {
    term: "ISMS",
    reading: "あいえすえむえす",
    category: "security",
    short: "情報セキュリティを組織的に管理する仕組み。",
    detail:
      "情報に関するリスクを評価して対策を選ぶ。内部監査や経営層による見直しを通じて継続的に改善する。",
    examples: [
      { exam: "ip", href: "/q/ip/2010-autumn/am/q58" },
      { exam: "sg", href: "/q/sg/2017-spring/am/q1" },
    ],
  },
  {
    term: "個人情報",
    reading: "こじんじょうほう",
    category: "law",
    short: "生存する個人を識別できる情報など。",
    detail:
      "他の情報と容易に照合して本人を特定できる場合も含む。個人識別符号を含む生存者の情報も該当する。",
    examples: [
      { exam: "ip", href: "/q/ip/2012-autumn/am/q98" },
      { exam: "sg", href: "/q/sg/2016-spring/am/q32" },
      { exam: "ap", href: "/q/ap/2019-spring/am/q78" },
    ],
  },
  {
    term: "宅地",
    reading: "たくち",
    category: "property",
    short: "建物の敷地として使う土地など。",
    detail:
      "宅建業法では用途地域内の土地も原則として含む。道路や公園などの公共施設の用地には例外がある。",
    examples: [
      { exam: "takken", href: "/q/takken/2019-october/gakka/q42" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q58" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q60" },
    ],
  },
  {
    term: "宅地建物取引業",
    reading: "たくちたてものとりひきぎょう",
    category: "property",
    short: "宅地や建物の売買・交換や取引の代理・媒介を業として行うこと。",
    detail:
      "貸借の代理や媒介も対象になる。自ら貸主となって貸す行為は対象外である。",
    examples: [
      { exam: "takken", href: "/q/takken/2024-october/gakka/q42" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q51" },
    ],
  },
  {
    term: "宅地建物取引業者",
    reading: "たくちたてものとりひきぎょうしゃ",
    category: "property",
    short: "免許を受けて宅地建物取引業を営む者。",
    detail:
      "個人でも法人でも免許を受けられる。免許権者を判断するときは事務所の所在地に着目する。",
    examples: [
      { exam: "takken", href: "/q/takken/2024-october/gakka/q42" },
    ],
  },
  {
    term: "宅地建物取引業法",
    reading: "たくちたてものとりひきぎょうほう",
    category: "property",
    short: "宅地建物取引業の免許や業務の規律を定める法律。",
    detail:
      "取引の公正や購入者などの利益の保護を図る。事例では業者が自ら売主になるか媒介するかを確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q26" },
    ],
  },
  {
    term: "売主",
    reading: "うりぬし",
    category: "property",
    short: "売買で財産権を移転する義務を負う当事者。",
    detail:
      "相手方に代金の支払を求める権利を持つ。売買を仲介するだけの業者は売主に当たらない。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q30" },
    ],
  },
  {
    term: "買主",
    reading: "かいぬし",
    category: "property",
    short: "売買で代金を支払って財産権を取得する当事者。",
    detail:
      "売主に目的物の引渡しを請求できる。宅建業法の保護規定では買主自身が業者かどうかも確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q30" },
    ],
  },
  {
    term: "民法",
    reading: "みんぽう",
    category: "property",
    short: "私人間の財産関係や家族関係を定める基本法。",
    detail:
      "物権や契約、相続などを扱う。事例では当事者の合意で変更できる規定かを見極める。",
    examples: [
      { exam: "takken", href: "/q/takken/2020-october/gakka/q42" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q54" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q51" },
    ],
  },
  {
    term: "媒介",
    reading: "ばいかい",
    category: "property",
    short: "当事者間の契約成立を仲立ちすること。",
    detail:
      "媒介業者は相手探しや条件調整を行う。媒介を依頼されただけでは本人に代わって契約する権限は生じない。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q35" },
    ],
  },
  {
    term: "売買契約",
    reading: "ばいばいけいやく",
    category: "property",
    short: "財産権の移転と代金の支払を約束する契約。",
    detail:
      "原則として当事者の合意で成立する。契約が成立する時点と代金決済や引渡しの時点を区別する。",
    examples: [
      { exam: "takken", href: "/q/takken/2023-october/gakka/q8" },
    ],
  },
  {
    term: "登記",
    reading: "とうき",
    category: "property",
    short: "権利関係などを公の帳簿に記録する制度。",
    detail:
      "不動産登記では所在や面積と権利関係を別の欄に記録する。所有権移転を第三者に対抗するには原則として登記を要する。",
    examples: [
      { exam: "takken", href: "/q/takken/2020-october/gakka/q14" },
      { exam: "fp2", href: "/q/fp2/2024-september/gakka/q41" },
      { exam: "fp3", href: "/q/fp3/2024-published/gakka/q21" },
    ],
  },
  {
    term: "所有権",
    reading: "しょゆうけん",
    category: "property",
    short: "法令の制限内で物を使用・収益・処分できる権利。",
    detail:
      "自ら使うほか、貸して賃料を得ることもできる。賃借人のように現に物を占有する者が所有者とは限らない。",
    examples: [
      { exam: "takken", href: "/q/takken/2022-october/gakka/q10" },
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q60" },
    ],
  },
  {
    term: "不動産",
    reading: "ふどうさん",
    category: "property",
    short: "土地とその定着物。",
    detail:
      "日本では土地とその上の建物は別個の不動産として扱う。登記を読む際はそれぞれの所有者を確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2024-october/gakka/q25" },
      { exam: "fp2", href: "/q/fp2/2022-september/gakka/q42" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-kojin/q6" },
    ],
  },
  {
    term: "宅地建物取引士",
    reading: "たくちたてものとりひきし",
    category: "property",
    short: "宅地建物取引士証の交付を受けた者。",
    detail:
      "宅建業法上の重要事項説明などを担う。試験に合格しただけの段階とは区別する。",
    examples: [
      { exam: "takken", href: "/q/takken/2022-october/gakka/q33" },
    ],
  },
  {
    term: "解除",
    reading: "かいじょ",
    category: "property",
    short: "解除権の行使によって契約の効力を解消すること。",
    detail:
      "原則として相手方への意思表示による。債務不履行の事例では催告を要するかが判断の鍵になる。",
    examples: [
      { exam: "takken", href: "/q/takken/2020-late/gakka/q39" },
      { exam: "fp2", href: "/q/fp2/2025-published/gakka/q51" },
    ],
  },
  {
    term: "賃貸借契約",
    reading: "ちんたいしゃくけいやく",
    category: "property",
    short: "物の使用収益に対して賃料を支払い終了時に返還する契約。",
    detail:
      "貸主は借主に物を使用収益させる。無償で借りる使用貸借との違いは賃料の有無にある。",
    examples: [
      { exam: "takken", href: "/q/takken/2021-december/gakka/q10" },
    ],
  },
  {
    term: "都市計画",
    reading: "としけいかく",
    category: "property",
    short: "都市の土地利用や施設整備などに関する計画。",
    detail:
      "用途地域は土地利用を調整する仕組みの一つである。市街化区域と市街化調整区域を分ける区域区分とは役割が異なる。",
    examples: [
      { exam: "takken", href: "/q/takken/2024-october/gakka/q15" },
      { exam: "fp2", href: "/q/fp2/2024-may/gakka/q47" },
      { exam: "fp3", href: "/q/fp3/2024-published/gakka/q52" },
    ],
  },
  {
    term: "建築物",
    reading: "けんちくぶつ",
    category: "property",
    short: "建築基準法で規制の対象となる工作物の一種。",
    detail:
      "土地に定着し、屋根と柱または壁を持つものが代表例である。これに附属する門や塀も含まれる。",
    examples: [
      { exam: "takken", href: "/q/takken/2024-october/gakka/q17" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q46" },
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q10" },
    ],
  },
  {
    term: "特約",
    reading: "とくやく",
    category: "property",
    short: "契約の基本的な条件に追加や変更を加える合意。",
    detail:
      "保険では保障を追加するためにも使われる。強行規定に反する内容は合意しても効力が認められない。",
    examples: [
      { exam: "takken", href: "/q/takken/2019-october/gakka/q3" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q19" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q39" },
    ],
  },
  {
    term: "代理",
    reading: "だいり",
    category: "property",
    short: "代理人の意思表示などの効果を本人に帰属させる制度。",
    detail:
      "代理人は本人のためにすることを示して行為する。代理権の範囲を超えていないかを確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2020-late/gakka/q2" },
    ],
  },
  {
    term: "債権",
    reading: "さいけん",
    category: "property",
    short: "特定の相手に給付を求める権利。",
    detail:
      "金銭の支払や物の引渡しを請求できる。売買では売主と買主がそれぞれ異なる債権を持つ。",
    examples: [
      { exam: "takken", href: "/q/takken/2023-october/gakka/q4" },
    ],
  },
  {
    term: "債務",
    reading: "さいむ",
    category: "property",
    short: "特定の相手に給付をする義務。",
    detail:
      "売買では買主が代金支払債務を負う。履行の遅れを判断するには履行期を確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2020-late/gakka/q4" },
      { exam: "fp2", href: "/q/fp2/2023-may/gakka/q55" },
    ],
  },
  {
    term: "重要事項説明",
    reading: "じゅうようじこうせつめい",
    category: "property",
    short: "取引の判断に必要な事項を契約前に説明する手続。",
    detail:
      "宅建業者は原則として宅地建物取引士に説明させる。契約成立後に交付する契約内容の書面と時期や目的が異なる。",
    examples: [
      { exam: "takken", href: "/q/takken/2021-december/gakka/q35" },
    ],
  },
  {
    term: "建築基準法",
    reading: "けんちくきじゅんほう",
    category: "property",
    short: "建築物の敷地・構造・設備・用途などの最低基準を定める法律。",
    detail:
      "個々の建築物の安全などを扱う単体規定がある。道路や周囲との関係を扱う集団規定では適用区域にも注意する。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q17" },
    ],
  },
  {
    term: "抵当権",
    reading: "ていとうけん",
    category: "property",
    short: "担保にした不動産などから優先弁済を受ける権利。",
    detail:
      "設定時に占有を移す必要がない。同じ不動産に複数設定された場合は原則として登記の順で優先順位が決まる。",
    examples: [
      { exam: "takken", href: "/q/takken/2022-october/gakka/q4" },
    ],
  },
  {
    term: "手付金",
    reading: "てつけきん",
    category: "property",
    short: "契約締結に際して交付される金銭。",
    detail:
      "解約手付なら買主は手付を放棄し、売主は倍額を現実に提供して解除できる。相手方が履行に着手したかが判断の鍵になる。",
    examples: [
      { exam: "takken", href: "/q/takken/2023-october/gakka/q39" },
    ],
  },
  {
    term: "借地権",
    reading: "しゃくちけん",
    category: "property",
    short: "借地借家法上の建物所有を目的とする地上権または土地賃借権。",
    detail:
      "土地を借りる目的が適用判断を左右する。駐車場としてだけ使う目的の賃貸借は該当しない。",
    examples: [
      { exam: "takken", href: "/q/takken/2022-october/gakka/q11" },
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q44" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q59" },
    ],
  },
  {
    term: "営業保証金",
    reading: "えいぎょうほしょうきん",
    category: "property",
    short: "宅建業者との取引で生じた債権を保護するための供託金。",
    detail:
      "業者が供託所に供託する。保証協会の社員が協会に納める弁済業務保証金分担金と区別する。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q30" },
    ],
  },
  {
    term: "保険料",
    reading: "ほけんりょう",
    category: "finance",
    short: "保険の保障などを受けるために負担する金銭。",
    detail:
      "民間保険では契約者が保険会社に払い込む。税の判断では実際に負担した人を確認する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q14" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-hoken/q12" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/rousai/q9" },
    ],
  },
  {
    term: "被保険者",
    reading: "ひほけんしゃ",
    category: "finance",
    short: "保険の対象となる人など。",
    detail:
      "生命保険ではその人の死亡や生存が支払条件に関わる。契約を結ぶ人や保険金を受け取る人と同一とは限らない。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2023-january/gakka/q14" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q3" },
      { exam: "sharoushi", href: "/q/sharoushi/2024-annual/koyou/q1" },
    ],
  },
  {
    term: "保険金",
    reading: "ほけんきん",
    category: "finance",
    short: "契約で定めた保険事故などに応じて保険者が支払う金銭。",
    detail:
      "支払事由と受取人を約款や契約内容から確認する。契約者が払い込む保険料とは金銭の流れが逆になる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2024-january/gakka/q18" },
      { exam: "fp3", href: "/q/fp3/2024-published/gakka/q7" },
    ],
  },
  {
    term: "保険料負担者",
    reading: "ほけんりょうふたんしゃ",
    category: "finance",
    short: "実際に保険料を負担する人。",
    detail:
      "名義上の契約者と異なる場合がある。死亡保険金の税区分は負担者・被保険者・受取人の関係から判断する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2024-may/gakka/q14" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q40" },
    ],
  },
  {
    term: "生命保険",
    reading: "せいめいほけん",
    category: "finance",
    short: "人の生存や死亡に関して給付を約束する保険。",
    detail:
      "定期保険は期間を限って死亡を保障する。終身保険では死亡保障が一生涯続く。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q14" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-hoken/q5" },
    ],
  },
  {
    term: "死亡保険金",
    reading: "しぼうほけんきん",
    category: "finance",
    short: "被保険者の死亡を支払事由とする保険金。",
    detail:
      "契約で定めた受取人が請求する。受取人が指定されている場合は原則として受取人固有の権利になる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q58" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q7" },
    ],
  },
  {
    term: "株式",
    reading: "かぶしき",
    category: "finance",
    short: "株式会社における株主の地位を細分化した単位。",
    detail:
      "株主は持株に応じて配当などを受ける権利を持つ。配当利回りは年間の一株当たり配当金を株価で割って求める。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2024-january/gakka/q28" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-kojin/q5" },
    ],
  },
  {
    term: "投資信託",
    reading: "とうししんたく",
    category: "finance",
    short: "投資家から集めた資金をまとめて運用し成果を分配する仕組み。",
    detail:
      "組み入れた資産の時価が基準価額に影響する。分配金の支払分だけ信託財産は減少する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2022-september/gakka/q22" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-kojin/q6" },
    ],
  },
  {
    term: "債券",
    reading: "さいけん",
    category: "finance",
    short: "国や企業などが資金を借り入れるために発行する有価証券。",
    detail:
      "通常は満期に額面金額を償還する。固定利付債は市場金利が上がると一般に価格が下がる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2024-may/gakka/q25" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q13" },
    ],
  },
  {
    term: "利回り",
    reading: "りまわり",
    category: "finance",
    short: "投資金額に対する収益の割合。",
    detail:
      "比較には年換算した値をよく使う。債券の最終利回りでは利息に加えて購入価格と償還額の差も考慮する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q24" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q42" },
    ],
  },
  {
    term: "住宅ローン",
    reading: "じゅうたくろーん",
    category: "finance",
    short: "住宅の取得などに使う借入れ。",
    detail:
      "元利均等返済では金利が一定なら毎回の返済総額が一定になる。元金均等返済では毎回返す元金部分が一定になる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2024-january/gakka/q8" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q49" },
    ],
  },
  {
    term: "相続",
    reading: "そうぞく",
    category: "tax",
    short: "死亡によって財産上の権利義務を引き継ぐこと。",
    detail:
      "預金などの資産に加えて借入金などの債務も対象になる。本人だけに属する権利義務は承継されない。",
    examples: [
      { exam: "takken", href: "/q/takken/2020-october/gakka/q8" },
      { exam: "fp2", href: "/q/fp2/2024-may/gakka/q59" },
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q15" },
    ],
  },
  {
    term: "相続人",
    reading: "そうぞくにん",
    category: "tax",
    short: "亡くなった人の権利義務を相続する人。",
    detail:
      "法律上の配偶者は常に相続人となる資格を持つ。血族については子、直系尊属、兄弟姉妹の順位を確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q5" },
      { exam: "fp2", href: "/q/fp2/2024-january/gakka/q54" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q29" },
    ],
  },
  {
    term: "法定相続分",
    reading: "ほうていそうぞくぶん",
    category: "tax",
    short: "民法が定める相続人ごとの相続割合。",
    detail:
      "どの順位の相続人が配偶者と共に相続するかで変わる。遺産分割協議で実際に取得する割合とは異なることがある。",
    examples: [
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q57" },
    ],
  },
  {
    term: "配偶者",
    reading: "はいぐうしゃ",
    category: "tax",
    short: "婚姻関係にある相手方。",
    detail:
      "民法の相続では法律上の婚姻関係が必要になる。社会保険には事実婚の相手を含む制度もある。",
    examples: [
      { exam: "takken", href: "/q/takken/2021-october/gakka/q4" },
      { exam: "fp2", href: "/q/fp2/2024-september/gakka/q57" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q29" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kokunen/q1" },
    ],
  },
  {
    term: "贈与",
    reading: "ぞうよ",
    category: "tax",
    short: "財産を無償で与えることを約束する契約。",
    detail:
      "相手方が受諾することで成立する。対価の支払を伴う売買とは成立要件が異なる。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q23" },
      { exam: "fp2", href: "/q/fp2/2025-published/gakka/q51" },
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q13" },
    ],
  },
  {
    term: "贈与税",
    reading: "ぞうよぜい",
    category: "tax",
    short: "個人から贈与によって取得した財産に対する税。",
    detail:
      "原則として贈与を受けた個人が納税する。暦年課税では受贈者ごとにその年の贈与を合算する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q51" },
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q14" },
    ],
  },
  {
    term: "相続税",
    reading: "そうぞくぜい",
    category: "tax",
    short: "相続や遺贈などで取得した財産に対する税。",
    detail:
      "一定の死亡保険金も課税対象に含まれる。税額計算では法定相続分に基づく総額の計算と各人への配分を分ける。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q56" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-kojin/q14" },
    ],
  },
  {
    term: "控除",
    reading: "こうじょ",
    category: "tax",
    short: "計算の基準となる金額から一定額を差し引くこと。",
    detail:
      "所得控除は課税対象となる所得を減らす。税額控除は計算した税額から直接差し引く。",
    examples: [
      { exam: "takken", href: "/q/takken/2024-october/gakka/q23" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q35" },
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q8" },
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/kounen/q9" },
    ],
  },
  {
    term: "基礎控除",
    reading: "きそこうじょ",
    category: "tax",
    short: "課税の基礎となる額から制度に応じて差し引く控除。",
    detail:
      "所得税では本人の合計所得金額が関係する。相続税では法定相続人の数が計算に関わる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-published/gakka/q55" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q20" },
    ],
  },
  {
    term: "課税価格",
    reading: "かぜいかかく",
    category: "tax",
    short: "税の計算の基礎となる財産の価額。",
    detail:
      "相続税では取得した財産の価額に必要な加減算を行う。控除できる債務や葬式費用があるかを確認する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q57" },
      { exam: "fp3", href: "/q/fp3/2024-published/gakka/q60" },
    ],
  },
  {
    term: "所得税",
    reading: "しょとくぜい",
    category: "tax",
    short: "個人の所得に対して課される国税。",
    detail:
      "所得の種類によって収入から差し引く費用などが異なる。所得金額を求める段階と所得控除を適用する段階を分けて考える。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2024-may/gakka/q31" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-kojin/q8" },
    ],
  },
  {
    term: "給与所得",
    reading: "きゅうよしょとく",
    category: "tax",
    short: "勤務先からの給料や賞与などに係る所得。",
    detail:
      "原則として給与収入から給与所得控除額を差し引いて求める。源泉徴収後の手取り額とは異なる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2024-september/gakka/q35" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q17" },
    ],
  },
  {
    term: "譲渡所得",
    reading: "じょうとしょとく",
    category: "tax",
    short: "資産を譲渡して生じる所得。",
    detail:
      "収入金額から取得費や譲渡費用を差し引いて譲渡益を求める。土地や建物では所有期間による区分にも注意する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2022-september/gakka/q49" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q18" },
    ],
  },
  {
    term: "法人税",
    reading: "ほうじんぜい",
    category: "tax",
    short: "法人の所得などに対して課される国税。",
    detail:
      "各事業年度の所得は益金から損金を差し引いて求める。会計上の費用でも税務上は損金に算入できないものがある。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2022-september/gakka/q36" },
    ],
  },
  {
    term: "国民年金",
    reading: "こくみんねんきん",
    category: "labor",
    short: "基礎年金を支える公的年金制度。",
    detail:
      "老齢のほか障害や死亡にも給付がある。働き方や扶養関係によって被保険者の種別が異なる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-published/gakka/q7" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-kojin/q3" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kokunen/q7" },
    ],
  },
  {
    term: "厚生年金保険",
    reading: "こうせいねんきんほけん",
    category: "labor",
    short: "適用事業所で働く人などを対象とする公的年金制度。",
    detail:
      "基礎年金に上乗せする給付を担う。老齢給付の報酬比例部分には加入期間と報酬が関係する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2022-september/gakka/q5" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q34" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kounen/q3" },
    ],
  },
  {
    term: "老齢基礎年金",
    reading: "ろうれいきそねんきん",
    category: "labor",
    short: "国民年金から老齢を事由に支給される基礎年金。",
    detail:
      "保険料納付済期間や免除期間が年金額に関わる。受給資格期間に算入されても年金額に反映されない期間がある。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2023-may/gakka/q5" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q33" },
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/kokunen/q6" },
    ],
  },
  {
    term: "老齢厚生年金",
    reading: "ろうれいこうせいねんきん",
    category: "labor",
    short: "厚生年金保険から老齢を事由に支給される年金。",
    detail:
      "報酬比例部分は被保険者期間と報酬を基に計算する。在職中は賃金と年金額に応じて支給が調整されることがある。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q4" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q34" },
      { exam: "sharoushi", href: "/q/sharoushi/2024-annual/kounen/q4" },
    ],
  },
  {
    term: "健康保険",
    reading: "けんこうほけん",
    category: "labor",
    short: "被用者やその被扶養者などを対象とする公的医療保険。",
    detail:
      "病気やけがの診療のほか出産などにも給付がある。業務災害や通勤災害では労災保険の適用を確認する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q2" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-hoken/q6" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kenpo/q5" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q15" },
    ],
  },
  {
    term: "労働者",
    reading: "ろうどうしゃ",
    category: "labor",
    short: "労働基準法上、事業に使用され賃金を受ける人。",
    detail:
      "職業の種類は問わない。請負などの契約名だけで決めず、指揮監督の実態などを確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/ippan/q3" },
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q29" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q15" },
    ],
  },
  {
    term: "事業主",
    reading: "じぎょうぬし",
    category: "labor",
    short: "事業を経営する主体。",
    detail:
      "個人事業では事業を営む個人、法人事業では法人自体が該当する。法人の代表者個人と法人を区別する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2023-january/gakka/q8" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q5" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/koyou/q9" },
    ],
  },
  {
    term: "受給権",
    reading: "じゅきゅうけん",
    category: "labor",
    short: "年金などの給付を受ける権利。",
    detail:
      "制度ごとの要件を満たすことが前提になる。支給停止中でも権利自体が消滅したとは限らない。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q4" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q40" },
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/kounen/q10" },
    ],
  },
  {
    term: "受給権者",
    reading: "じゅきゅうけんしゃ",
    category: "labor",
    short: "給付を受ける権利を持つ人。",
    detail:
      "遺族給付では死亡した被保険者の遺族が受給権者になり得る。対象となる続柄や順位を制度ごとに確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kounen/q10" },
    ],
  },
  {
    term: "賃金",
    reading: "ちんぎん",
    category: "labor",
    short: "使用者が労働の対償として労働者に支払うもの。",
    detail:
      "給料や手当などの名称を問わない。業務に必要な費用の実費弁償とは区別する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q3" },
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/gakka/q6" },
    ],
  },
  {
    term: "労働基準法",
    reading: "ろうどうきじゅんほう",
    category: "labor",
    short: "労働条件の最低基準を定める法律。",
    detail:
      "賃金や労働時間、休暇などを規律する。基準を下回る労働契約の部分は無効となり法定基準が適用される。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q7" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q26" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q9" },
    ],
  },
  {
    term: "使用者",
    reading: "しようしゃ",
    category: "labor",
    short: "労働基準法上の事業主や労働者に関して事業主のために行為する者。",
    detail:
      "事業の経営担当者も含まれる。役職名だけで決めず実際の権限や責任を確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2023-annual/gakka/q1" },
    ],
  },
  {
    term: "保険給付",
    reading: "ほけんきゅうふ",
    category: "labor",
    short: "保険事故などに応じて保険制度から提供される給付。",
    detail:
      "診療などを提供する現物給付と金銭を支払う現金給付がある。健康保険では療養の給付と療養費の違いが例になる。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/rousai/q3" },
    ],
  },
  {
    term: "遺族",
    reading: "いぞく",
    category: "labor",
    short: "亡くなった人の後に残された家族。",
    detail:
      "遺族年金などの対象範囲は制度ごとに定められる。民法上の相続順位だけでは給付を受ける人を決められない。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-published/gakka/q6" },
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q2" },
      { exam: "sharoushi", href: "/q/sharoushi/2024-annual/kounen/q5" },
    ],
  },
  {
    term: "被保険者期間",
    reading: "ひほけんしゃきかん",
    category: "labor",
    short: "保険制度で被保険者として算定される期間。",
    detail:
      "資格の取得日や喪失日が算定の基礎になる。雇用保険では賃金支払の基礎となった日数や時間も確認する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-may/kinzai-chusho/q1" },
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q2" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kounen/q10" },
    ],
  },
  {
    term: "雇用保険",
    reading: "こようほけん",
    category: "labor",
    short: "失業時の生活や再就職などを支える公的保険。",
    detail:
      "基本手当には働く意思と能力が必要になる。離職しただけで失業の要件を満たすとは限らない。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q3" },
      { exam: "fp3", href: "/q/fp3/2025-published/gakka/q2" },
      { exam: "sharoushi", href: "/q/sharoushi/2024-annual/koyou/q4" },
    ],
  },
  {
    term: "労災保険",
    reading: "ろうさいほけん",
    category: "labor",
    short: "業務災害や通勤災害などに対して給付する保険。",
    detail:
      "けがの療養や休業などに応じた給付がある。通勤災害では移動の目的や経路を確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/rousai/q7" },
    ],
  },
  {
    term: "労働時間",
    reading: "ろうどうじかん",
    category: "labor",
    short: "労働者が使用者の指揮命令下にある時間。",
    detail:
      "実際に作業していない待機時間も含む場合がある。休憩に当たるかは労働から解放されているかで判断する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q4" },
      { exam: "eisei1", href: "/q/eisei1/2024-published/gakka/q26" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q9" },
    ],
  },
  {
    term: "事業場",
    reading: "じぎょうじょう",
    category: "labor",
    short: "工場や事務所など事業を行う場所を基礎とした単位。",
    detail:
      "原則として場所ごとに区分する。衛生管理体制を判断する際は事業場ごとの労働者数や業種を確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2024-annual/rousai/q4" },
      { exam: "eisei1", href: "/q/eisei1/2023-october/gakka/q24" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q1" },
    ],
  },
  {
    term: "労働契約",
    reading: "ろうどうけいやく",
    category: "labor",
    short: "使用者の下で働き対価として賃金を受ける合意。",
    detail:
      "労働者と使用者の合意によって成立する。契約の成立と使用者による労働条件の明示義務を区別する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/ippan/q4" },
    ],
  },
  {
    term: "事業者",
    reading: "じぎょうしゃ",
    category: "labor",
    short: "労働安全衛生法上、事業を行い労働者を使用する者。",
    detail:
      "法人が事業を行う場合は法人自体が該当する。安全衛生管理の担当者を選任する側に当たる。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2023-annual/gakka/q10" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q3" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q5" },
    ],
  },
  {
    term: "労働安全衛生法",
    reading: "ろうどうあんぜんえいせいほう",
    category: "labor",
    short: "職場での労働者の安全と健康の確保などを図る法律。",
    detail:
      "危害防止の基準や管理体制を定める。事業者の義務と選任された管理者の職務を区別する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q8" },
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q8" },
    ],
  },
  {
    term: "化学物質",
    reading: "かがくぶっしつ",
    category: "health",
    short: "元素や化合物などの物質。",
    detail:
      "職場では物質ごとに危険性や有害性を確認する。健康へのリスクは有害性とばく露の程度の両方に左右される。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q1" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q28" },
    ],
  },
  {
    term: "酸素",
    reading: "さんそ",
    category: "health",
    short: "空気に含まれ呼吸や燃焼に関わる元素。",
    detail:
      "体内では主にヘモグロビンと結合して運ばれる。燃焼では他の物質が燃えるのを助ける支燃性を示す。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q7" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q27" },
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q16" },
    ],
  },
  {
    term: "血液",
    reading: "けつえき",
    category: "health",
    short: "血管を流れ物質の運搬などを担う体液。",
    detail:
      "液体成分の血漿と赤血球などの有形成分からなる。酸素運搬は赤血球、止血には血小板が関わる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q40" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q26" },
    ],
  },
  {
    term: "健康診断",
    reading: "けんこうしんだん",
    category: "health",
    short: "診察や検査により健康状態を把握すること。",
    detail:
      "職場では結果を就業上の措置や保健指導に生かす。一般健康診断と有害業務に応じた特殊健康診断では対象が異なる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2023-october/gakka/q23" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q6" },
    ],
  },
  {
    term: "神経",
    reading: "しんけい",
    category: "health",
    short: "刺激や指令を伝える神経線維の束など。",
    detail:
      "感覚神経は受容器から中枢へ情報を伝える。運動神経は中枢から筋肉などへ指令を伝える。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2024-published/gakka/q36" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q23" },
    ],
  },
  {
    term: "健康障害",
    reading: "けんこうしょうがい",
    category: "health",
    short: "身体や精神の機能が損なわれること。",
    detail:
      "職場では化学物質や騒音などが原因になり得る。予防策を選ぶ際は原因とばく露経路を対応させる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q13" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q6" },
    ],
  },
  {
    term: "血管",
    reading: "けっかん",
    category: "health",
    short: "血液が循環する通路。",
    detail:
      "心臓から出る血液を運ぶのが動脈で、心臓へ戻すのが静脈である。肺動脈には酸素の少ない血液が流れる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q31" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q17" },
    ],
  },
  {
    term: "呼吸",
    reading: "こきゅう",
    category: "health",
    short: "酸素の取込みや二酸化炭素の排出などに関わる働き。",
    detail:
      "肺胞と血液のガス交換を外呼吸という。吸気時には横隔膜が収縮して下がり胸腔が広がる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q38" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q24" },
    ],
  },
  {
    term: "細胞",
    reading: "さいぼう",
    category: "health",
    short: "生物の構造と機能の基本単位。",
    detail:
      "細胞膜は内外の物質の移動を調節する。ミトコンドリアは酸素を利用したエネルギー産生に関わる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2024-published/gakka/q36" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q29" },
    ],
  },
  {
    term: "局所排気装置",
    reading: "きょくしょはいきそうち",
    category: "health",
    short: "有害物質を発生源の近くで捕集して排出する設備。",
    detail:
      "フードで吸い込みダクトで運ぶ。室内全体の空気を入れ替えて希釈する全体換気とは仕組みが異なる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2024-published/gakka/q19" },
    ],
  },
  {
    term: "騒音",
    reading: "そうおん",
    category: "health",
    short: "望ましくない音。",
    detail:
      "強い音への長期のばく露は聴力低下を招き得る。対策は発生源、伝ぱ経路、作業者のどこに働くかで整理できる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2023-october/gakka/q15" },
    ],
  },
  {
    term: "衛生管理者",
    reading: "えいせいかんりしゃ",
    category: "health",
    short: "事業場の衛生に関する技術的事項を管理する人。",
    detail:
      "作業場を巡視して健康障害のおそれを確認する。医学的な立場から指導や助言を行う産業医との役割の違いを押さえる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2024-published/gakka/q1" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q3" },
    ],
  },
  {
    term: "有機溶剤",
    reading: "ゆうきようざい",
    category: "health",
    short: "他の物質を溶かすために使う有機化合物。",
    detail:
      "揮発した蒸気の吸入によって健康障害が起こり得る。物質によっては皮膚からの吸収にも注意する。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q9" },
    ],
  },
  {
    term: "代謝",
    reading: "たいしゃ",
    category: "health",
    short: "生体内で行われる化学反応の総称。",
    detail:
      "物質を合成する働きを同化、分解する働きを異化という。栄養素の分解で得たエネルギーは生命活動に使われる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2023-october/gakka/q40" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q27" },
    ],
  },
  {
    term: "蛋白質",
    reading: "たんぱくしつ",
    category: "health",
    short: "アミノ酸がペプチド結合で連なった物質。",
    detail:
      "筋肉などの組織を構成し、酵素としても働く。消化ではペプシンなどの酵素によって分解される。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q38" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q24" },
    ],
  },
  {
    term: "作業環境測定",
    reading: "さぎょうかんきょうそくてい",
    category: "health",
    short: "作業環境の実態を把握するための測定や分析。",
    detail:
      "測定計画の設計や試料の採取も含む。測定結果は換気設備の改善など環境管理に用いる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q9" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q3" },
    ],
  },
  {
    term: "作業主任者",
    reading: "さぎょうしゅにんしゃ",
    category: "health",
    short: "指定された作業で労働者の指揮などを行う人。",
    detail:
      "事業者が作業の種類に応じた資格を持つ者から選任する。対象となる作業と必要な資格の組合せを確認する。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q2" },
    ],
  },
  {
    term: "有害業務",
    reading: "ゆうがいぎょうむ",
    category: "health",
    short: "健康障害を生じさせるおそれのある業務。",
    detail:
      "有害物質や強い騒音にさらされる作業などがある。必要な健康診断や管理措置は業務の種類によって異なる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2024-published/gakka/q1" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q1" },
    ],
  },
  {
    term: "肝臓",
    reading: "かんぞう",
    category: "health",
    short: "栄養素の代謝や胆汁の生成などを担う臓器。",
    detail:
      "ブドウ糖をグリコーゲンとして蓄える。アンモニアを尿素に変える働きもある。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q38" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q24" },
    ],
  },
  {
    term: "産業医",
    reading: "さんぎょうい",
    category: "health",
    short: "事業場で労働者の健康管理などを担う医師。",
    detail:
      "健康診断結果に基づき就業上の措置について意見を述べる。必要に応じて事業者に健康管理上の勧告を行う。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q21" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q2" },
    ],
  },
  {
    term: "筋肉",
    reading: "きんにく",
    category: "health",
    short: "収縮して力を生み出す組織。",
    detail:
      "骨格筋は一般に意思で動かせる。心筋は横紋を持つが意思で動かせない不随意筋である。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q42" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q28" },
    ],
  },
  {
    term: "二酸化炭素",
    reading: "にさんかたんそ",
    category: "health",
    short: "炭素と酸素からなる無色の気体。",
    detail:
      "体内で生じた分は主に炭酸水素イオンの形で血液中を運ばれる。消火では周囲の酸素濃度を下げる働きを利用する。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q33" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q19" },
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q19" },
    ],
  },
  {
    term: "衛生委員会",
    reading: "えいせいいいんかい",
    category: "health",
    short: "事業場の労働衛生に関する重要事項を調査審議する組織。",
    detail:
      "健康障害の防止や健康の保持増進について事業者に意見を述べる。構成員には産業医や衛生管理者などが含まれる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q21" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q6" },
    ],
  },
  {
    term: "赤血球",
    reading: "せっけっきゅう",
    category: "health",
    short: "酸素の運搬を主に担う血球。",
    detail:
      "ヘモグロビンを含み肺で酸素と結合する。成熟したヒトの赤血球には核がない。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q40" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q26" },
    ],
  },
  {
    term: "自律神経",
    reading: "じりつしんけい",
    category: "health",
    short: "意思によらず内臓などの働きを調整する神経。",
    detail:
      "交感神経と副交感神経がある。心拍は交感神経の作用で速くなり、副交感神経の作用で遅くなる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2024-published/gakka/q37" },
    ],
  },
  {
    term: "定期健康診断",
    reading: "ていきけんこうしんだん",
    category: "health",
    short: "一定の間隔で繰り返して行う健康診断。",
    detail:
      "継続して働く人の健康状態の変化を把握する。雇入時の健康診断とは実施の契機や項目の省略条件が異なる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q23" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q4" },
    ],
  },
  {
    term: "電圧",
    reading: "でんあつ",
    category: "electric",
    short: "回路の二点間の電位差。",
    detail:
      "単位はボルトである。抵抗が一定なら両端の電圧を倍にすると流れる電流も倍になる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/denryoku/q9" },
    ],
  },
  {
    term: "電流",
    reading: "でんりゅう",
    category: "electric",
    short: "単位時間に断面を通過する電荷の量。",
    detail:
      "正の電荷が移動する向きを電流の向きとする。金属中の自由電子の移動方向とは逆になる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/kikai/q6" },
    ],
  },
  {
    term: "抵抗",
    reading: "ていこう",
    category: "electric",
    short: "電流の流れにくさを表す量。",
    detail:
      "単位はオームである。均質な導線の抵抗は温度が同じなら長さに比例し断面積に反比例する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2018-annual/riron/q5" },
    ],
  },
  {
    term: "電力",
    reading: "でんりょく",
    category: "electric",
    short: "単位時間に供給または消費される電気エネルギー。",
    detail:
      "直流では電圧と電流の積で求める。単相交流の有効電力では実効値の積に力率を掛ける。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/denryoku/q13" },
    ],
  },
  {
    term: "回路",
    reading: "かいろ",
    category: "electric",
    short: "電流が流れるように電気素子を接続したもの。",
    detail:
      "分岐点では流入する電流と流出する電流の総和が等しい。閉じた経路では符号を考慮した電圧の和がゼロになる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/riron/q13" },
    ],
  },
  {
    term: "負荷",
    reading: "ふか",
    category: "electric",
    short: "電源から電力を受け取る機器や回路。",
    detail:
      "電動機や照明器具が例である。定電圧の直流電源に接続した負荷抵抗を小さくすると電流は増える。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/kikai/q1" },
    ],
  },
  {
    term: "電源",
    reading: "でんげん",
    category: "electric",
    short: "回路に電気エネルギーを供給する装置。",
    detail:
      "理想電圧源は負荷電流によらず一定の電圧を保つ。内部抵抗のある電池では放電電流が増えると端子電圧が下がる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/houki/q7" },
    ],
  },
  {
    term: "電線",
    reading: "でんせん",
    category: "electric",
    short: "電気を伝えるための導体やそれを被覆したもの。",
    detail:
      "電流による発熱は抵抗と電流の二乗に比例する。太さの選定では許容電流と電圧降下を確認する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/denryoku/q8" },
    ],
  },
  {
    term: "出力",
    reading: "しゅつりょく",
    category: "electric",
    short: "機器が外部に取り出せる形で送り出す動力など。",
    detail:
      "電動機では軸から取り出す機械的な動力を指す。定常状態では入力から損失を引いて求める。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/denryoku/q2" },
    ],
  },
  {
    term: "直流",
    reading: "ちょくりゅう",
    category: "electric",
    short: "向きが変わらない電流。",
    detail:
      "大きさが時間とともに変動しても向きが一定なら直流に含まれる。一定電圧の直流回路では理想コンデンサの充電後に電流が止まる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/kikai/q7" },
    ],
  },
  {
    term: "三相",
    reading: "さんそう",
    category: "electric",
    short: "同一周波数の三つの交流を組み合わせた方式。",
    detail:
      "対称三相では各相の大きさが等しく位相が互いに120度ずれる。星形結線と三角結線で線間電圧と相電圧の関係が異なる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/denryoku/q11" },
    ],
  },
  {
    term: "並列",
    reading: "へいれつ",
    category: "electric",
    short: "複数の素子を同じ二点間に接続する方式。",
    detail:
      "各枝にかかる電圧は等しい。正の抵抗を並列に増やすと合成抵抗は小さくなる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/kikai/q5" },
    ],
  },
  {
    term: "交流",
    reading: "こうりゅう",
    category: "electric",
    short: "向きと大きさが周期的に変化する電流。",
    detail:
      "正弦波の電圧や電流は振幅・周波数・位相で表せる。電圧と電流の位相差は有効電力に影響する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-second/houki/q13a" },
    ],
  },
  {
    term: "直列",
    reading: "ちょくれつ",
    category: "electric",
    short: "素子を分岐のない一つの経路に順につなぐ方式。",
    detail:
      "各素子に同じ電流が流れる。抵抗の直列接続では各抵抗値を足して合成抵抗を求める。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/riron/q8" },
    ],
  },
  {
    term: "周波数",
    reading: "しゅうはすう",
    category: "electric",
    short: "周期的な現象が毎秒繰り返す回数。",
    detail:
      "単位はヘルツで周期の逆数に等しい。周波数が高くなるとコイルの誘導リアクタンスは大きくなる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/kikai/q18b" },
    ],
  },
  {
    term: "変圧器",
    reading: "へんあつき",
    category: "electric",
    short: "電磁誘導を利用して交流電圧を変える機器。",
    detail:
      "一次巻線と二次巻線が変化する磁束を共有する。理想変圧器では電圧比は巻数比に等しく電流比はその逆になる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2016-annual/denryoku/q6" },
    ],
  },
  {
    term: "コンデンサ",
    reading: "こんでんさ",
    category: "electric",
    short: "電荷を蓄える回路素子。",
    detail:
      "蓄える電荷の大きさは静電容量と電圧の積である。並列接続では各静電容量を足して合成容量を求める。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/kikai/q8" },
    ],
  },
  {
    term: "絶縁",
    reading: "ぜつえん",
    category: "electric",
    short: "導体間などで意図しない電流の流れを抑えること。",
    detail:
      "絶縁物の劣化によって漏れ電流が増えることがある。絶縁抵抗を測る試験と耐電圧を確かめる試験は目的が異なる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/denryoku/q14" },
    ],
  },
  {
    term: "力率",
    reading: "りきりつ",
    category: "electric",
    short: "皮相電力に対する有効電力の割合。",
    detail:
      "正弦波では電圧と電流の位相差の余弦に等しい。有効電力と電圧が一定なら力率の改善で電流が減る。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/denryoku/q13" },
    ],
  },
  {
    term: "電動機",
    reading: "でんどうき",
    category: "electric",
    short: "電気エネルギーを機械エネルギーに変える機器。",
    detail:
      "回転軸の出力はトルクと角速度の積で求める。入力電力との差は銅損や鉄損などの損失になる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/kikai/q1" },
    ],
  },
  {
    term: "インピーダンス",
    reading: "いんぴーだんす",
    category: "electric",
    short: "正弦波交流で電圧の複素表示を電流の複素表示で割った量。",
    detail:
      "実部が抵抗、虚部がリアクタンスを表す。直列接続では複素数のまま加算する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/denryoku/q16b" },
    ],
  },
  {
    term: "短絡",
    reading: "たんらく",
    category: "electric",
    short: "電位の異なる点が非常に小さいインピーダンスでつながること。",
    detail:
      "大きな電流が流れる原因になる。短絡電流の計算には電源側や配線のインピーダンスも関係する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/kikai/q6" },
    ],
  },
  {
    term: "接地",
    reading: "せっち",
    category: "electric",
    short: "電気設備の一部を大地に電気的に接続すること。",
    detail:
      "金属製の外箱の接地には感電の危険を抑える目的がある。電路の中性点を接地する場合とは対象や目的を区別する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/houki/q4" },
    ],
  },
  {
    term: "エネルギー",
    reading: "えねるぎー",
    category: "electric",
    short: "仕事をする能力を表す物理量。",
    detail:
      "電力が一定なら電力と時間の積が電気エネルギーになる。ワット時とジュールの換算では時間の単位をそろえる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q5" },
    ],
  },
  {
    term: "リアクタンス",
    reading: "りあくたんす",
    category: "electric",
    short: "インピーダンスの虚数成分。",
    detail:
      "周波数が上がると誘導性の成分の大きさは増し、容量性の成分の大きさは減る。直列共振では両者が打ち消し合う。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/houki/q12a" },
    ],
  },
  {
    term: "静電容量",
    reading: "せいでんようりょう",
    category: "electric",
    short: "単位電圧当たりに蓄えられる電荷の量。",
    detail:
      "単位はファラドである。平行板コンデンサでは端の影響を無視すると極板面積に比例し極板間隔に反比例する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q1" },
    ],
  },
  {
    term: "電気設備",
    reading: "でんきせつび",
    category: "electric",
    short: "電気の供給や使用などに関わる機器や配線の総体。",
    detail:
      "発電や送配電のための設備も含む。施設条件を判断するときは使用電圧と設置場所を確認する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/houki/q3" },
    ],
  },
  {
    term: "磁束",
    reading: "じそく",
    category: "electric",
    short: "面を貫く磁束密度の法線成分を面全体で積分した量。",
    detail:
      "単位はウェーバである。コイルの誘導起電力は鎖交磁束の時間変化率に関係する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/riron/q3" },
    ],
  },
  {
    term: "損失",
    reading: "そんしつ",
    category: "electric",
    short: "入力のうち有用な出力にならない分。",
    detail:
      "変圧器では鉄損と銅損が代表的である。巻線抵抗が一定なら銅損は電流の二乗に比例する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2019-primary/kikai/q7" },
    ],
  },
  {
    term: "効率",
    reading: "こうりつ",
    category: "electric",
    short: "入力に対する有用な出力の割合。",
    detail:
      "入力と出力を同じ単位にそろえて計算する。直列につないだ各段の効率を掛けると総合効率になる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/denryoku/q2" },
    ],
  },
  {
    term: "線間電圧",
    reading: "せんかんでんあつ",
    category: "electric",
    short: "電源線どうしの間の電圧。",
    detail:
      "対称三相の星形結線では相電圧の√3倍になる。三角結線では相電圧と等しい。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2016-annual/denryoku/q9" },
    ],
  },
  {
    term: "電荷",
    reading: "でんか",
    category: "electric",
    short: "物体が帯びる電気の量。",
    detail:
      "正負の符号があり単位はクーロンである。一定の電流が運ぶ電荷量は電流と時間の積で求める。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q17b" },
    ],
  },
  {
    term: "磁界",
    reading: "じかい",
    category: "electric",
    short: "磁気の作用が及ぶ空間。",
    detail:
      "磁界の強さはアンペア毎メートルで表す。直線電流の周囲では右ねじの法則で向きを判断できる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-second/riron/q12" },
    ],
  },
  {
    term: "コイル",
    reading: "こいる",
    category: "electric",
    short: "導線を巻いて磁気作用を利用する素子。",
    detail:
      "電流の変化を妨げる向きに起電力が生じる。理想コイルの正弦波電流は電圧より位相が90度遅れる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q16b" },
    ],
  },
  {
    term: "電圧降下",
    reading: "でんあつこうか",
    category: "electric",
    short: "電流が流れることで配線などに生じる電圧の低下。",
    detail:
      "直流では電流と配線抵抗の積で求められる。往復の電線を使う回路では帰りの抵抗も含める。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2019-annual/denryoku/q17b" },
    ],
  },
  {
    term: "発電機",
    reading: "はつでんき",
    category: "electric",
    short: "機械エネルギーを電気エネルギーに変える機器。",
    detail:
      "回転型では電磁誘導によって起電力を得る。同期発電機の周波数は極数と回転速度に比例する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-second/kikai/q5" },
    ],
  },
  {
    term: "トルク",
    reading: "とるく",
    category: "electric",
    short: "軸の周りに物体を回そうとする力のモーメント。",
    detail:
      "力と回転軸から力の作用線までの垂直距離の積で求める。軸出力が一定なら回転速度が高いほどトルクは小さい。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-second/kikai/q3" },
    ],
  },
  {
    term: "電界",
    reading: "でんかい",
    category: "electric",
    short: "電荷に電気的な力が働く場。",
    detail:
      "電界の向きは正の試験電荷に働く力の向きである。負の電荷に働く力はその逆向きになる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-second/riron/q12" },
    ],
  },
  {
    term: "有効電力",
    reading: "ゆうこうでんりょく",
    category: "electric",
    short: "交流回路で瞬時電力を一周期にわたって平均した量。",
    detail:
      "熱や動力などに変換される電力を表す。平衡三相では線間電圧と線電流の実効値の積に√3と力率を掛ける。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2016-annual/denryoku/q9" },
    ],
  },
  {
    term: "誘導電動機",
    reading: "ゆうどうでんどうき",
    category: "electric",
    short: "回転磁界による電磁誘導で回転子に電流を生じさせる電動機。",
    detail:
      "電動運転時の回転速度は通常、同期速度より低い。その差を同期速度で割った値を滑りという。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/kikai/q3" },
    ],
  },
  {
    term: "実効値",
    reading: "じっこうち",
    category: "electric",
    short: "同じ抵抗で等しい平均発熱を生じる直流に換算した値。",
    detail:
      "瞬時値を二乗して平均し平方根を取る。正弦波では最大値を√2で割った値になる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/riron/q14" },
    ],
  },
  {
    term: "危険物",
    reading: "きけんぶつ",
    category: "fire",
    short: "消防法で品名と性質により指定される物品。",
    detail:
      "性質に応じて類別される。第4類に共通する性質は引火性の液体であることだ。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q12" },
    ],
  },
  {
    term: "液体",
    reading: "えきたい",
    category: "fire",
    short: "一定の体積を保ち容器に応じて形を変える物質の状態。",
    detail:
      "表面からは沸点より低い温度でも蒸発が起こる。引火性液体では液面付近の蒸気に注意する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q25" },
    ],
  },
  {
    term: "引火点",
    reading: "いんかてん",
    category: "fire",
    short: "所定の試験で火源により蒸気が引火する最低の液温。",
    detail:
      "液体から生じた蒸気と空気の混合気に火がつく。外部の火源なしで発火する発火点とは異なる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q2" },
    ],
  },
  {
    term: "燃焼",
    reading: "ねんしょう",
    category: "fire",
    short: "一般に熱や光の発生を伴う激しい酸化反応。",
    detail:
      "可燃物、酸素供給源、点火源を燃焼の三要素という。消火方法はどの要素を取り除くかで整理できる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q17" },
    ],
  },
  {
    term: "蒸気",
    reading: "じょうき",
    category: "fire",
    short: "液体や固体から生じた気体。",
    detail:
      "引火性液体の燃焼では蒸気と空気が混ざる。空気より重い蒸気は低い場所に滞留しやすい。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q29" },
    ],
  },
  {
    term: "製造所",
    reading: "せいぞうしょ",
    category: "fire",
    short: "消防法上、指定数量以上の危険物を製造する施設。",
    detail:
      "危険物を製造する目的で取り扱う場所である。貯蔵を目的とする貯蔵所とは用途で区別する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q7" },
    ],
  },
  {
    term: "液面",
    reading: "えきめん",
    category: "fire",
    short: "液体とその上の気体との境界面。",
    detail:
      "液面からは蒸気が発生する。泡で液面を覆う消火方法には蒸気の発生を抑える効果がある。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q29" },
    ],
  },
  {
    term: "貯蔵所",
    reading: "ちょぞうしょ",
    category: "fire",
    short: "消防法上、指定数量以上の危険物を貯蔵する施設。",
    detail:
      "貯蔵する場所や容器などに応じて種類が分かれる。屋外貯蔵所と屋外タンク貯蔵所は別の区分である。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q12" },
    ],
  },
  {
    term: "タンク",
    reading: "たんく",
    category: "fire",
    short: "液体などを蓄える容器。",
    detail:
      "危険物を貯蔵するタンクは設置場所や移動の有無で施設区分が変わる。液体の温度上昇による体積膨張を考慮して空間を確保する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q12" },
    ],
  },
  {
    term: "消火剤",
    reading: "しょうかざい",
    category: "fire",
    short: "燃焼を止めるために用いる物質。",
    detail:
      "冷却や窒息など作用の仕方が異なる。油火災では液体の水への溶けやすさも選定に関わる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q30" },
    ],
  },
  {
    term: "火気",
    reading: "かき",
    category: "fire",
    short: "火災の原因となり得る炎や熱源など。",
    detail:
      "裸火のほか火花を発生する器具なども含まれる。引火性蒸気のある場所では着火源の管理が重要になる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q14" },
    ],
  },
  {
    term: "静電気",
    reading: "せいでんき",
    category: "fire",
    short: "物体に電荷が偏って蓄積する現象。",
    detail:
      "液体の流動や物体の摩擦などで帯電が起こる。導電性の設備を接地するのは電荷の蓄積を抑えるためである。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q21" },
    ],
  },
  {
    term: "灯油",
    reading: "とうゆ",
    category: "fire",
    short: "暖房などの燃料に使う石油製品。",
    detail:
      "消防法上は第4類の第二石油類に属する。一般にガソリンより引火点が高く水に溶けにくい。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q15" },
    ],
  },
  {
    term: "ガソリン",
    reading: "がそりん",
    category: "fire",
    short: "揮発しやすい炭化水素を主成分とする燃料。",
    detail:
      "第4類の第一石油類に属する。水に溶けにくく水より軽いため水面に広がる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q31" },
    ],
  },
  {
    term: "軽油",
    reading: "けいゆ",
    category: "fire",
    short: "ディーゼル機関などに使う石油製品。",
    detail:
      "灯油と同じ第二石油類に属する。一般に水より軽く水に溶けにくい。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q30" },
    ],
  },
  {
    term: "給油取扱所",
    reading: "きゅうゆとりあつかいじょ",
    category: "fire",
    short: "固定した給油設備で自動車などに直接給油する危険物施設。",
    detail:
      "燃料タンクに直接給油することが主な用途である。容器入りの危険物を販売する販売取扱所と区別する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q15" },
    ],
  },
  {
    term: "沸点",
    reading: "ふってん",
    category: "fire",
    short: "液体の蒸気圧が外圧と等しくなる温度。",
    detail:
      "外圧が下がると沸点も下がる。液体の内部でも気化が起こる沸騰と表面からの蒸発を区別する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q32" },
    ],
  },
  {
    term: "石油類",
    reading: "せきゆるい",
    category: "fire",
    short: "第4類の危険物で引火点などにより区分される品名群。",
    detail:
      "第一石油類から第四石油類までの区分がある。石油由来かどうかだけでは品名を判断できない。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q2" },
    ],
  },
  {
    term: "指定数量",
    reading: "していすうりょう",
    category: "fire",
    short: "危険物の規制の基準となる品名などに応じた数量。",
    detail:
      "貯蔵量を指定数量で割ると指定数量の倍数になる。異なる危険物を同じ場所で扱う場合はそれぞれの倍数を合計する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q3" },
    ],
  },
  {
    term: "公開鍵",
    reading: "こうかいかぎ",
    category: "security",
    short: "公開鍵暗号方式の鍵の組のうち公開できる鍵。",
    detail:
      "受信者向けの暗号化では受信者の公開鍵を使う。署名の検証には署名者の公開鍵を使う。",
    examples: [
      { exam: "ip", href: "/q/ip/2017-spring/am/q99" },
      { exam: "fe", href: "/q/fe/2009-spring/am/q40" },
      { exam: "sg", href: "/q/sg/2019-spring/am/q29" },
      { exam: "ap", href: "/q/ap/2014-spring/am/q37" },
    ],
  },
  {
    term: "秘密鍵",
    reading: "ひみつかぎ",
    category: "security",
    short: "公開鍵と対をなし本人が秘密に管理する鍵。",
    detail:
      "受信者の公開鍵で暗号化した内容の復号に対応する。デジタル署名では署名者が自分の秘密鍵で署名を生成する。",
    examples: [
      { exam: "ip", href: "/q/ip/2018-autumn/am/q62" },
      { exam: "fe", href: "/q/fe/2009-spring/am/q40" },
      { exam: "sg", href: "/q/sg/2016-spring/am/q30" },
      { exam: "ap", href: "/q/ap/2010-autumn/am/q41" },
    ],
  },
  {
    term: "共通鍵",
    reading: "きょうつうかぎ",
    category: "security",
    short: "暗号化と復号の双方に使う同じ秘密の鍵。",
    detail:
      "通信する相手と安全に共有する必要がある。参加者の組ごとに別の鍵を使う場合は組合せの数だけ鍵が必要になる。",
    examples: [
      { exam: "sg", href: "/q/sg/2019-autumn/am/q26" },
      { exam: "ap", href: "/q/ap/2016-spring/am/q37" },
    ],
  },
  {
    term: "脅威",
    reading: "きょうい",
    category: "security",
    short: "資産に損害を与える事故などの潜在的な原因。",
    detail:
      "人為的な操作ミスのほか自然災害も含む。地震を例にすると地震が脅威で、耐震性の不足が脆弱性に当たる。",
    examples: [
      { exam: "ip", href: "/q/ip/2014-spring/am/q72" },
      { exam: "fe", href: "/q/fe/2014-autumn/am/q55" },
      { exam: "sg", href: "/q/sg/2017-autumn/am/q9" },
      { exam: "ap", href: "/q/ap/2010-spring/am/q41" },
    ],
  },
  {
    term: "リスクアセスメント",
    reading: "りすくあせすめんと",
    category: "security",
    short: "リスクを特定・分析・評価する一連の過程。",
    detail:
      "発生の可能性や影響を分析して基準と照らし合わせる。その結果を基に対策の必要性や優先順位を判断する。",
    examples: [
      { exam: "sg", href: "/q/sg/2023-cbt/kamoku-a/q13" },
    ],
  },
  {
    term: "免許",
    reading: "めんきょ",
    category: "property",
    short: "宅地建物取引業を営むために受ける行政上の許可。",
    detail:
      "事務所が一つの都道府県内に収まるかで免許権者が異なる。取引物件の所在地だけでは判断できない。",
    examples: [
      { exam: "takken", href: "/q/takken/2024-october/gakka/q38" },
    ],
  },
  {
    term: "貸主",
    reading: "かしぬし",
    category: "property",
    short: "賃貸借で相手に物を使用収益させる側の当事者。",
    detail:
      "借主に賃料を請求する権利がある。原則として使用収益に必要な修繕を行う義務を負う。",
    examples: [
      { exam: "takken", href: "/q/takken/2023-october/gakka/q34" },
    ],
  },
  {
    term: "借主",
    reading: "かりぬし",
    category: "property",
    short: "賃貸借で物を借りて賃料を支払う側の当事者。",
    detail:
      "契約で定めた用法に従って物を使う。契約終了時には通常の使用に伴う損耗と自己の責任による損傷を区別する。",
    examples: [
      { exam: "takken", href: "/q/takken/2023-october/gakka/q34" },
    ],
  },
  {
    term: "都市計画区域",
    reading: "としけいかくくいき",
    category: "property",
    short: "一体の都市として整備・開発・保全する必要がある区域。",
    detail:
      "行政上の市町村の境界とは一致しない場合がある。すべての都市計画区域で区域区分が行われるわけではない。",
    examples: [
      { exam: "takken", href: "/q/takken/2020-late/gakka/q15" },
    ],
  },
  {
    term: "借地借家法",
    reading: "しゃくちしゃっかほう",
    category: "property",
    short: "建物所有目的の借地や建物の賃貸借などを規律する法律。",
    detail:
      "民法の特別法として契約の更新や対抗力などを定める。普通借家と定期借家では契約期間が満了したときの扱いが違う。",
    examples: [
      { exam: "takken", href: "/q/takken/2021-december/gakka/q12" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q22" },
    ],
  },
  {
    term: "時効",
    reading: "じこう",
    category: "property",
    short: "一定の状態の継続に法律が権利の取得や消滅の効果を認める制度。",
    detail:
      "占有の継続による取得時効と権利の不行使による消滅時効などがある。事例では起算点と完成猶予や更新の有無を確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2023-october/gakka/q6" },
    ],
  },
  {
    term: "媒介契約",
    reading: "ばいかいけいやく",
    category: "property",
    short: "取引の仲立ちを宅建業者に依頼する契約。",
    detail:
      "一般媒介では複数の業者に重ねて依頼できる。専任媒介と専属専任媒介の違いは自分で見つけた相手と直接契約できるかにある。",
    examples: [
      { exam: "takken", href: "/q/takken/2021-december/gakka/q33" },
    ],
  },
  {
    term: "用途地域",
    reading: "ようとちいき",
    category: "property",
    short: "土地利用の目的に応じて都市計画で定める地域。",
    detail:
      "住居系や商業系、工業系などがある。建築できる建物の用途や規模の制限を確認する手掛かりになる。",
    examples: [
      { exam: "takken", href: "/q/takken/2017-october/gakka/q19" },
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q12" },
    ],
  },
  {
    term: "地価公示",
    reading: "ちかこうじ",
    category: "property",
    short: "標準地の正常な価格を公示する制度。",
    detail:
      "土地鑑定委員会が単位面積当たりの価格を判定する。一般の土地取引価格の指標となり都道府県地価調査とは実施主体が異なる。",
    examples: [
      { exam: "takken", href: "/q/takken/2022-october/gakka/q25" },
    ],
  },
  {
    term: "区分所有者",
    reading: "くぶんしょゆうしゃ",
    category: "property",
    short: "一棟の建物の専有部分について区分所有権を持つ者。",
    detail:
      "マンションの住戸の所有者が代表例である。住戸を借りて居住するだけの人は区分所有者には当たらない。",
    examples: [
      { exam: "takken", href: "/q/takken/2017-october/gakka/q13" },
    ],
  },
  {
    term: "保証協会",
    reading: "ほしょうきょうかい",
    category: "property",
    short: "宅建業者を社員とし取引に関する弁済業務などを行う団体。",
    detail:
      "社員は協会に弁済業務保証金分担金を納付する。弁済業務保証金を供託するのは協会である。",
    examples: [
      { exam: "takken", href: "/q/takken/2020-late/gakka/q30" },
    ],
  },
  {
    term: "農地法",
    reading: "のうちほう",
    category: "property",
    short: "農地の権利移動や転用などを規制する法律。",
    detail:
      "農地のまま売買する場合と宅地などに転用する場合を分ける。転用に権利移動を伴うかも手続を左右する。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q21" },
    ],
  },
  {
    term: "宅地造成",
    reading: "たくちぞうせい",
    category: "property",
    short: "宅地にするためなどに行う土地の形質の変更。",
    detail:
      "切土や盛土によって地形を変える工事が例である。許可の要否を判断するときは規制区域と工事の内容を確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2023-october/gakka/q19" },
    ],
  },
  {
    term: "開発許可",
    reading: "かいはつきょか",
    category: "property",
    short: "都市計画法の開発行為に対する許可。",
    detail:
      "建築物の建築などを主な目的とする土地の区画形質の変更が対象になる。区域の種類や規模による例外を確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2016-october/gakka/q17" },
    ],
  },
  {
    term: "建蔽率",
    reading: "けんぺいりつ",
    category: "property",
    short: "敷地面積に対する建築面積の割合。",
    detail:
      "建築面積は原則として建物の水平投影面積で考える。各階の床面積を合計する容積率の計算と区別する。",
    examples: [
      { exam: "takken", href: "/q/takken/2017-october/gakka/q19" },
      { exam: "fp2", href: "/q/fp2/2024-september/gakka/q45" },
      { exam: "fp3", href: "/q/fp3/2025-may/kinzai-kojin/q10" },
    ],
  },
  {
    term: "専任媒介契約",
    reading: "せんにんばいかいけいやく",
    category: "property",
    short: "同じ取引の媒介を他の業者に重ねて依頼できない契約。",
    detail:
      "通常の専任媒介では依頼者自身が見つけた相手と直接取引できる。専属専任媒介ではこの直接取引も制限される。",
    examples: [
      { exam: "takken", href: "/q/takken/2021-december/gakka/q33" },
    ],
  },
  {
    term: "債務不履行",
    reading: "さいむふりこう",
    category: "property",
    short: "債務の内容に従った履行がされないこと。",
    detail:
      "履行遅滞や履行不能などが含まれる。損害賠償と契約解除では債務者の帰責事由の扱いが違う。",
    examples: [
      { exam: "takken", href: "/q/takken/2020-late/gakka/q4" },
    ],
  },
  {
    term: "容積率",
    reading: "ようせきりつ",
    category: "property",
    short: "敷地面積に対する建築物の延べ面積の割合。",
    detail:
      "算定時に床面積から除外される部分がある。指定容積率のほか前面道路の幅員による制限も確認する。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q18" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q46" },
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q10" },
    ],
  },
  {
    term: "報酬",
    reading: "ほうしゅう",
    category: "labor",
    short: "社会保険で労務の対償として受ける給与や手当など。",
    detail:
      "名称を問わず現物で支給されるものも含み得る。臨時に受けるものや賞与との区分を確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/kounen/q2" },
    ],
  },
  {
    term: "国民年金法",
    reading: "こくみんねんきんほう",
    category: "labor",
    short: "国民年金の被保険者や給付などを定める法律。",
    detail:
      "老齢・障害・死亡に関する基礎年金を定めている。被保険者の種別による保険料の負担方法の違いが問われる。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kokunen/q7" },
    ],
  },
  {
    term: "健康保険法",
    reading: "けんこうほけんほう",
    category: "labor",
    short: "被用者の健康保険制度を定める法律。",
    detail:
      "被保険者のほか被扶養者に関する給付も定める。本人の療養の給付と被扶養者に係る家族療養費を区別する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/ippan/q8" },
    ],
  },
  {
    term: "厚生年金保険法",
    reading: "こうせいねんきんほけんほう",
    category: "labor",
    short: "厚生年金保険の適用や給付などを定める法律。",
    detail:
      "適用事業所や被保険者資格の要件を定める。老齢・障害・遺族の各給付と基礎年金との関係を押さえる。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kounen/q7" },
    ],
  },
  {
    term: "適用事業所",
    reading: "てきようじぎょうしょ",
    category: "labor",
    short: "健康保険や厚生年金保険などの適用を受ける事業所。",
    detail:
      "強制適用と任意適用がある。事業所への適用と各従業員が被保険者になる要件は別に確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/koyou/q4" },
    ],
  },
  {
    term: "一時金",
    reading: "いちじきん",
    category: "labor",
    short: "まとめて一度に支給される金銭。",
    detail:
      "継続的に支給される年金と給付の形が異なる。制度によって年金との選択や併給の扱いが変わる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2024-may/gakka/q58" },
      { exam: "fp3", href: "/q/fp3/2026-published/gakka/q7" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kokunen/q3" },
    ],
  },
  {
    term: "障害基礎年金",
    reading: "しょうがいきそねんきん",
    category: "labor",
    short: "所定の障害状態に対して国民年金から支給される年金。",
    detail:
      "初診日と障害認定日には異なる役割がある。初診日時点の加入状況などに応じて納付要件を確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kokunen/q10" },
    ],
  },
  {
    term: "受給資格",
    reading: "じゅきゅうしかく",
    category: "labor",
    short: "制度上の給付を受けるために必要な資格。",
    detail:
      "雇用保険の基本手当では離職前の被保険者期間などが関係する。資格の有無と各日の失業の認定を区別する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/koyou/q3" },
    ],
  },
  {
    term: "雇用保険法",
    reading: "こようほけんほう",
    category: "labor",
    short: "雇用保険の適用や給付などを定める法律。",
    detail:
      "失業時の給付のほか教育訓練や育児休業などに関する給付も扱う。給付の目的と支給対象を対応させる。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/koyou/q9" },
    ],
  },
  {
    term: "労働保険",
    reading: "ろうどうほけん",
    category: "labor",
    short: "労災保険と雇用保険の総称。",
    detail:
      "保険料の徴収は原則として一体で行う。保険給付は各制度の目的に応じて別々に行う。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/rousai/q10" },
    ],
  },
  {
    term: "障害厚生年金",
    reading: "しょうがいこうせいねんきん",
    category: "labor",
    short: "厚生年金保険から障害を事由に支給される年金。",
    detail:
      "原則として原因となった傷病の初診日が被保険者期間中にあることを要する。障害基礎年金とは対象となる障害等級の範囲が異なる。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/kounen/q3" },
    ],
  },
  {
    term: "標準報酬月額",
    reading: "ひょうじゅんほうしゅうげつがく",
    category: "labor",
    short: "毎月の報酬を所定の等級に当てはめた額。",
    detail:
      "健康保険や厚生年金保険の保険料計算などに使う。定時決定と固定的賃金の変動などによる随時改定を区別する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-may/kinzai-sonpo/q3" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kounen/q9" },
    ],
  },
  {
    term: "被扶養者",
    reading: "ひふようしゃ",
    category: "labor",
    short: "健康保険で被保険者に主として生計を維持される一定の親族など。",
    detail:
      "続柄によって同居が要件になる場合がある。税法上の扶養親族とは認定要件が異なる。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/kokunen/q2" },
    ],
  },
  {
    term: "遺族基礎年金",
    reading: "いぞくきそねんきん",
    category: "labor",
    short: "国民年金から一定の遺族に支給される年金。",
    detail:
      "対象は要件を満たす子のある配偶者または子である。死亡した人との生計維持関係も確認する。",
    examples: [
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q1" },
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/kokunen/q7" },
    ],
  },
  {
    term: "遺族厚生年金",
    reading: "いぞくこうせいねんきん",
    category: "labor",
    short: "厚生年金保険から一定の遺族に支給される年金。",
    detail:
      "配偶者や子のほか父母なども対象になり得る。続柄ごとの要件と受給順位を確認する。",
    examples: [
      { exam: "fp3", href: "/q/fp3/2026-may/kinzai-kojin/q2" },
      { exam: "sharoushi", href: "/q/sharoushi/2024-annual/kounen/q5" },
    ],
  },
  {
    term: "基本手当",
    reading: "きほんてあて",
    category: "labor",
    short: "雇用保険で失業中の求職者の生活を支える給付。",
    detail:
      "働く意思と能力があり求職していることが前提になる。支給を受けられる期間と所定給付日数は異なる概念である。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/koyou/q4" },
    ],
  },
  {
    term: "労働組合",
    reading: "ろうどうくみあい",
    category: "labor",
    short: "労働者が主体となり労働条件の維持改善などを図る自主的な団体。",
    detail:
      "使用者と団体交渉を行う。労働組合と事業場の過半数代表者では役割が異なる。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q7" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q10" },
    ],
  },
  {
    term: "賞与",
    reading: "しょうよ",
    category: "labor",
    short: "社会保険で一定の間隔を超えて支払われる労務の対償。",
    detail:
      "賞与という名称だけで区分は決まらない。支払頻度などによっては月々の報酬に含めて扱う。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/kounen/q10" },
    ],
  },
  {
    term: "就業規則",
    reading: "しゅうぎょうきそく",
    category: "labor",
    short: "使用者が定める職場の労働条件や服務規律の規則。",
    detail:
      "始業・終業時刻や賃金などに関する事項を定める。作成や変更の際の意見聴取と労働者への周知を区別する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q7" },
    ],
  },
  {
    term: "傷病手当金",
    reading: "しょうびょうてあてきん",
    category: "labor",
    short: "健康保険で療養のため働けない被保険者の生活を支える給付。",
    detail:
      "業務外の病気やけがが対象になる。休業中に報酬を受ける場合は支給額の調整を確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kenpo/q9" },
    ],
  },
  {
    term: "育児休業",
    reading: "いくじきゅうぎょう",
    category: "labor",
    short: "労働者が子を養育するために取得する休業。",
    detail:
      "子の年齢や雇用契約の状況などで対象を判断する。休業を取得する要件と雇用保険の給付要件は別に確認する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/koyou/q7" },
    ],
  },
  {
    term: "休憩",
    reading: "きゅうけい",
    category: "labor",
    short: "労働時間の途中で労働から離れることが保障された時間。",
    detail:
      "原則として労働者が自由に利用できる。電話番などで即時の対応を求められる時間は労働時間に当たり得る。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2023-annual/gakka/q2" },
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q26" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q9" },
    ],
  },
  {
    term: "解雇",
    reading: "かいこ",
    category: "labor",
    short: "使用者が一方的に労働契約を終了させること。",
    detail:
      "労働者からの退職や双方の合意による終了と区別する。解雇予告の手続を守っても解雇自体が有効とは限らない。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q2" },
    ],
  },
  {
    term: "年次有給休暇",
    reading: "ねんじゆうきゅうきゅうか",
    category: "labor",
    short: "一定の要件を満たす労働者が賃金を受けながら取得できる休暇。",
    detail:
      "継続勤務期間や出勤率が付与に関係する。労働者の時季指定と使用者の時季変更の要件を区別する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2024-annual/gakka/q6" },
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q26" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q9" },
    ],
  },
  {
    term: "粉じん",
    reading: "ふんじん",
    category: "health",
    short: "空気中に浮遊する微細な固体粒子。",
    detail:
      "吸入した粒子の大きさによって呼吸器内の沈着部位が変わる。発散を抑える湿潤化や局所排気が対策になる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q13" },
    ],
  },
  {
    term: "総括安全衛生管理者",
    reading: "そうかつあんぜんえいせいかんりしゃ",
    category: "health",
    short: "事業場の安全衛生業務を統括管理する人。",
    detail:
      "安全管理者や衛生管理者などを指揮する。事業場で事業の実施を統括管理する者を充てる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q23" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q4" },
    ],
  },
  {
    term: "湿度",
    reading: "しつど",
    category: "health",
    short: "空気中の水蒸気の量に関する指標。",
    detail:
      "相対湿度は水蒸気圧の飽和水蒸気圧に対する割合である。湿度が高いと汗が蒸発しにくくなる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q28" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q14" },
    ],
  },
  {
    term: "気温",
    reading: "きおん",
    category: "health",
    short: "大気の温度。",
    detail:
      "作業場所での暑さを左右する要素の一つである。同じ気温でも湿度や気流、放射熱で身体への負担が変わる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q28" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q14" },
    ],
  },
  {
    term: "心臓",
    reading: "しんぞう",
    category: "health",
    short: "血液を全身と肺に送り出す筋肉性の臓器。",
    detail:
      "右心室は肺へ、左心室は全身へ血液を送り出す。毎分の心拍出量は一回拍出量と毎分の心拍数の積で求める。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q36" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q22" },
    ],
  },
  {
    term: "労働衛生",
    reading: "ろうどうえいせい",
    category: "health",
    short: "働く人の健康障害を防ぎ健康を保持増進する活動。",
    detail:
      "作業環境管理、作業管理、健康管理が三管理に当たる。換気設備の改善は作業環境管理に分類する。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q22" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q3" },
    ],
  },
  {
    term: "体温",
    reading: "たいおん",
    category: "health",
    short: "身体の温度。",
    detail:
      "体内の熱産生と放熱のバランスで調節される。暑いときは皮膚血管の拡張や発汗で放熱を促す。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q43" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q29" },
    ],
  },
  {
    term: "ホルモン",
    reading: "ほるもん",
    category: "health",
    short: "内分泌細胞などから分泌され標的細胞の働きを調節する物質。",
    detail:
      "対応する受容体を持つ細胞に作用する。膵臓から分泌されるインスリンは血糖値を下げる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q37" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q23" },
    ],
  },
  {
    term: "ストレス",
    reading: "すとれす",
    category: "health",
    short: "外部からの刺激などに対して生じる心身の反応。",
    detail:
      "反応を引き起こす要因をストレッサーという。職場では仕事の負担や周囲の支援の状況も確認する。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q44" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q30" },
    ],
  },
  {
    term: "酸素欠乏",
    reading: "さんそけつぼう",
    category: "health",
    short: "空気中の酸素濃度が低下した状態。",
    detail:
      "密閉空間では酸化や微生物の活動で酸素が消費されることがある。酸素を供給できない防じんマスクでは酸素欠乏を防げない。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q7" },
    ],
  },
  {
    term: "細菌",
    reading: "さいきん",
    category: "health",
    short: "核膜で囲まれた核を持たない単細胞の微生物。",
    detail:
      "適した環境で分裂して増殖する。増殖に宿主の細胞を必要とするウイルスと区別する。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2025-published/gakka/q30" },
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q16" },
    ],
  },
  {
    term: "腎臓",
    reading: "じんぞう",
    category: "health",
    short: "血液から尿を作り体液の状態を調節する臓器。",
    detail:
      "糸球体で血液中の水分や小さな分子をろ過する。尿細管では水分やブドウ糖などを再吸収する。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2024-published/gakka/q39" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q25" },
    ],
  },
  {
    term: "健康管理",
    reading: "けんこうかんり",
    category: "health",
    short: "労働者の健康状態を把握して適切な措置を取る活動。",
    detail:
      "健康診断やその結果に基づく保健指導が含まれる。作業方法を改善する作業管理と区別する。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2024-october/gakka/q8" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q2" },
    ],
  },
  {
    term: "面接指導",
    reading: "めんせつしどう",
    category: "health",
    short: "医師が面接などで心身の状況を把握し必要な指導を行うこと。",
    detail:
      "長時間労働者や高ストレス者などを対象とする制度がある。対象によって申出の要否などの条件が異なる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q24" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q5" },
    ],
  },
  {
    term: "消化酵素",
    reading: "しょうかこうそ",
    category: "health",
    short: "食物の成分を吸収しやすい形に分解する酵素。",
    detail:
      "アミラーゼはでんぷん、リパーゼは脂肪に作用する。分泌される場所と作用する栄養素を対応させる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2023-october/gakka/q38" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q22" },
    ],
  },
  {
    term: "免疫",
    reading: "めんえき",
    category: "health",
    short: "病原体などを認識して排除する生体の防御機構。",
    detail:
      "自然免疫と獲得免疫がある。獲得免疫では特定の抗原に対する記憶が形成される。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q43" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q29" },
    ],
  },
  {
    term: "血糖",
    reading: "けっとう",
    category: "health",
    short: "血液中のブドウ糖。",
    detail:
      "インスリンは血糖値を下げる方向に働く。グルカゴンは肝臓でグリコーゲンの分解を促して血糖値を上げる。",
    examples: [
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q29" },
    ],
  },
  {
    term: "白血球",
    reading: "はっけっきゅう",
    category: "health",
    short: "体を病原体などから守る血球。",
    detail:
      "好中球は細菌などを取り込んで処理する。リンパ球には抗体産生に関わる種類がある。",
    examples: [
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q26" },
    ],
  },
  {
    term: "食中毒",
    reading: "しょくちゅうどく",
    category: "health",
    short: "飲食物を介して起こる健康障害。",
    detail:
      "原因には細菌やウイルスのほか自然毒などもある。食品中で作られた毒素には加熱しても失活しにくいものがある。",
    examples: [
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q16" },
    ],
  },
  {
    term: "小腸",
    reading: "しょうちょう",
    category: "health",
    short: "胃と大腸の間で消化と栄養素の吸収を担う器官。",
    detail:
      "粘膜の絨毛が吸収面積を広げる。ブドウ糖とアミノ酸は主に毛細血管に取り込まれる。",
    examples: [
      { exam: "eisei2", href: "/q/eisei2/2025-published/gakka/q24" },
    ],
  },
  {
    term: "疲労",
    reading: "ひろう",
    category: "health",
    short: "活動の継続などによって心身の機能が低下した状態。",
    detail:
      "自覚的な疲労感と作業成績の変化は必ずしも一致しない。負担を評価するときは休養による回復も考慮する。",
    examples: [
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q30" },
    ],
  },
  {
    term: "ウイルス",
    reading: "ういるす",
    category: "health",
    short: "宿主の細胞を利用して増殖する感染性の粒子。",
    detail:
      "遺伝情報を持つ核酸がタンパク質の殻に包まれている。細菌のように自ら分裂して増えることはできない。",
    examples: [
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q12" },
    ],
  },
  {
    term: "電位",
    reading: "でんい",
    category: "electric",
    short: "基準点に対する単位電荷当たりの電気的位置エネルギー。",
    detail:
      "二点の電位の差が電圧になる。基準点を変えても同じ二点間の電位差は変わらない。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/riron/q1" },
    ],
  },
  {
    term: "起電力",
    reading: "きでんりょく",
    category: "electric",
    short: "電源などが単位電荷に与えるエネルギー。",
    detail:
      "単位はボルトである。内部抵抗がある電源では放電中の端子電圧が起電力を下回る。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/riron/q6" },
    ],
  },
  {
    term: "回転速度",
    reading: "かいてんそくど",
    category: "electric",
    short: "単位時間に回転する回数。",
    detail:
      "毎分の回転数を毎秒の回転数に直すには60で割る。さらに2πを掛けると毎秒の角速度がラジアン単位で得られる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/denryoku/q15b" },
    ],
  },
  {
    term: "送電線",
    reading: "そうでんせん",
    category: "electric",
    short: "発電所や変電所などの間で電力を送る電線。",
    detail:
      "同じ電力と力率なら電圧を高くするほど電流は小さくなる。これにより電線の抵抗による電力損失を減らせる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2020-annual/denryoku/q11" },
    ],
  },
  {
    term: "地絡",
    reading: "ちらく",
    category: "electric",
    short: "電路の一部が意図せず大地と電気的につながること。",
    detail:
      "絶縁の劣化などで起こる。地絡電流の大きさには中性点の接地方式が関係する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/houki/q10" },
    ],
  },
  {
    term: "配電線",
    reading: "はいでんせん",
    category: "electric",
    short: "配電用変電所などから需要家側に電力を分配する電線。",
    detail:
      "途中で負荷が分岐すると区間ごとに流れる電流が変わる。末端の電圧を求めるには区間ごとの電圧降下を考える。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2017-primary/denryoku/q13" },
    ],
  },
  {
    term: "遮断器",
    reading: "しゃだんき",
    category: "electric",
    short: "通常の負荷電流に加えて短絡電流なども遮断できる開閉機器。",
    detail:
      "設置点で想定される故障電流に見合う遮断能力が必要になる。原則として無負荷で操作する断路器とは役割が異なる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2020-annual/denryoku/q7" },
    ],
  },
  {
    term: "相電圧",
    reading: "そうでんあつ",
    category: "electric",
    short: "多相回路で各相の巻線や負荷にかかる電圧。",
    detail:
      "星形結線では各線と中性点との間の電圧になる。三角結線では各相が線間に直接つながる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q15a" },
    ],
  },
  {
    term: "インダクタンス",
    reading: "いんだくたんす",
    category: "electric",
    short: "電流の変化と誘導起電力の関係を示す量。",
    detail:
      "単位はヘンリーである。一定の自己インダクタンスを持つコイルでは電流の変化率が大きいほど誘導起電力の絶対値が大きい。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/riron/q13" },
    ],
  },
  {
    term: "取扱所",
    reading: "とりあつかいじょ",
    category: "fire",
    short: "指定数量以上の危険物を製造以外の目的で取り扱う施設。",
    detail:
      "給油取扱所や販売取扱所などがある。危険物をどのように扱うかで区分する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q15" },
    ],
  },
  {
    term: "化合物",
    reading: "かごうぶつ",
    category: "fire",
    short: "異なる元素が化学結合してできた純物質。",
    detail:
      "水は水素と酸素からなる化合物である。複数の物質が混ざった混合物とは区別する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2025-published/gakka/q24" },
    ],
  },
  {
    term: "移動タンク貯蔵所",
    reading: "いどうたんくちょぞうしょ",
    category: "fire",
    short: "車両に固定したタンクで危険物を貯蔵する施設。",
    detail:
      "タンクローリーが代表例である。容器を車両に積載する運搬と固定タンクによる移送は区別される。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q12" },
    ],
  },
  {
    term: "混合物",
    reading: "こんごうぶつ",
    category: "fire",
    short: "複数の純物質が混ざったもの。",
    detail:
      "成分の割合は一定とは限らない。ガソリンは複数の炭化水素などを含む混合物である。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2025-published/gakka/q24" },
    ],
  },
  {
    term: "単体",
    reading: "たんたい",
    category: "fire",
    short: "一種類の元素だけで構成される純物質。",
    detail:
      "酸素とオゾンはどちらも酸素元素の単体である。同じ元素からできた異なる単体を同素体という。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2025-published/gakka/q24" },
    ],
  },
  {
    term: "元素",
    reading: "げんそ",
    category: "fire",
    short: "原子番号によって区別される原子の種類。",
    detail:
      "水を構成する元素は水素と酸素である。物質の成分としての元素と純物質としての単体を区別する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q23" },
    ],
  },
  {
    term: "重油",
    reading: "じゅうゆ",
    category: "fire",
    short: "石油の精製で得られる粘りのある燃料油。",
    detail:
      "消防法上は第三石油類の代表例である。一般に軽油より引火点が高い。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q30" },
    ],
  },
  {
    term: "泡消火剤",
    reading: "あわしょうかざい",
    category: "fire",
    short: "泡で燃焼面を覆うための消火剤。",
    detail:
      "空気との接触や蒸気の発生を抑える。水溶性の液体には泡が壊れにくい耐アルコール泡が用いられる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q30" },
    ],
  },
  {
    term: "屋外貯蔵所",
    reading: "おくがいちょぞうしょ",
    category: "fire",
    short: "屋外の場所で一定の危険物を貯蔵する施設。",
    detail:
      "貯蔵できる危険物の種類には制限がある。屋外の固定タンクに貯蔵する施設とは区分が異なる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q2" },
    ],
  },
  {
    term: "屋外タンク貯蔵所",
    reading: "おくがいたんくちょぞうしょ",
    category: "fire",
    short: "屋外の固定タンクで危険物を貯蔵する施設。",
    detail:
      "タンクの設置場所と固定の有無が区分の手掛かりになる。車両に固定したタンクは移動タンク貯蔵所に当たる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q13" },
    ],
  },
  {
    term: "可燃物",
    reading: "かねんぶつ",
    category: "fire",
    short: "燃焼する性質を持つ物質。",
    detail:
      "燃焼の三要素の一つである。可燃物の供給を断つ消火方法を除去消火という。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q17" },
    ],
  },
  {
    term: "危険物取扱者",
    reading: "きけんぶつとりあつかいしゃ",
    category: "fire",
    short: "危険物取扱者免状の交付を受けた人。",
    detail:
      "免状の種類によって扱える危険物の範囲が異なる。自らの取扱いと無資格者の取扱いへの立会いを区別する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q12" },
    ],
  },
  {
    term: "危険物保安監督者",
    reading: "きけんぶつほあんかんとくしゃ",
    category: "fire",
    short: "危険物の取扱作業の保安を監督する人。",
    detail:
      "一定の製造所等で選任が必要になる。免状の種類と実務経験の要件を確認する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q11" },
    ],
  },
  {
    term: "アルコール類",
    reading: "あるこーるるい",
    category: "fire",
    short: "消防法上、一定の飽和一価アルコールなどを対象とする第4類の品名。",
    detail:
      "メタノールやエタノールが代表例である。水溶液では濃度などにより該当性が変わる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q2" },
    ],
  },
  {
    term: "消火設備",
    reading: "しょうかせつび",
    category: "fire",
    short: "火災を消すために設ける機器や設備。",
    detail:
      "消火器や屋内消火栓設備などがある。対象となる危険物に適応する種類かを確認する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q5" },
    ],
  },
  {
    term: "製造所等",
    reading: "せいぞうしょとう",
    category: "fire",
    short: "消防法で製造所・貯蔵所・取扱所をまとめて指す語。",
    detail:
      "危険物を製造する場所のほか貯蔵や取扱いを行う施設も含む。法令の設問では対象が製造所だけか三種類全体かを見分ける。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q8" },
    ],
  },
  {
    term: "市町村長等",
    reading: "しちょうそんちょうとう",
    category: "fire",
    short: "消防法で危険物施設の許可などを担う行政庁をまとめた呼称。",
    detail:
      "市町村長のほか都道府県知事や総務大臣が含まれる。施設の種類や設置地域などにより権限を持つ行政庁が異なる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q8" },
    ],
  },
  {
    term: "気体",
    reading: "きたい",
    category: "fire",
    short: "一定の形や体積を持たず容器内に広がる物質の状態。",
    detail:
      "圧力や温度によって体積が変化する。液体から気体に変化することを気化という。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q19" },
    ],
  },
  {
    term: "固体",
    reading: "こたい",
    category: "fire",
    short: "一定の形と体積を保つ物質の状態。",
    detail:
      "固体が液体に変わることを融解という。液体を経ずに直接気体になる変化は昇華という。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q25" },
    ],
  },
  {
    term: "硫黄",
    reading: "いおう",
    category: "fire",
    short: "黄色の固体として知られる非金属元素の単体。",
    detail:
      "消防法では可燃性固体に分類される。化学の設問では一種類の元素だけからなる単体の例になる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q23" },
    ],
  },
  {
    term: "免状",
    reading: "めんじょう",
    category: "fire",
    short: "危険物取扱者の資格を証明する公的な書面。",
    detail:
      "都道府県知事が交付する。記載事項の変更に伴う書換えと紛失時などの再交付では申請先の条件が異なる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q10" },
    ],
  },
  {
    term: "口火",
    reading: "くちび",
    category: "fire",
    short: "引火のきっかけとなる外部の火源など。",
    detail:
      "引火点の測定では試験炎などがこの役割を担う。口火を要しない発火との違いを押さえる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q18" },
    ],
  },
  {
    term: "空気",
    reading: "くうき",
    category: "fire",
    short: "窒素や酸素などを主成分とする気体の混合物。",
    detail:
      "燃焼に必要な酸素の供給源になる。蒸気の滞留する場所を考える際は空気との密度の違いに注目する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q16" },
    ],
  },
  {
    term: "分解",
    reading: "ぶんかい",
    category: "fire",
    short: "一つの物質が複数の別の物質に変化する反応。",
    detail:
      "熱によって起こるものを熱分解という。物質の種類が変わらない蒸発や融解と区別する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q20" },
    ],
  },
  {
    term: "引火",
    reading: "いんか",
    category: "fire",
    short: "可燃性の蒸気などに外部の火源で火がつく現象。",
    detail:
      "液体では表面から発生した蒸気の濃度が関係する。引火しても燃焼が継続するとは限らない。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q1" },
    ],
  },
  {
    term: "水素",
    reading: "すいそ",
    category: "fire",
    short: "最も原子番号の小さい元素。",
    detail:
      "単体の水素は空気より軽い気体である。酸素と反応して水を生じる際に熱を放出する。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q22" },
    ],
  },
  {
    term: "ハロゲン化物消火剤",
    reading: "はろげんかぶつしょうかざい",
    category: "fire",
    short: "ハロゲンを含む化合物を使った消火剤。",
    detail:
      "種類によって燃焼の連鎖反応を抑える作用などがある。二酸化炭素による窒息作用との違いが問われる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q30" },
    ],
  },
  {
    term: "アセトン",
    reading: "あせとん",
    category: "fire",
    short: "ケトン類に属する水とよく混ざる液体。",
    detail:
      "消防法上は第一石油類の水溶性液体に当たる。同じ第一石油類でもガソリンとは水への溶け方が異なる。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q35" },
    ],
  },
  {
    term: "トルエン",
    reading: "とるえん",
    category: "fire",
    short: "ベンゼン環にメチル基が一つ結合した芳香族炭化水素。",
    detail:
      "水に溶けにくく水より軽い液体である。第一石油類の非水溶性液体に分類される。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q30" },
    ],
  },
];
