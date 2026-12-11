import {expect,it,vi} from "vitest";
vi.mock("@/mobile/shared/material-source",()=>({materialGroups:()=>[{qualification:"denko2",items:[{id:"skill-1",title:"技能1",href:"/denko2/skill/skill-1",problem:{answer:"DO_NOT_SERIALIZE"}}]},{qualification:"st",items:[{id:"note.st-2009a-am2-q23",href:"/st/past-papers/notes/st-2009a-am2-q23",title:"問23"}]}]}));
vi.mock("@/lib/exam-library-papers",()=>({loadExamPaper:()=>[{id:"paper-1",number:1,correctChoice:4,explanation:"DO_NOT_SERIALIZE"}]}));
vi.mock("@/lib/questions/get-questions",()=>({getQuestionsForExam:async()=>[1,2].map(qNumber=>({
  id:`ip-q${qNumber}`,exam:"ip",year:2026,season:"cbt",session:"am",category:"基礎理論",qNumber,
  type:"multiple-choice",question:"設問",choices:{ア:"選択肢",イ:"DO_NOT_SERIALIZE"},answer:"イ",explanation:"解説文",
}))}));
import {ContentPage} from "@/mobile/server/ContentPage";
it("serializes IDs and labels only for ordinary, alternative, and library SSR/RSC",async()=>{
  for(const path of ["/q/ip/2026-cbt/am/q1","/denko2/skill/skill-1","/e-learning/exams/test"]){
    const element=await ContentPage({path});const serialized=JSON.stringify(element);
    expect(serialized).not.toContain("DO_NOT_SERIALIZE");expect(serialized).not.toContain("correctChoice");
    expect(element.props.items).toHaveLength(1);
    if (path.startsWith("/q/")) {
      expect(element.props.explanationDestinations).toMatchObject({
        nextHref: "/q/ip/2026-cbt/am/q2",
        nextQuestionId: "ip-q2",
        topic: { href: expect.stringContaining("/quiz?mode=topic&exam=ip"), questionId: "ip-q2" },
      });
    }
  }
});
it("offers the paper index at the last authorized question", async () => {
  const element = await ContentPage({ path: "/q/ip/2026-cbt/am/q2" });
  expect(element.props.explanationDestinations).toMatchObject({ nextHref: "/ip/2026-cbt" });
  expect(element.props.explanationDestinations.nextQuestionId).toBeUndefined();
});
it("validates resume IDs against the paper before sending them to the client",async()=>{
  const valid=await ContentPage({path:"/e-learning/exams/test",initialId:"paper-1"});
  expect(valid.props.initialId).toBe("paper-1");
  for(const initialId of ["other-paper-q1","../../bad",""]) {
    const invalid=await ContentPage({path:"/e-learning/exams/test",initialId});
    expect(invalid.props.initialId).toBeUndefined();
  }
});


it("passes the ST material qualification and strict feedback policy to its paywall", async () => {
  vi.stubEnv("WEB_STRICT_CONTENT_GATE", "true");
  try {
    const path = "/st/past-papers/notes/st-2009a-am2-q23";
    const element = await ContentPage({ path });
    expect(element.props.allowFeedback).toBe(false);
    const [item] = element.props.items;
    expect(item).toMatchObject({ id: "note.st-2009a-am2-q23", exam: "st" });
    const { paywallQrHref } = await import("@/lib/billing/paywall-handoff");
    expect(new URL(paywallQrHref("https://example.com", path, item.exam)).pathname).toBe("/st");
  } finally { vi.unstubAllEnvs(); }
});
