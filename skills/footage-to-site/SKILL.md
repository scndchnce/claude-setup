---
name: footage-to-site
description: Turn a local business's own phone footage and photos into a finished, checked, scroll-driven website in one run, ready to show the owner. Use when Steve has (or is about to shoot) clips and photos of a real business (restaurant, salon, barber, gym, detailer, shop, studio, venue) and wants a site from them; when he says "I filmed the place", "make a site from these clips/photos", "do the El Pueblo thing", or wants a demo site to pitch a business; or when planning what to film at a business. Covers the shot list, the client folder, clip-to-frames, the starter template with a scroll-scrubbed walk-in hero, the pass/fail check and the handover. Uses sellable-site (copy, honesty) and scroll-story (effects) along the way.
---

# Footage to site

The idea (seen working in Dec 2026: a $3,000 restaurant site built from three phone clips and two photo folders): **real footage of the real place, a scroll-scrubbed walk-in hero, honest copy, checked on phone and desktop, live in one session.** The owner recognises their own front door on the first screen. That is what sells it.

Everything below happens in one run. Stop only for the two things that are Steve's: facts you can't find, and anything that publishes.

## 0. What Steve needs to bring

If the footage isn't shot yet, give Steve `references/shot-list.md` (it's written for him to follow on his phone). Minimum to start:
- **One walk-in clip** (street → door → inside), slow, one continuous take, 10–20 s. This becomes the hero.
- **10–30 photos**: the room, the work or food, the team at work (only with their OK), signage.
- **Facts**: business name, address, hours, services or menu, prices if given, phone, booking link. Use `[PHONE]`, `[EMAIL]`, `[PRICE]`, `[HOURS]` placeholders for anything missing. Never invent.

If Steve only has a reference reel of the style he wants, break it down first with the rea-video skill.

## 1. Set up the client folder

```bash
node ~/.claude/skills/footage-to-site/scripts/new-site.mjs <client-slug> [--dir ~/Sites]
```
Creates `~/Sites/<client-slug>/` from the template, with:
- `raw/` for Steve's untouched clips and photos (never published; licence plates and faces get handled before anything leaves this folder)
- `site/` the website (plain HTML/CSS/JS, no build step)
- `BRIEF.md` to fill in (sellable-site brief + the facts list + what's still missing)
- `MEDIA.md` the media log: every file, where it came from, and whether it's real, edited or AI

## 2. Brief (sellable-site, section 1)

Fill `BRIEF.md` from what Steve gave you, the business's existing site or Google listing, and its reviews (read them for the customers' words; never quote reviews on the site without the owner's OK). One primary action. Ask Steve once, in one round, for anything still missing; keep going with placeholders meanwhile.

## 3. Media

**Look at every clip and photo before using it.** Pick the hero clip: the steadiest continuous walk-in. Then:

1. **Privacy pass.** Faces of customers who didn't agree, licence plates, screens with personal info: crop them out, or blur them (`sharp` blur on the photo, or ffmpeg `boxblur` on a region of the clip) before frames are made. Note each fix in `MEDIA.md`.
2. **Hero frames:**
   ```bash
   node ~/.claude/skills/footage-to-site/scripts/frames.mjs raw/walkin.mp4 site/media/hero --start 0 --end 14 --fps 12
   ```
   Writes WebP frames at 1920 and 1080 plus `manifest.json`. Budget: phone set ≤ 8 MB, ≤ 150 frames. The script prints the totals; lower `--fps` or trim if over. Portrait clips also work; the hero crops to fill. A landscape clip on a phone only shows a vertical slice: set `data-focus-x` on the hero canvas (0 left … 1 right) so the door stays in view, and check it in the phone filmstrip.
3. **Photos:** export to `site/media/photos/` at 1600 px long edge, WebP, quality ~78 (the `frames.mjs` header shows a one-line sharp command). Strip location metadata (sharp does this by default).
4. **Shaky footage:** smooth it first with ffmpeg's two-pass `vidstab` if Homebrew's ffmpeg has it, or pick a calmer section. Don't hide shake with AI video unless Steve asks.
5. **AI only fills gaps** (for example a missing exterior at golden hour), it is labelled `AI` in `MEDIA.md`, and it never shows food, work, rooms or people as if real. Paid generation beyond one test needs Steve's OK.

## 4. Build

Edit `site/index.html`, `site/style.css` and `site/main.js`. The template already has:
- **Hero:** pinned canvas that scrubs the walk-in frames with scroll; headline + one button readable instantly over a gradient; reduced motion shows one still frame.
- **Statement:** a big sentence that fills in word by word as you scroll (one line of what they're known for, in their own words).
- **Offer:** services or menu cards from the real list.
- **Gallery:** real photos, gently stacked.
- **Visit:** address, hours, map link, phone, the primary action again.
- **Consult/booking form:** front-end only, sends nothing (`data-sends="none"`) until Steve approves a destination.

Then make it theirs: their colours (take them from signage, awning, menu; 60/30/10 with the accent only on the button), their type mood, their words. Delete sections you have no real content for rather than padding. Follow sellable-site patterns 1–5 and scroll-story section 3 (one heavy effect per page: the hero).

## 5. Check (pass/fail, before Steve sees it)

```bash
node ~/.claude/skills/footage-to-site/scripts/check.mjs ~/Sites/<client-slug>/site
```
Serves the site, opens Chrome at 390×844 and 1440×900, scrolls through, and fails on: console errors, sideways scroll, missing images, hero frames that don't load or don't change with scroll, a blank first screen, hero phone budget over 8 MB, a form that could submit somewhere, or invented-looking numbers. It saves scroll filmstrips to `site/../check/`. **Look at the filmstrips yourself**, then run the sellable-site pre-show checklist. Fix and re-run until it passes. Report the check output and the filmstrips.

## 6. Hand over

Tell Steve, plainly:
- what the site is, with the filmstrip images (send them);
- the placeholders still open, as a list of facts to get from the owner;
- anything AI, edited or blurred (from `MEDIA.md`);
- how to preview it: `node ~/.claude/skills/footage-to-site/scripts/check.mjs <site> --serve` prints a local link.

**Publishing is Steve's call, every time.** Hosting (for example Cloudflare Pages, free) needs his account and his yes; you never sign in, create accounts or deploy without it. The form stays unwired until he names where submissions go.

## Don'ts

- Don't present the site as live, or the business as a client, until the owner has agreed.
- Don't use another business's footage, photos, copy or brand. Reference reels teach method only.
- Don't add reviews, ratings, "since 19xx", awards or customer counts unless the owner supplied them.
- Don't leave a second heavy effect on the page "because it looks cool".
