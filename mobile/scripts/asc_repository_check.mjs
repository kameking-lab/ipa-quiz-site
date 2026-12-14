// Decode every committed image and require a hash-bound manual visual review.
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { checkImages } from './asc_image_check.mjs';

const reviewChecks = [
  'readable_japanese', 'no_loading', 'no_empty_ad_slot', 'no_test_ad', 'no_personal_information',
  'correct_scene', 'status_bar_0941_full', 'light_standard_type', 'crop_clear', 'headline_clear',
  'no_content_obscured', 'copy_matches_offer',
];

export async function checkRepository(root = fileURLToPath(new URL('../', import.meta.url))) {
  const config = JSON.parse(await readFile(path.join(root, 'asc/capture.json'), 'utf8'));
  if (config.devices.length !== 2 || config.screens.length !== 7 ||
    JSON.stringify(config.screens) !== JSON.stringify(config.shots106)) throw new Error('Invalid listing order or count');
  const directory = path.join(root, 'fastlane/screenshots/ja');
  const manifest = JSON.parse(await readFile(path.join(directory, '../manifest.json'), 'utf8'));
  const expected = config.devices.flatMap(device => config.screens.map(screen => ({
    file: `${screen}-${device.slug}.jpg`, scene: screen, width: device.width, height: device.height,
  })));
  const names = (await readdir(directory)).sort();
  if (JSON.stringify(names) !== JSON.stringify(expected.map(e => e.file).sort())) throw new Error('Unexpected screenshot set');
  if (manifest.images?.length !== expected.length || new Set(manifest.images.map(e => e.file)).size !== expected.length) throw new Error('Invalid manifest image set');
  if (manifest.authentication !== 'anonymous' || manifest.quota_grants !== 0) throw new Error('Require anonymous quota-free provenance');
  if (manifest.version !== '1.0.6' || manifest.capture_engine !== 'iOS Simulator' || !/^[a-f0-9]{40}$/.test(manifest.git_commit) ||
    !manifest.capture_workflow) throw new Error('Missing capture workflow');
  for (const entry of expected) {
    const evidence = manifest.images.find(e => e.file === entry.file);
    const bytes = await readFile(path.join(directory, entry.file));
    if (evidence?.sha256 !== createHash('sha256').update(bytes).digest('hex')) throw new Error(`Hash mismatch: ${entry.file}`);
    if (evidence.scene !== entry.scene || evidence.width !== entry.width || evidence.height !== entry.height ||
      evidence.raw_file !== entry.file.replace(/\.jpg$/, '.png') || !/^[a-f0-9]{64}$/.test(evidence.source_png_sha256) ||
      !evidence.source_run?.url || evidence.source_run.workflow_commit !== manifest.git_commit) {
      throw new Error(`Invalid capture evidence: ${entry.file}`);
    }
    const review = evidence.visual_review;
    if (review?.status !== 'approved' || !Number.isFinite(Date.parse(review.reviewed_at)) || !review.note?.trim() ||
      !reviewChecks.every(key => review[key] === true)) {
      throw new Error(`Manual visual review required: ${entry.file}`);
    }
    const metadata = await sharp(bytes, { failOn: 'warning' }).metadata();
    if (metadata.format !== 'jpeg' || metadata.hasAlpha || metadata.width !== entry.width || metadata.height !== entry.height) throw new Error(`Wrong format/size: ${entry.file}`);
    // Full decode rejects corrupt images beyond the JPEG header.
    await sharp(bytes, { failOn: 'warning' }).raw().toBuffer();
    if (!(await checkImages(path.join(directory, entry.file), entry.width, entry.height)).accepted) throw new Error(`Blank image: ${entry.file}`);
  }
  console.log(`ASC repository screenshot decode, dimensions, SHA-256, content and visual-review validation PASS (${expected.length} images)`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await checkRepository();
