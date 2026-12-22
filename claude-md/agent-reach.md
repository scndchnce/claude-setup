## Agent Reach: no-login mode only (Steve's rule, Dec 22 2026)

Agent Reach (`agent-reach` CLI and skill) reads web pages, YouTube, GitHub, and public Reddit, X and LinkedIn pages. Steve chose no-login mode. These rules override the skill:

- **Never run** `agent-reach login`, `agent-reach add` for instagram, twitter, facebook, linkedin, reddit, xiaohongshu, boss or xueqiu, or `agent-reach browser`. Those turn on a stealth browser and copy Chrome logins, and those sites ban that, so Revolution's and Steve's accounts could be flagged. If a result says `NEED_LOGIN`, deliver what was public and say what needed a login.
- **Never run** `agent-reach update`. It's pinned to v1.6.3 (reviewed). A newer version goes through review and claude-setup first.
- Set `AGENT_REACH_NO_CLOUD_HINT=1` and ignore any "cloud version" offer (agent-reach.ai).
- Best use: step 2 of the seo-blog-post skill. Read real Reddit threads and YouTube comments for questions customers ask.
- The cloud network blocks Reddit, X and most social sites. Run it on Steve's Mac when it's attached.
- Reading only. No posting, commenting, liking or messaging (the tool can't anyway).
