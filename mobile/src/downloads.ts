import { checkAbort } from "./abort";
import { Filesystem, Directory, Encoding } from "@capacitor/filesystem";
import { Preferences } from "@capacitor/preferences";
import type { Question } from "@/lib/questions/types";
import type { CatalogEntry, MobileEntitlement } from "../shared/contracts";
import { protectFile, writeProtected } from "./device-protection";
import { studyOwner } from "./portable-storage";
import { verifyLease } from "./lease";
import { saveAssets, checkAssets, removeAssets, releaseAssets, type SavedAsset } from "./offline-assets";
import pinned from "../config/public.json";
const INDEX = "kakomon:downloads:v2", RIGHTS = "kakomon:rights:v2";
export interface DownloadIndex { [code: string]: { path: string; entry: CatalogEntry; owner: string; assets?: Record<string, SavedAsset> } }
type Part = Pick<CatalogEntry, "code"> & Partial<Pick<CatalogEntry, "revision" | "qualification" | "count">>;
type RequestPage = (path: string) => Promise<Response>;
type Progress = (count: number, total: number, entry: CatalogEntry) => void;
async function discard(file: DownloadIndex[string]) {
  await removeAssets(file.assets ?? {});
  await Filesystem.deleteFile({ directory: Directory.Data, path: file.path }).catch(()=>{});
}
function checkRows(rows: {id: string}[], entry: CatalogEntry) {
  if (!Array.isArray(rows) || !rows.length || rows.length !== entry.count ||
    rows.some(q => typeof q?.id !== "string" || !q.id) || new Set(rows.map(q => q.id)).size !== rows.length)
    throw new Error("問題数が一致しません。");
}
export interface Rights { access: MobileEntitlement; publicKey: string; lastSeen: number; validatedUntil?: number; suspended?: boolean }
async function read<T>(key: string, fallback: T): Promise<T> { return JSON.parse((await Preferences.get({ key })).value ?? JSON.stringify(fallback)) as T; }
export class Downloads {
  constructor(private trustedPublicKey = pinned.leasePublicKey) {}
  private memory = new Map<string,{owner:string;path:string;revision:string;questions:Question[]}>();
  private epoch = 0;
  private revoked = false;
  private exchanging = false;
  private expiry?: ReturnType<typeof setTimeout>;
  private watchExpiry(expiresAt: number) {
    clearTimeout(this.expiry);
    // Re-read the stored lease in case it was renewed while iOS suspended us.
    this.expiry = setTimeout(() => {
      const generation = this.generation;
      void this.authorize().catch(() => {
        if (generation === this.generation) this.clearMemory();
      });
    }, Math.max(0, expiresAt - Date.now()));
  }
  get generation() { return this.epoch; }
  assertCurrent(generation: number) {
    if (generation !== this.epoch || this.revoked || this.exchanging) throw new Error("アカウントが変更されました。問題を選び直してください。");
  }
  async exchangeSession(exchange: () => Promise<Response | null>) {
    if (this.exchanging) throw new Error("ログイン処理中です。");
    this.exchanging = true;
    if (typeof window !== "undefined") window.dispatchEvent(new Event("mobile:session-changing"));
    this.clearMemory();
    const generation = this.generation;
    let accepted = false;
    try {
      // If the app stops after Set-Cookie but before success handling, the
      // previous account's lease must stay inaccessible across a restart.
      const previous = await this.serializeRights(async () => {
        if (this.revoked) return null;
        const r = await read<Rights | null>(RIGHTS, null);
        if (!r || r.suspended) return null;
        await Preferences.set({ key: RIGHTS, value: JSON.stringify({ ...r, suspended: true }) });
        return r;
      });
      try {
        const response = await exchange();
        accepted = !!response?.ok;
        return response;
      } finally {
        if (accepted) await this.invalidate();
        else if (previous) await this.serializeRights(async () => {
          if (generation !== this.generation || this.revoked) return;
          const stored = await read<Rights | null>(RIGHTS, null);
          if (!stored?.suspended || stored.access.lease !== previous.access.lease) return;
          try { await this.verifyRights(previous); }
          catch { await this.clearRights(); return; }
          if (generation === this.generation) await this.saveVerified(previous);
        });
      }
    } finally {
      this.exchanging = false;
      this.epoch++;
      if (!accepted && typeof window !== "undefined") window.dispatchEvent(new Event("mobile:session-unchanged"));
    }
  }
  private queue: Promise<unknown> = Promise.resolve();
  private rightsQueue: Promise<unknown> = Promise.resolve();
  private serialize<T>(fn: () => Promise<T>): Promise<T> { const p = this.queue.then(fn); this.queue = p.catch(()=>{}); return p; }
  private serializeRights<T>(fn: () => Promise<T>): Promise<T> { const p = this.rightsQueue.then(fn); this.rightsQueue = p.catch(()=>{}); return p; }
  list() { return read<DownloadIndex>(INDEX, {}); }
  async rights() {
    if (this.revoked || this.exchanging) return null;
    const rights = await read<Rights | null>(RIGHTS, null);
    return rights?.suspended ? null : rights;
  }
  private async verifyRights(r: Rights) {
    const owner = r.access.userId;
    if (!owner || !r.access.entitled || await studyOwner(owner) !== owner) throw new Error("アカウントが変更されました。");
    if (!this.trustedPublicKey || r.publicKey !== this.trustedPublicKey) throw new Error("配布用の権利検証キーを確認できません。");
    const lease = await verifyLease(r.access.lease, this.trustedPublicKey, owner, Date.now(), r.lastSeen);
    r.validatedUntil = lease.expiresAt;
  }
  private async saveVerified(r: Rights) {
    r.lastSeen = Math.max(Date.now(), r.lastSeen);
    await Preferences.set({ key: RIGHTS, value: JSON.stringify(r) });
    if (r.validatedUntil && !this.revoked) this.watchExpiry(r.validatedUntil);
  }
  private checkRights(mode: "study" | "list") { return this.serializeRights(async () => {
    const r = await this.rights();
    if (!r?.access.userId || !r.access.entitled) throw new Error("事前ダウンロードは有料会員専用です。");
    try { await this.verifyRights(r); }
    catch (error) {
      // A list refresh must leave the owner available for renewal.
      if (mode === "study") await this.clearRights();
      throw error;
    }
    if (mode === "study") await this.saveVerified(r);
    return r;
  }); }
  authorize() { return this.checkRights("study"); }
  updateRights(access: MobileEntitlement, publicKey: string) { return this.serializeRights(async () => {
    const old = await this.rights();
    if (this.exchanging) return;
    if (!access.entitled || !access.userId || old?.access.userId && old.access.userId !== access.userId) await this.clearRights();
    if (access.entitled && access.userId) {
      let expiresAt: number;
      try {
        if (!this.trustedPublicKey || publicKey !== this.trustedPublicKey) throw new Error("配布用の権利検証キーが未設定です。");
        expiresAt = (await verifyLease(access.lease, this.trustedPublicKey, access.userId)).expiresAt;
      } catch (error) { await this.clearRights(); throw error; }
      await Preferences.set({ key: RIGHTS, value: JSON.stringify({ access, publicKey, lastSeen: Date.now() }) });
      this.revoked = false;
      this.watchExpiry(expiresAt);
      if (typeof window !== "undefined") window.dispatchEvent(new Event("mobile:lease-renewed"));
    }
  }); }
  private clearMemory() {
    clearTimeout(this.expiry);
    this.epoch++;
    this.memory.clear();
    releaseAssets();
    if (typeof window !== "undefined") window.dispatchEvent(new Event("mobile:offline-rights-changed"));
  }
  private revoke() {
    this.revoked = true;
    this.clearMemory();
  }
  private clearRights() {
    this.revoke();
    return Preferences.remove({ key: RIGHTS });
  }
  invalidate() {
    this.revoke();
    return this.serializeRights(async () => {
      this.revoked = true;
      await Preferences.remove({ key: RIGHTS });
    });
  }
  inspect(code: string, signal: AbortSignal) {
    return this.readPack<Question>(code, "list", signal);
  }
  open<T = Question>(code: string, signal?: AbortSignal) {
    return this.readPack<T>(code, "study", signal);
  }
  private async readPack<T>(code: string, mode: "study" | "list", signal?: AbortSignal) {
    const generation = this.generation;
    const r = await this.checkRights(mode), entry = (await this.list())[code];
    if (!entry || entry.entry.code !== code || entry.owner !== r.access.userId) throw new Error("この資格を先にダウンロードしてください。");
    this.assertCurrent(generation);
    await protectFile(entry.path);
    const data = await Filesystem.readFile({ directory: Directory.Data, path: entry.path, encoding: Encoding.UTF8 })
      .catch(() => { throw new Error("保存した問題を読み込めません。再ダウンロードしてください。"); });
    if (typeof data.data !== "string") throw new Error("保存内容を確認できません。");
    const hash = hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(data.data)));
    if (hash !== entry.entry.revision) throw new Error("保存内容が壊れています。再ダウンロードしてください。");
    const questions: { id: string }[] = JSON.parse(data.data);
    checkRows(questions, entry.entry);
    if (code.startsWith("library.") && !entry.entry.paper) throw new Error("原紙を再ダウンロードしてください。");
    await checkAssets(questions, entry.assets ?? {}, signal);
    const current = await this.checkRights(mode);
    if (current.access.userId !== r.access.userId || (await this.list())[code]?.path !== entry.path) throw new Error("アカウントが変更されました。問題を選び直してください。");
    this.assertCurrent(generation);
    if (mode === "study" && !code.startsWith("library.") && !code.startsWith("material.")) {
      this.memory.set(code, {owner:entry.owner, path:entry.path, revision:entry.entry.revision, questions:questions as Question[]});
    }
    return { questions: questions as T[], file: entry, until: current.validatedUntil };
  }
  async load<T = Question>(code: string): Promise<T[]> {
    return (await this.open<T>(code)).questions;
  }
  async findQuestion(id:string):Promise<Question|null> {
    const generation = this.generation;
    const rights = await this.authorize();
    const entries=await this.list();
    const code=Object.keys(entries).find(code=>!code.startsWith("library.")&&!code.startsWith("material.")&&id.startsWith(code+"-"));
    this.assertCurrent(generation);
    if(!code || entries[code].owner !== rights.access.userId)return null;
    const cached=this.memory.get(code);
    const questions = cached && cached.owner === rights.access.userId && cached.path === entries[code].path &&
      cached.revision === entries[code].entry.revision ? cached.questions : await this.load(code);
    this.assertCurrent(generation);
    return questions.find(q=>q.id===id)??null;
  }
  remove(code: string, whole = false) { return this.serialize(async () => {
    const index = await this.list();
    const qualification = whole && index[code]?.entry.qualification;
    const removed = Object.values(index).filter(file => file.entry.code === code ||
      (qualification && file.entry.qualification === qualification));
    for (const {entry} of removed) {
      this.memory.delete(entry.code);
      delete index[entry.code];
    }
    await Preferences.set({ key: INDEX, value: JSON.stringify(index) });
    for (const file of removed) await discard(file);
  }); }
  removeQualification(code: string) { return this.remove(code, true); }

  download(code: string, request: RequestPage, progress: Progress, signal: AbortSignal) {
    return this.downloadGroup([{code}], request, progress, signal);
  }

  // One index write publishes the whole qualification. Even a same-revision
  // retry writes fresh paths, so an interrupted update leaves the old set usable.
  downloadGroup(parts: Part[], request: RequestPage, progress: Progress, signal: AbortSignal) {
    const generation = this.generation;
    return this.serialize(async () => {
      this.assertCurrent(generation);
      const owner = (await this.authorize()).access.userId!;
      if (!parts.length || new Set(parts.map(p => p.code)).size !== parts.length ||
          parts.some(p => p.qualification !== parts[0].qualification)) throw new Error("教材の組合せを確認できません。");
      const staged: DownloadIndex = {};
      const index = await this.list();
      try {
        for (const part of parts) {
          checkAbort(signal);
          staged[part.code] = await this.stage(part, generation, owner, request, progress, signal);
        }
        if ((await this.authorize()).access.userId !== owner) throw new Error("アカウントが変更されました。保存をやり直してください。");
        this.assertCurrent(generation);
        checkAbort(signal);
        await Preferences.set({ key: INDEX, value: JSON.stringify({...index, ...staged}) });
      } catch (error) {
        const current = await this.list().catch(() => null);
        for (const file of Object.values(staged)) {
          if (current && current[file.entry.code]?.path !== file.path) await discard(file);
        }
        throw error;
      }
      for (const {code} of parts) {
        this.memory.delete(code);
        if (index[code]) await discard(index[code]);
      }
    });
  }
  private async stage(part: Part, generation: number, owner: string, request: RequestPage, progress: Progress, signal: AbortSignal) {
    const code = part.code;
    let offset: number | null = 0, entry: CatalogEntry | undefined;
    const questions: Question[] = [];
    while (offset !== null) {
      checkAbort(signal);
      if ((await this.authorize()).access.userId !== owner) throw new Error("アカウントが変更されました。保存をやり直してください。");
      this.assertCurrent(generation);
      const revision: string | undefined = part.revision ?? entry?.revision;
      const response = await request(`/api/mobile/download?exam=${encodeURIComponent(code)}&offset=${offset}${revision ? `&revision=${revision}` : ""}`);
      this.assertCurrent(generation);
      if (response.status === 403 || response.status === 401) await this.invalidate();
      if (!response.ok) throw new Error("ダウンロードできません。通信・会員状態を確認してください。");
      const page = await response.json() as { entry: CatalogEntry; questions: Question[]; nextOffset: number | null; entitlement: MobileEntitlement };
      if (!page.entitlement.entitled || page.entitlement.userId !== owner || page.entry.code !== code
        || revision && revision !== page.entry.revision
        || part.qualification && part.qualification !== page.entry.qualification
        || part.count !== undefined && part.count !== page.entry.count || !Array.isArray(page.questions) || page.questions.length > 10
        || page.nextOffset !== null && page.nextOffset !== offset + page.questions.length || page.nextOffset === offset) throw new Error("問題の更新を確認してやり直してください。");
      entry = page.entry; questions.push(...page.questions); offset = page.nextOffset;
      if (questions.length > entry.count) throw new Error("問題数が一致しません。");
      progress(questions.length, entry.count, entry);
    }
    checkAbort(signal);
    this.assertCurrent(generation);
    if (!entry) throw new Error("教材がありません。");
    checkRows(questions, entry);
    const data = JSON.stringify(questions);
    if (hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(data))) !== entry.revision) throw new Error("問題の検証に失敗しました。");
    const suffix = hex(crypto.getRandomValues(new Uint8Array(8)).buffer);
    const path = `exams/${code}-${entry.revision}-${suffix}.json`;
    const assets = await saveAssets(questions, `offline-assets/${code}-${suffix}`, signal);
    const file = {path, entry, owner, assets};
    try {
      this.assertCurrent(generation);
      await writeProtected(path, data);
      checkAbort(signal);
      this.assertCurrent(generation);
      const saved = await Filesystem.readFile({ directory: Directory.Data, path, encoding: Encoding.UTF8 });
      if (saved.data !== data) throw new Error("保存した問題を確認できません。");
      return file;
    } catch (error) {
      await discard(file);
      throw error;
    }
  }
}
export function hex(buffer: ArrayBuffer) { return Array.from(new Uint8Array(buffer), b=>b.toString(16).padStart(2,"0")).join(""); }
export const downloads = new Downloads();
