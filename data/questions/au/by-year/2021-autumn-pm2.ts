import type { Question } from "@/lib/questions/types";

export const AU_QUESTIONS_2021_AUTUMN_PM2: Question[] = [
  {
    "id": "au-2021a-pm2-q1",
    "exam": "au",
    "year": 2021,
    "season": "autumn",
    "session": "pm2",
    "qNumber": 1,
    "type": "essay",
    "category": "午後論述",
    "topicTags": [
      "RPA",
      "システム監査",
      "コントロール"
    ],
    "difficulty": 4,
    "question": "問1　RPAツールを利用した業務処理の自動化に関する監査について\n\n設問ア：800字以内。設問イ・ウ：各700字以上1,400字以内。",
    "answer": "独自答案構成例\n\nロボットの開発から変更・運用までの段階ごとにリスクを分ける。必要なコントロールを挙げた後、それが実際に機能していることを、承認記録、テスト証跡、運用記録などの監査証拠で確かめる手続へ落とし込む。",
    "modelAnswer": "独自答案構成例\n\nロボットの開発から変更・運用までの段階ごとにリスクを分ける。必要なコントロールを挙げた後、それが実際に機能していることを、承認記録、テスト証跡、運用記録などの監査証拠で確かめる手続へ落とし込む。",
    "scoringCriteria": "### 文字数\n\n設問ア：800字以内。設問イ・ウ：各700字以上1,400字以内。\n\n### IPA公式出題趣旨\n\n働き方改革の推進，テレワークの拡大などに伴い，RPA を利用した業務処理の自動化の事例が増えてきてい\n る。RPA には，ドラッグアンドドロップなどの比較的簡単な操作でソフトウェアロボット（以下，ロボットと\nいう）を開発できるという特徴があるので，ユーザ部門でも容易に導入することができる。\n 一方で，ユーザ部門は，情報システムの開発，運用及び保守には必ずしも精通しているわけではない。したが\nって，ユーザ部門だけでロボットを開発し，運用及び保守するには，さまざまなリスクが生じる。\n 本問では，システム監査人として，RPA を利用した業務処理の自動化において，ロボットの開発，運用及び\n保守に関わるリスクを低減するためのコントロールが適切に機能しているかどうかを確かめるための知識・能\n力などを問う。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb9/au-2021a-pm2/question-page-03.webp"
    ],
    "imageAltTexts": [
      "システム監査技術者 2021年秋期 午後II 問1 本文・図表・設問（公式問題PDF 3ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb9/au-2021a-pm2/answer-page-01.webp"
    ],
    "answerImageAltTexts": [
      "IPA公式出題趣旨 問1（公式PDF 1ページ）"
    ],
    "explanation": "**設問ア**　問題冊子3ページでは、自動化の対象と効果に加え、ロボットを誰が開発・運用・保守するかを求めています。例えばユーザー部門が受注照合を自動化する事例なら、手作業が何件減るか、実行結果や例外に誰が対応するかを示します。\n\n**設問イ**　本文は、例外の多い業務を選んだりテストパターンが不足したりするリスクを挙げています。開発前には業務責任者が適用範囲を承認し、例外データもテストします。運用・保守では、入力画面の変更で処理が止まる場合に備え、変更通知と再テストの担当を決めます。\n\n**設問ウ**　設問イのコントロールに一つずつ監査手続を対応させます。例えば画面変更日の前後をサンプルに取り、変更通知、改修の承認と回帰テストの記録、実行ログを照合すると、定めた手続が実際の変更時に機能したかを確かめられます。\n\n[公式問題](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_au_pm2_qs.pdf) / [公式出題趣旨](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_au_pm2_ans.pdf)",
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_au_pm2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_au_pm2_ans.pdf",
    "sourceAttribution": "出典：IPA（独立行政法人情報処理推進機構）2021年秋期 システム監査技術者 午後II",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "au-2021a-pm2-q2",
    "exam": "au",
    "year": 2021,
    "season": "autumn",
    "session": "pm2",
    "qNumber": 2,
    "type": "essay",
    "category": "午後論述",
    "topicTags": [
      "監査計画",
      "監査証拠",
      "独立性"
    ],
    "difficulty": 4,
    "question": "問2　他の監査や評価として実施された手続とその結果を利用したシステム監査の計画について\n\n設問ア：800字以内。設問イ・ウ：各700字以上1,400字以内。",
    "answer": "独自答案構成例\n\n他の監査結果は、そのまま結論へ流用せず、自分の監査目的と対象範囲に合うかを先に確認する。実施者の能力・独立性、手続の適切性、指摘後の対応を評価し、利用できない範囲は追加手続と計画変更で補う。",
    "modelAnswer": "独自答案構成例\n\n他の監査結果は、そのまま結論へ流用せず、自分の監査目的と対象範囲に合うかを先に確認する。実施者の能力・独立性、手続の適切性、指摘後の対応を評価し、利用できない範囲は追加手続と計画変更で補う。",
    "scoringCriteria": "### 文字数\n\n設問ア：800字以内。設問イ・ウ：各700字以上1,400字以内。\n\n### IPA公式出題趣旨\n\n企業のIT 利活用は，企業のビジネスプロセス，コンプライアンス，他社や個人に提供するサービス品質など，\n多様な影響を与える。したがって，システム監査に限定されず，IT に係る様々な監査，評価などが実施されて\nいることが多い。そこでシステム監査の計画・実施においては，システム監査の効率向上や監査対象部門の負\n担軽減のために，システム監査人は他の監査や評価によって実施された手続とその結果を理解し，システム監\n査で利用可能であるかどうか検討することが望まれる。\n 本問では，システム監査人として，他の監査や評価によって実施された手続とその結果についてシステム監\n査において利用可能であるかどうかについて適切に検討できる知識・能力などを問う。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb9/au-2021a-pm2/question-page-04.webp"
    ],
    "imageAltTexts": [
      "システム監査技術者 2021年秋期 午後II 問2 本文・図表・設問（公式問題PDF 4ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb9/au-2021a-pm2/answer-page-01.webp"
    ],
    "answerImageAltTexts": [
      "IPA公式出題趣旨 問2（公式PDF 1ページ）"
    ],
    "explanation": "**設問ア**　監査の目的と対象を先に示し、利用を検討した別の監査が誰によって、何を対象に実施されたかを説明します。例えば販売システムの権限管理を評価する監査で、既に内部統制評価が同じシステムのID発行と棚卸しを確認していた事例です。\n\n**設問イ**　本文では他の監査結果を使える範囲の特定が求められています。例えばID棚卸しについて、対象期間とシステムが一致し、手続で部門責任者による確認まで検証していたなら、その結果は自分の監査目的にも関係します。違う統制まで一括して利用できるとはいえません。\n\n**設問ウ**　実施者の能力と監査対象からの独立性、調書にある手続と証拠、指摘事項の是正状況を確認します。対象期間の途中で権限申請フローが変わり、従来の評価が新しいフローを扱っていなければ、変更後の申請を追加でサンプリングし、監査範囲と日程を見直します。\n\n[公式問題](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_au_pm2_qs.pdf) / [公式出題趣旨](https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_au_pm2_ans.pdf)",
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_au_pm2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000apad-att/2021r03a_au_pm2_ans.pdf",
    "sourceAttribution": "出典：IPA（独立行政法人情報処理推進機構）2021年秋期 システム監査技術者 午後II",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  }
];
