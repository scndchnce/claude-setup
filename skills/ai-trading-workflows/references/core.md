# Core: AI trading with Claude and TradingView

> The neutral middle. Everything the source teaches, organised and cited, before it becomes a skill. Nothing here is the builder's opinion except the last section.

- **Job:** After this I can hand Claude a TradingView chart and get the course's analysis workflows (structure, levels, indicators, timeframes, a rules-based strategy and backtest, position size) done the way the course teaches.
- **Corpus:** 1 video, 1.2 hours, 11,960 words. One teacher, Mind Math Money, a trading-education channel. It gains from a TradingView affiliate link [S1 2:09], its own merch and journal [S1 4:47], its other courses [S1 23:10] [S1 36:12], and broker and data affiliate links in the description.
- **Teachers / examples:** S1 both explains each workflow and runs it live on a Bitcoin daily chart.

## The governing idea

> "You are responsible for everything." [S1 1:07:42]

Claude assists; the trader decides and verifies. The point returns at the start [S1 7:37], in what AI cannot do [S1 9:57], in every workflow's check step [S1 23:54] [S1 28:11] [S1 38:11], and in the safety section [S1 1:05:41]. It rules out letting Claude place trades or accepting its drawings unchecked.

## Consensus (two or more sources agree)

None possible: the corpus is one video. Every point below is single-source.

## The method

1. **Check the connection.** Ask Claude whether it is connected; it should name the chart, symbol and timeframe [S1 18:52] [S1 19:26] (shown). Use the strongest model available [S1 16:54] [S1 21:43].
2. **Prompt one task at a time.** Go straight to the question, name the concept, share your own view and let Claude challenge it [S1 20:14] [S1 20:58].
3. **Market structure.** Ask for the major swing highs and lows on the visible candles and a trend call [S1 23:54] [S1 24:38] (shown). Check the picks yourself; tighten the prompt with your swing definition and a date range [S1 26:05] [S1 26:49].
4. **Support and resistance.** Ask for the most significant levels from a start date, favouring the all-time high and levels tested multiple times, with a reason for each [S1 29:23] [S1 29:56] (shown). Red for resistance, green for support [S1 30:40] (shown). Check every level; prefer zones to single lines [S1 28:45] [S1 33:19].
5. **Indicators.** Learn the indicator first [S1 36:12]. Have Claude add it through the indicators tab with exact settings, then open the settings to verify [S1 37:26] [S1 38:11] (shown). For named settings Claude can research them; verify on screen after [S1 39:23] [S1 41:10] (shown).
6. **Multiple timeframes.** Higher timeframe for bias, lower for entries [S1 42:18]. Name the timeframes and ask Claude to ask clarifying questions first [S1 43:52] [S1 44:27] (shown).
7. **Strategy.** State it in one sentence; have Claude write exact entry, exit and stop rules as text for review before building [S1 48:14] [S1 50:33] (shown). Check the defaults it filled in, such as long-or-flat and candle-close confirmation [S1 51:48] [S1 52:15] (shown).
8. **Backtest.** Run it in TradingView's strategy tester with a stated account and sample, once without and once with commissions [S1 54:23] [S1 55:00] (shown). Compare with buy and hold [S1 58:43] (shown). Paper trade before real money [S1 48:51].
9. **Risk and position size.** With entry, stop and target on the chart, give account size and risk percent and ask how much to buy [S1 1:03:29] [S1 1:04:00] (shown). Check the levels it read [S1 1:04:00] (shown).
10. **Clean up.** Ask Claude to remove the drawings it made [S1 26:49] (shown).

## Frameworks and named tools

- **TradingView MCP:** a community open-source bridge, not affiliated with TradingView; needs the desktop app, Node.js and a debug mode. Read its GitHub page before installing [S1 11:46] [S1 13:11] [S1 14:57] [S1 15:40].
- **Market structure:** uptrend, downtrend or sideways; break of structure (BOS); change of character (CHoCH) [S1 22:26].
- **Confluence:** several signals pointing the same way [S1 34:55] [S1 35:39].
- **Linda Raschke MACD (3-10 oscillator):** 3 / 10 / 16 [S1 40:34] (shown).
- **Buy-and-hold benchmark:** compare any strategy with simply holding, or with an index [S1 52:15] [S1 52:59].
- **Pre-trade checklist:** what must be true before you enter [S1 1:02:44].

## Numbers and thresholds

| What | Value | Shown or said | Tag |
|---|---|---|---|
| Demo moving average | SMA 50, daily, purple, thickest line | shown | [S1 37:26] |
| Raschke MACD | 3 / 10 / 16 | shown | [S1 40:34] |
| Multi-timeframe demo | daily, 1 hour, 5 minute | shown | [S1 43:52] |
| Backtest setup | $10,000 account, 100 trades, with and without commissions | shown | [S1 55:00] |
| SMA 50 backtest on BTC | about $6M without fees, $4.8M with fees | shown | [S1 56:46] |
| Same backtest | max drawdown about 50%, loses about 70% of trades | shown | [S1 57:18] |
| Buy and hold, same period | about 26,000%; worst drawdown 83% | shown | [S1 59:27] [S1 1:00:31] |
| Risk per trade | 2% of $10,000 = $200 | shown | [S1 1:04:41] |
| Demo trade | entry 63,926, target 71,752, reward-to-risk 3 | shown | [S1 1:03:26] [S1 1:04:00] |
| Demo position | 0.0767 BTC, about $4,900, about 49% of account, no leverage | shown | [S1 1:04:41] |

## Disagreements

T1. **Volume at a level.** At [S1 28:11] high-volume areas are listed as strong levels; at [S1 29:56] the prompt says low-volume levels are more significant. The video never settles it. Ruling: the build asks Claude to report the volume at each level and say which reading it applied, and leaves the weight to the user.

## Single-source points

All of the above is S1.

## Anti-patterns

- Expecting prediction or guaranteed profit [S1 9:57]
- Using AI without knowing the concept [S1 23:54]
- Trusting drawn levels without checking [S1 28:11]
- Vague prompts that give inconsistent picks [S1 26:05]
- Too many single lines instead of zones [S1 32:35]
- Rules that are not objective and testable [S1 48:51]
- Judging a backtest with no buy-and-hold benchmark [S1 58:43]
- Assuming Claude read the news [S1 1:06:57]

## Vocabulary and the sources' own words

- Swing high / swing low, BOS, CHoCH [S1 22:26]
- Confluence [S1 34:55]
- "your structure knowledge is the quality check" [S1 23:54]
- "ask for one task at a time" [S1 20:14]
- "a real trading strategy needs to have exact rules" [S1 48:14]
- "Claude sees live prices, but not really the news behind them" [S1 1:06:57]

## What the sources do not cover

- Alerts and a daily routine, promised in the intro [S1 3:34] but not taught.
- Which TradingView MCP tools exist or what they are called.
- Setting a stop in the strategy; the demo is a pure moving-average cross.
- Out-of-sample testing, other assets, or other periods.
- The stop price in the position-size demo is not read out.

## Builder's notes

- One source, one asset (Bitcoin), one bull-heavy period. The backtest numbers are an example of the workflow, not evidence the strategy works.
- The course's install step is "paste my setup prompt"; that prompt is not in the corpus and the build does not include it. The build tells the user to install the MCP themselves after reading its code.
- The build adds a fixed reply block and a "run only the workflow asked for" rule (builder).
