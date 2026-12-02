import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "コンテンツ利用方針",
  description:
    "過去問AIに掲載する問題・正答の出典と独自解説の扱い、リンク・引用・転載についてのお願い。",
  alternates: { canonical: "/license" },
};

export default function LicensePage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-12 pt-6 sm:px-6">
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" />
          戻る
        </Link>
      </Button>

      <Badge variant="success" className="mb-3">教育貢献プロジェクト</Badge>
      <h1 className="mb-2 text-2xl font-bold">コンテンツ利用方針</h1>
      <p className="mb-8 text-sm text-zinc-600 dark:text-zinc-400">
        問題・正答は各試験実施団体の公表資料を出典とし、解説は過去問AIが独自に作成しています。
      </p>

      <section className="mb-8 space-y-6 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <div>
          <h2 className="mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">IPA 過去問データについて</h2>
          <p className="mb-2">
            情報処理技術者試験の過去問・解答例は、独立行政法人情報処理推進機構（IPA）が公開する公式資料が出典です。
            各問題に原典 PDF へのリンクを掲載しています。
          </p>
          <p className="mt-2">
            IPA 公式サイト：{" "}
            <a
              href="https://www.ipa.go.jp/shiken/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              ipa.go.jp/shiken
            </a>
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">安全衛生の試験問題について</h2>
          <p>公益財団法人安全衛生技術試験協会が公表する問題を収録しています。各演習ページに出典PDFと対象年月を表示しています。</p>
        </div>

        <div>
          <h2 className="mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">FP技能検定・電気系資格の過去問データ</h2>
          <p>
            FP技能検定は日本FP協会・金融財政事情研究会、電気主任技術者・電気工事士は電気技術者試験センターが公表した問題が出典です。
            各問題に公式問題PDF・正答PDFへのリンクを掲載しています。
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">試験実施団体の利用条件</h2>
          <ul className="list-inside list-disc space-y-2">
            <li><a href="https://www.ipa.go.jp/shiken/faq.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">IPA：過去問題の使用方法に関するFAQ</a></li>
            <li><a href="https://www.jafp.or.jp/exam/mohan/files/exam_riyou.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">日本FP協会：公表試験問題の利用案内（PDF）</a></li>
            <li><a href="https://www.shiken.or.jp/shiken/faq/faq08/000082.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">電気技術者試験センター：問題の利用に関するFAQ</a></li>
            <li><a href="https://www.mhlw.go.jp/chosakuken/" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">厚生労働省：コンテンツ利用条件</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">管理業務主任者試験の出典・利用条件</h2>
          <p className="mb-2">
            一般社団法人マンション管理業協会が公表した問題・正解が出典です。
          </p>
          <ul className="list-inside list-disc space-y-2">
            <li>
              <a href="https://www.kanrikyo.or.jp/kanri/mondaiseikai/index.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">
                公式の試験問題・正解
              </a>
            </li>
            <li>
              <a href="https://www.kanrikyo.or.jp/kanri/pdf/kakomonshiyou.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">
                公式の過去問題使用条件（PDF）
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">AI 生成解説・オリジナルコンテンツ</h2>
          <p className="mb-2">
            解説・AI コパイロットの応答は本サービスの独自コンテンツです。
            学習・研究・引用での個人利用は歓迎します。
          </p>
          <p>
            商用転載・大規模複製・他サービスへの組み込みについては
            <Link href="/contact" className="mx-1 underline hover:text-zinc-900 dark:hover:text-zinc-50">お問い合わせ</Link>
            ください。
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">教育機関・法人での利用</h2>
          <p>
            学校・予備校・企業研修での閲覧・演習にご利用いただけます。問題・図版を外部教材へ転載する場合は、各試験実施団体の条件に従ってください。大規模利用・連携はお問い合わせください。
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">リンク・引用</h2>
          <p>
            本サービスへのリンクは自由です。記事・ブログ・SNS 等での紹介を歓迎します。
            問題を引用する際は、各問題に表示した出典を併記してください。
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">誤りのご報告</h2>
          <p>
            解説や掲載内容の誤りは<Link href="/contact?type=error" className="mx-1 underline hover:text-zinc-900 dark:hover:text-zinc-50">お問い合わせ</Link>から問題番号を添えてお知らせください。
            利用条件の詳細は<Link href="/terms" className="mx-1 underline hover:text-zinc-900 dark:hover:text-zinc-50">利用規約</Link>にあります。
          </p>
        </div>
      </section>

      <div className="space-y-1 border-t border-border pt-4 text-xs text-zinc-500 dark:text-zinc-400">
        <p>出典: IPA 情報処理技術者試験（<a href="https://www.ipa.go.jp/shiken/" target="_blank" rel="noopener noreferrer" className="underline">ipa.go.jp</a>）</p>
        <p>本サービスは各試験実施機関とは無関係の学習支援サービスです。</p>
      </div>
    </main>
  );
}
