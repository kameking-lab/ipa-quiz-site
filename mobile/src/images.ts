import { Capacitor, CapacitorHttp } from "@capacitor/core";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Preferences } from "@capacitor/preferences";
import { downloads, hex } from "./downloads";
import { localAssetSrc, requiredImages, type SavedAsset } from "./offline-assets";
const ORIGIN = "https://www.kakomon-ai.jp", KEY="kakomon:image-cache:v1", MAX_BYTES=100*1048576;
interface Cached { path: string; bytes: number; at: number }
let queue: Promise<unknown>=Promise.resolve();
const pending = new Map<string,Promise<string>>();
export function imageUrl(raw: string): string | null {
  try { const u=new URL(raw,ORIGIN); return u.origin===ORIGIN && !u.pathname.startsWith("/api/") && /\.(png|jpe?g|webp|gif|svg)$/i.test(u.pathname) ? u.href : null; } catch { return null; }
}
export function cachedImage(raw: string): Promise<string> {
  const url=imageUrl(raw); if (!url) return Promise.resolve(raw);
  return offlineOrCached(url);
}
async function offlineOrCached(url: string): Promise<string> {
  const index = await downloads.list();
  if (Object.values(index).some(e => e.assets?.[url])) {
    const rights = await downloads.authorize();
    const asset = Object.values(index).find(e => e.owner === rights.access.userId && e.assets?.[url])?.assets?.[url];
    if (asset) return localAssetSrc(asset);
  }
  if (pending.has(url)) return pending.get(url)!;
  const job=queue.then(async()=>{
    const index=JSON.parse((await Preferences.get({ key:KEY })).value ?? "{}") as Record<string,Cached>;
    let entry:Cached|undefined=index[url];
    // iOS may purge Directory.Cache without removing the Preferences index.
    if(entry) {
      try { await Filesystem.stat({directory:Directory.Cache,path:entry.path}); }
      catch { delete index[url];entry=undefined; }
    }
    if (!entry) {
      if (!Capacitor.isNativePlatform()) return url;
      const result=await CapacitorHttp.get({ url,responseType:"arraybuffer",disableRedirects:true,connectTimeout:10000,readTimeout:20000 });
      if (result.status!==200 || typeof result.data!=="string" || result.data.length>8*1048576) throw new Error("画像を取得できません。");
      const extension=new URL(url).pathname.match(/\.(png|jpe?g|webp|gif|svg)$/i)![1].toLowerCase();
      const path=`images/${hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(url)))}.${extension}`;
      await Filesystem.writeFile({ directory:Directory.Cache,path,data:result.data,recursive:true });
      entry={ path,bytes:Math.ceil(result.data.length*3/4),at:Date.now() }; index[url]=entry;
    }
    entry.at=Date.now();
    let total=Object.values(index).reduce((n,e)=>n+e.bytes,0);
    for (const [key,value] of Object.entries(index).sort((a,b)=>a[1].at-b[1].at)) {
      if (total<=MAX_BYTES) break;
      if (key===url) continue;
      await Filesystem.deleteFile({ directory:Directory.Cache,path:value.path }).catch(()=>{}); delete index[key]; total-=value.bytes;
    }
    await Preferences.set({ key:KEY,value:JSON.stringify(index) });
    return Capacitor.convertFileSrc((await Filesystem.getUri({ directory:Directory.Cache,path:entry.path })).uri);
  }).catch(()=>url);
  queue=job.catch(()=>{}); pending.set(url,job); void job.finally(()=>pending.delete(url)); return job;
}
// Use only the files verified with this particular edition. A different pack
// (or another account) can have a different figure at the very same URL.
export async function hydrateImages<T>(value: T, assets: Record<string, SavedAsset> = {}): Promise<T> {
  const sources = new Map<string, string>();
  for (const url of requiredImages(value)) {
    if (!assets[url]) throw new Error("図表が不足しています。再ダウンロードしてください。");
    sources.set(url, await localAssetSrc(assets[url]));
  }
  if (!sources.size) return value;
  function resolve(raw: string) {
    try { return sources.get(new URL(raw, ORIGIN).href) ?? raw; } catch { return raw; }
  }
  // react-markdown rejects custom schemes. Only shorten the native file URL
  // returned for a verified image in this pack, never arbitrary Markdown URLs.
  function markdownImage(raw: string) {
    const src = resolve(raw);
    if (src !== raw && src.startsWith("capacitor://localhost/_capacitor_file_/")) {
      return new URL(src).pathname;
    }
    return src;
  }
  function visit(v: unknown): unknown {
    if (typeof v === "string") {
      if (v.startsWith("data:")) return v;
      if (v.includes("![")) return v.replace(/(!\[[^\]]*\]\()([^\s)]+)/g,
        (_, prefix: string, url: string) => prefix + markdownImage(url));
      return resolve(v);
    }
    if (Array.isArray(v)) return v.map(visit);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k,w])=>[k,visit(w)]));
    return v;
  }
  return visit(value) as T;
}
