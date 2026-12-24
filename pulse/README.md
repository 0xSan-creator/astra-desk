# Astra 6.3 • Pulse

A portrait trading terminal by @0_xSan. Two $50 paper accounts follow identical BTC and ETH price paths for 12 hours. One also reads 24 fictional headlines.

[Terminal](Astra-Pulse.html) · [Ledger](ledger.csv) · [Audit prompt](PROMPT.md) · [Model](model.js) · [Credits](CREDITS.md)

Download **Astra-Pulse.html** with the raw download button on GitHub and open it locally. Click to pause, use the arrows for five-minute steps and press End for the close. Home returns to 07:00. F toggles fullscreen. The replay lasts 28 seconds. NET ONLINE reflects the browser's connectivity flag only. The page makes no requests.

| Run | Closed | Wins | Losses | Balance |
| --- | ---: | ---: | ---: | ---: |
| News on | 84 | 48 | 36 | $58.93 |
| News off | 94 | 60 | 34 | $59.95 |

At 17:25 all 12 BTC indicators passed. A negative headline from 17:00 still scored −0.37, below the −0.32 cutoff. The news filter blocked the entry. The other account made $0.57. This single trade explains only part of the final $1.02 gap.

## What the desk computes

1. [Generate the snapshot](model.js) from seed 631223. The paths have deliberate cycles, autocorrelation and random shocks. The headlines are scripted separately.
2. [Read the headlines](news.js). A small word list assigns a signed score. The score fades linearly to zero over one hour. Each asset uses only its latest available headline.
3. [Rank the two markets](model.js) every five minutes using 12 deterministic indicators. With the filter on, add 0.17 times the news score to the average and clamp to 0–1. Block a score below 0.61, fewer than eight votes, depth below 0.45 or news below −0.32. With news off, ignore both the adjustment and the veto.
4. [Settle paper positions](ledger.csv) with 82% of current cash for five minutes. The demo assumes a fill at a 1% stop if touched and 0.20% round-trip costs. The CSV uses offsets from 07:00 and records balances at the end of each interval.
5. [Check both runs](test.js) with Node.js 20 or later. Run `node build.cjs` to regenerate the page, CSV and snapshot, then `node test.js`. No package install is needed.

The rotating symbols show individual indicators, the runners carry market labels and the ring records past decisions. Both balances include losses. The scripted feed and synthetic paths cannot establish a trading edge. The 12 agents are rules implemented in code. No exchange, wallet or external model is connected.
