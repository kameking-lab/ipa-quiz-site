import { render, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
vi.mock("@/mobile/shared/contracts",()=>({nativeClient:()=>true}));
import { StudyPresence } from "@/components/StudyPresence";
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
// 12/1 オーナー判断：iPhoneアプリの利用者も自習室の人数に数える（プライバシーポリシーと App Store の表示も同時に更新）。
it("lets the native app read the anonymous room snapshot",async()=>{
  const request=vi.fn(()=>new Promise<Response>(()=>{}));vi.stubGlobal("fetch",request);
  render(<div data-study-presence-viewer><StudyPresence /></div>);
  await vi.waitFor(()=>expect(request).toHaveBeenCalledWith("/api/stats/study-presence",expect.objectContaining({method:"GET"})));
});
