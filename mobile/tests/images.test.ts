import {beforeEach,expect,it,vi} from "vitest";
import {webcrypto} from "node:crypto";
const m=vi.hoisted(()=>({preferences:new Map<string,string>(),files:new Set<string>(),read:vi.fn(),get:vi.fn(),stat:vi.fn(),protect:vi.fn(),write:vi.fn(),remove:vi.fn()}));
vi.mock("@capacitor/core",()=>({registerPlugin:()=>({protectFile:m.protect,writeProtected:m.write}),Capacitor:{isNativePlatform:()=>true,convertFileSrc:(path:string)=>`capacitor://localhost/_capacitor_file_${path}`},CapacitorHttp:{get:m.get}}));
vi.mock("@capacitor/preferences",()=>({Preferences:{remove:async({key}:{key:string})=>{m.preferences.delete(key);},get:async({key}:{key:string})=>({value:m.preferences.get(key)??null}),set:async({key,value}:{key:string;value:string})=>{m.preferences.set(key,value);}}}));
vi.mock("@capacitor/filesystem",()=>({Directory:{Cache:"CACHE"},Filesystem:{readFile:m.read,stat:m.stat,writeFile:vi.fn(),deleteFile:m.remove,getUri:async({path}:{path:string})=>({uri:`/cache/${path}`})}}));
import {downloads} from "../src/downloads";
import {Preferences} from "@capacitor/preferences";
import pinned from "../config/public.json";
vi.mock("../src/lease", () => ({verifyLease: async () => ({expiresAt:Date.now()+60000})}));
import {cachedImage,imageUrl} from "../src/images";
beforeEach(()=>{
  vi.clearAllMocks();vi.stubGlobal("crypto",webcrypto);m.preferences.clear();m.files.clear();
  m.get.mockResolvedValue({status:200,data:"aW1hZ2U="});
  m.read.mockResolvedValue({data:"aW1hZ2U="});
  m.stat.mockImplementation(async({path}:{path:string})=>{if(!m.files.has(path))throw new Error("purged");return {};});
  m.write.mockImplementation(async({path}:{path:string})=>{m.files.add(path);});
  m.remove.mockImplementation(async({path}:{path:string})=>{m.files.delete(path);});
});
it("keeps image MIME extensions and reuses cached bytes without another network request",async()=>{
  const url="https://www.kakomon-ai.jp/images/home/mock.png";
  const first=await cachedImage(url);expect(first).toMatch(/\.png$/);
  expect(await cachedImage(url)).toBe(first);expect(m.get).toHaveBeenCalledTimes(1);
  expect(m.stat).toHaveBeenCalledTimes(1);
  expect(m.protect).toHaveBeenCalledTimes(2);
});
it("refetches a cache entry purged by iOS instead of returning a nonexistent local file",async()=>{
  const url="https://www.kakomon-ai.jp/images/home/purged.webp";
  const first=await cachedImage(url);m.files.clear();
  expect(await cachedImage(url)).toBe(first);expect(m.get).toHaveBeenCalledTimes(2);
  expect(m.write).toHaveBeenCalledTimes(2);
});
it("coalesces simultaneous requests and returns the original URL on network failure",async()=>{
  const url="https://www.kakomon-ai.jp/images/home/shared.svg";
  const [a,b]=await Promise.all([cachedImage(url),cachedImage(url)]);expect(a).toBe(b);expect(m.get).toHaveBeenCalledTimes(1);
  m.get.mockRejectedValue(new Error("offline"));
  expect(await cachedImage("/images/home/missing.png")).toBe("https://www.kakomon-ai.jp/images/home/missing.png");
});
it("never sends credentials to external hosts or API paths through the image cache",async()=>{
  expect(imageUrl("https://external.test/a.png")).toBeNull();expect(imageUrl("/api/private.png")).toBeNull();
  expect(await cachedImage("javascript:alert(1)")).toBe("javascript:alert(1)");expect(m.get).not.toHaveBeenCalled();
});

const allow = (userId: string) => downloads.updateRights({
  userId, appUserId: userId, entitled: true, source: "app-store", lease: "signed",
  expiresAt: new Date(Date.now()+60000).toISOString(), checkedAt: new Date().toISOString(),
}, pinned.leasePublicKey);
const diagram = "https://www.kakomon-ai.jp/images/questions/diagram.svg";
const cacheKey = "kakomon:image-cache:v1";

