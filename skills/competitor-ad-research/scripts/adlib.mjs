#!/usr/bin/env node
// Collect public ads from the Meta Ad Library with the installed Google Chrome,
// in a fresh signed-out headless window. Read-only: it only loads public pages.
//
//   node adlib.mjs find "<brand name>" [--country US]
//   node adlib.mjs ads <page_id> [--country US] [--max 150] [--out ads.json] [--media DIR] [--media-top 12]
//
// `find` lists advertisers whose ads mention the name, with their page_id.
// `ads` collects one advertiser's ACTIVE ads and writes a JSON file plus a short summary.

import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (name, dflt) => { const i = args.indexOf('--' + name); return i > -1 ? args[i + 1] : dflt; };
const country = (opt('country', 'US') || 'US').toUpperCase();

// Pull every JSON object that contains "ad_archive_id" out of page source or API text.
function adObjects(text) {
  const out = [];
  let k = 0;
  while ((k = text.indexOf('"ad_archive_id"', k)) !== -1) {
    const s = text.lastIndexOf('{', k);
    let depth = 0, i = s, inStr = false, esc = false;
    for (; i < text.length; i++) {
      const c = text[i];
      if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
      if (c === '"') inStr = true;
      else if (c === '{') depth++;
      else if (c === '}') { depth--; if (!depth) break; }
    }
    try { out.push(JSON.parse(text.slice(s, i + 1))); } catch { /* partial object */ }
    k = i > k ? i : k + 1;
  }
  return out;
}

async function openLibrary(url, { maxAds = 150, scroll = true } = {}) {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 1800 }, locale: 'en-US' });
  const seen = new Map();
  const add = list => { for (const a of list) if (a?.ad_archive_id && !seen.has(a.ad_archive_id)) seen.set(a.ad_archive_id, a); };
  page.on('response', async r => {
    if (!/graphql|ads\/library/.test(r.url())) return;
    try { add(adObjects(await r.text())); } catch { /* binary or closed */ }
  });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(8000);
  add(adObjects(await page.content()));
  let total = null;
  try { total = (await page.evaluate(() => document.body.innerText)).match(/~?[\d,]+ results?/)?.[0] || null; } catch {}
  if (scroll) {
    let stale = 0;
    while (seen.size < maxAds && stale < 3) {
      const before = seen.size;
      await page.mouse.wheel(0, 6000);
      await page.waitForTimeout(2500);
      add(adObjects(await page.content()));
      stale = seen.size === before ? stale + 1 : 0;
    }
  }
  await browser.close();
  return { ads: [...seen.values()], total };
}

const libUrl = params => 'https://www.facebook.com/ads/library/?' + new URLSearchParams({
  active_status: 'active', ad_type: 'all', country, media_type: 'all', ...params,
}).toString();

const text = v => (typeof v === 'string' ? v : v?.text || '').replace(/\{\{product\.[a-z_]+\}\}/g, '[product]').trim();
const domain = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return null; } };

