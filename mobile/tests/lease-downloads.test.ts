import { beforeEach, expect, it, vi } from "vitest";
import { generateKeyPairSync, sign, webcrypto } from "node:crypto";
import { verifyLease } from "../src/lease";
import { Downloads, downloads, hex } from "../src/downloads";
import type { MobileEntitlement, CatalogEntry } from "../shared/contracts";
import { Preferences } from "@capacitor/preferences";
import { cachedImage, hydrateImages } from "../src/images";
import { Filesystem } from "@capacitor/filesystem";
const memory=vi.hoisted(()=>({ native:false, protect:vi.fn(), write:vi.fn(), get:vi.fn(), preferences:new Map<string,string>(),files:new Map<string,string>(),failWrite:false }));
vi.mock("@capacitor/core", () => ({
  Capacitor: { isNativePlatform: () => memory.native },
  CapacitorHttp: {get: memory.get},
  registerPlugin: () => ({ protectFile: memory.protect, writeProtected: memory.write }),
}));
vi.mock("@capacitor/preferences",()=>({ Preferences:{ get:async({key}:{key:string})=>({value:memory.preferences.get(key)??null}),set:async({key,value}:{key:string;value:string})=>{memory.preferences.set(key,value);},remove:async({key}:{key:string})=>{memory.preferences.delete(key);} } }));
vi.mock("@capacitor/filesystem",()=>({ Directory:{Data:"DATA"},Encoding:{UTF8:"utf8"},Filesystem:{ readFile:async({path}:{path:string})=>({data:memory.files.get(path)}),writeFile:async({path,data}:{path:string;data:string})=>{if(memory.failWrite)throw new Error("disk full");memory.files.set(path,data);},deleteFile:async({path}:{path:string})=>{memory.files.delete(path);} } }));
const pair=generateKeyPairSync("ec",{namedCurve:"prime256v1"}),publicKey=pair.publicKey.export({type:"spki",format:"pem"}).toString();
function token(owner="u1",issued=Date.now(),expires=issued+3600000) {const p=Buffer.from(JSON.stringify({version:1,userId:owner,entitlement:"kakomon_pro",issuedAt:issued,expiresAt:expires})).toString("base64url");return `${p}.${sign("sha256",Buffer.from(p),{key:pair.privateKey,dsaEncoding:"ieee-p1363"}).toString("base64url")}`;}
const rights=(lease=token()):MobileEntitlement=>({userId:"u1",appUserId:"rc1",entitled:true,source:"app-store",expiresAt:new Date(Date.now()+3600000).toISOString(),checkedAt:new Date().toISOString(),lease});
beforeEach(()=>{vi.stubGlobal("crypto",webcrypto);memory.preferences.clear();memory.files.clear();memory.failWrite=false;
  memory.native=false;
  memory.protect.mockReset();
  memory.get.mockReset().mockResolvedValue({status:200,data:"aW1hZ2U="});
  memory.write.mockReset().mockImplementation(async ({path,data}) => {memory.files.set(path,data);});
});
it("verifies owner, signature, expiry, maximum offline period and clock rollback",async()=>{
  await expect(verifyLease(token(),publicKey,"u1")).resolves.toMatchObject({userId:"u1"});
  await expect(verifyLease(token(),publicKey,"other")).rejects.toThrow();
  await expect(verifyLease(token()+"x",publicKey,"u1")).rejects.toThrow();
  await expect(verifyLease(token("u1",Date.now()-2000,Date.now()-1),publicKey,"u1")).rejects.toThrow();
  await expect(verifyLease(token("u1",Date.now(),Date.now()+86400001),publicKey,"u1")).rejects.toThrow();
  await expect(verifyLease(token(),publicKey,"u1",Date.now(),Date.now()+120000)).rejects.toThrow();
});
it("does not accept an attacker-supplied public key from preferences",async()=>{
  const d=new Downloads();await expect(d.updateRights(rights(),publicKey)).rejects.toThrow("未設定");
});
async function fixture() {
  const d=new Downloads(publicKey);await d.updateRights(rights(),publicKey);
  const questions=[{id:"ip-1"},{id:"ip-2"}];
  const revision=hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(questions))));
  const entry:CatalogEntry={code:"ip",name:"IP",count:2,years:[],categories:[],sessions:[],bytes:42,revision};
  const request=vi.fn(async()=>Response.json({entry,questions,nextOffset:null,entitlement:rights()}));
  return {d,questions,entry,request};
}
it("publishes only a complete hash-verified qualification and reads it after restart",async()=>{
  const {d,questions,request}=await fixture();await d.download("ip",request,()=>{},new AbortController().signal);
  expect(await new Downloads(publicKey).load("ip")).toEqual(questions);
  expect((await d.list()).ip.entry.count).toBe(2);
});
it("removes every saved format for one qualification",async()=>{
  const {d,request,entry,questions}=await fixture();entry.qualification="ip";
  await d.download("ip",request,()=>{},new AbortController().signal);
  const materialEntry={...entry,code:"material.ip",material:true};
  await d.download("material.ip",async()=>Response.json({entry:materialEntry,questions,nextOffset:null,entitlement:rights()}),()=>{},new AbortController().signal);
  expect(Object.keys(await d.list())).toHaveLength(2);await d.removeQualification("ip");expect(await d.list()).toEqual({});expect(memory.files.size).toBe(0);
});
it("a free user cannot even request a download",async()=>{
  const d=new Downloads(publicKey),request=vi.fn();await expect(d.download("ip",request,()=>{},new AbortController().signal)).rejects.toThrow("有料");expect(request).not.toHaveBeenCalled();
});
it("preserves the old download on corrupt content, cancellation and disk failure",async()=>{
  const {d,entry,request}=await fixture();await d.download("ip",request,()=>{},new AbortController().signal);const old=await d.list();
  await expect(d.download("ip",async()=>Response.json({entry,questions:[{id:"bad"},{id:"bad2"}],nextOffset:null,entitlement:rights()}),()=>{},new AbortController().signal)).rejects.toThrow("検証");
  const a=new AbortController();a.abort();await expect(d.download("ip",request,()=>{},a.signal)).rejects.toThrow();
  memory.failWrite=true;await expect(d.download("ip",request,()=>{},new AbortController().signal)).rejects.toThrow("disk full");expect(await d.list()).toEqual(old);
});
it("expiry, sign-out and an online 403 disable already downloaded questions",async()=>{
  const {d,request}=await fixture();await d.download("ip",request,()=>{},new AbortController().signal);
  await d.updateRights({...rights(),entitled:false,lease:null},publicKey);await expect(d.load("ip")).rejects.toThrow();
  await d.updateRights(rights(),publicKey);await expect(d.download("ip",async()=>new Response(null,{status:403}),()=>{},new AbortController().signal)).rejects.toThrow();await expect(d.load("ip")).rejects.toThrow();
  await d.updateRights(rights(),publicKey);vi.spyOn(Date,"now").mockReturnValue(Date.now()+7200000);await expect(d.load("ip")).rejects.toThrow("期限");vi.restoreAllMocks();
});
it("hides expired packs without losing the owner required for online renewal", async () => {
  const {d, request, questions} = await fixture();
  const signal = new AbortController().signal;
  await d.download("ip", request, () => {}, signal);
  const before = await d.rights();
  const clock = vi.spyOn(Date, "now").mockReturnValue(Date.now() + 7200000);
  try {
    await expect(d.inspect("ip", signal)).rejects.toThrow("期限");
    expect(await d.rights()).toEqual(before);
    await d.updateRights(rights(), publicKey);
    expect((await d.inspect("ip", signal)).questions).toEqual(questions);
    await expect(d.load("ip")).resolves.toEqual(questions);
    await d.invalidate();
    await expect(d.inspect("ip", signal)).rejects.toThrow("有料会員専用");
    expect(await d.rights()).toBeNull();
  } finally { clock.mockRestore(); }
});
it("invalidation wins over an authorization write already in flight",async()=>{
  const {d}=await fixture();
  let release!:()=>void,started!:()=>void;
  const blocked=new Promise<void>(resolve=>{release=resolve;});
  const writing=new Promise<void>(resolve=>{started=resolve;});
  const original=Preferences.set;
  const spy=vi.spyOn(Preferences,"set").mockImplementation(async options=>{
    if(options.key==="kakomon:rights:v2"){started();await blocked;}
    return original(options);
  });
  try {
    const authorizing=d.authorize();await writing;
    const invalidating=d.invalidate();release();
    await authorizing;await invalidating;
    expect(await d.rights()).toBeNull();
    await expect(d.authorize()).rejects.toThrow("有料会員専用");
  }finally{release();spy.mockRestore();}
});
it("a rejected refreshed lease revokes a previously valid download permit",async()=>{
  const {d,request}=await fixture();await d.download("ip",request,()=>{},new AbortController().signal);
  await expect(d.updateRights(rights(token()+"tampered"),publicKey)).rejects.toThrow();
  await expect(d.load("ip")).rejects.toThrow("有料会員専用");
});

