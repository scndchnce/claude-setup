---
name: competitor-ad-research
description: Research a brand's competitors' active Meta (Facebook and Instagram) ads from the public Meta Ad Library, work out which ads are probably working, break down their hooks, offers, angles and formats, and write original ad concepts for the user's own brand or a client. Use whenever the user wants to spy on, study, swipe or "reverse engineer" competitor ads, asks what ads a brand is running, wants Facebook or Instagram ad ideas based on a niche, or is preparing a Meta ads audit or pitch for a client, even if they don't mention the Ad Library.
---

# Competitor ad research

Turn a brand (the user's own or a client's) into a short, honest report: who its competitors are, what those competitors are running on Meta right now, which ads are probably working and why, and new ad concepts for the brand built on those patterns.

Two things make this skill worth more than a quick search, so keep them in mind throughout:

1. **"Working" is an inference.** For ordinary commercial ads shown outside the EU, Meta publishes no spend, impressions or results. What the Library does show is how long an ad has been running and how many ads share the same creative or copy. Advertisers usually switch off ads that lose money, so an ad still running after 30, 60 or 90 days is probably profitable, and copy reused across many ads is probably a winner being scaled. That is a good guess, not data. Say so in the report, every time, in one plain line.
2. **Learn the pattern, write something new.** The output is original concepts that use the same psychology (the hook type, the offer structure, the angle, the format). Copying a competitor's wording, images or video for a client can infringe their copyright and trademarks, gets ads rejected by Meta, and makes the client look like a knock-off. Quote competitor ads in the analysis so the user can see the evidence; never hand them back as ads to run.

## Tools

`scripts/adlib.mjs` opens the Ad Library in the user's own Google Chrome, in a fresh signed-out headless window, and reads the ad data Meta embeds in the page. It only loads public pages and never logs in, posts or clicks ads. Run it from the skill folder:

```bash
SKILL_DIR="<absolute path of the folder holding this SKILL.md>"
node "$SKILL_DIR/scripts/adlib.mjs" find "<brand name>"            # advertisers whose ads mention the name, with page_id
node "$SKILL_DIR/scripts/adlib.mjs" ads <page_id> --max 300 \
  --out <workdir>/<brand>.json --media <workdir>/<brand>-media --media-top 8
```

- `find` searches the exact phrase and lists every advertiser whose ads mention it, with `page_id`, `name_match`, profile link, page likes and how many sampled ads are theirs. It is sorted by name match first. **Pick the brand by page name and profile link, never by likes**: retailers that stock the brand (for example "Ollie's" for "Poppi") often have far more likes. If two pages could be the brand, ask the user which.
- `ads` collects one advertiser's active ads (country US by default, `--country GB` etc. to change). It prints a summary and writes the full list to `--out`.
  - `concepts`: ads grouped by the same copy (ignoring emoji, punctuation and case), sorted by oldest ad then most ads. Each has `ads` (separate ads using that copy), `versions` (the total of all their versions) and `ids` (all of them).
  - Each ad's `versions` is how many variants Meta groups under it ("N ads use this creative and text").
  - `partner: true` marks a likely paid creator or partnership post (`#ad`, `#…partner`, branded content). It runs under the brand's page but isn't the brand's own creative: report it separately.
  - `redirect_link: true` means the `link` is a redirect or retailer cart domain (for example click2cart.com), not the real landing page. Say "via retailer link", don't guess the page.
  - `title` and `link_description` are usually empty for video ads. That's normal, not a failure.
  - `--media` saves one preview image per top concept (the first frame for video), so you can look at them with the Read tool.
- If the summary has a `sample_warning`, the Library had more ads than were collected; since it lists newest first, rerun with a higher `--max` before concluding that nothing runs long. `library_total` is Meta's own rounded figure ("~45 results"); report it as approximate.
- Work in a folder such as `~/Documents/ad-research/<brand>-<date>/`, not inside the skill folder.

If the script fails (Chrome missing, Meta changes the page, a block page), say what happened, and fall back to a browser tool if one is available (Claude in Chrome or the built-in browser): open `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&view_all_page_id=<page_id>`, read the cards, and note each ad's "Started running on" date and the "N ads use this creative and text" line. If neither works, ask the user for screenshots of the Library page rather than guessing.

## Workflow

### 1. Pin down the brand and the goal

Read what the user gave you. You need:

- **Whose brand** the concepts are for, and its website. The user runs this for their own business and for clients, so if it isn't clear, ask once: "Is this for your own brand or a client? What's the website?"
- **Competitors**, if the user named any. If not, you'll find them in step 2.
- **Market**: United States unless the user says otherwise.

Read the brand's website (home page, a product or service page, pricing if public) so the concepts later fit what it actually sells, its price point, its current offers and its voice.

- If the domain doesn't load, try the obvious variants (`www.`, `shop`, `get`, `drink`, `try` + name, or the domain in the brand's Ad Library profile and ad links) and say which one you used.
- If the HTML is mostly scripts, use a browser tool if one is available. For Shopify stores, `<site>/products.json` lists products and prices; check pack sizes on a product page before quoting a price.
- Note any live offer (sale, code, free-shipping threshold) and its end date. Concepts may only use offers the brand really has.

Also run `find` and `ads` on **the brand itself**. Its own active ads show what it already runs, so the concepts can fill what's missing rather than repeat it. If it has none, that's worth saying.

### 2. Choose 3 to 5 competitors

