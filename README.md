# claude-setup

Steve's Claude Code agents, commands, skills, third-party installs and standing rules (`claude-md/`).
Every new cloud session installs them via the environment's setup script (`install.sh`); the Mac runs the same script.

## What's here

| Name | What it does | Source |
|---|---|---|
| `/ship <feature>` | Runs a feature through 4 agents: planner (Opus) → coder (Sonnet) → tester (Sonnet) → read-only reviewer (Opus). They hand off through `.pipeline/specs.md`, `changes.md`, `test-results.md`, `verdict.md`. Never merges or pushes. | YouTube Short "How to Build a Dev Team with 4 AI Agents in Claude" |
| `claude-md/steves-notes.md` | Rule merged into `~/.claude/CLAUDE.md`: where Steve's private notes live (Mac files, private Notion page). No personal content. |
| `claude-md/specialist-agents.md` | Rule merged into `~/.claude/CLAUDE.md`: use the agency-agents specialists for big standalone jobs that fit, keep quick back-and-forth with the main assistant. `install.sh` updates its own marked block and leaves the rest of the file alone. | Steve's choice, Dec 20 2026 |
| `claude-md/install-everywhere.md` | Rule: anything installed or set up must go to cloud threads (this repo or the cloud setup script), the MacBook and Jarvis, not just one thread. | Steve's choice, Dec 20 2026 |
| Third-party skills | `install.sh` installs hallmark (Nutlope/hallmark), rea-video (JuneYaooo/rea-video), motionsites-web-builder (Motionsites-AI/claude-skill) and the 13 Instagram `ig-*` skills (Jakeschincariol/instagram-agent-skill) straight from their repos, skipping any already installed. | Synced from Steve's Mac, Dec 20 2026 |
| `skills/` | Steve's own skills, copied into `~/.claude/skills`. | Built in Steve's threads |
| `seo-keyword-research` + `seo-blog-post` | Keyword research and content calendar from the MIT repo Bomx/seo-keyword-research (free Google data by default, wrapper in `skills/seo-keyword-research/SKILL.md`), and a blog-post skill that reads the top 10, finds unanswered questions and adds the business's own facts before writing. The paid Distribb plugin and its link exchange are left out on purpose. | Instagram reel "Never use Claude to write blog posts without this one step", Dec 22 2026 |
| SEO skills pack (12 from Illyism/seo-skills, MIT) | seo-autopilot (daily SEO routine kept in `seo/`), on-page, internal-linking, seo-title-optimization, blog-refresher, proof-kb, domain-migration, seo-roast, blitz-seo, customer-journey, unslop-seo, understand-customers. Pinned to a reviewed commit; skills built around the author's paid services are left out. House rules in `claude-md/seo-skills.md`. | Instagram reel about a free daily SEO prompt for Claude Code, Dec 22 2026 |
| Top-5 skills of 2026 | frontend-design (anthropics/skills), grill-me + grilling (mattpocock/skills), HyperFrames + hyperframes-cli + hyperframes-registry + media-use (heygen-com/hyperframes, HTML to video), agent-browser (vercel-labs/agent-browser, real browser; `install.sh` also installs its CLI and points it at a browser already on the machine), find-skills (vercel-labs/skills). All pinned to reviewed commits. House rules in `claude-md/top-skills.md`. | YouTube Short "top 5 Claude skills of 2026", Dec 22 2026 |
| Agent Reach (no-login mode) | Panniantong/Agent-Reach v1.6.3 (MIT): the `agent-reach` CLI and skill search the web and read pages, YouTube and GitHub (Reddit blocks anonymous reads, so it's not covered). `install.sh` installs uv if needed, runs setup and removes the Chinese-site channels. Login channels and its stealth browser are never turned on. Rules in `claude-md/agent-reach.md`. | Instagram reel about Agent Reach, Dec 22 2026 |
| TradingAgents | TauricResearch/TradingAgents 1.0.3 (Apache-2.0): multi-agent stock research app (bull vs bear debate, graded past calls). Research only, never trades. `install.sh` installs the CLI; Steve signs in himself (ChatGPT plan, Tauric key). Rules in `claude-md/tradingagents.md`. | YouTube Short about TradingAgents, Dec 22 2026 |
| ReelFactory | saitec/reelfactory (MIT), pinned: a local app that turns one line into an animated 9:16 reel rendered from code (143 styles, music, SFX, captions, voice), plus 6 skills and an MCP server. `install.sh` clones it to `~/Sites/reelfactory`, runs `npm install`, copies the skills and registers the MCP server. Drafts only, never posts. Rules in `claude-md/reelfactory.md`. | Instagram reel about ReelFactory, Dec 22 2026 |
| Transitions.dev | Jakubantalik/transitions.dev, pinned: 4 skills with 54 plain-CSS UI transitions. Fetched from the author by `install.sh` (its license bans republishing the collection). Free tier only. Rules in `claude-md/transitions-dev.md`. | YouTube Short: 10 UI libraries to kill AI slop, Dec 22 2026 |
| geo-seo-claude | zubair-trabzada/geo-seo-claude (MIT), pinned: AI-search (GEO) audit skills and 5 agents. `install.sh` runs the author's installer from the pinned clone, non-interactively, and removes the self-update skill. Rules in `claude-md/geo-seo.md`. | YouTube Short about geo-seo-claude, Dec 22 2026 |
| seo-local | Local SEO audit: Google profile, citations, reviews, NAP consistency. Rules in `claude-md/seo-local.md`. | AgriciDaniel/claude-seo (MIT), v3.0.0, one skill only |
| Paperclip (trial) | Company of AI agents: goals, tasks, budgets, approvals, dashboard. Mac only. Rules in `claude-md/paperclip.md`. | paperclipai/paperclip (MIT), 2026.1221.0 |
| Graphify | Graphify-Labs/graphify (Apache-2.0), pinned 0.9.132: maps a project's code into a knowledge graph so Claude looks things up instead of reading file after file. `install.sh` installs the CLI and the `/graphify` skill (no global hooks); the hook is added per project. Rules in `claude-md/graphify.md`. | YouTube Short about Graphify, Dec 23 2026 |
| Video inbox + branching (rule) | Steve's routine, `claude-md/video-inbox.md` | How each shared video is reviewed (skip only if we already use it the same way; same-job tools still get studied), and how deep dives branch into their own session with a full brief |

## Install by hand

```bash
git clone https://github.com/scndchnce/claude-setup && ./claude-setup/install.sh
```

## Permissions
`settings/permissions.json` is Steve's standing allow list. `install.sh` merges it into `~/.claude/settings.json`: routine reads, builds, local commits and downloads run without prompts; deletes, pushes, deploys, installs and settings changes still ask; secret files are never read. On the Mac it also makes Auto the default mode (cloud threads ignore that setting, so pick Auto when starting one).