it("keeps the old pack through logout, another signed owner and a verified return by its owner", async () => {
  const {d,questions,request} = await fixture();
  await d.download("ip", request, () => {}, new AbortController().signal);
  expect(await d.findQuestion("ip-1")).toEqual(questions[0]);
  const saved = await d.list();
  await d.invalidate();
  await expect(d.findQuestion("ip-1")).rejects.toThrow();
  await expect(new Downloads(publicKey).load("ip")).rejects.toThrow();
  await d.updateRights({...rights(token("u2")), userId:"u2"}, publicKey);
  await expect(d.load("ip")).rejects.toThrow();
  expect(await d.findQuestion("ip-1")).toBeNull();
  expect(await d.list()).toEqual(saved);
  await d.updateRights(rights(), publicKey);
  expect(await new Downloads(publicKey).load("ip")).toEqual(questions);
});

it("checks the active study owner even on a memory hit and after a restart", async () => {
  const {d,questions,request} = await fixture();
  await d.download("ip", request, () => {}, new AbortController().signal);
  expect(await d.findQuestion("ip-1")).toEqual(questions[0]);
  memory.preferences.set("kakomon:portable-study:active:v2", JSON.stringify({owner:"u2"}));
  await expect(d.findQuestion("ip-1")).rejects.toThrow("アカウント");
  await expect(new Downloads(publicKey).load("ip")).rejects.toThrow();
  expect(memory.files.size).toBe(1);
});

