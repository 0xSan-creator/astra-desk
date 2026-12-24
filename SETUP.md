# Run Split Signal

## Browser

Download [Astra-Desk.html](Astra-Desk.html) as a file and open it in a current desktop browser. The page works offline. No dependencies, API keys or accounts are required.

| Control | Action |
| --- | --- |
| Space | Play or pause |
| 1, 2, 3, 4, 5 | Pause at 1, 9, 13, 17 or 25 seconds |
| Click a tick on the dial | Inspect one of 75 calls, clockwise from the top |
| [ or ] | Inspect the previous or next call |
| Left / right arrows | Step by a quarter second |
| D | Toggle the 85% drawdown stop |
| C | Toggle costs of 2 basis points per side |
| V | Switch between landscape and portrait |
| F | Toggle fullscreen |
| Home | Return to the first frame |

The replay lasts 28 seconds and opens with nine calls already in the ledger. Use the dial to inspect the first eight. Open with `?t=25&portrait` to start paused on the final comparison in portrait mode. Reduced-motion preferences pause playback initially.

## Command line

From the repository directory, use Node.js 20 or newer. No install step is needed.

```sh
node test.js
node run.js
node run.js --maxDD=1
node run.js --cost=0
node run.js --multiple=10
```

The drawdown setting is a fraction. A value of 1 disables the drawdown stop for a positive balance. The zero-equity floor still applies. Exposure above 40 is blocked. Cost is in basis points per side.

## Rebuild

```sh
node build.js
node test.js
```

The build writes the standalone HTML, the JSON fixture and the CSV ledger. The CSV records minute offsets from 18:00, signed directions (+1 or −1), quotes in cents and balances in simulated dollars. Drawdown is the running maximum as a fraction. The final two columns hold independent reruns with the stop or costs removed.

The [test](test.js) checks the seed, all ledger rows, both balance formulas, the blocked calls, and the exposure and wipeout guards. Expected values refer to the shipped fixture.
