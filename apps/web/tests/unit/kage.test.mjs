import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { prepareKageAssets, verifyKageFile } from '../../scripts/prepare-kage.mjs';

const manifest = JSON.parse(readFileSync(new URL('../../config/kage-source.json', import.meta.url)));
const files = [...manifest.files.filter(file => file.path.startsWith('public/')), ...manifest.assets];

test('Kage uses the exact requested canonical revision and registered assets', () => {
  assert.equal(manifest.canonicalRevision, 'c8e06b90397ac246baf0ab6f32f5f6b570acc6fe03c7009f711b579fb72d9f49');
  assert.equal(files.length, 17);
  assert.equal(manifest.files.length, 8);
  assert.equal(manifest.assets.length, 14);
  for (const file of files) {
    const bytes = readFileSync(new URL('../../' + file.path, import.meta.url));
    verifyKageFile(bytes, file);
  }
});

test('Kage preparation copies the exact package bytes and license notices', () => {
  assert.equal(prepareKageAssets(), 17);
  for (const file of files) {
    const packagePath = new URL('../../node_modules/@designcodeio/threeui/lib-dist/assets/' + file.path.slice('public/'.length), import.meta.url);
    assert.deepEqual(readFileSync(new URL('../../' + file.path, import.meta.url)), readFileSync(packagePath));
  }
  assert.match(readFileSync(new URL('../../public/landing-pages/secret-pathways-assets/licenses/LICENSE', import.meta.url), 'utf8'), /MIT License/);
});

test('Kage verification fails closed on altered bytes, including same-length tampering', () => {
  const original = Buffer.from('exact');
  const file = { path: 'example', bytes: original.length, sha256: createHash('sha256').update(original).digest('hex') };
  verifyKageFile(original, file);
  assert.throws(() => verifyKageFile(Buffer.from('wrong'), file), /revision mismatch/);
  assert.throws(() => verifyKageFile(Buffer.from(''), file), /revision mismatch/);
});
