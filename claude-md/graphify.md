## Graphify (Steve's rule, Dec 23 2026)

Graphify (Graphify-Labs/graphify, pinned 0.9.132) maps a project's code into a knowledge graph in `graphify-out/`, so Claude can look up where things are (`graphify query`, `graphify def`, `graphify callers`) instead of opening file after file. Code is parsed locally with no AI and no tracking.

- **Per project, not global.** The global install is the CLI and the `/graphify` skill only. The hook that nudges Claude toward the graph is added per project with `graphify claude install` (done for revolution-site, jarvis and reelfactory on the Mac). Ask Steve before adding it to another project.
- **Build the graph for free:** `graphify update .` maps the code with no AI cost. Run it after code changes. `/graphify` also reads docs, PDFs and images with the current Claude session, which costs tokens: only when Steve asks.
- Keep `graphify-out/` out of git (add it to `.gitignore`).
- **No Graphify Cloud or paid app.** Ignore the signup links it prints. Never set an API key for it without Steve's yes.
- **No self-updates.** Never upgrade it outside claude-setup; a newer version gets reviewed first.
