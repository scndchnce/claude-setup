---
name: scroll-story
description: Plan and build a premium scroll-driven website, where scrolling controls what happens on the page (a scrubbed hero video, layered parallax, pinned scenes, stacking cards, text that reveals as you scroll), without it becoming AI slop. Use when a site should feel cinematic, premium, "Apple-style" or interactive, when someone asks for scroll animations, parallax, layers, a scroll video or a hero that "tells a story", or when a flat AI-built site needs to feel more expensive. It covers the interview, the scroll journey, choosing the right effect for each section, the media pipeline (start frame, image-to-video, layer splits), phone budgets and frame-by-frame verification. Use it together with sellable-site, which covers copy, conversion and honesty.
---

# Scroll story

The principle: **the visitor's scroll controls something meaningful.** They're in charge: scrolling forward plays it, scrolling back rewinds it. The effect can be subtle (words revealing, a number counting up) or big (a scrubbed film). It should always feel like feedback to their own hand, never something done to them.

This draws on Nate Herk's videos on Scrollcraft, layered sites and Seedance sites (2026), plus the Revolution site build.

## 1. Interview (ask before designing; skip whatever is already known)

Ask in one round, giving options plus a recommendation for each:
1. **Feel:** editorial and trusted, energetic product, luxury and cinematic, or calm and handcrafted? Where should the page feel calm, and where intense?
2. **Scroll journey:** what does the visitor meet first, and in what order after that? (For example: proof first, then the story, then the offer.)
3. **The belief:** in one sentence, not a feature list, what must the visitor believe by the end?
4. **Real assets:** which photos, video, logos and screenshots do they have? Real assets come first, and generation only fills gaps. If they have no brand guidelines (logo, colours, type), ask for them or derive them before building.
5. **Signature move:** one thing this site does that competitors' sites don't.
6. **Inspiration:** 1–3 sites or sections they love, and what exactly they love about each one.

## 2. Inspiration before generation

Models default to generic results. Give them something specific to work from:
- **Collect references:** whole sites, single sections (hero, pricing, footer) and components. Good sources are award galleries (awwwards.com, godly.website), component libraries with copyable prompts (21st.dev), animated-background collections, and the client's best competitor.
- **Name what you're taking from each:** for example "the four-layer hero parallax", "cards that stack as you scroll", "the text lock between FAQ items". Describe why it works, not just that it looks good.
- **Borrow patterns, never copy:** keep the client's own brand, copy and assets. Don't copy another site's text, images, logo or distinctive artwork.

## 3. Pick the effect for each section (one moving thing per screen)

| Effect | Best for | Cost |
|---|---|---|
| Text and words revealing on scroll, counters ticking up | every site, as baseline feedback | tiny |
| Layered parallax (transparent PNG or WebP layers at different depths, with type behind the subject) | heroes, product shots, places | small (under 1–2 MB) |
| Pinned section with stacking or sideways-scrolling cards | features, steps, case studies, exhibits | tiny |
| Scroll-scrubbed frame sequence from a video | one hero "story" moment: a pour, an assembly, lights on, a reveal | heavy: keep it to 8 MB or less on phones |
| Looping background video | ambience behind static content | medium |
| Pointer-reactive background or 3D element | tech and creative brands only, and kept subtle | varies |

Rules:
- Give the first screen something to scroll (depth or a scrubbed moment), but its headline and button must be readable instantly.
- At most one heavy effect per page. A site where everything flies through a 3D world reads as AI-made and annoys buyers.
- Every moment must still work and look complete with `prefers-reduced-motion` on.
- Keep the navigation bar visible and stable while scenes move.

## 4. Media pipeline (when there aren't enough real assets)

1. **Start frame:** generate one still image in the final aspect ratio: 16:9 for desktop, plus 9:16 or a separate portrait crop for phones. Brand colours, no text or logos baked in, and nothing that would pass as fake customer proof.
2. **Image-to-video:** write one camera move and one action, and describe the materials and light. To make a loop, set the last frame equal to the first. Turn audio off. Generate one test clip before running the whole batch.
3. **Layers instead of video:** split a still into pixel-aligned transparent layers (back, middle, subject, front) using an image model that does layer separation, then parallax them. This is far lighter than video and the subject can't warp.
4. **Frames:** convert any clip that is scrubbed by scroll into WebP frames at about 24 fps, 1080 and 1920 on the long edge, 150 frames or fewer per moment. Load them coarse-to-fine so a frame is always showing.
5. **Label everything synthetic** in the project's media notes, and never place it as the client's real work.
6. **Keys and accounts belong to Steve.** Read API keys from `.env` and never put them in chat. Get Steve's OK before running paid generation beyond a single test.

## 5. Verify like a viewer (before showing anyone)

A static screenshot can't judge scroll animation. You have to watch it:
- Script a real browser to scroll in small steps at 390×844 and 1440×900, taking a screenshot at each step. Then look at them as a grid or a stitched video, and also scroll back up.
- Look for: hard cuts or blank frames, scenes moving too fast for a normal scroll (slow these down), text overlapping the subject, layers revealing edges or seams, jank, sideways overflow, and the call to action being covered.
- Check the page weight: first-load bytes and the hero media budget.
- Iterate until it's a V10, not a V1. Fix everything you find before handing it over, then report what you checked, with the frames as evidence.

## 6. Improving an existing site

"Make it better" on repeat makes Claude pile on features: the code grows every round, and a lot of it is fluff. Instead:
- Give each improvement round one named target, taken from the client's goal or from a reference ("make the hero feel layered like X", "the stats section scrolls too fast").
- Keep the copy, brand and structure unless asked to change them.
- Stop when a change no longer serves the five patterns in sellable-site.
