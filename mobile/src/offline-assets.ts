import { verifiedImageUrls } from "@/lib/verified-image-urls";
import { checkAbort } from "./abort";
import { Capacitor, CapacitorHttp } from "@capacitor/core";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { protectFile, writeProtected } from "./device-protection";
export interface SavedAsset { path: string; sha256: string; bytes: number }
// Native file URLs would outlive the authorization that produced them.
const urlsByPath = new Map<string, string>();
export function releaseAsset(path: string) {
  const url = urlsByPath.get(path);
  if (url) {
    verifiedImageUrls.delete(url);
    URL.revokeObjectURL(url);
  }
  urlsByPath.delete(path);
}
export function releaseAssets() {
  for (const path of urlsByPath.keys()) releaseAsset(path);
}

async function readAsset(asset: SavedAsset) {
  await protectFile(asset.path);
  const saved = await Filesystem.readFile({directory:asset.path.startsWith("images/") ? Directory.Cache : Directory.Data,path:asset.path});
  if (typeof saved.data !== "string" || atob(saved.data).length !== asset.bytes || await assetHash(saved.data) !== asset.sha256) throw new Error("保存画像が壊れています。");
  return saved.data;
}

export async function localAssetSrc(asset: SavedAsset, assertOwner?: () => void) {
  const native = Capacitor.isNativePlatform();
  if (native && !assertOwner) throw new Error("会員権利を確認できません。");
  assertOwner?.();
  const cached = urlsByPath.get(asset.path);
  if (cached) return cached;
  const data = await readAsset(asset);
  assertOwner?.();
  const extension=asset.path.split(".").pop()?.toLowerCase();
  const mime=extension==="mp3"?"audio/mpeg":extension==="pdf"?"application/pdf":extension==="svg"?"image/svg+xml":extension==="jpg"?"image/jpeg":`image/${extension}`;
  if (!native) return `data:${mime};base64,${data}`;
  const existing = urlsByPath.get(asset.path);
  if (existing) return existing;
  const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], {type: mime}));
  if (mime.startsWith("image/")) verifiedImageUrls.add(url);
  urlsByPath.set(asset.path, url);
  return url;
}
export { learningAssetUrls as requiredImages } from "@/lib/learning-assets";
import { learningAssetUrls as requiredImages } from "@/lib/learning-assets";
export const assetHash = async (data: string) => {
  const bytes = Uint8Array.from(atob(data), c=>c.charCodeAt(0));
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)), b=>b.toString(16).padStart(2,"0")).join("");
};
export async function removeAssets(assets: Record<string, SavedAsset>) {
  for (const asset of Object.values(assets)) {
    releaseAsset(asset.path);
    await Filesystem.deleteFile({directory:Directory.Data,path:asset.path}).catch(()=>{});
  }
}
export async function saveAssets(value: unknown, prefix: string, signal: AbortSignal) {
  const assets: Record<string, SavedAsset> = {};
  try {
    for (const [i,url] of requiredImages(value).entries()) {
      checkAbort(signal);
      const r = await CapacitorHttp.get({url,responseType:"arraybuffer",disableRedirects:true,connectTimeout:10000,readTimeout:30000});
      if (r.status !== 200 || typeof r.data !== "string" || !r.data.length || r.data.length > 32*1048576) throw new Error("必須画像を保存できません。");
      const mime = Object.entries(r.headers ?? {}).find(([name]) => name.toLowerCase() === "content-type")?.[1];
      if (mime && /^(?:text\/html|application\/json)/i.test(mime)) throw new Error("教材のファイルを取得できません。");
      const sha256 = await assetHash(r.data), path = `${prefix}/${i}.${new URL(url).pathname.split(".").pop()}`;
      assets[url] = {path,sha256,bytes:atob(r.data).length};
      await writeProtected(path, r.data);
      const saved = await Filesystem.readFile({directory:Directory.Data,path});
      if (typeof saved.data !== "string" || await assetHash(saved.data) !== sha256) throw new Error("保存画像の検証に失敗しました。");
      checkAbort(signal);
    }
    return assets;
  } catch(e) { await removeAssets(assets); throw e; }
}
export async function checkAssets(value: unknown, assets: Record<string, SavedAsset>, signal?: AbortSignal) {
  const urls = requiredImages(value);
  if (urls.length !== Object.keys(assets).length) throw new Error("画像が不足しています。再ダウンロードしてください。");
  for (const url of urls) {
    if (signal) checkAbort(signal);
    const asset = assets[url]; if (!asset) throw new Error("画像が不足しています。");
    await readAsset(asset);
  }
}
