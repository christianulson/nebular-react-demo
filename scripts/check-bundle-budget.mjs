#!/usr/bin/env node
/**
 * Fails when the production build exceeds the demo bundle budgets.
 *
 * Run after `vite build`. Initial assets are the entry script and the module
 * preloads declared in dist/index.html; async route chunks are checked against
 * the per-chunk limit but do not count toward the initial payload.
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const root = process.cwd();
const dist = path.join(root, 'dist');
const assets = path.join(dist, 'assets');
const indexHtml = path.join(dist, 'index.html');

const KB = 1024;
const budgets = {
  initialRaw: 2300 * KB,
  initialGzip: 600 * KB,
  largestChunkRaw: 1200 * KB,
  totalRaw: 8000 * KB
};

function fail(message) {
  console.error(`Bundle budget: ${message}`);
  process.exitCode = 1;
}

function formatKb(bytes) {
  return `${(bytes / KB).toFixed(1)} KB`;
}

function gzipSize(buffer) {
  return zlib.gzipSync(buffer, { level: 9 }).length;
}

function localAssetPath(url) {
  const clean = url.split('?')[0].replace(/^\//, '');
  return path.join(dist, clean);
}

if (!fs.existsSync(indexHtml) || !fs.existsSync(assets)) {
  fail('dist/ not found. Run `yarn build` first.');
  process.exit();
}

const html = fs.readFileSync(indexHtml, 'utf8');
const initialUrls = new Set();

for (const match of html.matchAll(/<script[^>]+src="([^"]+\.js)"/g)) {
  initialUrls.add(match[1]);
}
for (const match of html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+\.js)"/g)) {
  initialUrls.add(match[1]);
}

const initial = [...initialUrls]
  .map((url) => localAssetPath(url))
  .filter((file) => fs.existsSync(file))
  .map((file) => {
    const buffer = fs.readFileSync(file);
    return { file, raw: buffer.length, gzip: gzipSize(buffer) };
  });

const chunks = fs
  .readdirSync(assets)
  .filter((file) => file.endsWith('.js'))
  .map((file) => {
    const absolute = path.join(assets, file);
    const buffer = fs.readFileSync(absolute);
    return { file: absolute, raw: buffer.length };
  });

const initialRaw = initial.reduce((total, asset) => total + asset.raw, 0);
const initialGzip = initial.reduce((total, asset) => total + asset.gzip, 0);
const totalRaw = chunks.reduce((total, chunk) => total + chunk.raw, 0);
const largest = chunks.reduce((current, chunk) => (chunk.raw > current.raw ? chunk : current), {
  file: '',
  raw: 0
});

console.log('Bundle budget');
console.log(`  initial raw:   ${formatKb(initialRaw)} / ${formatKb(budgets.initialRaw)}`);
console.log(`  initial gzip:  ${formatKb(initialGzip)} / ${formatKb(budgets.initialGzip)}`);
console.log(
  `  largest chunk: ${formatKb(largest.raw)} (${path.basename(largest.file)}) / ${formatKb(
    budgets.largestChunkRaw
  )}`
);
console.log(`  all chunks:    ${formatKb(totalRaw)} / ${formatKb(budgets.totalRaw)}`);
console.log('  initial files:');
for (const asset of initial.sort((a, b) => b.raw - a.raw)) {
  console.log(
    `    ${path.basename(asset.file)}: ${formatKb(asset.raw)} raw, ${formatKb(asset.gzip)} gzip`
  );
}

if (initialRaw > budgets.initialRaw) {
  fail(`initial raw payload is ${formatKb(initialRaw)}, above ${formatKb(budgets.initialRaw)}.`);
}
if (initialGzip > budgets.initialGzip) {
  fail(`initial gzip payload is ${formatKb(initialGzip)}, above ${formatKb(budgets.initialGzip)}.`);
}
if (largest.raw > budgets.largestChunkRaw) {
  fail(
    `${path.basename(largest.file)} is ${formatKb(largest.raw)}, above ${formatKb(
      budgets.largestChunkRaw
    )}.`
  );
}
if (totalRaw > budgets.totalRaw) {
  fail(`all chunks total ${formatKb(totalRaw)}, above ${formatKb(budgets.totalRaw)}.`);
}

if (!process.exitCode) {
  console.log('Bundle budget passed.');
}
