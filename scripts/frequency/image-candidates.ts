import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import type { Question } from "@/lib/questions/types";
import type { FrequencyQuestion } from "./corpus";

interface Fingerprint {
  sha256: string;
  visual?: { bits: number[]; aspect: number };
}

export type ImageMatch = "exact" | "near";

export function questionImageReferences(q: Question) {
  const text = [q.question, q.originalContent?.body, ...Object.values(q.choices ?? {}),
    ...Object.values(q.originalContent?.choices ?? {}), ...(q.originalContent?.sharedPassages ?? []).map(p => p.text)];
  const refs = [...(q.imageUrls ?? []), ...Object.values(q.choiceImageUrls ?? {})];
  for (const value of text) {
    if (typeof value !== "string") continue;
    for (const match of value.matchAll(/!\[[^\]\n]*\]\(\s*(?:<([^>\n]+)>|([^\s)]+))|<img\b[^>]*?\bsrc\s*=\s*["']([^"']+)["']/giu)) {
      refs.push(match[1] ?? match[2] ?? match[3]);
    }
  }
  return [...new Set(refs.filter(ref => typeof ref === "string").map(ref => ref.trim()).filter(Boolean))];
}

function assetPaths(reference: string) {
  // Resolve this site's absolute URLs and local paths. Never download external assets.
  const url = reference.replace(/^https?:\/\/(?:www\.)?kakomon-ai\.jp(?=\/)/iu, "");
  if (/^(?:[\w+.-]+:|\/\/)/u.test(url)) return [];
  let path: string;
  try {
    path = decodeURIComponent(url.split(/[?#]/u, 1)[0]).replace(/^\/+|^\.\//gu, "");
  } catch {
    return [];
  }
  if (!/\.(?:avif|gif|jpe?g|png|svg|webp|bmp|tiff?)$/iu.test(path) ||
      path.split("/").some(part => part === "..") || /[\x00-\x1f\\]/u.test(path)) return [];
  const khk = /^api\/qualification-assets\/khk-kagaku\/([^/]+)$/u.exec(path);
  if (khk) return ["data/exam-library/source-packs/khk-kagaku/images/" + khk[1]];
  return ["public/" + path, "private-assets/" + path];
}

// A sparse checkout can omit tracked images. Read the original bytes from HEAD
// in one batch process without expanding the checkout or fetching any objects.
class GitBlobs {
  private readonly child;
  private readonly output;
  private buffer: Buffer = Buffer.alloc(0);

  constructor(root: string) {
    this.child = spawn("git", ["-C", root, "cat-file", "--batch"], {
      env: { ...process.env, GIT_NO_LAZY_FETCH: "1" },
      stdio: ["pipe", "pipe", "inherit"],
    });
    this.output = this.child.stdout[Symbol.asyncIterator]();
  }

  private async fill() {
    const chunk = await this.output.next();
    if (chunk.done) throw new Error("画像の Git オブジェクトの読込が途中で終了しました。");
    this.buffer = chunk.value;
  }

  async read(path: string): Promise<Buffer | undefined> {
    await new Promise<void>((resolve, reject) => {
      this.child.stdin.write("HEAD:" + path + "\n", error => error ? reject(error) : resolve());
    });
    let header = "";
    let newline: number;
    while ((newline = this.buffer.indexOf(10)) === -1) {
      header += this.buffer.toString("utf8");
      await this.fill();
    }
    header += this.buffer.toString("utf8", 0, newline);
    this.buffer = this.buffer.subarray(newline + 1);
    if (header.endsWith(" missing")) return undefined;
    const match = /^[a-f0-9]+ blob (\d+)$/u.exec(header);
    if (!match) throw new Error("予期しない画像の Git オブジェクト: " + header);
    const bytes = Buffer.alloc(Number(match[1]));
    let offset = 0;
    while (offset < bytes.length) {
      if (!this.buffer.length) await this.fill();
      const length = this.buffer.copy(bytes, offset);
      offset += length;
      this.buffer = this.buffer.subarray(length);
    }
    if (!this.buffer.length) await this.fill();
    if (this.buffer[0] !== 10) throw new Error("画像の Git オブジェクトの終端が不正です。");
    this.buffer = this.buffer.subarray(1);
    return bytes;
  }

  close() {
    this.child.stdin.end();
  }
}

function bitCount(value: number) {
  let bits = value >>> 0;
  bits -= (bits >>> 1) & 0x55555555;
  bits = (bits & 0x33333333) + ((bits >>> 2) & 0x33333333);
  return Math.imul((bits + (bits >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
}

async function fingerprint(bytes: Buffer): Promise<Fingerprint> {
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const image = sharp(bytes, { limitInputPixels: 40_000_000 });
  try {
    const { autoOrient } = await image.metadata();
    const pixels = await image.autoOrient().flatten({ background: "#fff" }).resize(9, 9, { fit: "fill" })
      .toColourspace("b-w").raw().toBuffer();
    const bits = [0, 0, 0, 0];
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const pixel = y * 9 + x;
        const word = y >> 2;
        bits[word] = (bits[word] << 1) | +(pixels[pixel] > pixels[pixel + 1]);
        bits[word + 2] = (bits[word + 2] << 1) | +(pixels[pixel] > pixels[pixel + 9]);
      }
    }
    const ones = bits.reduce((total, word) => total + bitCount(word), 0);
    // Flat images and nearly constant hashes are too ambiguous for perceptual matching.
    if (!autoOrient || Math.max(...pixels) - Math.min(...pixels) < 20 || ones < 8 || ones > 120) return { sha256 };
    return { sha256, visual: { bits, aspect: autoOrient.width / autoOrient.height } };
  } catch {
    return { sha256 };
  }
}

export class QuestionImages {
  private readonly cache = new Map<string, Fingerprint | undefined>();
  private readonly git;

  constructor(private readonly root: string, useGit = false) {
    this.git = useGit ? new GitBlobs(root) : undefined;
  }

  // Await each lookup before issuing another one to keep the Git batch stream in order.
  async get(reference: string) {
    if (this.cache.has(reference)) return this.cache.get(reference);
    const paths = assetPaths(reference);
    let bytes: Buffer | undefined;
    for (const path of paths) {
      bytes = await readFile(join(this.root, path)).catch((error: NodeJS.ErrnoException) => {
        if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
        return undefined;
      });
      if (bytes) break;
    }
    if (!bytes && this.git) {
      for (const path of paths) {
        bytes = await this.git.read(path);
        if (bytes) break;
      }
    }
    // A Git LFS pointer is a reference, not the image content.
    const result = bytes?.length && !bytes.subarray(0, 43).toString().startsWith("version https://git-lfs.github.com/spec/v1")
      ? await fingerprint(bytes) : undefined;
    this.cache.set(reference, result);
    return result;
  }

  close() {
    this.git?.close();
  }
}

export function questionPairKey(a: number, b: number) {
  return a < b ? a + "/" + b : b + "/" + a;
}

interface ImageGroup {
  hash: Fingerprint;
  members: number[];
}

export async function findImagePairs(rows: readonly FrequencyQuestion[], images: QuestionImages, from: number) {
  const sections = new Map<Question["session"], Map<string, ImageGroup>>();
  const pairs = new Map<string, { a: number; b: number; match: ImageMatch }>();
  const withImages = new Set<number>();
  const references = new Set<string>();
  const missing = new Set<string>();
  const exactOnly = new Set<string>();
  function record(a: number, b: number, match: ImageMatch) {
    if (rows[a].sitting.id === rows[b].sitting.id || Math.max(rows[a].sitting.year, rows[b].sitting.year) < from) return;
    const key = questionPairKey(a, b);
    if (match === "exact" || !pairs.has(key)) pairs.set(key, { a, b, match });
  }

  for (const [index, { question, sitting }] of rows.entries()) {
    if (sitting.kind !== "sitting") continue;
    const hashes = sections.get(question.session) ?? new Map<string, ImageGroup>();
    sections.set(question.session, hashes);
    const seen = new Set<string>();
    for (const ref of questionImageReferences(question)) {
      references.add(ref);
      const hash = await images.get(ref);
      if (!hash) {
        missing.add(ref);
        continue;
      }
      withImages.add(index);
      if (!hash.visual) exactOnly.add(ref);
      if (seen.has(hash.sha256)) continue;
      seen.add(hash.sha256);
      const entry = hashes.get(hash.sha256) ?? { hash, members: [] };
      entry.members.push(index);
      hashes.set(hash.sha256, entry);
    }
  }

  for (const hashes of sections.values()) {
    const earlier: { visual: NonNullable<Fingerprint["visual"]>; members: number[] }[] = [];
    for (const { hash, members } of hashes.values()) {
      for (const [i, a] of members.entries()) {
        for (let j = 0; j < i; j++) record(a, members[j], "exact");
      }
      const visual = hash.visual;
      if (!visual) continue;
      for (const other of earlier) {
        if (Math.max(visual.aspect, other.visual.aspect) > 1.15 * Math.min(visual.aspect, other.visual.aspect)) continue;
        let distance = 0;
        for (let i = 0; i < 4 && distance <= 6; i++) distance += bitCount(visual.bits[i] ^ other.visual.bits[i]);
        if (distance > 6) continue;
        for (const a of members) {
          for (const b of other.members) record(a, b, "near");
        }
      }
      earlier.push({ visual, members });
    }
  }

  return { pairs, withImages, references, missing, exactOnly };
}
