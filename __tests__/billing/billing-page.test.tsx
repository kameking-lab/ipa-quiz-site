// @vitest-environment node
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BillingError } from "@/lib/billing/domain";
import { revenueCatAccess } from "@/mobile/server/revenuecat";
vi.mock("@/mobile/server/revenuecat", () => ({ revenueCatAccess: vi.fn(async () => null) }));
const mocks = vi.hoisted(() => ({ status: vi.fn(), identity: vi.fn(), config: { mode: "stripe-live", enabled: true, termsVersion: "approved", priceYen: 980, freeDaily: 10 } }));
vi.mock("@/lib/billing/runtime", () => ({ billingIdentity: mocks.identity }));
vi.mock("@/lib/billing/subscription/runtime", () => ({ monthlyRuntime: () => ({ service: { status: mocks.status } }) }));
vi.mock("@/lib/billing/subscription/config", async importOriginal => ({ ...await importOriginal<typeof import("@/lib/billing/subscription/config")>(), monthlyConfig: () => mocks.config }));
import BillingPage from "@/app/billing/page";
import BillingTermsPage from "@/app/billing/terms/page";
const page = async (returnTo?: string) => renderToStaticMarkup(await BillingPage({ searchParams: Promise.resolve(returnTo ? { returnTo } : {}) }));
const text = (html: string) => html.replace(/<[^>]*>/g, "");
beforeEach(() => {
  vi.clearAllMocks(); mocks.config.enabled = true;
  mocks.identity.mockResolvedValue("alice");
  mocks.status.mockResolvedValue({ entitled: false, canManage: false, subscription: null, trialDays: 7 });
});
describe("monthly billing page: one button, one line of terms", () => {
  it("keeps the required subscription terms in one line and sends the button straight to checkout", async () => {
    const html = await page("/q/ap/2023-spring/am/1");
    for (const required of ["申し込む", "月額980円（税込）", "初回7日間無料", "毎月自動更新", "解約は契約管理から", "条件・特商法表示"]) expect(text(html)).toContain(required);
    expect(html).toContain('aria-label="月額プランに申し込む"');
    expect(html).toContain('href="/billing/start?returnTo=%2Fq%2Fap%2F2023-spring%2Fam%2F1"');
    expect(html).toContain('href="/billing/terms"');
    expect(html).toContain('aria-describedby="monthly-price-amount monthly-terms"');
  });
  it("groups links to the full seller disclosure, terms and privacy beside the offer", async () => {
    const html = await page();
    for (const href of ["/billing/terms", "/terms", "/privacy"]) expect(html.split(`href="${href}"`)).toHaveLength(2);
    expect(html).not.toContain("mailto:");
    for (const removed of ["申込前に返信をご確認ください", "返信を受けて内容を確認してから", "販売者情報をメールで請求", "24時間が目安"]) expect(text(html)).not.toContain(removed);
  });
  it("has no wordy sections: no comparison table, no repeated disclaimers", async () => {
    const t = text(await page());
    for (const removed of ["無料と月額の違い", "プラン確認 → 決済 → 学習を再開", "ログインだけで課金は始まりません", "次の画面で月額980円（税込）の支払いを確定します"]) expect(t).not.toContain(removed);
  });
  it("keeps new sales closed while publishing the offer without a purchase link", async () => {
    mocks.config.enabled = false;
    const html = await page();
    expect(html).toContain("新規申込を受け付けていません");
    expect(html).not.toContain("/billing/start");
    expect(text(html)).toContain("月額980円（税込）");
  });
  it.each(["identity", "status"] as const)("still offers the plan button when %s is unavailable (it signs in first)", async target => {
    mocks[target].mockRejectedValue(Error("fixture_unavailable"));
    const html = await page();
    expect(html).toContain('href="/billing/start"');
    expect(html).toMatch(/<button[^>]*>ウェブ契約の管理・解約<\/button>/);
    expect(html).toContain('href="https://apps.apple.com/account/subscriptions"');
    expect(html).not.toContain("/auth/signin");
  });
  it("returns signed-out subscribers to management after login, even while sales are closed", async () => {
    mocks.config.enabled = false;
    mocks.identity.mockRejectedValueOnce(new BillingError("sign_in_required", 401));
    const html = await page("/quiz");
    expect(html).toMatch(/href="\/auth\/signin\?callbackUrl=%2Fbilling%23monthly-price"[^>]*>ウェブ契約の管理・解約<\/a>/);
    expect(html).toContain('href="https://apps.apple.com/account/subscriptions"');
    expect(html).not.toContain("/billing/start");
    expect(mocks.status).not.toHaveBeenCalled();
  });
  it("keeps App Store management available while verification is pending without offering checkout", async () => {
    vi.mocked(revenueCatAccess).mockRejectedValueOnce(new BillingError("membership_check_pending", 503));
    const html = await page();
    expect(html).toContain("月額会員の更新を確認中です");
    expect(html).toContain('href="https://apps.apple.com/account/subscriptions"');
    expect(html).not.toContain("/billing/start");
    expect(html).not.toContain("初回7日間無料");
  });
  it("keeps the Web contract when the other store is unavailable", async () => {
    mocks.status.mockResolvedValue({ entitled: true, canManage: true, subscription: null });
    vi.mocked(revenueCatAccess).mockRejectedValueOnce(Error("unavailable"));
    const html = await page();
    expect(html).toContain("ウェブ契約の管理・解約");
    expect(html).toContain('href="https://apps.apple.com/account/subscriptions"');
    expect(html).not.toContain("/billing/start");
    expect(html).not.toContain("初回7日間無料");
  });
  it.each(["active", "past_due"])("does not offer an additional contract to an existing %s account", async status => {
    mocks.status.mockResolvedValue({ entitled: status === "active", canManage: true, subscription: { status } });
    const html = await page();
    expect(html).toContain("契約済みです");
    expect(html).toContain("契約管理・解約・支払方法の変更");
    expect(html).not.toContain("/billing/start");
    expect(mocks.status).toHaveBeenCalledWith("alice");
  });
  it("shows the Web subscriber's payment and cancellation controls", async () => {
    mocks.status.mockResolvedValue({ entitled: true, canManage: true, subscription: { status: "active" },
      management: { orderId: "fixture", periodEnd: "2026-12-15T00:00:00Z", examDate: null, cancelAtPeriodEnd: false } });
    const html = await page();
    expect(html).toContain("契約・お支払い");
    expect(html).toContain("更新設定を変更");
    expect(html).toContain("毎月更新・いつでも解約可");
    expect(html).not.toContain("/billing/start");
  });
  it("moves the full conditions and the 特商法 items to /billing/terms", () => {
    const html = renderToStaticMarkup(<BillingTermsPage />);
    expect(html).toMatch(/href="\/billing"[^>]*>契約管理<\/a>/);
    expect(html).toContain('href="https://apps.apple.com/account/subscriptions"');
    const t = text(html);
    for (const required of ["特定商取引法に基づく表示", "販売価格", "月額980円（税込）", "毎月自動更新", "契約管理から次回更新を停止", "支払・提供期間", "申込時に980円（税込）を請求し、以後1か月ごとに980円（税込）を請求します", "確認済みの利用期間を超えて利用権は延長されません", "日割返金はありません", "ご請求があれば遅滞なく開示します", "kenshi.ycc@gmail.com", "1日10問", "対応端末・ブラウザーの読み上げは無料"]) expect(t).toContain(required);
  });
});
