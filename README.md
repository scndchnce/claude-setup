# claude-setup

My Claude Code agents and slash commands that aren't published anywhere else.
Every new cloud session installs them via the environment's setup script (`install.sh`).

## What's here

| Name | What it does | Source |
|---|---|---|
| `/ship <feature>` | Runs a feature through 4 agents: planner (Opus) → coder (Sonnet) → tester (Sonnet) → read-only reviewer (Opus). They hand off through `.pipeline/specs.md`, `changes.md`, `test-results.md`, `verdict.md`. Never merges or pushes. | YouTube Short "How to Build a Dev Team with 4 AI Agents in Claude" |

## Install by hand

```bash
git clone https://github.com/scndchnce/claude-setup && ./claude-setup/install.sh
```
