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
