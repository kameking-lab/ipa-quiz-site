import { FREE_PRACTICE_DESCRIPTION } from "@/lib/billing/practice-copy";
import Link from "@/components/navigation/IntentLink";
import { AI_ACCESS_DESCRIPTION, AI_COUNTING_DESCRIPTION, aiAccessClaimsEnabled } from "@/lib/ai/quota-copy";
import { PRICE_PAGE_LINK } from "@/lib/billing/price-page-link";
import { MONTHLY_PUBLIC_OFFER, monthlySellerDisclosure } from "@/lib/billing/subscription/public-offer";
import { SellerDisclosureLine } from "@/components/billing/SellerDisclosureLine";
import { examFullMonthEnabled } from "@/lib/billing/subscription/config";
import { fullMonthExamPaymentTerms } from "@/lib/billing/exam-end";

export const revalidate = 0;

export default function BillingTermsPage() {
  const { priceYen: price, trialDays } = MONTHLY_PUBLIC_OFFER;
  const seller = monthlySellerDisclosure();
  const fullMonth = examFullMonthEnabled();
  return <>
    <h1 className="text-balance text-2xl font-bold leading-snug tracking-tight sm:text-3xl">月額プランの条件・特定商取引法に基づく表示</h1>
    <dl className="divide-y divide-border rounded-2xl border border-border bg-card px-5 text-sm leading-7 [&>div]:py-4 [&_dt]:mb-1 [&_dt]:font-semibold [&_dd]:text-muted-foreground">
      <div><dt>販売価格</dt><dd>月額{price.toLocaleString("ja-JP")}円（税込）。毎月更新を選んだ場合とApp Storeで購入した場合は、解約まで毎月自動更新します。</dd></div>
      <div><dt>試験日で自動終了（ウェブ）</dt><dd>{fullMonth
        ? <>{fullMonthExamPaymentTerms(price)}最後に払った1か月の終わりまで利用できます。最終月も日割り・日割返金はありません。受験日を選ぶと、申込画面と決済画面に支払総額と終了予定日を表示します。決済時刻によって変わる場合は範囲で表示し、決済時に確定します。</>
        : <>受験日の翌日0時（日本時間）に自動終了します。終了前の最終更新分は日割りになり、50円未満の場合は請求しません。</>}
        <p>申込済みの契約には、申込時の料金と終了条件が適用されます。</p></dd></div>
      {trialDays > 0 && <div><dt>無料期間</dt><dd>ウェブで{fullMonth ? "毎月更新を選んで" : ""}初めて契約する方は、最初の{trialDays}日間が無料です（1アカウント・カード各1回）。申込時にカードの登録が必要です。無料期間内に解約{!fullMonth && "または自動終了"}した場合は請求しません。無料期間が終わる日（申込から{trialDays}日後）に初回の{price}円（税込）を請求します。以前に無料期間を使ったカードでは申込時に{price}円（税込）を請求します。申込時の条件は決済画面、契約後の利用期限は契約管理で確認できます。App Storeの購入にはこの無料期間はありません。</dd></div>}
      <div><dt>内容</dt><dd>月額プランでは、収録済みの演習を回数制限なく、広告なしで使えます。ウェブ・アプリとも、{FREE_PRACTICE_DESCRIPTION}{aiAccessClaimsEnabled() ? AI_ACCESS_DESCRIPTION : ""} 対応端末・ブラウザーの読み上げは無料です。</dd></div>
      <div><dt>支払・提供期間</dt><dd>決済画面で示す方法で、申込時（無料期間が付く場合は無料期間の終了時）と、その後1か月ごとの更新時に請求します。演習は決済で利用開始を確認した時点から利用できます。次回更新日と利用期限は契約管理で確認できます。実際の請求額は請求書で確認できます。月額の1か月は一律30日ではありません。</dd></div>
      <div><dt>解約</dt><dd>ウェブ購入は<Link className="underline" href={PRICE_PAGE_LINK.href}>契約管理</Link>から次回更新を停止でき、App Store購入は<a className="underline" href="https://apps.apple.com/account/subscriptions">App Storeのサブスクリプション</a>から解約できます。期間末解約では支払済みの期間末まで利用できます。解約予約の撤回も各購入先で行えます。購入画面から戻るだけでは既存契約は解約されません。</dd></div>
      <div><dt>更新失敗</dt><dd>確認済みの利用期間を超えて利用権は延長されません。支払方法や追加認証は契約管理で確認してください。支払が回復した場合も、新しい30日間を加算するのではなく請求対象期間に戻ります。</dd></div>
      <div><dt>返金・異議申し立て</dt><dd>日割返金はありません。重複請求・誤請求や当社の障害で利用できなかった場合は個別に確認し返金します。法令上の権利は制限しません。 部分返金だけでは利用権や自動更新は変わりません。全額返金が確認された請求分の利用権は終了し、該当請求期間を利用権の対象から除外します。返金は解約ではなく、次回更新を止めるには契約管理で別途解約してください。支払異議の調査中は対象契約の利用と更新を停止し、解決しても自動更新を勝手に再開しません。</dd></div>
      {aiAccessClaimsEnabled() && <div><dt>AIの回数</dt><dd>{AI_COUNTING_DESCRIPTION}</dd></div>}
      <div><dt>販売者・連絡先</dt><dd><SellerDisclosureLine /><p>メール: <a className="underline" href={seller.requestPath}>{seller.email}</a></p></dd></div>
    </dl>
    <p>自分で契約を申し込むまで課金は始まりません。</p>
    <nav className="flex flex-wrap gap-x-5 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"><Link className="underline" href="/terms">利用規約</Link><Link className="underline" href={PRICE_PAGE_LINK.href}>{PRICE_PAGE_LINK.label}</Link></nav>
  </>;
}
