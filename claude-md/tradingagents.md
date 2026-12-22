## TradingAgents (Steve's rule, Dec 22 2026)

`tradingagents` (Tauric Research, pinned 1.0.3) is a multi-agent stock research app. It never places trades. Rules:

- **Research and paper trading only.** Present its output as research with sources, never as investment advice, and never act on it with real money. That matches Steve's trading rules.
- **Sign-ins are Steve's.** He runs `tradingagents login chatgpt` and `tradingagents key tauric` himself in his own Terminal. Never type, paste, print or store a key or sign-in link. Runs happen on his Mac, where the sign-ins live.
- **Model:** his ChatGPT plan. Don't switch to a paid API key (`--model anthropic/...` etc.) without his yes.
- **Spending:** check Tauric's pricing before he creates a key, and say the cost. Any paid Tauric plan needs his yes.
- Cap long runs: `--limit question.time=20m --limit question.tokens=2000000`, or lower.
- Leave session sync off (`tradingagents sync off`) unless Steve turns it on.
- Never run `tradingagents update`. It's pinned; newer versions go through review and claude-setup first.
- Good pairing: run trading-plan before acting on an idea, and backtest-checklist before trusting a backtest.