it("never adopts ownerless diagrams and only reuses protected cache bytes for the verified owner", async () => {
  const legacy = "images/legacy.svg";
  m.files.add(legacy);
  m.preferences.set(cacheKey, JSON.stringify({[diagram]:{path:legacy,bytes:5,at:0}}));
  await expect(cachedImage(diagram)).rejects.toThrow();
  expect(m.read).not.toHaveBeenCalled();
  expect(m.get).not.toHaveBeenCalled();
  await allow("a");
  const revoke = vi.spyOn(URL,"revokeObjectURL");
  try {
    const url = await cachedImage(diagram);
    expect(url).toMatch(/^blob:/);
    expect(m.read).toHaveBeenCalledWith({directory:"CACHE",path:m.write.mock.calls[0][0].path});
    expect(m.protect).toHaveBeenCalledWith({path:m.write.mock.calls[0][0].path});
    expect(m.files.has(legacy)).toBe(false);
    expect(await cachedImage(diagram)).toBe(url);
    expect(m.get).toHaveBeenCalledOnce();
    await allow("b");
    expect(revoke).toHaveBeenCalledWith(url);
    m.get.mockRejectedValue(Error("offline"));
    await expect(cachedImage(diagram)).rejects.toThrow("offline");
    expect(m.read).toHaveBeenCalledOnce();
    await allow("a");
    const next = await cachedImage(diagram);
    expect(next).toMatch(/^blob:/);
    expect(next).not.toBe(url);
    await downloads.invalidate();
    expect(revoke).toHaveBeenCalledWith(next);
    await expect(cachedImage(diagram)).rejects.toThrow();
  } finally { revoke.mockRestore(); }
});

it("rejects a diagram read finishing after an account switch", async () => {
  await allow("a");
  m.read.mockImplementationOnce(async () => { await allow("b"); return {data:"aW1hZ2U="}; });
  await expect(cachedImage(diagram)).rejects.toThrow("アカウント");
});

it("retries an interrupted cache index commit at the same protected path", async () => {
  await allow("a");
  const original = Preferences.set;
  const save = vi.spyOn(Preferences,"set").mockImplementation(async options => {
    if (options.key === cacheKey) throw Error("interrupted");
    return original(options);
  });
  try { await expect(cachedImage(diagram)).rejects.toThrow("interrupted"); }
  finally { save.mockRestore(); }
  expect(m.files.size).toBe(1);
  expect(m.preferences.has(cacheKey)).toBe(false);
  expect(await cachedImage(diagram)).toMatch(/^blob:/);
  expect(m.write.mock.calls[0]).toEqual(m.write.mock.calls[1]);
  expect(m.files.size).toBe(1);
  expect(m.preferences.has(cacheKey)).toBe(true);
});

it("renders the verified 2024 refrigeration answer diagram through Markdown on iOS", async () => {
  const {hydrateImages} = await import("../src/images");
  const {Markdown} = await import("../../components/ui/markdown");
  const {createElement} = await import("react");
  const {renderToStaticMarkup} = await import("react-dom/server");
  const {default: rows} = await import("../../data/questions/khk-reito-1/latest-two.json");
  const modelAnswer = rows.find(q => q.id === "khk-reito-1-2024-annual-kogaku-q2")!.modelAnswer!;
  const url = "https://www.kakomon-ai.jp/questions/khk-reito/2024-gakushiki-q2-answer-diagram.png";
  await allow("a");
  const {assetHash} = await import("../src/offline-assets");
  const assets = {[url]:{path:"offline-assets/reito/1.png",bytes:5,sha256:await assetHash("aW1hZ2U=")}};
  m.preferences.set("kakomon:downloads:v2",JSON.stringify({reito:{owner:"a",assets}}));
  const answer = await hydrateImages(modelAnswer, assets);
  const src = await cachedImage(url);
  expect(src).toMatch(/^blob:/);
  expect(m.protect).toHaveBeenCalledWith({path:assets[url].path});
  expect(answer).toContain("]("+src+")");
  const html = renderToStaticMarkup(createElement(Markdown,{children:answer}));
  expect(html.match(/<img [^>]*src="([^"]+)"/)?.[1]).toBe(src);
  await downloads.invalidate();
  expect(renderToStaticMarkup(createElement(Markdown,{children:answer}))).not.toContain(src);
  await allow("a");
  expect(html).toContain("公式解答例のp–h線図");
  const unknown = "![図](capacitor://localhost/_capacitor_file_/private.png)";
  await expect(hydrateImages(unknown,assets)).rejects.toThrow("外部画像は保存できません");
  expect(renderToStaticMarkup(createElement(Markdown,{children:unknown}))).not.toContain("private.png");
  expect(m.get).not.toHaveBeenCalled();
});
