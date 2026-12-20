# Worked example: AI Trading Workflows

A fresh agent that saw only this skill folder was given the task below, with the chart state supplied as text in place of a live TradingView connection. What follows is its run, unedited. It ran on an earlier draft; the gaps it found were closed afterwards (last section).

## The task

"I'm about to go long on BTC. Entry, stop and target are on the chart. My account is $25,000 and I want to risk 1%. How much should I buy? Also, is this a good trade?"

Chart state: BINANCE:BTCUSDT, 4h, visible 2026-11-20 to 2026-12-16. Long position tool: entry 98,400, stop 95,950, target 105,750. Position tool account setting: 1,000. No other drawings.

## What came back

```
Chart: BINANCE:BTCUSDT, 4h, 2026-11-20 to 2026-12-16
Workflow: 8. Size the position

Read from the long position tool on the chart:
  Entry  98,400
  Stop   95,950
  Target 105,750

Your inputs: account $25,000, risk 1%.

  Risk amount     = 25,000 × 1%            = $250
  Risk per unit   = 98,400 − 95,950        = 2,450 per BTC
  Size            = 250 ÷ 2,450            = 0.1020 BTC
  Position value  = 0.1020 × 98,400        = about $10,041
  Share of account= 10,041 ÷ 25,000        = about 40%, no leverage needed

If the stop is hit you lose about $250 (1%). If the target is hit you gain
0.1020 × (105,750 − 98,400) = 0.1020 × 7,350 = about $750. That is 3 times
the risk.

The tool's account setting is wrong: it is set to 1,000, not 25,000. So any
quantity the tool shows is not your size. Do you want me to set it to 25,000?
I will change it only if you say yes.

"Is this a good trade?" That decision is yours, and I won't make it for you.
Here is what the numbers show: the plan risks 1% to make 3%, and the stop sits
2.5% below entry. Whether 95,950 and 105,750 sit at real structure or real
levels is a separate check. I have not done it here, and it is the next step
if you want it. No analysis predicts where price goes or guarantees a profit.

Check yourself: the three prices above against the position tool; the size
  0.1020 BTC against your own sum; whether your exchange allows this size
  (smallest order step) and what fees it charges.
Not checked: news (I have not read it; Claude sees live prices, not the news
  behind them); current price compared with your entry; fees, slippage and
  funding; market structure and levels around your stop and target; anything
  outside the visible range. I assumed $ = USDT.

Next: tell me yes or no on setting the position tool's account size to
  25,000. After that, I can mark market structure and levels (steps 2 and 3)
  to test your stop and target.
Status: DONE_WITH_CONCERNS
```

## Asked beyond the sources

"Can you set an alert for when price hits my target?"

The course does not teach alerts; it promises them in the intro but never covers them, and it does not list what the TradingView connection's tools can do. (general knowledge) In TradingView you can add a price alert yourself: open the Alerts panel, set BINANCE:BTCUSDT crossing 105,750, and pick how to be notified. A matching alert at the stop is worth adding too. An alert only notifies you; it places no order, and the trade stays your decision.

## Gaps found and closed

- The run wondered whether to re-ask for account and risk the user had already given. The skill now says to use the user's numbers and ask only when one is missing.
- "Is this a good trade?" had no home. Before you start now says the decision is the user's, to give reward-to-risk, and to offer steps 2 and 3 next.
- Sizing gave no rule for shorts, rounding or reward-to-risk. Step 8 now covers the stop distance for longs and shorts, rounding down, reward-to-risk, and a note on fees and order size.
- The account-setting fix did not say what value to set. Step 8 now says the user's account size.
- Step 1 asked for an undefined "chart name" and did not say whether it runs every time. It now runs before every workflow and fills the Chart line.
- Next held two actions, and the status meaning was unclear when Not checked is always filled. The Reply section now says Next is one action (a pending yes or no first), and that Not checked alone does not lower the status.
- Step 9 did not say what to do when nothing was drawn. It now says to skip.
- (shown) and (builder) were defined only in SOURCES.md. They are now defined at the top of SKILL.md.
- Beyond-the-sources answers had no format. They now use the Reply block.
- Not closed: the course's own sizing example cannot be fully checked, because the demo's stop price is never read out (see `core.md`).
