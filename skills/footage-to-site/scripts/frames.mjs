#!/usr/bin/env node
// Clip -> scroll-scrub frame sequence (WebP at 1920 and 1080 on the long edge) + manifest.json.
//
//   node frames.mjs <clip.mp4> <out-dir> [--start 0] [--end <sec>] [--fps 12] [--quality 70] [--max 150]
//
// Example:
//   node ~/.claude/skills/footage-to-site/scripts/frames.mjs raw/walkin.mp4 site/media/hero --end 14 --fps 12
//
// The site template reads <out-dir>/manifest.json:
//   { count, width, height, fps, sizes: { "1920": "media/hero/1920/f_%04d.webp", "1080": ... } }
// Paths in the manifest are relative to the site root (the folder holding index.html),
// worked out from <out-dir>, which must be inside that folder.
//
// Photos (one-liner, same toolbox):
//   node -e "import('sharp').then(({default:s})=>s('in.jpg').rotate().resize({width:1600,height:1600,fit:'inside'}).webp({quality:78}).toFile('site/media/photos/name.webp'))"
//   (run it from ~/.claude/skills/footage-to-site so 'sharp' resolves; metadata incl. GPS is dropped by default)
//
// Needs ffmpeg (Homebrew: /opt/homebrew/bin/ffmpeg) and this folder's npm packages.

import sharp from 'sharp';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readdir, rm, writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const pos = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const [input, outArg] = pos;
if (!input || !outArg) {
  console.error('Usage: node frames.mjs <clip.mp4> <out-dir> [--start 0] [--end <sec>] [--fps 12] [--quality 70] [--max 150]');
  process.exit(1);
}
const ffmpeg = ['/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg'].find(existsSync) || 'ffmpeg';
const fps = Number(flag('fps', 12));
const quality = Number(flag('quality', 70));
const max = Number(flag('max', 150));
const start = flag('start', '0');
const end = flag('end');
const outDir = path.resolve(outArg);

// Find the site root: the nearest parent of outDir that holds index.html.
let root = outDir;
while (root !== path.dirname(root) && !existsSync(path.join(root, 'index.html'))) root = path.dirname(root);
if (!existsSync(path.join(root, 'index.html'))) {
  console.error(`No index.html above ${outDir}. Put frames inside the site folder, e.g. site/media/hero`);
  process.exit(1);
}
const rel = path.relative(root, outDir).split(path.sep).join('/');

const run = (argv) => new Promise((res, rej) => {
  const p = spawn(ffmpeg, argv, { stdio: ['ignore', 'ignore', 'pipe'] });
  let err = ''; p.stderr.on('data', (d) => (err += d));
  p.on('close', (c) => (c === 0 ? res() : rej(new Error(err.slice(-1500)))));
});

const work = await mkdtemp(path.join(tmpdir(), 'fts-frames-'));
await run(['-hide_banner', '-ss', String(start), ...(end ? ['-to', String(end)] : []), '-i', input,
  '-vf', `fps=${fps}`, '-fps_mode', 'passthrough', path.join(work, 'f_%05d.png')]);
let pngs = (await readdir(work)).filter((f) => f.endsWith('.png')).sort();
if (!pngs.length) throw new Error('ffmpeg produced no frames');
if (pngs.length > max) {
  const step = pngs.length / max;
  pngs = Array.from({ length: max }, (_, i) => pngs[Math.floor(i * step)]);
  console.log(`Thinned to ${max} frames (use --fps or --end to control this yourself).`);
}

await rm(outDir, { recursive: true, force: true });
const { width, height } = await sharp(path.join(work, pngs[0])).metadata();
const sizes = {}; const totals = {};
for (const size of [1920, 1080]) {
  const dir = path.join(outDir, String(size));
  await mkdir(dir, { recursive: true });
  sizes[size] = `${rel}/${size}/f_%04d.webp`;
  totals[size] = 0;
  for (let i = 0; i < pngs.length; i += 6) {
    const infos = await Promise.all(pngs.slice(i, i + 6).map((f, j) =>
      sharp(path.join(work, f))
        .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
        .webp({ quality, effort: 5, smartSubsample: true })
        .toFile(path.join(dir, `f_${String(i + j + 1).padStart(4, '0')}.webp`))));
    totals[size] += infos.reduce((n, x) => n + x.size, 0);
  }
}
await writeFile(path.join(outDir, 'manifest.json'),
  JSON.stringify({ count: pngs.length, width, height, fps, sizes }, null, 2));
await rm(work, { recursive: true, force: true });

const mb = (b) => (b / 1e6).toFixed(1);
console.log(`Done: ${pngs.length} frames (${width}x${height}) -> ${rel}/manifest.json`);
console.log(`  desktop set (1920): ${mb(totals[1920])} MB   phone set (1080): ${mb(totals[1080])} MB`);
if (totals[1080] > 8e6) console.log('  OVER the 8 MB phone budget: lower --fps, trim with --end, or lower --quality.');
