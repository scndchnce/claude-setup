---
name: sellable-site
description: Make a business website that wins customers, not just one that looks good. Use whenever you plan, build, redesign or review a website, landing page or homepage for a business or client (a shop, salon, trade, clinic, studio, restaurant, coach, local service, SaaS), before you design, and again before you show the result. It covers the first-screen copy test, one accent colour, front-middle-back depth, motion that earns its place, a free sample (quiz, estimator or tool), honest content, and a pre-show checklist. For visual craft, pair it with design-taste-frontend or impeccable; for motion detail, with animate or choreograph.
---

# Sellable site

A business pays for customers, not for animation. Every site Steve sells must pass these checks: one brief before you design, five patterns while you build, and one checklist before anyone sees it.

The five patterns are adapted from Nate Herk, "I Studied 10,000 AI Websites… Here's what I learned" (Nov 2026).

## 1. Brief first (before any design)

Write these answers down, in the project's docs or in the chat, and get them from real sources: the client, their current site, their reviews and their competitors. Ask Steve for anything you can't find. Never invent it.

- **Who is it for?** The one main customer, in their own words. ("Seacoast owners of new and leased cars who want them protected", not "car enthusiasts".)
- **What do they get?** The outcome, not the feature. ("Paint that still looks new in five years", not "ceramic coating services".)
- **What do they do next?** Exactly one primary action: book, call, get a quote.
- **What do they ask before they buy?** Price, time, "does it work on my car", and so on. This feeds pattern 5.
- **What do they search for?** Use their words in the headline. Matching the visitor's search term in the headline measurably lifts sign-ups.
- **Demand or supply limited?** If the business is already turning work away, the site should qualify and filter leads rather than chase more of them. Say so to Steve.
- **Phone or desktop?** Assume most visitors are on phones unless the data says otherwise. Design the 390px screen first.
- **Brand and inspiration:** get the brand guidelines (logo, colours, type, or derive them from what exists), plus 1–3 reference sites or sections and what exactly is liked about each. "Make it premium" with no reference gives generic results. For scroll-driven or cinematic sites, also use the scroll-story skill.
- **Ask until you're sure:** keep asking until you're about 95% sure of the brief. Give options with a recommendation, all in one round, rather than drip-feeding questions.

## 2. The five patterns

### Pattern 1: Mirror test (copy)
The right visitor's first screen should feel like a mirror: their problem, their world, and a clear sign they're in the right place.
- The headline names the outcome for this customer. It is not a slogan about the company.
- The subline says who it's for, plus where if it's a local business.
- There's one visible button with a verb: "Book a consult", not "Learn more".
- Imagery shows their world: their kind of car, their kind of room, real work. Stock handshakes fail this test.
- Cut every line that could appear on a competitor's site unchanged.

### Pattern 2: Highlighter rule (colour)
- Use three colours: about 60% background, 30% structure (text, cards, sections), and 10% accent.
- The accent goes only on what you want clicked, plus at most one key word. Never on borders, icons, headings or backgrounds.
- Test it by squinting at a screenshot. The primary button should be the first thing you find. If two or more things compete, remove the accent from one of them.
- Check contrast: body text at 4.5:1 or better, and the button label readable on the accent.

### Pattern 3: Front, middle, back (depth)
- **Back:** something real, such as a photo of the work, the product or the space, or a soft scene. Never a plain empty box.
- **Middle:** the headline, the text and the cards.
- **Front:** only the primary action, lifted by a soft shadow, by contrast, or by overlapping the edge of a section.
- Let one element break a section edge, such as a card hanging into the next section, so the page doesn't read as a stack of boxes.
- Make sure nothing decorative ever covers the button. If a layer gets in the way, cut it back.
- Layered images (an image split into transparent layers moving at different depths) are a strong way to do this. Keep total weight low on phones.

### Pattern 4: Motion with a job
Every animation must do exactly one job: show the product, point to the next step, or confirm something happened. If it does none of those, or several, remove it.
- One thing moves per screen. Everything else stays still.
- First-screen text and the button are readable immediately. Never make the visitor wait for words to fly or fade in. Save entrance effects for further down the page.
- Respect `prefers-reduced-motion`: with it on, nothing scrubs or moves, and the final state shows at once. For motion-heavy sites, consider a visible motion on/off toggle.
- Scroll-scrubbed video or frame sequences must stay light on phones. Budget the hero at 8 MB or less, load it progressively, and never show a blank frame.
- Parallax on its own doesn't make a site easier to use, it just feels more fun. Use it to serve the product, not as decoration.

### Pattern 5: Free sample
Let visitors get a taste of the result before you ask for anything. Pick the question every customer asks before buying, and build a small tool that answers it:
- **A quiz:** "Which service fits my car or room or goal?" No more than 3–5 taps to a result.
- **A price estimator:** ranges, not quotes, labelled "estimate". It uses the client's real price ranges, or a placeholder until they give one. Never invent prices.
- **A visualiser:** for example "see this tint level", "see this colour" or "before and after" sliders.

It must be short enough that people finish it. Its result should lead straight into the primary action, carrying the answers across ("Book a consult for: full front PPF").

## 3. Honesty rules (they always apply)

- Use only real facts: name, location, services, prices, hours and credentials as the client gave them. Where you don't have one, use the placeholders `[PHONE]`, `[EMAIL]` and `[PRICE]`.
- Never invent reviews, testimonials, star ratings, customer counts, years in business, warranties, awards or "as seen in" logos. Leave out sections you have no real content for, or mark them as placeholders for the client to fill.
- Label AI-generated or synthetic images and renders internally, and never present them as the client's real work or customers. Never put them in a gallery or portfolio.
- Forms send nothing until Steve approves where the submissions go.
- No publishing, deploying or `git push` without Steve's yes each time.
- Follow the project's own CLAUDE.md wherever it's stricter than this.

## 4. Pre-show checklist

Run this before you show Steve, or anyone else, a build. Check at 390px and at 1440px in a real browser, not just in the code.

1. **5-second test:** from the first phone screen alone, can you say who it's for, what they get and what to do? Write those three answers down.
2. **Squint test:** is the primary button the first thing you notice? Is the accent used only on clickable things?
3. **Depth:** is there something real at the back, is the action at the front, and does at least one element break a section edge?
4. **Motion:** does each animation have a single job, can first-screen text be read at once, and does reduced motion work?
5. **Free sample:** is it present, does it finish in 5 taps or fewer, and does it lead into the primary action?
6. **Honesty:** search the page for invented numbers, reviews or claims. Are all placeholders visible and listed for Steve?
7. **Phone weight:** check first-load size and the hero media budget, and that nothing scrolls sideways and there are no console errors.
8. **Generic-copy pass:** cut or rewrite any line that would fit a competitor's site unchanged.

Hand over a V10, not a V1. Work through this checklist and fix what fails, several rounds if needed, before Steve sees anything.

Report the checklist as pass or fail lines with evidence (screenshots, numbers), plus a list of the facts the client still needs to supply. Fix anything that fails before calling the site ready.
