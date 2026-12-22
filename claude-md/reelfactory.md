## ReelFactory (Steve's rule, Dec 22 2026)

ReelFactory (saitec/reelfactory, pinned) lives at `~/Sites/reelfactory`. It turns one line into an animated 9:16 reel: Claude writes the scene as code and it renders with music, sound effects, captions and a voice. Its skills are reel-factory, scene-author, style-recipe, factory-loop, footage-cut and edit-evals. It also has an MCP server called `reelfactory`, and a CLI: `node ~/Sites/reelfactory/cli.mjs`.

- **Drafts only.** Never post, schedule or upload a reel to Instagram, Facebook, TikTok or YouTube. Steve publishes each one himself. Uploading needs his yes each time.
- **Scene writer:** use `--mode claude` (his Claude Code sign-in) or `manual`. Never `api` with a paid Anthropic key without his yes.
- **No self-updates.** Start the app with `REELFACTORY_SKIP_UPDATE=1 npm start` and never run its updater or `git pull`. A newer version goes through review and claude-setup first.
- **Facts:** Revolution reels use only real prices, services and claims from the site config (`src/config/site.ts`, `claims.ts`). Never invent stats, reviews or warranties. The G63 renders are synthetic and never get shown as customer work.
- **Voice:** its built-in voice clone only reads Vietnamese. For Steve's own voice, make the voice-over in VoiceStudio (his "Steve-test" voice) and pass it with `render <id> --audio <file>`.
- Big render jobs run on the Mac. Check free disk first; the Mac usually has under 10 GB free.
