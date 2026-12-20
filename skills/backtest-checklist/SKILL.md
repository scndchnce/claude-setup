---
name: backtest-checklist
description: "Run or review a trading backtest against a fixed checklist: fees, slippage, funding, borrow costs, margin, partial fills, delisted symbols, look-ahead bias, sessions and clock changes. Use when Steve says \"backtest this\", \"test this strategy\", \"why did my backtest look so good\", \"check my backtest\", or after trading-plan. Paper trading only. Unbiased Trading's method."
---

# Backtest checklist

Every backtest starts from the same checklist, so the model never forgets a cost or a trap. The video's creator built his list over years, mostly from things that went wrong live [S1 7:56] [S1 8:44]. Sources in `references/SOURCES.md`.

## Before running

- There should be a written edge (who pays you, and when it should stop working). If not, run `trading-plan` first: backtesting an idea without a reason is how overfitting starts [S1 5:54].
- **Paper only, not advice** (builder). A good backtest is a reason to paper trade, nothing more.
- Write the rules exactly and freeze them before seeing results (builder).

## The checklist

Mark each item Handled / Not relevant / Missing, with how it's handled:

1. **Fees** on every fill [S1 8:11].
2. **Slippage**: fills worse than the quoted price [S1 8:11].
3. **Funding rates** for crypto perpetuals, paid or received [S1 8:11].
4. **Borrow costs and locates** for short stocks [S1 8:20].
5. **Margin and leverage** limits, and what happens if margin is cut [S1 8:27].
6. **Partial and bad fills** [S1 8:27].
7. **Survivorship-free data**: symbols that were delisted are still in the data [S1 8:27].
8. **No look-ahead**: no signal uses a price it couldn't have known at that moment [S1 8:36]. Check that bars close before they're used.
9. **Sessions, holidays and clock changes**, including different summer-time dates between countries [S1 8:50].
10. **Position cap and sizing** match the plan (builder, from [S1 5:27]).
11. **Out-of-sample check**: results on a period not used to tune it. A model that only learned the past is overfit [S1 1:41] (builder method).

Add a line to this list whenever paper trading reveals something it missed; the creator's list grew that way [S1 8:44].

## After running

- Report results with and without costs, plus max drawdown and number of trades (builder).
- If it looks too good, suspect items 7, 8 and 11 first (builder).
- Have a **different model** check the backtest code [S1 4:55]; in Steve's setup, ChatGPT via the AI team hub (builder).
- Next step: paper trade, and compare paper fills to the backtest. Paper fills are simulated, so treat cost numbers from paper with caution [S1 12:17].

## Output

The checklist table, the results, a "Looks trustworthy / Needs work" call with reasons, and what to add to the plan.
