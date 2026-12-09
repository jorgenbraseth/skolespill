import test from 'node:test';
import assert from 'node:assert/strict';
import { check, listedFiles } from '../tools/sw-files.mjs';

test('sw.js precaches every shell, js and content file, and lists nothing missing', () => {
  const r = check();
  assert.deepEqual(r.missingOnDisk, [], 'precache entries missing on disk');
  assert.deepEqual(r.notPrecached, [], 'files not in the precache list (run node tools/sw-files.mjs)');
  assert.deepEqual(r.unknown, [], 'unexpected precache entries');
});

test('no old modules in the precache and version bumped', async () => {
  const files = listedFiles();
  assert.ok(!files.includes('js/offline.js') && !files.includes('js/questions.js'));
  const { readFileSync } = await import('node:fs');
  assert.match(readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), /CACHE_VERSION = 'v11'/);
});
