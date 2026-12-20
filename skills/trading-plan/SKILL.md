---
name: trading-plan
description: "Plan a trading strategy or bot before any code or backtest: who pays you for the edge, when it should stop working, and every case the code must handle (fills, holidays, margin, position caps, clock changes). Use when Steve says \"I have a strategy idea\", \"build me a trading bot\", \"automate this setup\", \"spec this algo\", \"is this edge real\", or before backtest-checklist. Paper trading only. Unbiased Trading's method."
---

# Trading plan

Turn a trading idea into a written plan before anyone writes code or runs a backtest. The video's point: most people jump straight to "backtest this for me" and skip the two things that decide whether a bot survives, the reason it should make money and the cases it must handle [S1 5:43] [S1 5:12]. Sources in `references/SOURCES.md`.

## Ground rules (builder)

- **Paper only.** Plans end at a paper-trading setup. No AI places, approves or schedules a live order. The video's creator tests with small real money [S1 12:22]; Steve's rule is paper, and his rule wins.
- **Not advice.** You help Steve think it through; the decision is his. Never say an idea will make money.
- **The bot is simple rules; the AI builds and checks it** [S1 4:18]. If the idea is "let the AI pick trades", say the video's creator tried that and keeps the rules simple instead [S1 4:18], and steer to a rule-based version.
- Prefer simple rules over stacked machine-learning signals: the creator's prediction model looked great on past data and lost money live (overfitting) [S1 1:24] [S1 1:41].

## 1. Write down the edge

Ask, and argue back like a sparring partner [S1 7:43]:

1. **Who is paying you for this?** Every strategy that makes money does a job for someone else, such as taking risk off a forced seller or supplying liquidity to the impatient [S1 5:54] [S1 6:17] [S1 7:25]. "The price crossed an average" is a measurement, not a job [S1 6:09].
2. **Who is on the other side of the trade?** [S1 7:43]
3. **When should it lose money, and what would tell you the reason has gone?** Write this down now, so later you can tell a dead edge from a normal drawdown [S1 13:04] [S1 13:13].

If there's no believable answer to 1, say so and suggest dropping or simplifying the idea; that's what the video does [S1 7:48]. If the idea stacks complex signals, try keeping one piece on top of a plain trend rule [S1 7:06].

Done when: one paragraph each for the payer, the other side, and the stop-working signs.

## 2. Spec every case before code

Walk through each question and record an answer (the video's "plan skill") [S1 5:04] [S1 5:20] [S1 5:27]:

- Entry and exit rules in plain words, with exact numbers.
- How orders are filled: market, limit, auction; what if only part fills?
- What if margin is cut or leverage changes?
- Market holidays, half days, and **clock changes** (US and other countries change on different dates) [S1 8:50].
- Maximum number of positions and maximum size per position.
- What if the broker rejects an exit or the connection drops? (The creator was stuck in positions for hours when his broker's API rejected exits [S1 9:59].) Write the manual fallback.
- **Target positions, not orders:** the code checks what is actually held and sends only the difference, so a job that runs twice doesn't double up [S1 12:03].
- Costs to model in the backtest: hand off to `backtest-checklist`.

Done when: every bullet has an answer or an explicit "not handled yet".

## 3. Check and hand off

- Have a **different model** review the plan and later the code, because a model checking its own work shares its blind spots [S1 4:55]. In Steve's setup that's ChatGPT via the AI team hub (builder).
- Next step is `backtest-checklist`, then paper trading. Paper trading proves the plumbing works but says little about real costs, so compare paper fills to the backtest and note the gap [S1 12:17].
- A portfolio needs several strategies that don't move together; a faster copy of one you have isn't a second strategy [S1 13:22]. Note which existing strategy this one might track.

## Output

A markdown plan with: Idea, Edge (payer / other side / stop-working signs), Rules, Cases (section 2 list with answers), Open questions, Next step. Mark anything you assumed as an assumption.