If the user named competitors, use exactly those; don't add any without asking. If they named fewer than 3, offer one or two more (for example a category leader) in a single question; if they're not around to answer, go ahead with theirs and note it under Limits. If they named none, propose them and let the user confirm before collecting, because a wrong competitor set wastes the whole report:

- Search the web for the brand's category and location (for a local business, competitors in the same city matter more than national brands).
- Prefer competitors that actually advertise: a quick `find` on each name shows whether they have active ads.
- Include one larger "category leader" if there is one; their long-running ads show what scales.

Then run `find` for each to get its `page_id`, and confirm the match by the page name and profile link.

### 3. Collect

Run `ads` for each competitor with `--max 300` and `--media`. While it runs, nothing else is needed. Note for each: total active ads in the Library, how many you collected, the oldest ad's age, the format mix.

A competitor with zero active US ads is a finding, not a failure: say so and move on.

### 4. Find the probable winners

For each competitor, pick its likely winners from the data, strongest signal first:

1. **Long-running**: 30+ days is a good sign, 90+ days a strong one. Compare against that advertiser's own oldest ad; if everything they run is under a week old, they rotate creative fast and longevity tells you less.
2. **Scaled concepts**: the same copy running as many separate ads (the `concepts` list), or one ad with many versions (`versions` > 1).
3. **Format and placement spread**: the same message pushed across image, video and carousel, or across Facebook and Instagram, suggests it earned the extra budget.

Look at the saved images for the top concepts (use Read on the files in the media folder). A hook is often in the visual, not the text. For video you only have the first frame: describe what it shows and say the hook in the first seconds wasn't seen, unless a browser tool lets you play it.

Keep partner/creator posts apart from the brand's own ads. A brand paying creators is itself a pattern worth naming.

Label each pick with the evidence, for example "running 112 days, copy used in 9 ads". Don't call anything a "top performer" without that evidence beside it.

### 5. Break down why they work

For each probable winner, name:

- **Hook**: the first line or first second. Type it (question, bold claim, number, call-out of the audience, pain point, before/after, social proof, curiosity, offer-first) and quote it.
- **Angle**: the reason to care (save time, save money, status, fear of missing out, identity, convenience, transformation, trust).
- **Offer**: what's on the table (discount, free trial, bundle, guarantee, quiz, lead magnet, free shipping, nothing explicit).
- **Format**: image, video, carousel, catalogue/dynamic (DPA/DCO), UGC-style, founder-to-camera, testimonial, demo.
- **CTA and destination**: the button and the landing domain.

Then look across all competitors for the **patterns**: hooks or angles two or more competitors share, offers the market expects, formats that dominate, and gaps nobody is using. Patterns across competitors are stronger evidence than one ad.

### 6. Write original concepts

Write 5 to 8 ad concepts for the user's brand. Each one:

- borrows a **pattern** from step 5 and says which ("Pattern: price-anchor hook, seen in 3 of 4 competitors"),
- is written fresh in the brand's own voice, for its real product and offer (use only offers the brand actually has; if a concept needs an offer it doesn't have, label it as a suggestion),
- includes: hook (first line or first 3 seconds), primary text, headline, CTA button, format, and a one-line visual or shot direction,
- uses a real Meta CTA button: Shop now, Learn more, Sign up, Subscribe, Get offer, Order now, Book now, Contact us, Get quote, Apply now, Download, Send message, Call now, Watch more, See menu, Get directions,
- leaves out competitor names, slogans, characters, images and distinctive phrases.

Include at least one concept that targets a gap nobody is filling.

If the brand is in a regulated or claim-sensitive area (health, supplements, food "benefits", finance, beauty results, weight loss, alcohol), keep claims to what the brand's own site says, and add one line under Limits that claims need the brand's legal review. Customer quotes need permission before use in ads.

### 7. Report

Save the report as `report.md` in the work folder and show it in the reply. If saving fails or isn't allowed, still show the full report in the reply and say it wasn't saved. Use this layout (link each concept to its oldest ad; that's the evidence):

```
# Competitor ad research: <brand> (<market>, <date>)

How to read this: Meta doesn't publish spend or results for these ads. "Probably working" means
the ad has run a long time or the copy is reused across many ads. That's a strong hint, not proof.

## Competitors
| Competitor | Active ads (Library, approx.) | Collected | Oldest ad | Main formats | Partner posts |

## What's probably working
### <Competitor>
- <hook quote> — <evidence: N days, N ads> — hook type / angle / offer / format — <Library link>

## Patterns across the market
- <pattern> (seen in N of N competitors)
- Gaps: <what nobody is doing>

## Ad concepts for <brand>
### 1. <name>
Pattern: ... | Format: ... 
Hook: ... | Primary text: ... | Headline: ... | CTA: ...
Visual: ...

## Limits
- <sample warnings, competitors with no ads, anything not checked>

Next: <the one thing to do now>
```

End the reply with the single most useful next step, for example "Pick 2 concepts to test against your current best ad."

## When the user also has ad account data

If the user has a Meta ads connector (for example Windsor.ai) for the brand's own account, offer to pull their real results so the report can compare "what competitors keep running" with "what actually converts for you". Only read data; changing campaigns is a separate request the user has to make explicitly.

## Boundaries

- Public Ad Library data only. Don't log in to Facebook, use the user's cookies or try to see non-public data.
- Don't present inferred winners as performance data, in the report or in anything written for a client.
- Don't produce copies or close paraphrases of competitor ads for use; analysis quotes are fine.
- Political and issue ads are out of scope unless the user asks.