it("does not deliver a read started before logout even after immediate re-login", async () => {
  const {d,request} = await fixture();
  await d.download("ip", request, () => {}, new AbortController().signal);
  const original = Filesystem.readFile;
  const spy = vi.spyOn(Filesystem,"readFile").mockImplementationOnce(async options => {
    await d.invalidate();
    await d.updateRights(rights(), publicKey);
    return original(options);
  });
  try { await expect(d.load("ip")).rejects.toThrow("アカウント"); }
  finally { spy.mockRestore(); }
});

it("protects previously saved JSON before reading, retries after interruption and never writes unprotected bytes", async () => {
  const {d,questions,request} = await fixture();
  await d.download("ip", request, () => {}, new AbortController().signal);
  const previous = await d.list();
  memory.native = true;
  const read = vi.spyOn(Filesystem,"readFile"), write = vi.spyOn(Filesystem,"writeFile");
  try {
    const restarted = new Downloads(publicKey);
    memory.protect.mockRejectedValueOnce(Error("locked"));
    await expect(restarted.load("ip")).rejects.toThrow("locked");
    expect(read).not.toHaveBeenCalled();
    expect(await restarted.load("ip")).toEqual(questions);
    expect(memory.protect).toHaveBeenCalledWith({path:previous.ip.path});
    memory.write.mockRejectedValueOnce(Error("protection failed"));
    await expect(restarted.download("ip", request, () => {}, new AbortController().signal)).rejects.toThrow("protection failed");
    expect(await restarted.list()).toEqual(previous);
    expect(memory.files.size).toBe(1);
    await restarted.download("ip", request, () => {}, new AbortController().signal);
    expect(await restarted.load("ip")).toEqual(questions);
    expect(write).not.toHaveBeenCalled();
  } finally { read.mockRestore(); write.mockRestore(); }
});

