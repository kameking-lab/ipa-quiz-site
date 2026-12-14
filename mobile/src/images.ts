import { Capacitor, CapacitorHttp } from "@capacitor/core";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Preferences } from "@capacitor/preferences";
import { downloads, hex, type DownloadIndex } from "./downloads";
import { protectFile, writeProtected } from "./device-protection";
import { assetHash, localAssetSrc, releaseAsset, requiredImages, type SavedAsset } from "./offline-assets";
const ORIGIN = "https://www.kakomon-ai.jp", KEY="kakomon:image-cache:v1", MAX_BYTES=100*1048576;
interface Cached { path: string; bytes: number; at: number; owner?: string; sha256?: string }
let queue: Promise<unknown>=Promise.resolve();
const pending = new Map<string,Promise<string>>();
export function imageUrl(raw: string): string | null {
  try { const u=new URL(raw,ORIGIN); return u.origin===ORIGIN && !u.pathname.startsWith("/api/") && /\.(png|jpe?g|webp|gif|svg)$/i.test(u.pathname) ? u.href : null; } catch { return null; }
}
export function cachedImage(raw: string): Promise<string> {
  const url=imageUrl(raw); if (!url) return Promise.resolve(raw);
  return offlineOrCached(url);
}
async function authorizedAssets(generation: number, entries: DownloadIndex) {
  const rights = await downloads.authorize();
  const files = Object.values(entries).filter(entry => entry.owner === rights.access.userId)
    .flatMap(entry => Object.entries(entry.assets ?? {}));
  const assets = new Map(files);
  const paths = new Set(files.map(([, asset]) => asset.path));
  const assertOwner = () => {
    downloads.assertCurrent(generation);
    if (!rights.validatedUntil || Date.now() >= rights.validatedUntil) throw new Error("有料会員の権利期限が切れました。");
  };
  assertOwner();
  return { assets, paths, assertOwner, owner: rights.access.userId! };
}

// Only known public UI directories share native file URLs across users.
// Unknown images, including legacy diagrams outside a pack, require a lease.
function publicImage(url: string) {
  return /^\/(?:brand|mascot|images\/(?:home|billing|pet-v1))\//.test(new URL(url).pathname);
}

async function offlineOrCached(url: string): Promise<string> {
  const generation = downloads.generation;
  const index = await downloads.list();
  const inPack = Object.values(index).some(entry => entry.assets?.[url]);
  const permit = inPack || !publicImage(url) ? await authorizedAssets(generation, index) : null;
  if (inPack) {
    const asset = permit?.assets.get(url);
    if (!asset || !permit) throw new Error("この資格を先にダウンロードしてください。");
    return localAssetSrc(asset, permit.assertOwner);
  }
  const key = permit ? JSON.stringify([permit.owner, url]) : url;
  const requestKey = JSON.stringify([generation, key]);
  const existing = pending.get(requestKey);
  if (existing) return existing;
  const job = queue.then(async () => {
    permit?.assertOwner();
    const index = JSON.parse((await Preferences.get({key: KEY})).value ?? "{}") as Record<string, Cached>;
    const extension = new URL(url).pathname.split(".").pop()!.toLowerCase();
    const path = `images/${hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key)))}.${extension}`;
    let entry: Cached | undefined = index[key];
    if (entry && (entry.path !== path || entry.owner !== permit?.owner)) entry = undefined;
    if (entry) {
      try { await Filesystem.stat({directory: Directory.Cache, path}); }
      catch { releaseAsset(path); entry = undefined; }
    }
    if (!entry) {
      if (!Capacitor.isNativePlatform()) return url;
      permit?.assertOwner();
      const result = await CapacitorHttp.get({url, responseType:"arraybuffer", disableRedirects:true, connectTimeout:10000, readTimeout:20000});
      if (result.status !== 200 || typeof result.data !== "string" || !result.data.length || result.data.length > 8*1048576) throw new Error("画像を取得できません。");
      const sha256 = permit ? await assetHash(result.data) : undefined;
      permit?.assertOwner();
      await writeProtected(path, result.data);
      entry = {path, bytes: atob(result.data).length, at: Date.now(), owner: permit?.owner, sha256};
      index[key] = entry;
    }
    permit?.assertOwner();
    if (!permit) await protectFile(path);
    entry.at = Date.now();
    // Never attribute an unowned legacy file to the current user. Replace it
    // from the origin and commit the new index before retiring old bytes.
    const retired: string[] = [];
    if (permit && index[url]) {
      retired.push(index[url].path);
      delete index[url];
    }
    let total = Object.values(index).reduce((n,e) => n + e.bytes, 0);
    for (const [id,value] of Object.entries(index).sort((a,b) => a[1].at - b[1].at)) {
      if (total <= MAX_BYTES) break;
      if (id === key) continue;
      retired.push(value.path);
      delete index[id];
      total -= value.bytes;
    }
    permit?.assertOwner();
    await Preferences.set({key: KEY, value: JSON.stringify(index)});
    for (const oldPath of retired) {
      if (oldPath === path) continue;
      releaseAsset(oldPath);
      await Filesystem.deleteFile({directory: Directory.Cache, path: oldPath}).catch(()=>{});
    }
    if (permit) {
      if (!entry.sha256) throw new Error("保存画像を確認できません。");
      return localAssetSrc({...entry, sha256: entry.sha256}, permit.assertOwner);
    }
    return Capacitor.convertFileSrc((await Filesystem.getUri({directory: Directory.Cache, path})).uri);
  }).catch(error => {
    if (permit) throw error;
    return url;
  }).finally(() => pending.delete(requestKey));
  queue = job.catch(()=>{});
  pending.set(requestKey, job);
  return job;
}
// Use only the files verified with this particular edition. A different pack
// (or another account) can have a different figure at the very same URL.
export async function hydrateImages<T>(value: T, assets?: Record<string, SavedAsset>): Promise<T> {
  const generation = downloads.generation;
  const permit = Capacitor.isNativePlatform() ? await authorizedAssets(generation, await downloads.list()) : null;
  const sources = new Map<string, string>();
  for (const url of requiredImages(value)) {
    const asset = assets ? assets[url] : permit?.assets.get(url);
    if (!asset) throw new Error("図表が不足しています。再ダウンロードしてください。");
    if (permit && !permit.paths.has(asset.path)) throw new Error("この資格を先にダウンロードしてください。");
    sources.set(url, await localAssetSrc(asset, permit?.assertOwner));
  }
  if (!sources.size) return value;
  function resolve(raw: string) {
    try { return sources.get(new URL(raw, ORIGIN).href) ?? raw; } catch { return raw; }
  }
  function visit(v: unknown): unknown {
    if (typeof v === "string") {
      if (v.startsWith("data:")) return v;
      if (v.includes("![")) return v.replace(/(!\[[^\]]*\]\()([^\s)]+)/g,
        (_, prefix: string, url: string) => prefix + resolve(url));
      return resolve(v);
    }
    if (Array.isArray(v)) return v.map(visit);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k,w])=>[k,visit(w)]));
    return v;
  }
  const result = visit(value) as T;
  permit?.assertOwner();
  return result;
}
