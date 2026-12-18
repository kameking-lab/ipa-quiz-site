// @vitest-environment node
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
vi.mock("next/navigation", () => ({ redirect: vi.fn(() => { throw new Error("redirect"); }) }));
const m = vi.hoisted(() => ({auth:vi.fn(async ():Promise<unknown> => null)}));
const providers = vi.hoisted(() => [{ id: "apple" }, { id: "google" }, { id: "nodemailer" }]);
vi.mock("@/lib/auth", () => ({ auth: m.auth }));
// Production configures Apple and Google (AUTH_APPLE_ID/SECRET, AUTH_GOOGLE_ID/SECRET) plus email.
vi.mock("@/lib/auth/config", () => ({ authConfig: { providers } }));
vi.mock("@/lib/auth/app-review-config", () => ({ appReviewConfig: () => null }));
import SignInPage from "@/app/auth/signin/page";

const text = (html: string) => html.replace(/<[^>]*>/g, "");

it("shows provider authentication for an existing session only when explicit reauthentication is requested", async () => {
  m.auth.mockResolvedValue({user:{id:"owner"},authenticatedAt:Date.now()-600000});
  try {
    await expect(SignInPage({searchParams:Promise.resolve({callbackUrl:"/account/delete"})})).rejects.toThrow("redirect");
    const html=renderToStaticMarkup(await SignInPage({searchParams:Promise.resolve({callbackUrl:"/account/delete",reauth:"1"})}));
    expect(text(html)).toContain("Appleでサインイン");
  } finally {m.auth.mockResolvedValue(null);}
});

it("on the way to Checkout shows only the title, the provider buttons (Apple and Google) and one-line notes", async () => {
  const html = renderToStaticMarkup(await SignInPage({ searchParams: Promise.resolve({ callbackUrl: "/billing/start?returnTo=%2Fq%2Fap%2F2023-spring%2Fam%2Fq12&from=limit&paywall_version=trial_first_v1" }) }));
  expect(text(html)).toContain("ログインして続ける");
  const copy = text(html);
  expect(copy).toContain("ログインだけでは請求されません・条件の詳細");
  // One visible line of terms; the details stay in the page, collapsed under a summary.
  const terms = "毎月更新は初回7日間無料。その後は月額980円（税込）で自動更新。いつでも解約可。";
  expect(copy).toContain(terms);
  expect(copy).toContain("無料体験はアカウント・カード各1回。対象外の場合は申込時に請求されます。解約は契約管理から。無料期間内に解約すれば請求はありません。");
  expect(html).toMatch(/<details[^>]*><summary[^>]*>ログインだけでは請求されません・条件の詳細<\/summary>/);
  expect(copy.indexOf(terms)).toBeLessThan(copy.indexOf("Appleでサインイン"));
  expect(html).toContain('href="/billing/terms"');
  expect(text(html)).toContain("Appleでサインイン");
  expect(text(html)).toContain("Google でログイン");
  expect(html).toContain("data-purchase-focus");
  for (const removed of ["メールアドレス", "または", "履歴クラウド同期", "ログインだけで課金は始まりません", "購入画面に戻る", "あと2ステップ"]) expect(text(html)).not.toContain(removed);
});
it("opens the existing login methods from a duplicate warning even with a current session", async () => {
  m.auth.mockResolvedValue({ user: { id: "owner" } });
  try {
    const html = renderToStaticMarkup(await SignInPage({ searchParams: Promise.resolve({ callbackUrl: "/billing/start", switchAccount: "1" }) }));
    expect(text(html)).toContain("もう一度ログイン");
    expect(text(html)).toContain("Google でログイン");
    expect(text(html)).toContain("メールアドレスでログイン");
  } finally { m.auth.mockResolvedValue(null); }
});

it("keeps the ordinary sign-in page (with email and the site footer) for other destinations", async () => {
  const html = renderToStaticMarkup(await SignInPage({ searchParams: Promise.resolve({ callbackUrl: "/review" }) }));
  expect(text(html)).toContain("Appleでサインイン");
  expect(html).not.toContain("data-purchase-focus");
  expect(text(html)).toContain("または");
});

it("shows the unavailable state when only the hidden review credentials provider is present", async () => {
  const original = providers.splice(0, providers.length, { id: "credentials" });
  try {
    const html = renderToStaticMarkup(await SignInPage({ searchParams: Promise.resolve({ callbackUrl: "/account" }) }));
    expect(text(html)).toContain("現在ログインを利用できません");
    expect(text(html)).not.toContain("Google でログイン");
    expect(text(html)).not.toContain("App Review");
  } finally { providers.splice(0, providers.length, ...original); }
});