it("checks ownership of saved figures, revokes temporary URLs and rejects late image reads", async () => {
  const {d,entry} = await fixture();
  const url = "https://www.kakomon-ai.jp/images/test.svg";
  const questions = [{id:"ip-1", imageUrls:[url]}];
  const revision = hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(questions))));
  const request = async () => Response.json({entry:{...entry,count:1,revision},questions,nextOffset:null,entitlement:rights()});
  memory.native = true;
  await d.download("ip", request, () => {}, new AbortController().signal);
  expect(memory.write.mock.calls.map(([file]) => file.path.split("/")[0])).toEqual(["offline-assets","exams"]);
  expect(await new Downloads(publicKey).load("ip")).toEqual(questions);
  const index = await d.list();
  const asset = index.ip.assets![url];
  expect(memory.protect).toHaveBeenCalledWith({path:asset.path});
  const authorize = vi.spyOn(downloads,"authorize").mockImplementation(() => d.authorize());
  const revoke = vi.spyOn(URL, "revokeObjectURL");
  try {
    const src = await cachedImage(url);
    expect(src).toMatch(/^blob:/);
    expect(await hydrateImages([url])).toEqual([src]);
    await d.updateRights({...rights(token("u2")),userId:"u2"},publicKey);
    expect(revoke).toHaveBeenCalledWith(src);
    await expect(cachedImage(url)).rejects.toThrow();
    await expect(hydrateImages([url])).rejects.toThrow();
    await d.updateRights(rights(),publicKey);
    memory.protect.mockImplementationOnce(async () => {await downloads.invalidate();});
    await expect(cachedImage(url)).rejects.toThrow();
    expect(memory.files.size).toBe(2);
  } finally { authorize.mockRestore(); revoke.mockRestore(); }
});

it.each(["rejected","offline"])("suspends the lease during exchange and verifies it again on %s", async failure => {
  const {d,questions,request} = await fixture();
  await d.download("ip",request,()=>{},new AbortController().signal);
  const lease = (await d.authorize()).access.lease;
  await d.exchangeSession(async () => {
    await expect(d.findQuestion("ip-1")).rejects.toThrow();
    await expect(new Downloads(publicKey).load("ip")).rejects.toThrow();
    return failure === "rejected" ? new Response(null,{status:401}) : null;
  });
  expect((await d.authorize()).access.lease).toBe(lease);
  expect(await new Downloads(publicKey).load("ip")).toEqual(questions);
});

it.each(["success","logout","owner","expiry","signature"])("does not recover the previous lease after %s", async outcome => {
  const {d,request} = await fixture();
  await d.download("ip",request,()=>{},new AbortController().signal);
  if (outcome === "signature") {
    const r = (await d.rights())!;
    r.access.lease += "invalid";
    memory.preferences.set("kakomon:rights:v2", JSON.stringify(r));
  }
  try {
    await d.exchangeSession(async () => {
      if (outcome === "logout") await d.invalidate();
      if (outcome === "owner") memory.preferences.set("kakomon:portable-study:active:v2", JSON.stringify({owner:"u2"}));
      if (outcome === "expiry") vi.spyOn(Date,"now").mockReturnValue(Date.now()+7200000);
      return new Response(null,{status: outcome === "success" ? 200 : 401});
    });
    expect(await d.rights()).toBeNull();
    await expect(new Downloads(publicKey).load("ip")).rejects.toThrow();
    expect(memory.files.size).toBe(1);
  } finally { vi.restoreAllMocks(); }
});

it("revokes the live grant at the signed deadline without another question request", async () => {
  vi.useFakeTimers();
  const dispatchEvent = vi.fn();
  vi.stubGlobal("window", {dispatchEvent});
  try {
    const d = new Downloads(publicKey);
    const now = Date.now();
    await d.updateRights(rights(token("u1",now,now+1000)),publicKey);
    await d.authorize();
    await vi.advanceTimersByTimeAsync(1001);
    await vi.waitFor(() => expect(dispatchEvent).toHaveBeenCalledWith(expect.objectContaining({type:"mobile:offline-rights-changed"})));
    await expect(d.rights()).resolves.toBeNull();
  } finally { vi.useRealTimers(); vi.unstubAllGlobals(); }
});

