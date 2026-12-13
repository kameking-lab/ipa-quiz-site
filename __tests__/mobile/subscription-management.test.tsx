import {afterEach,expect,it,vi} from "vitest";
import {cleanup,fireEvent,render,screen,waitFor} from "@testing-library/react";
const opened=vi.hoisted(()=>vi.fn());
const login=vi.hoisted(()=>vi.fn());
const redirect=vi.hoisted(()=>vi.fn());
const nativeClient=vi.hoisted(()=>vi.fn(()=>true));
vi.mock("@/mobile/src/login",()=>({beginLogin:login}));
vi.mock("next/navigation",()=>({useRouter:()=>({push:vi.fn()}),redirect}));
vi.mock("@/mobile/shared/contracts",()=>({nativeClient}));
vi.mock("@/mobile/src/open-subscription-management",()=>({openSubscriptionManagement:opened}));
import DeleteAccountPage from "@/app/account/delete/page";
import {ManageSubscriptionButton} from "@/app/billing/ManageSubscriptionButton";
import {blocksNativeWebPurchase} from "@/mobile/shared/native-billing-policy";
afterEach(()=>{cleanup();vi.unstubAllGlobals();vi.clearAllMocks();});
it("allows existing management while blocking web checkout in the native interceptor",()=>{
  for(const path of ["checkout","mock"])expect(blocksNativeWebPurchase(new URL(`https://www.kakomon-ai.jp/api/billing/${path}`))).toBe(true);
  expect(blocksNativeWebPurchase(new URL("https://www.kakomon-ai.jp/api/billing/portal"))).toBe(false);
});
it("returns an expired session to membership settings without starting a purchase", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({error:"sign_in_required"}, {status:401})));
  render(<ManageSubscriptionButton label="ウェブ契約の管理・解約"/>);
  const button = screen.getByRole("button", {name:"ウェブ契約の管理・解約"});
  fireEvent.click(button);
  await waitFor(() => expect(login).toHaveBeenCalledWith(window.location.origin, "/billing"));
  expect(opened).not.toHaveBeenCalled();
  expect(button).toBeEnabled();
});
it("returns an expired Web session to the plan page via ordinary sign-in", async () => {
  nativeClient.mockReturnValueOnce(false);
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({error:"sign_in_required"}, {status:401})));
  render(<ManageSubscriptionButton />);
  fireEvent.click(screen.getByRole("button"));
  await waitFor(() => expect(redirect).toHaveBeenCalledWith("/auth/signin?callbackUrl=%2Fbilling%23monthly-price"));
  expect(login).not.toHaveBeenCalled();
  expect(opened).not.toHaveBeenCalled();
});
it("opens an existing authenticated web contract directly instead of native billing replacement",async()=>{
  const request=vi.fn(async()=>Response.json({url:"https://billing.stripe.com/p/session_mock"}));vi.stubGlobal("fetch",request);
  render(<ManageSubscriptionButton label="ウェブ契約の管理・解約"/>);
  fireEvent.click(screen.getByRole("button",{name:"ウェブ契約の管理・解約"}));
  await waitFor(()=>expect(opened).toHaveBeenCalledWith("https://billing.stripe.com/p/session_mock"));
  expect(request).toHaveBeenCalledWith("/api/billing/portal",expect.objectContaining({method:"POST",body:"{}"}));
});
it("rejects purchase destinations and leaves account deletion available after management fails",async()=>{
  vi.stubGlobal("fetch",vi.fn(async()=>Response.json({url:"https://checkout.stripe.com/buy_mock"})));
  render(<DeleteAccountPage/>);fireEvent.click(screen.getByRole("button",{name:"ウェブ契約の管理・解約"}));
  await screen.findByRole("alert");expect(opened).not.toHaveBeenCalled();
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"DELETE"}});
  expect(screen.getByRole("button",{name:"アカウントとデータを完全に削除"})).toBeEnabled();
});
