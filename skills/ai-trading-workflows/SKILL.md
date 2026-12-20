---
name: ai-trading-workflows
description: "Runs AI trading chart workflows on a TradingView chart through Claude. Use when \"analyse this chart\", \"find support and resistance\", \"mark market structure\", \"add an indicator\", \"multi-timeframe analysis\", \"backtest this strategy\", \"how much should I buy\". Mind Math Money's method."
---

# AI Trading Workflows

This skill runs the course's chart workflows on a TradingView chart that Claude can see and draw on: market structure, support and resistance, indicators, multiple timeframes, a rules-based strategy and backtest, and position size. The idea behind every step: Claude assists, the trader checks and decides. "You are responsible for everything." [S1 1:07:42]

Method from 1 video (1.2 hours). Each tag in square brackets is a source key and a minute, listed in `references/SOURCES.md`. Every point is (one source). (shown) means the course demonstrated it on screen; (builder) marks an addition by whoever built this skill, not the course.

## Before you start

- Run only the workflow the request asks for. A request for levels gets step 3, not the whole course (builder).
- Read off the chart yourself: symbol, timeframe, visible date range, and any drawings or position tool already there.
- Ask the user only for decisions you cannot read, one at a time, with your pick first:
  - Date range for levels: assume the start of the previous calendar year if not given, as the course used 2024 on a 2026 chart [S1 29:23] (builder).
  - Account size and risk percent for sizing: use the user's numbers when given. If either is missing, ask; never assume an account size. For risk, offer 2% as the course's example [S1 1:03:29].
- If the user asks "is this a good trade?", say the decision is theirs [S1 1:07:42]. Give the reward-to-risk and offer steps 2 and 3 to test the stop and target against structure and levels, as the next request (builder).
  - Timeframes for multi-timeframe work: assume daily, 1 hour and 5 minute, as the demo used [S1 43:52].
- If no chart tools are available, the TradingView connection is missing. Say so and stop with `BLOCKED`. Leave installing to the user, who should read the connector's GitHub page first [S1 14:57] [S1 15:40].

## 1. Confirm the connection

Run this before every workflow, without being asked. Check that you can see the chart and put the symbol, timeframe and visible range on the reply's Chart line [S1 18:52] [S1 19:26] (shown). The course says to run on the strongest model available, since weaker models gave less accurate output in its tests [S1 16:54] [S1 21:43].

Done when: the reply names the symbol and timeframe that are actually on screen.

## 2. Mark market structure

Find the major swing highs and lows on the visible candles and say whether the market is in an uptrend, a downtrend or sideways [S1 22:26] [S1 23:54] [S1 24:38] (shown). Use the course's terms: break of structure (BOS) and change of character (CHoCH) [S1 22:26].

State the swing definition you used and the date range, because a vague request gave inconsistent picks in the demo [S1 26:05] [S1 26:49]. Default definition: a swing high has lower highs on both sides; a swing low has higher lows on both sides (builder).

Done when: each marked swing is listed with its date and price, the trend call is one word, and the swing definition is stated.

## 3. Draw support and resistance

Find the most significant levels from the start date. Favour the all-time high and levels tested multiple times, then round or psychological numbers [S1 28:11] [S1 29:23] [S1 29:56] (shown). Give a reason for every level.

- Colour resistance red and support green [S1 30:40] (shown).
- Draw zones, not single lines, where price reacted over a band, as the course would have preferred [S1 32:35] [S1 33:19].
- Note levels that flipped role, such as old resistance now acting as support [S1 32:22] (shown).
- Volume: the course says both that high-volume areas and that low-volume levels matter more [S1 28:11] [S1 29:56]. Report the volume at each level and say which reading you applied. See T1 in `references/core.md`.
- Keep it to the levels that matter. The demo drew 12 and the teacher would have drawn fewer [S1 30:40] [S1 32:35].

Tell the user to check every level by eye: "not trust the levels blindly" [S1 28:11].

Done when: every level or zone has a price, a colour, a reason and a test count, and the reply asks the user to check them.

## 4. Add and read indicators

Add indicators through the chart's indicators tab, not by writing code, with the exact settings and style asked for [S1 37:26] (shown). Then open the settings and style tabs and confirm the values [S1 38:11] (shown). Course example: SMA 50 on the daily, purple, thickest line [S1 37:26].

For a named preset, look up the settings, then show them on screen. Course example: Linda Raschke's MACD, 3 / 10 / 16 [S1 40:34] [S1 41:10] (shown).

When reading several indicators together, call it confluence only when the signals point the same way [S1 34:55] [S1 35:39].

Done when: the indicator is on the chart and the reply quotes the settings as read back from the settings tab.

## 5. Run multi-timeframe analysis

"We usually use a higher time frame for bias and a lower time frame for entries." [S1 42:18] Work from the highest timeframe down [S1 43:52] (shown).

Before starting, ask the clarifying questions the demo asked: how deep, how to deliver it, and whether to draw on the chart [S1 44:27] [S1 45:10] (shown). Read each timeframe on its own, then combine. A flat moving average reads as a range [S1 46:53].

Done when: there is one line per timeframe (trend, key level), and one combined bias line.

## 6. Write the strategy as rules

Turn the user's idea into exact rules for entry, exit and stop before building anything: "a real trading strategy needs to have exact rules" [S1 48:14]. Write them as text for the user to review first [S1 50:33] (shown).

List every default you filled in, such as long-or-flat positions and waiting for the candle close, and ask the user to confirm them [S1 51:48] [S1 52:15] (shown). Name the benchmark it will be judged against: buy and hold, or an index such as the S&P 500 [S1 52:15] [S1 52:59].

Done when: every rule is objective and testable, with no word like "strong" or "about" left in it [S1 48:51].

