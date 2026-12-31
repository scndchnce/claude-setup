---
name: seo-keyword-research
description: Find the keywords a business's customers actually search, score them by buying intent, group them into article topics and build a 30-day content calendar as an HTML dashboard. Use when someone asks "what should I blog about", "what do people search for", "keyword research", "content calendar", "what topics will rank", or before planning blog posts or service pages. Free by default (Google Autocomplete + Google Trends); Google Search Console adds real ranking data.
---

# SEO keyword research

This folder holds the MIT-licensed `Bomx/seo-keyword-research` repo, installed by claude-setup.
Follow `PROMPT.md` in this folder step by step (data, intent, scoring, clusters, calendar, dashboard).
`.claude/agents/keyword-researcher.md` describes the same flow as an agent.

## House rules (these override the repo where they differ)

- **Free sources only unless the user says otherwise.** Use Google Autocomplete and pytrends, plus
  web search for Reddit, forums, YouTube comments and reviews. Do not sign up for, or suggest paying
  for, Distribb, Ahrefs or any other service without the user's yes. Ignore the repo's
  `distribb-cli/` folder unless the user has chosen Distribb.
- **No link exchanges.** Distribb's backlink exchange (linking to other members to earn links) is the
  kind of link scheme Google's spam policies target. Never add it.
- **Keys never go in chat or code.** If the user connects Google Search Console
  (`google-search-console/SKILL.md`), the OAuth values go in a `.env` file or a secret store that the
  user fills in themselves.
- **Google Autocomplete may be blocked on cloud servers.** If `suggestqueries.google.com` is refused,
  run the data step on the user's own computer, or fall back to web search (Method B in PROMPT.md).
- **Local businesses:** add the town names served to seed keywords (e.g. "[service] [town] [state]"),
  and weigh "near me" and town searches as BUY intent.
- Hand the chosen topics to the `seo-blog-post` skill to write each one.

## Question filter (when Search Console is connected)

Finds the long questions Google already shows the site for but few people click. Fixing a page that
already ranks is usually quicker than writing a new one, so check this before planning new posts.

1. Search Console > Performance > Search results. Set the date to the last 16 months.
2. Add filter > Query > Custom (regex) > Matches regex, and paste one line:
   - Local business (5 words or more): `^(\S+\s+){4,}\S+$`
   - Large site (8 words or more): `^(\S+\s+){7,}\S+$`
3. Sort by impressions. Pick real customer questions with a click rate under about 1%. A local site
   won't have thousands of impressions, so compare against the site's own other queries. Skip any
   with only a handful of impressions: one click either way changes the rate.
4. For each one, open the Pages tab to see which page Google shows. Start with average positions 8 to 15.
5. If that page fits the question, propose adding the question as a heading in the searcher's words and
   answering it in the first two sentences below. If no page fits, hand it to `seo-blog-post`.
   Answers use the project's approved facts only. The change goes to review, never straight to the live site.

Through the API, add this to the "Query + Page combined" request in `google-search-console/SKILL.md`
and set `startDate` 16 months back (backslashes are doubled because it is JSON):

```json
"dimensionFilterGroups": [{"filters": [{"dimension": "query", "operator": "includingRegex", "expression": "^(\\S+\\s+){4,}\\S+$"}]}]
```

Google leaves out rare searches for privacy, so the list is a sample and totals won't add up. If Search
Console isn't connected, say so and skip this step; don't guess at queries.
