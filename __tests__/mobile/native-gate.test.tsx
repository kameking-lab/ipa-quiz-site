import {act,render,renderHook,screen} from "@testing-library/react";
import {afterEach,beforeEach,expect,it,vi} from "vitest";
const m=vi.hoisted(()=>({authorize:vi.fn(),practice:vi.fn()}));
vi.mock("@/mobile/shared/contracts",()=>({nativeClient:()=>true}));
vi.mock("@/mobile/src/downloads",()=>({downloads:{authorize:m.authorize}}));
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