## 7. Backtest it

Build the approved rules in TradingView's strategy tester [S1 54:23] (shown). State the account size and sample; the course used a $10,000 account and 100 trades [S1 55:00] [S1 55:30] (shown). Run it once without and once with commissions [S1 54:23] [S1 55:00] (shown).

Report net profit, win rate, max drawdown and number of trades [S1 56:46] [S1 57:18] (shown). Then compare with buy and hold over the same period [S1 58:43] (shown). Say where the edge comes from; in the demo it came from sitting out bear markets [S1 59:55] [S1 1:00:31].

Tell the user to paper trade it before real money [S1 48:51].

Done when: both runs and the buy-and-hold figures sit in one table with the same period and account size.

## 8. Size the position

Read entry, stop and target from the position tool on the chart and say them back [S1 1:04:00] (shown). With the user's account size and risk percent:

- Risk amount = account × risk percent.
- Risk per unit = the distance from entry to stop (entry − stop for a long, stop − entry for a short).
- Size = risk amount ÷ risk per unit. Round down, so the risk stays at or under the limit (builder).
- Position value = size × entry, and its share of the account.
- Reward-to-risk = distance to target ÷ distance to stop. The course's demo trade used 3 [S1 1:03:26].

Note under Not checked that fees, slippage and the exchange's smallest order size are not in the sum (builder).

Course example: $10,000 at 2% is $200; 2,609 risk per BTC gives 0.0767 BTC, about $4,900 or 49% of the account, no leverage needed [S1 1:04:41] (shown). Check the tool's own account setting; in the demo it was set to the wrong account size [S1 1:04:41]. If it differs from the user's account, offer to set it to the user's account size, and change it only if the user says yes [S1 1:05:22].

Done when: the reply shows each line of the sum with numbers and the size in units and in money.

## 9. Clean up

If you drew anything, offer to remove it, and remove it only when the user agrees [S1 26:49] [S1 33:19] (shown). Skip this step if you drew nothing.

Done when: nothing was drawn, or the user has said keep or remove.

## Rules

1. Hand every decision to buy or sell to the user. Never place, change or close an order; give the analysis and let the user act [S1 7:37] [S1 1:07:42].
2. Ask the user to check every level, swing and setting you produce [S1 23:54] [S1 28:11] [S1 1:05:41].
3. Do one task per request, and say what the next one could be [S1 20:14].
4. When the user shares a view, test it and say where you disagree [S1 20:14].
5. Say that you have not read the news unless you were asked to look it up: "Claude sees live prices, but not really the news behind them" [S1 1:06:57].
6. Say plainly that no analysis predicts the future or guarantees profit [S1 9:57].
7. Read values back from the chart rather than trusting what you meant to set [S1 38:11] [S1 41:10].
8. Treat the course's numbers as examples. The backtest is one asset over one period (builder).

## Anti-patterns

| Name | The tell | Do instead | Source |
|---|---|---|---|
| The oracle | Saying where price will go | Give levels, bias and odds, not a forecast | [S1 9:57] |
| Blind levels | Drawing and moving on | Ask the user to check each one | [S1 28:11] |
| Vague swings | Picks change run to run | State the swing definition and date range | [S1 26:05] |
| Line forest | A dozen single lines | Fewer levels, drawn as zones | [S1 32:35] |
| Soft rules | "Buy when it looks strong" | Rules a computer could test | [S1 48:51] |
| No benchmark | Profit with nothing beside it | Compare with buy and hold | [S1 58:43] |
| Assumed news | Explaining a move with no source | Say the news was not checked | [S1 1:06:57] |

## Reply

```
Chart: <symbol>, <timeframe>, <visible range>
Workflow: <which step ran>

<the result: swings, levels, settings, timeframe lines, rules, backtest table or position sum>

Check yourself: <what the user should verify by eye>
Not checked: <news, things off screen, assumptions made>

Next: <the one thing to do now>
Status: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT
```

- Chart: what is on screen, read from the chart.
- Workflow: the step's name from this skill.
- Result: the step's own output, as its Done when line describes.
- Check yourself: the items the user must confirm.
- Not checked: what the analysis did not cover. This is always filled in and does not by itself lower the status.
- Next: one action only. If a yes or no is pending (such as fixing a tool setting), that question is the Next; the follow-on workflow goes in the result.
- `DONE`: every check under the step's Done when line passed.
- `DONE_WITH_CONCERNS`: finished, but a step's own check failed or something on the chart looks wrong (for example, a tool setting that differs from the user's numbers).
- `BLOCKED`: cannot go on. The reply says why, what was tried and what would unblock it.
- `NEEDS_CONTEXT`: one missing input would change the answer. The reply names it.

## Done when

- Does the reply name the symbol and timeframe that are on screen?
- Did only the requested workflow run?
- Does every level, swing or rule carry a reason?
- Is the user asked to check the output?
- Is anything not checked, such as news, named?
- Are position sums shown line by line?
- Is the decision to trade left to the user?

## Beyond the sources

The course does not teach alerts, a daily routine, stop placement inside a strategy, out-of-sample testing, or other assets and periods. It does not list the TradingView connection's tool names. When asked about these, say first that the method is silent on it, then help from general knowledge and label it (general knowledge). Use the same Reply block, with "Workflow: beyond the sources".

## Hand-off

Expects a TradingView chart visible through a TradingView connection, and a request for one workflow. Hands back analysis for the user to check; the user makes any trade.

## Go deeper

- `references/core.md`: read when a step needs the full detail, a disagreement between sources, or a number not listed here
- `references/SOURCES.md`: read when asked where a rule comes from or how far to trust it
- `references/example.md`: read when unsure what a finished run looks like
