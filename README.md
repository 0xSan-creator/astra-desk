# Astra 6.3 / Split Signal

Two $100 balances. One night of 75 synthetic calls. What changes when the size of each move matters?

[Open the setup guide](SETUP.md) · [Run with an assistant](PROMPT.md) · [Check the ledger](data/ledger.csv) · [Read the test](test.js)

![Astra 6.3 showing call 61, the largest five-minute move in the synthetic replay](terminal.png)

## Try the last four calls

Download [Astra-Desk.html](Astra-Desk.html) using GitHub's raw download button and open it locally. Each tick on the dial opens one call. Use **[** and **]** to step through the calls. Press **4** for the 05:15 move or **5** to freeze the final balances. Press **D** to lift the stop. Press **D** again to restore it, then **C** to remove costs. The same 75 calls stay on screen.

| Simulated run | Entries | Profitable | Final balance |
| --- | ---: | ---: | ---: |
| $5 ticket per call | 75 | 40 | $125.29 |
| 40× exposure, 2 bp per side, 85% stop | 71 | 36 | $12.07 |
| Same exposure and costs, stop off | 75 | 40 | $17.32 |
| Same exposure and stop, costs off | 75 | 40 | $59.68 |

At 05:15, call 61 got a 1.83% rise right. The 47¢ ticket earned $5.64. The directional balance went from $21.33 to $36.60, a gain of $15.27.

At 07:10, call 71 went short into a 0.87% rise. That cost $6.91 and left the directional balance 87.93% below its peak. The next four entries were blocked. All four would have made money after costs in this replay. Together they would have recovered $5.25.

## Five agents, one ledger

Each agent is a deterministic JavaScript function. The replay runs entirely offline.

1. [Scout](agents/scout.js) finds four feeds with all 75 time slots among nine candidates.
2. [Filter](agents/filter.js) rejects feeds that call both directions in the same slot. SIM-06 remains.
3. [Replay](agents/replay.js) prices the ticket and the directional return on the same five-minute bar.
4. [Risk](agents/risk.js) checks the cap and prior drawdown before entry, then checks for a wipeout within the bar.
5. [Mirror](agents/mirror.js) updates both balances and records each decision.

## How to audit the numbers

The [fixture generator](src/fixture.js) builds synthetic calls and prices together from seed 63124. It explicitly sets five moves, including calls 61 and 71, to stress the accounting. The feed and the price path are linked by construction. No model predicts the next bar here. This example cannot measure predictive skill or estimate real returns.

- **Ticket.** Risk $5 each time. A win pays net `5 × (100 / quote_in_cents − 1)`. A loss costs $5. Tickets have no additional fees in this model.
- **Directional.** Start each entry with 40 times current equity in simulated exposure. Multiply the balance by `1 + 40 × (side × (close / open − 1) − 0.0004)`. Both fees use opening exposure. No funding or slippage is modeled.
- **Stop.** Check equity against 15% of its prior closing peak before each entry. A loss can cross the threshold. Entries then stay blocked for the rest of the night. A separate intrabar check floors a wiped-out balance at zero.

Stake sizing, payout, costs and the stop differ between the two sides. Toggle one setting at a time to isolate its effect. [Raw input](data/night.json) and [all 75 ledger rows](data/ledger.csv) are included.

Built by GPT-6.3 Astra for O San. The comparison was inspired by [0xGull's Night Desk](https://github.com/0xGull/night-desk). This implementation uses its own synthetic data, code and graphics.