it("switches FP2 theory and practical together, keeping the old set on a second-part failure", async () => {
  const {d, entry} = await fixture();
  const codes = ["fp2", "material.fp2-practical"];
  async function edition(version: string) {
    return Promise.all(codes.map(async code => {
      const questions = [{id:code+"-1", explanation:version}];
      const revision = hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(questions))));
      return {entry:{...entry, code, count:1, qualification:"fp2", revision}, questions, nextOffset:null, entitlement:rights()};
    }));
  }
  const old = await edition("old"), fresh = await edition("new");
  const save = (parts: typeof old, fail = false) => d.downloadGroup(parts.map(p => p.entry), async path => {
    const params = new URL(path,"https://example.org").searchParams;
    const page = parts.find(p => p.entry.code === params.get("exam"))!;
    expect(params.get("revision")).toBe(page.entry.revision);
    if (fail && page === parts[1]) throw new Error("offline");
    return Response.json(page);
  }, () => {}, new AbortController().signal);
  await expect(save(old, true)).rejects.toThrow("offline");
  expect(await d.list()).toEqual({});
  expect(memory.files.size).toBe(0);
  await save(old);
  const committed = await d.list();
  await expect(save(fresh, true)).rejects.toThrow("offline");
  expect(await d.list()).toEqual(committed);
  expect(memory.files.size).toBe(2);
  for (const part of old) expect(await new Downloads(publicKey).load(part.entry.code)).toEqual(part.questions);
  await save(fresh);
  for (const part of fresh) expect(await d.load(part.entry.code)).toEqual(part.questions);
  expect(memory.files.size).toBe(2);
  await d.removeQualification(codes[1]);
  expect(memory.files.size).toBe(0);
});

it("checks the stored body, owner and signed expiry even if the index remains", async () => {
  const {d,request} = await fixture();
  await d.download("ip",request,()=>{}, {aborted:false} as AbortSignal);
  const {file, until} = await d.open("ip");
  expect(until).toBeGreaterThan(Date.now());
  await d.updateRights({...rights(token("u2")),userId:"u2"},publicKey);
  await expect(d.open("ip")).rejects.toThrow();
  await d.updateRights(rights(),publicKey);
  memory.files.set(file.path,"[]");
  await expect(d.open("ip")).rejects.toThrow("壊れ");
  memory.files.delete(file.path);
  await expect(d.open("ip")).rejects.toThrow();
});

it("does not commit a server revision that changed after opening the catalog", async () => {
  const {d, entry, request} = await fixture();
  await expect(d.downloadGroup([{...entry,revision:"other"}],request,()=>{},new AbortController().signal)).rejects.toThrow("更新");
  expect(memory.files.size).toBe(0);
});

it("allows verified packs without overwriting unreadable history, but never another account's pack", async () => {
  const {d,request}=await fixture();
  await d.download("ip",request,()=>{},new AbortController().signal);
  const {restoreSavedSession} = await import("../src/saved-study");
  const storage = await import("../src/portable-storage");
  const restore = vi.spyOn(storage,"restoreStudy").mockRejectedValue(new Error("corrupt history"));
  try {
    const session = await restoreSavedSession((await d.rights())!.access.userId);
    expect(restore).toHaveBeenCalledWith("u1");
    expect(session).toMatchObject({canPersist:false,owner:null,packOwner:"u1"});
    expect((await d.open("ip")).file.owner).toBe(session.packOwner);
    memory.preferences.set("kakomon:portable-study:active:v2",JSON.stringify({owner:"u2"}));
    expect((await restoreSavedSession("u1")).packOwner).toBeNull();
    await d.invalidate();
    await expect(d.open("ip")).rejects.toThrow("有料会員専用");
  } finally { restore.mockRestore(); }
});
