#!/usr/bin/env node
// Pass/fail check for a footage-to-site build. Uses the installed Google Chrome.
//   node check.mjs <site-dir>            run the check (exit 1 on any FAIL)
//   node check.mjs <site-dir> --serve    just serve it locally and print the link
// Output: PASS/FAIL/WARN lines, plus filmstrips in <site-dir>/../check/.
import http from 'node:http';
import { createReadStream, existsSync, statSync, readdirSync, readFileSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const args = process.argv.slice(2);
const site = path.resolve(args.find((a) => !a.startsWith('--')) || '.');
if (!existsSync(path.join(site, 'index.html'))) { console.error(`No index.html in ${site}`); process.exit(1); }
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(site, p);
  if (!f.startsWith(site) || !existsSync(f) || statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream', 'content-length': statSync(f).size });
  createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
if (args.includes('--serve')) { console.log(`Serving ${site}\n  ${base}\n(Ctrl-C to stop)`); await new Promise(() => {}); }

const results = [];
const out = (level, msg) => { results.push(level); console.log(`${level.padEnd(4)} ${msg}`); };
const outDir = path.join(site, '..', 'check');
await mkdir(outDir, { recursive: true });

// Static checks on the HTML
const html = readFileSync(path.join(site, 'index.html'), 'utf8');
const forms = [...html.matchAll(/<form\b[^>]*>/g)].map((m) => m[0]);
const liveForms = forms.filter((f) => !/data-sends="none"/.test(f) || /\baction=/.test(f));
liveForms.length ? out('FAIL', `form could send data: ${liveForms[0]} (keep data-sends="none" and no action until Steve approves)`)
  : out('PASS', `forms send nothing (${forms.length} form${forms.length === 1 ? '' : 's'})`);
const text = html.replace(/<[^>]+>/g, ' ');
const claims = text.match(/\b\d[\d,.]*\s*(\+\s*)?(stars?|reviews?|customers|clients|years|happy|awards?)\b|since\s+(19|20)\d\d|★/gi) || [];
claims.length ? out('WARN', `numbers that look like claims, confirm the owner supplied them: ${[...new Set(claims)].slice(0, 6).join(' | ')}`)
  : out('PASS', 'no review/rating/years-style claims found');
const placeholders = [...new Set(html.match(/\[[A-Z][A-Z0-9 /,.'"&+()-]{1,60}\]/g) || [])];
placeholders.length ? out('WARN', `${placeholders.length} placeholders still open: ${placeholders.slice(0, 12).join(' ')}${placeholders.length > 12 ? ' …' : ''}`)
  : out('PASS', 'no placeholders left');

// Hero budget from disk
const mf = path.join(site, 'media/hero/manifest.json');
let manifest = null;
if (existsSync(mf)) {
  manifest = JSON.parse(readFileSync(mf, 'utf8'));
  const dirBytes = (size) => { const d = path.join(site, path.dirname(manifest.sizes[size] || '')); return existsSync(d) ? readdirSync(d).reduce((n, f) => n + statSync(path.join(d, f)).size, 0) : 0; };
  const phone = dirBytes('1080'), desk = dirBytes('1920');
  out(phone <= 8e6 ? 'PASS' : 'FAIL', `hero phone set ${(phone / 1e6).toFixed(1)} MB (budget 8 MB), desktop set ${(desk / 1e6).toFixed(1)} MB, ${manifest.count} frames`);
} else out('FAIL', 'no hero frames: media/hero/manifest.json missing (run frames.mjs)');

const browser = await chromium.launch({ channel: 'chrome', headless: true });
for (const vp of [{ name: 'phone', width: 390, height: 844, dpr: 3, mobile: true }, { name: 'desktop', width: 1440, height: 900, dpr: 1, mobile: false }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.dpr, isMobile: vp.mobile, hasTouch: vp.mobile });
  const page = await ctx.newPage();
  const errors = [], missing = [];
  let bytes = 0;
  page.on('console', (m) => m.type() === 'error' && errors.push(`${m.text()} ${m.location()?.url ? `(${m.location().url.replace(base, '/')})` : ''}`));
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('response', async (r) => { if (r.status() >= 400) missing.push(r.url().replace(base, '/')); else { const l = Number(r.headers()['content-length'] || 0); bytes += l; } });
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  const firstLoad = bytes;

  const first = await page.evaluate(() => {
    const h1 = document.querySelector('h1'); const r = h1?.getBoundingClientRect();
    const btn = document.querySelector('.hero .btn'); const b = btn?.getBoundingClientRect();
    return { h1: !!r && r.top >= 0 && r.bottom <= innerHeight && getComputedStyle(h1).opacity !== '0',
      btn: !!b && b.top >= 0 && b.bottom <= innerHeight, frame: document.querySelector('.hero-canvas')?.dataset.frame ?? null };
  });
  out(first.h1 && first.btn ? 'PASS' : 'FAIL', `${vp.name}: headline and button visible on the first screen`);
  out(first.frame !== null ? 'PASS' : 'FAIL', `${vp.name}: hero shows a frame on load`);

  // Scroll through, recording hero frames and a filmstrip.
  const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const heroSpan = await page.evaluate(() => { const h = document.querySelector('.hero'); return h ? h.offsetHeight - innerHeight : 0; });
  const shots = [], seen = [];
  const stops = 12;
  for (let i = 0; i <= stops; i++) {
    const y = i < 8 ? Math.round((heroSpan * i) / 7) : Math.round(heroSpan + ((total - heroSpan) * (i - 7)) / (stops - 7));
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(i < 8 ? 450 : 300);
    if (i < 8) seen.push(await page.evaluate(() => document.querySelector('.hero-canvas')?.dataset.frame));
    shots.push(await page.screenshot({ type: 'jpeg', quality: 70 }));
  }
  const distinct = new Set(seen.filter((x) => x != null)).size;
  out(distinct >= 5 ? 'PASS' : 'FAIL', `${vp.name}: hero frames change with scroll (${distinct} different frames over 8 stops: ${seen.join(',')})`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  out(overflow <= 1 ? 'PASS' : 'FAIL', `${vp.name}: no sideways scroll${overflow > 1 ? ` (${overflow}px too wide)` : ''}`);
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')));
  const miss = [...new Set([...missing, ...broken])];
  out(miss.length ? 'FAIL' : 'PASS', `${vp.name}: all files load${miss.length ? `; missing: ${miss.slice(0, 6).join(', ')}` : ''}`);
  out(errors.length ? 'FAIL' : 'PASS', `${vp.name}: no console errors${errors.length ? `; ${errors[0].slice(0, 160)}` : ''}`);
  console.log(`     ${vp.name}: loaded in first 1.2 s: ${(firstLoad / 1e6).toFixed(1)} MB`);

  // Filmstrip
  const w = vp.name === 'phone' ? 260 : 480;
  const tiles = await Promise.all(shots.map((b) => sharp(b).resize({ width: w }).toBuffer()));
  const h = (await sharp(tiles[0]).metadata()).height;
  const cols = vp.name === 'phone' ? 7 : 4, rows = Math.ceil(tiles.length / cols);
  await sharp({ create: { width: cols * w + (cols - 1) * 6, height: rows * h + (rows - 1) * 6, channels: 3, background: '#888' } })
    .composite(tiles.map((input, i) => ({ input, left: (i % cols) * (w + 6), top: Math.floor(i / cols) * (h + 6) })))
    .jpeg({ quality: 78 }).toFile(path.join(outDir, `filmstrip-${vp.name}.jpg`));

  // Reduced motion: page should still show a hero frame and full text
  const rctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  const rp = await rctx.newPage(); await rp.goto(base, { waitUntil: 'load' }); await rp.waitForTimeout(800);
  const rm = await rp.evaluate(() => ({ frame: document.querySelector('.hero-canvas')?.dataset.frame ?? null }));
  out(rm.frame !== null ? 'PASS' : 'FAIL', `${vp.name}: reduced motion shows a still hero frame`);
  await rctx.close(); await ctx.close();
}
await browser.close(); server.close();
console.log(`\nFilmstrips: ${path.join(outDir, 'filmstrip-phone.jpg')} and filmstrip-desktop.jpg (look at them).`);
const fails = results.filter((r) => r === 'FAIL').length, warns = results.filter((r) => r === 'WARN').length;
console.log(fails ? `RESULT: FAIL (${fails} failing, ${warns} warnings)` : `RESULT: PASS (${warns} warnings to review)`);
process.exit(fails ? 1 : 0);
