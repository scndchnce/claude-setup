#!/usr/bin/env node
// Make a client folder from the template.
//   node new-site.mjs <client-slug> [--dir ~/Sites]
import { cp, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const di = args.indexOf('--dir');
const base = di >= 0 ? args[di + 1].replace(/^~/, homedir()) : path.join(homedir(), 'Sites');
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: node new-site.mjs <client-slug> [--dir ~/Sites]   (slug: lowercase, digits, dashes)');
  process.exit(1);
}
const dest = path.join(base, slug);
if (existsSync(dest)) { console.error(`${dest} already exists; not touching it.`); process.exit(1); }
const here = path.dirname(new URL(import.meta.url).pathname);
await mkdir(path.join(dest, 'raw'), { recursive: true });
await cp(path.join(here, '..', 'template'), path.join(dest, 'site'), { recursive: true });
await mkdir(path.join(dest, 'site/media/photos'), { recursive: true });
const today = new Date().toISOString().slice(0, 10);

await writeFile(path.join(dest, 'BRIEF.md'), `# ${slug}: brief (${today})

Fill from real sources only (Steve, the owner, their Google listing or current site). Placeholders are fine; inventions are not.

## Facts
- Business name:
- What they are (one line):
- Address / area served:
- Hours: [HOURS]
- Phone: [PHONE]
- Email: [EMAIL]
- Booking / ordering link:
- Services or menu (with prices only if the owner gave them):
- Brand colours (from signage/awning/menu):

## Sellable-site brief
- Who is it for (their words):
- What do they get (outcome):
- The one next action:
- What they ask before buying:
- What they search for:
- Demand or supply limited:

## Still missing (ask the owner)
-

## Status
- [ ] Owner has agreed to the site being shown/published
- [ ] Form destination approved by Steve
- [ ] Publishing approved by Steve
`);

await writeFile(path.join(dest, 'MEDIA.md'), `# ${slug}: media log

Every file the site uses. Source: phone (Steve), owner, stock, or AI. Edits: crop, blur (what and why), stabilised, colour.
AI files are never shown as the real place, food, work or people.

| File in site/media | From raw/ | Source | Real / edited / AI | Edits and privacy fixes |
|---|---|---|---|---|
`);

console.log(`Created ${dest}
  raw/        put Steve's clips and photos here (never published)
  site/       the website (edit index.html, style.css, main.js)
  BRIEF.md    facts + brief + what's missing
  MEDIA.md    media log`);
