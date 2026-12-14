import test from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { checkRepository } from './asc_repository_check.mjs';

async function fixture(fn) {
  const root = await mkdtemp(path.join(tmpdir(), 'asc9-images-'));
  try {
    await mkdir(path.join(root, 'asc'));
    const configPath = path.join(root, 'asc/capture.json');
    await cp(new URL('../asc/capture.json', import.meta.url), configPath);
    const directory = path.join(root, 'fastlane/screenshots');
    await cp(new URL('../fastlane/screenshots/', import.meta.url), directory, { recursive: true });
    const manifestPath = path.join(directory, 'manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    const image = path.join(directory, 'ja', manifest.images[0].file);
    const save = () => writeFile(manifestPath, JSON.stringify(manifest));
    await fn({ root, configPath, image, manifest, save });
  } finally { await rm(root, { recursive: true, force: true }); }
}
test('fully decodes the seven reviewed scenes in both sizes', () => fixture(async ({ root, manifest }) => {
  assert.equal(manifest.images.length, 14);
  await checkRepository(root);
}));
test('rejects a listing order different from the captured scenes', () => fixture(async ({ root, configPath }) => {
  const config = JSON.parse(await readFile(configPath, 'utf8'));
  config.screens.reverse();
  await writeFile(configPath, JSON.stringify(config));
  await assert.rejects(checkRepository(root), /Invalid listing order/);
}));
test('rejects mismatched scene, size or source evidence', () => fixture(async ({ root, manifest, save }) => {
  const original = manifest.images[0];
  for (const change of [{ scene: '01-home' }, { width: 0 }, { source_png_sha256: '' }, { source_run: null }]) {
    manifest.images[0] = { ...original, ...change };
    await save();
    await assert.rejects(checkRepository(root), /Invalid capture evidence/);
  }
}));
test('rejects unconfirmed copy or obscured content', () => fixture(async ({ root, manifest, save }) => {
  const review = manifest.images[0].visual_review;
  for (const key of ['copy_matches_offer', 'no_content_obscured', 'no_test_ad']) {
    review[key] = false;
    await save();
    await assert.rejects(checkRepository(root), /Manual visual review/);
    review[key] = true;
  }
}));
test('rejects an image changed after review', () => fixture(async ({ root, image }) => {
  await writeFile(image, Buffer.from('changed'));
  await assert.rejects(checkRepository(root), /Hash mismatch/);
}));
test('rejects pending manual review', () => fixture(async ({ root, manifest, save }) => {
  manifest.images[0].visual_review.status = 'pending'; await save();
  await assert.rejects(checkRepository(root), /Manual visual review/);
}));
test('rejects corrupted JPEG even when its hash is updated', () => fixture(async ({ root, image, manifest, save }) => {
  const bytes = (await readFile(image)).subarray(0, 350);
  await writeFile(image, bytes); manifest.images[0].sha256 = createHash('sha256').update(bytes).digest('hex'); await save();
  await assert.rejects(checkRepository(root));
}));
test('rejects a blank JPEG even when reviewed and correctly hashed', () => fixture(async ({ root, image, manifest, save }) => {
  const { width, height } = manifest.images[0];
  const bytes = await sharp({ create: { width, height, channels: 3, background: '#fff' } }).jpeg().toBuffer();
  await writeFile(image, bytes); manifest.images[0].sha256 = createHash('sha256').update(bytes).digest('hex'); await save();
  await assert.rejects(checkRepository(root), /Blank image/);
}));