function summarise(a, now) {
  const s = a.snapshot || {};
  const card = (s.cards || [])[0] || {};
  const days = a.start_date ? Math.max(0, Math.round((now - a.start_date) / 86400)) : null;
  return {
    id: a.ad_archive_id,
    url: `https://www.facebook.com/ads/library/?id=${a.ad_archive_id}`,
    page: a.page_name || s.page_name,
    started: a.start_date ? new Date(a.start_date * 1000).toISOString().slice(0, 10) : null,
    days_running: days,
    versions: a.collation_count || 1,
    platforms: a.publisher_platform || [],
    format: s.display_format || null,
    body: text(s.body) || text(card.body),
    title: s.title || card.title || null,
    link_description: s.link_description || card.link_description || null,
    cta: s.cta_text || card.cta_text || null,
    link: domain(s.link_url || card.link_url),
    cards: (s.cards || []).length,
    // Paid partnership / creator posts run under the brand's page but aren't the brand's own creative.
    partner: Boolean(s.branded_content?.page_name || a.branded_content_sponsor || /#(ad|sponsored|[a-z]*partner)\b/i.test(text(s.body) || text(card.body))),
    redirect_link: /click2cart|bit\.ly|linktr\.ee|l\.facebook\.com|shop\.app/.test(domain(s.link_url || card.link_url) || ''),
    image: (s.images || [])[0]?.original_image_url || card.original_image_url || (s.videos || [])[0]?.video_preview_image_url || card.video_preview_image_url || null,
  };
}

async function main() {
  if (cmd === 'find') {
    const name = args[1];
    if (!name) throw new Error('usage: find "<brand name>"');
    const { ads, total } = await openLibrary(libUrl({ q: `"${name}"`, search_type: 'keyword_exact_phrase' }), { maxAds: 120 });
    const pages = new Map();
    for (const a of ads) {
      const id = a.page_id || a.snapshot?.page_id; if (!id) continue;
      const p = pages.get(id) || { page_id: id, page_name: a.page_name || a.snapshot?.page_name, profile: a.snapshot?.page_profile_uri, likes: a.snapshot?.page_like_count ?? null, ads_in_sample: 0 };
      p.ads_in_sample++; pages.set(id, p);
    }
    // Rank by how well the page name matches the brand, then by sample count. Likes alone
    // mislead: a big retailer that stocks the brand can outrank the brand itself.
    const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const q = norm(name);
    const match = p => { const n = norm(p.page_name); return n === q ? 3 : n.startsWith(q) || n.endsWith(q) ? 2 : n.includes(q) ? 1 : 0; };
    for (const p of pages.values()) p.name_match = ['none', 'contains', 'starts/ends with', 'exact'][match(p)];
    const list = [...pages.values()].sort((x, y) => match(y) - match(x) || y.ads_in_sample - x.ads_in_sample);
    console.log(JSON.stringify({ query: name, country, keyword_results: total, note: 'Sorted by page-name match, then ads in sample. Pick by name and profile link, not by likes.', advertisers: list }, null, 1));
    return;
  }
  if (cmd === 'ads') {
    const id = args[1];
    if (!/^\d{5,25}$/.test(id || '')) throw new Error('usage: ads <numeric page_id>');
    const max = Number(opt('max', 150));
    const { ads, total } = await openLibrary(libUrl({ view_all_page_id: id, search_type: 'page' }), { maxAds: max });
    const now = Date.now() / 1000;
    const rows = ads.filter(a => a.is_active !== false).map(a => summarise(a, now))
      .sort((x, y) => (y.days_running ?? 0) - (x.days_running ?? 0) || y.versions - x.versions);
    const bucket = d => d == null ? 'unknown' : d >= 90 ? '90+ days' : d >= 30 ? '30-89 days' : d >= 7 ? '7-29 days' : 'under 7 days';
    const count = f => rows.reduce((m, r) => (m[f(r)] = (m[f(r)] || 0) + 1, m), {});
    // Group ads that share the same copy: one "concept" run as many ads is itself a signal.
    // Key ignores case, emoji, punctuation and spacing so near-identical copy groups together.
    const key = r => (r.body || r.title || '').toLowerCase().replace(/&amp;/g, '&').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().slice(0, 160) || `(no text) ${r.id}`;
    const concepts = new Map();
    for (const r of rows) {
      const k = key(r); const c = concepts.get(k) || { copy: (r.body || r.title || '').replace(/\s+/g, ' ').slice(0, 220), ads: 0, versions: 0, max_days: 0, formats: new Set(), partner: false, ids: [] };
      c.ads++; c.versions += r.versions; c.max_days = Math.max(c.max_days, r.days_running ?? 0); c.formats.add(r.format); c.partner ||= r.partner; c.ids.push(r.id);
      concepts.set(k, c); r.concept = k;
    }
    const topConcepts = [...concepts.values()].map(c => ({ ...c, formats: [...c.formats] }))
      .sort((a, b) => b.max_days - a.max_days || b.ads - a.ads).slice(0, 25);
    const oldest = rows.length ? Math.max(...rows.map(r => r.days_running ?? 0)) : 0;
    const totalNum = total ? Number(String(total).replace(/[^\d]/g, '')) || null : null;
    const result = {
      page_id: id, page_name: rows[0]?.page || null, country, collected_at: new Date().toISOString(),
      library_total: total, library_total_approx: totalNum, collected: rows.length,
      sample_warning: totalNum && rows.length < totalNum ? `Collected ${rows.length} of ${total}. The Library lists newest first, so older long-running ads may be missing; rerun with a higher --max for a fuller picture.` : null,
      partner_ads: rows.filter(r => r.partner).length,
      oldest_collected_days: oldest,
      by_age: count(r => bucket(r.days_running)), by_format: count(r => r.format || 'unknown'),
      concepts: topConcepts,
      note: 'Meta does not publish spend or results for commercial ads outside the EU. days_running and versions are proxies, not performance data.',
      ads: rows,
    };
    const out = opt('out', null);
    if (out) writeFileSync(out, JSON.stringify(result, null, 1));
    const mediaDir = opt('media', null);
    if (mediaDir) {
      mkdirSync(mediaDir, { recursive: true });
      // One image per concept, for the top concepts, so duplicates don't crowd out other winners.
      const byConcept = new Map();
      for (const r of rows) if (r.image && !byConcept.has(r.concept)) byConcept.set(r.concept, r);
      const order = [...concepts.entries()].sort((a, b) => b[1].max_days - a[1].max_days || b[1].ads - a[1].ads).map(([k]) => k);
      const top = order.map(k => byConcept.get(k)).filter(Boolean).slice(0, Number(opt('media-top', 12)));
      for (const r of top) {
        try { const res = await fetch(r.image); if (res.ok) { const f = join(mediaDir, `${r.id}.jpg`); writeFileSync(f, Buffer.from(await res.arrayBuffer())); r.image_file = f; } } catch { /* skip */ }
      }
      if (out) writeFileSync(out, JSON.stringify(result, null, 1));
    }
    const { ads: _omit, concepts: _c, ...head } = result;
    console.log(JSON.stringify(head, null, 1));
    console.log(`\nTop concepts (longest running, then most ads). Columns: oldest ad age | ads using this copy | total versions | formats | [partner]`);
    for (const c of result.concepts.slice(0, 10)) console.log(`- ${c.max_days}d | ${c.ads} ads | ${c.versions} versions | ${c.formats.join('/')}${c.partner ? ' | partner' : ''} | ${c.copy.slice(0, 90)}`);
    console.log(`\nTop 10 ads by days running. Columns: age | versions of this ad | format | [partner]`);
    for (const r of rows.slice(0, 10)) console.log(`- ${r.days_running}d | ${r.versions} versions | ${r.format}${r.partner ? ' | partner' : ''} | ${(r.body || r.title || '').replace(/\s+/g, ' ').slice(0, 90)}`);
    return;
  }
  console.error('usage:\n  node adlib.mjs find "<brand name>" [--country US]\n  node adlib.mjs ads <page_id> [--country US] [--max 150] [--out ads.json] [--media DIR] [--media-top 12]');
  process.exit(2);
}

main().catch(e => { console.error('ERROR:', e.message); process.exit(1); });
