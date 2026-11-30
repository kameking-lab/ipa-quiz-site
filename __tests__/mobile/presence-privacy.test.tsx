import { render, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
vi.mock("@/mobile/shared/contracts",()=>({nativeClient:()=>true}));
import { StudyPresence } from "@/components/StudyPresence";
import { reportStudyAnswer } from "@/lib/study-presence-client";
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
it("never creates a browser identifier or sends presence from the native app",()=>{
  const request=vi.fn(()=>new Promise<Response>(()=>{}));vi.stubGlobal("fetch",request);
  const write=vi.spyOn(Storage.prototype,"setItem");
  render(<div data-study-presence-viewer><StudyPresence /></div>);
  reportStudyAnswer("ap");
  // The app may read the anonymous room snapshot, but never posts or stores an identifier.
  for (const call of request.mock.calls as unknown[][]) {
    const init=call[1] as RequestInit|undefined;
    expect(init?.method ?? "GET").toBe("GET");
    expect(init?.body).toBeUndefined();
  }
  expect(write).not.toHaveBeenCalled();write.mockRestore();
});
it("lets the native app read the anonymous room snapshot",async()=>{
  const request=vi.fn(()=>new Promise<Response>(()=>{}));vi.stubGlobal("fetch",request);
  render(<div data-study-presence-viewer><StudyPresence /></div>);
  await vi.waitFor(()=>expect(request).toHaveBeenCalledWith("/api/stats/study-presence",expect.objectContaining({method:"GET"})));
});
