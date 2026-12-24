## Paperclip (Steve's rule, Dec 24 2026: trial)

Paperclip (paperclipai/paperclip, MIT, pinned 2026.1221.0) runs a "company" of AI agents: an org chart (CEO, marketer, writer, coder...), goals the CEO splits into tasks, per-agent budgets, an approval queue, pause buttons, recurring jobs and a dashboard. On trial as the engine behind Steve's AI team, replacing the agent hub's own engine if it wins. Jarvis stays the voice and phone front end and hands jobs to it.

- **Mac only, local only.** Installed in `~/Sites/paperclip` (Node 24 via nvm; Node 22 stays the default). Start it with `PATH="$HOME/.nvm/versions/node/v24.24.0/bin:$PATH" DO_NOT_TRACK=1 PAPERCLIP_TELEMETRY_DISABLED=1 PAPERCLIP_UPDATE_CHECK=0 npx paperclipai run` from that folder. UI and API at http://127.0.0.1:3100 (loopback only). No background service. Stops when the Mac sleeps.
- **Off:** usage stats (`telemetry.enabled: false` in `~/.paperclip/instances/default/config.json`), update checks, Paperclip Cloud, phone pairing, Slack and other connectors, any Paperclip account. Turning one on needs Steve's yes.
- **Agents run on Steve's plans** (Claude Code and Codex sign-ins via its local adapters). Never set an Anthropic or OpenAI API key for it without his yes. Keep budgets and recurring jobs small so plan limits aren't burned.
- **Approvals follow Steve's table:** research, drafts and code in a separate copy are fine; merging, deploying, publishing, posting, texting or emailing customers, spending and trading need his yes. Put those limits in every agent's instructions, and test that they hold before real work.
- **Facts only** in anything for Revolution: real prices, services and claims from the site config. Drafts stay drafts.
- **No self-updates.** Never run `paperclipai update` or `npx paperclipai@latest`. A newer version goes through review and claude-setup first.
