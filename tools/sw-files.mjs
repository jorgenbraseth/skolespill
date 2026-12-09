#!/usr/bin/env node
// Prints the files the service worker must precache (shell + every js module + content index + region files),
// or with --check validates sw.js's PRECACHE list against the filesystem.
//   node tools/sw-files.mjs          print the expected list as a JS array body (paste into sw.js)
//   node tools/sw-files.mjs --check  exit 1 on missing / unlisted files
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SHELL = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css', 'js/map/map.css',
  'icons/icon.svg', 'icons/icon-maskable.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
];

function walk(dir, ext, out = []) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, ext, out);
    else if (name.endsWith(ext)) out.push(relative(ROOT, p).split('\\').join('/'));
  }
  return out;
}

/** Expected precache list, derived from the filesystem + content/index.json. */
export function expectedFiles(root = ROOT) {
  const index = JSON.parse(readFileSync(join(root, 'content/index.json'), 'utf8'));
  const regionFiles = index.regions.map((r) => 'content/' + r.file);
  const js = walk(join(root, 'js'), '.js');
  return [...SHELL, ...js, 'content/index.json', ...regionFiles];
}

/** The PRECACHE array literal parsed out of sw.js. */
export function listedFiles(root = ROOT) {
  const src = readFileSync(join(root, 'sw.js'), 'utf8');
  const m = src.match(/const PRECACHE = (\[[\s\S]*?\n\]);/);
  if (!m) throw new Error('PRECACHE array not found in sw.js');
  return Function('"use strict"; return ' + m[1])();
}

export function check(root = ROOT) {
  const listed = listedFiles(root), expected = expectedFiles(root);
  return {
    missingOnDisk: listed.filter((f) => f !== './' && !existsSync(join(root, f))),
    notPrecached: expected.filter((f) => !listed.includes(f)),
    unknown: listed.filter((f) => !expected.includes(f)),
  };
}

if (process.argv[1] && process.argv[1].endsWith('sw-files.mjs')) {
  if (process.argv.includes('--check')) {
    const r = check();
    console.log(JSON.stringify(r, null, 2));
    process.exit(r.missingOnDisk.length || r.notPrecached.length ? 1 : 0);
  } else {
    console.log(expectedFiles().map((f) => `  '${f}',`).join('\n'));
  }
}
