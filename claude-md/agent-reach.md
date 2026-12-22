## Agent Reach: no-login mode only (Steve's rule, Dec 22 2026)

Agent Reach (`agent-reach` CLI and skill) searches the web and reads web pages, YouTube and GitHub. Steve chose no-login mode. These rules override the skill:

- **Never run** `agent-reach login`, `agent-reach add` for instagram, twitter, facebook, linkedin, reddit, xiaohongshu, boss or xueqiu, or `agent-reach browser`. Those turn on a stealth browser and copy Chrome logins, and those sites ban that, so Revolution's and Steve's accounts could be flagged. If a result says `NEED_LOGIN`, deliver what was public and say what needed a login.
- **Never run** `agent-reach update`. It's pinned to v1.6.3 (reviewed). A newer version goes through review and claude-setup first.
- Set `AGENT_REACH_NO_CLOUD_HINT=1` and ignore any "cloud version" offer (agent-reach.ai).
- **What works in no-login mode (tested Dec 22 2026 on the Mac):** `agent-reach web search "<query>"` (returns full page text, including forum threads), `agent-reach read <url>` for normal web pages, YouTube and GitHub. **Reddit doesn't work without a login:** Reddit blocks anonymous reads (403 and a block page), so use web search to find forum and Reddit discussions instead of `agent-reach reddit ...`.
- Best use: step 2 of the seo-blog-post skill. Find the questions real customers ask in forums and YouTube comments.
- The cloud network blocks Reddit, X and most social sites. Run it on Steve's Mac when it's attached.
- Reading only. No posting, commenting, liking or messaging (the tool can't anyway).
