import {beforeEach,expect,it,vi} from "vitest";
import {webcrypto} from "node:crypto";
const m=vi.hoisted(()=>({files:new Map<string,string>(),get:vi.fn(),fail:false,native:false,protect:vi.fn(),write:vi.fn()}));
vi.mock("@capacitor/core",()=>({registerPlugin:()=>({protectFile:m.protect,writeProtected:m.write}),Capacitor:{isNativePlatform:()=>m.native},CapacitorHttp:{get:m.get}}));
vi.mock("@capacitor/preferences",()=>({Preferences:{}}));
vi.mock("@capacitor/filesystem",()=>({Directory:{Data:"DATA"},Filesystem:{
  writeFile:async({path,data}:{path:string;data:string})=>{if(m.fail)throw Error("disk full");m.files.set(path,data);},
  readFile:async({path}:{path:string})=>({data:m.files.get(path)}),deleteFile:async({path}:{path:string})=>{m.files.delete(path);}
}}));
import {requiredImages,saveAssets,checkAssets,removeAssets,localAssetSrc} from "../src/offline-assets";
import registry from "../../data/exam-library/answer-figures.json";
beforeEach(()=>{vi.stubGlobal("crypto",webcrypto);m.files.clear();m.fail=false;m.native=false;m.write.mockReset();m.protect.mockReset();m.get.mockReset().mockResolvedValue({status:200,data:"aW1hZ2U="});});
it("enumerates unseen nested and Markdown diagrams and saves them durably as one verified pack",async()=>{
  const content=[{question:"![図](/images/unseen.png)",answers:{figure:"/images/answer.svg"}}];
  expect(requiredImages(content)).toEqual(["https://www.kakomon-ai.jp/images/answer.svg","https://www.kakomon-ai.jp/images/unseen.png"]);
  const assets=await saveAssets(content,"offline-assets/test",new AbortController().signal);
  expect(m.get).toHaveBeenCalledTimes(2);expect(Object.keys(assets)).toHaveLength(2);await expect(checkAssets(content,assets)).resolves.toBeUndefined();
  m.get.mockRejectedValue(Error("airplane mode"));await expect(checkAssets(content,JSON.parse(JSON.stringify(assets)))).resolves.toBeUndefined();
  m.files.set(Object.values(assets)[0].path,"Y29ycnVwdA==");await expect(checkAssets(content,assets)).rejects.toThrow("壊れ");
  await removeAssets(assets);expect(m.files.size).toBe(0);
});
it("never publishes missing images and cleans partial bytes on interruption or insufficient storage",async()=>{
  const content=["/images/1.png","/images/2.png"];
  m.get.mockResolvedValueOnce({status:200,data:"aW1hZ2U="}).mockResolvedValueOnce({status:404,data:""});
  await expect(saveAssets(content,"offline-assets/missing",new AbortController().signal)).rejects.toThrow();expect(m.files.size).toBe(0);
  m.get.mockResolvedValue({status:200,data:"aW1hZ2U="});m.fail=true;
  await expect(saveAssets(content,"offline-assets/full",new AbortController().signal)).rejects.toThrow("disk full");expect(m.files.size).toBe(0);
  const aborted=new AbortController();aborted.abort();await expect(saveAssets(content,"offline-assets/abort",aborted.signal)).rejects.toThrow();
  await expect(checkAssets(content,{})).rejects.toThrow("不足");
});
it("keeps official reference PDFs inseparable from non-scoring ST notes",async()=>{
  const note={originalReferenceRequired:true,sourcePdfUrl:"https://www.ipa.go.jp/shiken/question.pdf",answerPdfUrl:"https://www.ipa.go.jp/shiken/answer.pdf"};
  expect(requiredImages(note)).toHaveLength(2);
  expect(requiredImages({sourcePdfUrl:note.sourcePdfUrl})).toHaveLength(0);
  const assets=await saveAssets(note,"offline-assets/note",new AbortController().signal);await checkAssets(note,assets);expect(m.files.size).toBe(2);
  expect(()=>requiredImages(["https://evil.test/image.png"])).toThrow("外部画像");
});
it("independently verifies all seven renderer-registry figures after a durable-only restart",async()=>{
  const content=Object.keys(registry).map(id=>({id}));
  const expected=Object.values(registry).flat().map(f=>new URL(f.src,"https://www.kakomon-ai.jp").href).sort();
  expect(expected).toHaveLength(7);
  const saved=await saveAssets(content,"offline-assets/registry",new AbortController().signal);
  expect(Object.keys(saved).sort()).toEqual(expected);
  const restarted=JSON.parse(JSON.stringify(saved));m.get.mockRejectedValue(Error("airplane mode"));
  await checkAssets(content,restarted);
  for(const url of expected) {
    const asset=restarted[url];expect(asset.bytes).toBe(5);expect(asset.sha256).toMatch(/^[a-f0-9]{64}$/);
    expect(await localAssetSrc(asset)).toMatch(/^data:image\//);
    const original=m.files.get(asset.path)!;m.files.set(asset.path,"Y29ycnVwdA==");
    await expect(checkAssets(content,restarted)).rejects.toThrow("壊れ");m.files.set(asset.path,original);
    const incomplete={...restarted};delete incomplete[url];await expect(checkAssets(content,incomplete)).rejects.toThrow("不足");
  }
  expect(m.get).toHaveBeenCalledTimes(7);
});

it("fails closed on interrupted native protection and retries only through the protected writer", async () => {
  const content = ["/images/1.png", "/images/2.png"];
  const signal = new AbortController().signal;
  m.native = true;
  m.write.mockImplementationOnce(async ({path,data}) => {m.files.set(path,data);})
    .mockRejectedValueOnce(Error("protection unavailable"));
  await expect(saveAssets(content,"offline-assets/test",signal)).rejects.toThrow("protection unavailable");
  expect(m.files.size).toBe(0);
  m.write.mockImplementation(async ({path,data}) => {m.files.set(path,data);});
  const saved = await saveAssets(content,"offline-assets/test",signal);
  expect(m.write).toHaveBeenCalledTimes(4);
  m.protect.mockRejectedValueOnce(Error("locked"));
  await expect(checkAssets(content,saved)).rejects.toThrow("locked");
  expect(m.files.size).toBe(2);
  await checkAssets(content,saved);
  await expect(localAssetSrc(Object.values(saved)[0])).rejects.toThrow("会員権利");
});

it("resolves shared panels, choices, audio and embedded diagrams from the verified pack only",async()=>{
  const {hydrateImages} = await import("../src/images");
  const rows = [{sharedContext:{panels:[{url:"/images/panel.png"}]},choiceImageUrls:{ア:"/images/a.svg"},
    questionAudioUrl:"/audio/questions/exam/q1.mp3",explanation:"根拠 ![図](/images/panel.png)"}];
  const saved = await saveAssets(rows,"offline-assets/fp2",new AbortController().signal);
  expect(m.get).toHaveBeenCalledTimes(3);
  m.get.mockRejectedValue(new Error("airplane mode"));
  const [q] = await hydrateImages(rows,saved);
  expect(q.sharedContext.panels[0].url).toBe("data:image/png;base64,aW1hZ2U=");
  expect(q.choiceImageUrls.ア).toBe("data:image/svg+xml;base64,aW1hZ2U=");
  expect(q.explanation).toBe("根拠 ![図](data:image/png;base64,aW1hZ2U=)");
  expect(q.questionAudioUrl).toBe("data:audio/mpeg;base64,aW1hZ2U=");
  expect(m.get).toHaveBeenCalledTimes(3);
  expect(rows[0].sharedContext.panels[0].url).toBe("/images/panel.png");
});

it("rejects an HTML fallback returned as a successful image",async()=>{
  m.get.mockResolvedValue({status:200,headers:{"Content-Type":"text/html"},data:"aW1hZ2U="});
  await expect(saveAssets(["/images/a.png"],"missing",new AbortController().signal)).rejects.toThrow();
  expect(m.files.size).toBe(0);
});

it("does not fetch the example CSS path printed in AP 2019 spring PM Q8",async()=>{
  const {default: rows} = await import("../../data/questions/ap/official-2019-spring-pm.json");
  const q = rows.find(row=>row.id === "ap-2019h-pm-q8")!;
  expect(q.modelAnswer).toContain("/images/topimage_w768.jpg");
  expect(q.answerImageUrls).toContain("/questions/ipa/ap/2019-spring-pm/answer-q08-p04.webp");
  const actualFigures = [...q.imageUrls, ...q.answerImageUrls];
  expect(requiredImages(q)).toEqual(actualFigures.map(src=>"https://www.kakomon-ai.jp"+src).sort());
});

it("opens all 40 FP2 practical questions and their explanations from durable bytes after restart", async()=>{
  const {getPracticalEdition} = await import("../../lib/fp2/practical");
  const {hydrateImages} = await import("../src/images");
  const {materialTarget} = await import("../src/saved-study");
  const {readFileSync} = await import("node:fs");
  const rows = getPracticalEdition("202605")!.questions.map(q=>({href:`/fp2/practical/202605/${q.number}`,q}));
  m.get.mockImplementation(async ({url}:{url:string})=>({
    status:200, data:readFileSync(new URL("../../public"+new URL(url).pathname,import.meta.url)).toString("base64"),
  }));
  const saved = await saveAssets(rows,"offline-assets/fp2-practical",new AbortController().signal);
  expect(Object.keys(saved).length).toBeGreaterThan(0);
  const restarted = JSON.parse(JSON.stringify(saved));
  m.get.mockReset().mockRejectedValue(new Error("airplane mode"));
  await checkAssets(rows,restarted);
  const local = await hydrateImages(rows,restarted);
  for (let i=1; i<=40; i++) {
    const index = materialTarget(`/fp2/practical/202605/${i}`,local);
    expect(index).toBe(i-1);
    const {q} = local[index];
    expect(q.modelAnswer).toBeTruthy();
    expect(q.solution?.explanation).toBeTruthy();
    expect(q.solution?.needsReview).toBe(false);
    for (const panel of [...q.panels,...q.sharedContext?.panels??[]]) expect(panel.url).toMatch(/^data:image\//);
  }
  expect(m.get).not.toHaveBeenCalled();
});
