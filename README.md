# claude-setup

My Claude Code agents and slash commands that aren't published anywhere else.
Every new cloud session installs them via the environment's setup script (`install.sh`).

## What's here

| Name | What it does | Source |
|---|---|---|
| `/ship <feature>` | Runs a feature through 4 agents: planner (Opus) → coder (Sonnet) → tester (Sonnet) → read-only reviewer (Opus). They hand off through `.pipeline/specs.md`, `changes.md`, `test-results.md`, `verdict.md`. Never merges or pushes. | YouTube Short "How to Build a Dev Team with 4 AI Agents in Claude" |
| `claude-md/steves-notes.md` | Rule merged into `~/.claude/CLAUDE.md`: where Steve's private notes live (Mac files, private Notion page). No personal content. |
| `claude-md/specialist-agents.md` | Rule merged into `~/.claude/CLAUDE.md`: use the agency-agents specialists for big standalone jobs that fit, keep quick back-and-forth with the main assistant. `install.sh` updates its own marked block and leaves the rest of the file alone. | Steve's choice, Dec 20 2026 |
| `claude-md/install-everywhere.md` | Rule: anything installed or set up must go to cloud threads (this repo or the cloud setup script), the MacBook and Jarvis, not just one thread. | Steve's choice, Dec 20 2026 |
| Third-party skills | `install.sh` installs hallmark (Nutlope/hallmark), rea-video (JuneYaooo/rea-video), motionsites-web-builder (Motionsites-AI/claude-skill) and the 13 Instagram `ig-*` skills (Jakeschincariol/instagram-agent-skill) straight from their repos, skipping any already installed. | Synced from Steve's Mac, Dec 20 2026 |
| `skills/` | Steve's own skills, copied into `~/.claude/skills`. | Built in Steve's threads |

## Install by hand

```bash
git clone https://github.com/scndchnce/claude-setup && ./claude-setup/install.sh
```
