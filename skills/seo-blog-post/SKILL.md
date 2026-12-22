---
name: seo-blog-post
description: Write a blog post that Google will rank instead of treating as AI filler. Before writing, it reads what already ranks, finds the questions nobody answers and adds facts only this business has, and it never invents prices, warranties or claims. Use whenever someone asks for a blog post, article, guide or "content for SEO", or wants to post AI-written articles regularly, even if they only name a topic.
---

# SEO blog post

Google does not ban AI writing. Its spam policy (scaled content abuse) penalises pages that add
nothing beyond what already ranks. Publishing a Claude post a day that repeats page one is how a site
goes dead. Every post must add something new. Do these steps in order, and show the user steps 1-3
briefly before writing.

## 1. Read what already ranks
Search the target keyword. Read the top results (aim for 10). List what they **all** say: that is
the part to keep short, because it adds nothing. Note the format that wins (list, comparison, guide)
and roughly how long the posts are.

## 2. Find what people ask that nobody answers
Search Reddit, forums, YouTube comments, Google "People also ask" and reviews (the business's own
and competitors') for real questions on the topic. Keep the ones the top results don't answer, with
links to where you found them. These become the post's sections.

## 3. Add what only this business has
This is the step AI can't fake, and it decides whether the post ranks. Gather from the user or their files:
- Facts and approved claims in the project. On a website project, read its config (prices, approved
  warranty and certification wording, services, towns served) and use only those.
- Real numbers they have counted: jobs done, the share of new cars, what customers ask most, results
  over time. If a number would help but nobody has counted it, ask the user, or leave a
  `[NUMBER: ...]` placeholder. Never estimate one and present it as fact.
- The owner's opinion and experience in their own words. Ask for a short voice note or a few
  sentences when you have none.
- Their own photos of real work. Never use renders or stock images as customer work.
- Google Search Console queries, if connected.

If step 3 comes up empty, say so and stop. Don't publish a post that only repeats page one.

## 4. Write
- Open with the direct answer in the first two sentences, then the detail.
- Sections come from step 2's questions. Keep step 1's common ground short.
- Use the owner's voice and plain words. Run the `ig-human` checks for AI tells when available.
- Placeholders for anything unconfirmed: `[PRICE]`, `[PHONE]`, `[NUMBER: ...]`. No invented stats,
  reviews, prices or warranties.
- Link to the business's matching service and town pages, and to sources for any outside facts.
- Local business: name the area naturally, never stuff town names.
- Add a title (under about 60 characters), a meta description (under about 155) and FAQ items for the
  questions answered, so the site can mark them up.

## 5. Check before showing
- Does it say at least one useful thing the top 10 don't? Name it.
- Is every claim either from the project's approved facts or marked as a placeholder?
- Would the owner say it this way?

Publishing needs the user's yes each time. Never post, push or deploy on your own.
Pick topics with the `seo-keyword-research` skill. Pace: one strong post beats many thin ones.
