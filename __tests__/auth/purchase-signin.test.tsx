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

it("explains that plan selection follows sign-in from the free limit", async () => {
  const html = renderToStaticMarkup(await SignInPage({ searchParams: Promise.resolve({ callbackUrl: "/billing/start?returnTo=%2Fq%2Fap%2F2023-spring%2Fam%2Fq12&from=limit&paywall_version=trial_first_v1" }) }));
  expect(text(html)).toContain("ログインして続ける");
  const copy = text(html);
  expect(copy).toContain("ログインだけでは請求されません。");
  const guidance = "ログイン後に利用するプランを選べます。";
  expect(copy).toContain(guidance);
  expect(copy.indexOf(guidance)).toBeLessThan(copy.indexOf("Appleでサインイン"));
  expect(html).toContain('href="/billing/terms"');
  expect(text(html)).toContain("Appleでサインイン");
  expect(text(html)).toContain("Google でログイン");
  expect(html).toContain("data-purchase-focus");
  for (const removed of ["メールアドレス", "または", "履歴クラウド同期", "初回7日間無料", "購入画面に戻る", "あと2ステップ"]) expect(copy).not.toContain(removed);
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
