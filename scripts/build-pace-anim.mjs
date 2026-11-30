#!/usr/bin/env node
// Builds the progress chihuahua's looping clips for the home track.
//
// Input : public/images/home/pace-anim/<state>/<n>.png   (transparent frames, any size)
// Output: public/images/home/pace-anim/<state>.webp      (one horizontal strip per state)
//         public/images/home/pace-anim/fallback/*.webp   (small stills from the room art)
//         lib/home/pace-anim.generated.json              (states and frame counts)
//
// Every frame of a state is cropped to the union of the frames' visible pixels so
// the clip does not wobble, then placed bottom-centred on a square cell so the
// paws stay on the trail. Usage: node scripts/build-pace-anim.mjs
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ANIM_DIR = path.join(ROOT, "public/images/home/pace-anim");
const MANIFEST = path.join(ROOT, "lib/home/pace-anim.generated.json");
const FRAME = 144;
const STATES = ["run", "sleep", "play", "eat"];
const FALLBACKS = {
  sleep: "public/images/home/room-chihuahuas/home/cream-cushion-sleep.png",
  play: "public/images/home/room-chihuahuas/home/cream-ball-play.png",
};

async function visibleBox(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let left = info.width, top = info.height, right = -1, bottom = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 8) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }
  return right < 0 ? null : { left, top, right, bottom, width: info.width, height: info.height };
}

async function cells(files) {
  const boxes = (await Promise.all(files.map(visibleBox))).filter(Boolean);
  if (!boxes.length) throw new Error(`no visible pixels in ${files[0]}`);
  const union = boxes.reduce((a, b) => ({ left: Math.min(a.left, b.left), top: Math.min(a.top, b.top),
    right: Math.max(a.right, b.right), bottom: Math.max(a.bottom, b.bottom) }));
  const width = union.right - union.left + 1;
  const height = union.bottom - union.top + 1;
  const scale = (FRAME - 4) / Math.max(width, height);
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  return Promise.all(files.map(async file => {
    const meta = await sharp(file).metadata();
    const crop = { left: union.left, top: union.top,
      width: Math.min(width, meta.width - union.left), height: Math.min(height, meta.height - union.top) };
    const body = await sharp(file).ensureAlpha().extract(crop).resize(w, h, { fit: "fill" }).png().toBuffer();
    return sharp({ create: { width: FRAME, height: FRAME, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: body, left: Math.round((FRAME - w) / 2), top: FRAME - h - 1 }]).png().toBuffer();
  }));
}

async function strip(frames, out) {
  const image = await sharp({ create: { width: FRAME * frames.length, height: FRAME, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(frames.map((input, index) => ({ input, left: index * FRAME, top: 0 })))
    .webp({ quality: 82, alphaQuality: 90, effort: 6 }).toBuffer();
  writeFileSync(out, image);
  return createHash("sha256").update(image).digest("hex").slice(0, 10);
}

const numbered = dir => readdirSync(dir).filter(name => /^\d+\.png$/i.test(name))
  .sort((a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10)).map(name => path.join(dir, name));

mkdirSync(path.join(ANIM_DIR, "fallback"), { recursive: true });
const states = {};
for (const state of STATES) {
  const dir = path.join(ANIM_DIR, state);
  const files = existsSync(dir) && statSync(dir).isDirectory() ? numbered(dir) : [];
  if (!files.length) continue;
  const version = await strip(await cells(files), path.join(ANIM_DIR, `${state}.webp`));
  states[state] = { src: `/images/home/pace-anim/${state}.webp?v=${version}`, frames: files.length };
  console.log(`${state}: ${files.length} frames`);
}
const fallback = {};
for (const [state, source] of Object.entries(FALLBACKS)) {
  const version = await strip(await cells([path.join(ROOT, source)]), path.join(ANIM_DIR, "fallback", `${state}.webp`));
  fallback[state] = { src: `/images/home/pace-anim/fallback/${state}.webp?v=${version}`, frames: 1 };
}
writeFileSync(MANIFEST, JSON.stringify({ frameSize: FRAME, states, fallback }, null, 2) + "\n");
console.log(`wrote ${path.relative(ROOT, MANIFEST)} (${Object.keys(states).length} generated states)`);
