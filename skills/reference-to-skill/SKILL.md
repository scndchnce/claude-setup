---
name: reference-to-skill
description: Turn an example someone admires (a website, video, reel, ad, document, deck or workflow output) into a reusable skill, so Claude can produce that quality again on new subjects. Use when Steve shares something and says "I want to make things like this", "why is this so good", "learn from this", "can you do this style", or after a build he loved and wants to repeat. Not for copying the example itself.
---

# Reference to skill

The best way to raise quality on any kind of output: take a proven example, work out exactly why it works, and write those reasons down as a skill. One good skill built from a strong example beats vague prompts like "make it premium".

## Steps

1. **Collect the example and look at all of it.** For a site, scroll it at phone and desktop widths and screenshot frame by frame. For a video, pull a frame grid every 0.5–1 s and the transcript. For a document, read all of it. Note where it came from.
2. **Break it down.** Cover structure and order; pacing and timing (beats, durations, when things enter); type, colour, spacing and depth; motion, including what moves, what stays still and why; copy voice; and the one or two "signature moves" that make it memorable. Give actual numbers and rules: "headline ≤ 6 words", "cuts every 1.2–2 s", "one accent colour on the CTA only".
3. **Separate the method from the content.** The skill keeps the method: the transferable rules. It never keeps the example's own text, images, logos, characters or distinctive artwork.
4. **Test that it transfers.** Use the draft skill on a different subject. Compare the result side by side with the example and with a run without the skill, then tighten the rules that didn't carry over.
5. **Write the skill:**
   - Put it in `~/.claude/skills/<name>/SKILL.md`, or in the project's `.claude/skills/` if it only applies to one project.
   - Write the description so it triggers on the user's real words.
   - Keep the body short and imperative, and give a reason for each rule.
   - Record the source and the date the example was studied.
6. **Check it loads.** Run a fresh session with a realistic request that doesn't name the skill, and confirm it gets picked up.
7. **Log it** in `~/claude-scratch/skill-improvement/INVENTORY.md` under "Installed by us".

## Guardrails

- Never install a third-party skill without reading all of it first. Steve does any sign-ups needed to download one.
- Don't build a skill that recreates one specific brand, person or copyrighted work. Its rules should produce original work in that style category.
- If the example's quality depends on a tool Claude doesn't have (a model, an API, an asset library), say so in the skill. Don't pretend the rules alone can deliver it.
