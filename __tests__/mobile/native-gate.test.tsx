import {act,render,renderHook,screen} from "@testing-library/react";
import {afterEach,beforeEach,expect,it,vi} from "vitest";
const m=vi.hoisted(()=>({authorize:vi.fn(),practice:vi.fn(),inspect:vi.fn()}));
vi.mock("@/mobile/shared/contracts",()=>({nativeClient:()=>true}));
vi.mock("@/mobile/src/downloads",()=>({downloads:{authorize:m.authorize,inspect:m.inspect}}));
vi.mock("@/lib/billing/guest-client",()=>({fetchPracticeQuestion:m.practice}));
vi.mock("next/dynamic",()=>({default:()=>()=>null}));
import {NativeQuestionGate,useNativeQuestionGrant} from "@/mobile/shared/NativeQuestionGate";
import * as continuation from "@/lib/analytics/explanation-continuation";
beforeEach(()=>{vi.resetAllMocks();vi.stubGlobal("location",{protocol:"capacitor:"});});
afterEach(()=>{vi.useRealTimers();vi.unstubAllGlobals();});
it("reuses online mock grants on revisits but invalidates them after entitlement changes",async()=>{
  vi.stubGlobal("location",{protocol:"https:"});
  m.practice.mockResolvedValue({});
  const hook=renderHook(({id})=>useNativeQuestionGrant(id,undefined,true),{initialProps:{id:"ip-1"}});
  await act(async()=>{});
  hook.rerender({id:"ip-2"});await act(async()=>{});
  hook.rerender({id:"ip-1"});await act(async()=>{});
  expect(m.practice.mock.calls.map(call=>call[0])).toEqual(["ip-1","ip-2"]);
  await act(async()=>{window.dispatchEvent(new Event("mobile:entitlement-changed"));});
  expect(m.practice.mock.calls.map(call=>call[0])).toEqual(["ip-1","ip-2","ip-1"]);
});
it("continues to authorize downloaded questions on every visit even in a mock session",async()=>{
  m.authorize.mockResolvedValue({validatedUntil:Date.now()+60000});
  const hook=renderHook(({id})=>useNativeQuestionGrant(id,undefined,true),{initialProps:{id:"ip-1"}});
  await act(async()=>{});
  hook.rerender({id:"ip-2"});await act(async()=>{});
  hook.rerender({id:"ip-1"});await act(async()=>{});
  expect(m.authorize).toHaveBeenCalledTimes(3);
  expect(m.practice).not.toHaveBeenCalled();
});
it.each([true, false])("finishes a native reader continuation after its quota decision (granted=%s)", async granted => {
  vi.stubGlobal("location", new URL("https://www.kakomon-ai.jp/denken3/2025-lower/machine/q2"));
  const finish = vi.spyOn(continuation, "finishExplanationContinuation").mockImplementation(() => {});
  const id = "denken3-2025-lower-machine-q02";
  try {
    if (granted) m.practice.mockResolvedValue({});
    else m.practice.mockRejectedValue(new Error("daily_limit"));
    render(<NativeQuestionGate webQuota id={id}><p>問題文</p></NativeQuestionGate>);
    expect(finish).not.toHaveBeenCalled();
    await act(async () => {});
    expect(finish.mock.calls).toEqual([granted ? [id] : [id, false]]);
  } finally {
    finish.mockRestore();
  }
});
it("removes an already visible offline question as soon as rights are revoked",async()=>{
  m.authorize.mockResolvedValueOnce({validatedUntil:Date.now()+60000});
  render(<NativeQuestionGate id="ip-1"><p>saved question content</p></NativeQuestionGate>);
  await act(async()=>{});expect(screen.getByText("saved question content")).toBeVisible();
  m.authorize.mockRejectedValue(new Error("revoked"));
  await act(async()=>{window.dispatchEvent(new Event("mobile:offline-rights-changed"));});
  expect(screen.queryByText("saved question content")).toBeNull();expect(screen.getByText("revoked")).toBeVisible();
  expect(m.practice).not.toHaveBeenCalled();
});
it("does not accept an old in-flight authorization after the revocation event",async()=>{
  let complete!:(value:unknown)=>void;
  m.authorize.mockImplementationOnce(()=>new Promise(resolve=>{complete=resolve;})).mockRejectedValue(new Error("revoked"));
  render(<NativeQuestionGate id="ip-1"><p>saved question content</p></NativeQuestionGate>);
  await act(async()=>{});
  await act(async()=>{window.dispatchEvent(new Event("mobile:offline-rights-changed"));});
  await act(async()=>{complete({validatedUntil:Date.now()+60000});});
  expect(screen.queryByText("saved question content")).toBeNull();expect(screen.getByText("revoked")).toBeVisible();
});
it("hides a visible question at the signed permit's expiry even without another question transition",async()=>{
  vi.useFakeTimers();m.authorize.mockResolvedValue({validatedUntil:Date.now()+1000});
  render(<NativeQuestionGate id="ip-1"><p>saved question content</p></NativeQuestionGate>);
  await act(async()=>{});expect(screen.getByText("saved question content")).toBeVisible();
  await act(async()=>{vi.advanceTimersByTime(1001);});
  expect(screen.queryByText("saved question content")).toBeNull();expect(screen.getByText(/保存問題の利用期限が切れました/)).toBeVisible();
});

it("keeps the answer visible until the renewed lease expires", async()=>{
  vi.useFakeTimers();
  const now = Date.now();
  m.authorize.mockResolvedValueOnce({validatedUntil:now+1000}).mockResolvedValue({validatedUntil:now+5000});
  render(<NativeQuestionGate id="fp2-1"><p>実技の解説</p></NativeQuestionGate>);
  await act(async()=>{});
  await act(async()=>{window.dispatchEvent(new Event("mobile:lease-renewed"));});
  await act(async()=>{vi.advanceTimersByTime(1000);});
  expect(screen.getByText("実技の解説")).toBeVisible();
  await act(async()=>{vi.advanceTimersByTime(4000);});
  expect(screen.queryByText("実技の解説")).toBeNull();
});

it("only advertises the verified part of FP2, then removes it on expiry or owner change", async()=>{
  vi.useFakeTimers();
  const {useVerifiedDownloads} = await import("@/mobile/src/useVerifiedDownloads");
  const entry = {name:"FP2",qualification:"fp2",code:"fp2",revision:"original",count:1,bytes:30,years:[],categories:[],sessions:[]};
  const practical = {path:"b",owner:"owner",entry:{...entry,code:"material.fp2-practical",material:true}};
  const index = {fp2:{path:"a",owner:"owner",entry}, [practical.entry.code]:practical};
  m.inspect.mockImplementation(async(code:string)=>{
    if (code === "fp2") throw new Error("missing figure");
    return {file:practical,questions:[{id:"fp2-test"}],until:Date.now()+1000};
  });
  const hook = renderHook(({owner})=>useVerifiedDownloads(index,owner,true),{initialProps:{owner:"owner"}});
  await act(async()=>{});
  expect(hook.result.current("fp2")).toBeUndefined();
  expect(m.authorize).not.toHaveBeenCalled();
  expect(hook.result.current(practical.entry.code)?.count).toBe(1);
  await act(async()=>{vi.advanceTimersByTime(1000);});
  expect(hook.result.current(practical.entry.code)).toBeUndefined();
  await act(async()=>{window.dispatchEvent(new Event("mobile:lease-renewed"));});
  expect(hook.result.current(practical.entry.code)?.count).toBe(1);
  hook.rerender({owner:"different"});
  expect(hook.result.current(practical.entry.code)).toBeUndefined();
});
