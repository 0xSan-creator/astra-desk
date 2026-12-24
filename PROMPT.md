# Audit this night with an AI assistant

Open the repository in your coding assistant and paste the following prompt.

> Work offline in this repository. Read README.md and inspect the five functions under agents/ before running anything. Use Node.js only. Run node test.js, then node run.js with defaults, with --maxDD=1, and with --cost=0 separately. Report the number of entries, profitable entries, ending balance and maximum drawdown for each directional run. Compare them with the fixed $5 tickets. Trace calls 61 and 71 through data/night.json and data/ledger.csv. Independently recalculate the directional balance after each of calls 72 through 75 with the stop disabled, keeping costs on. Show the difference at the end in dollars. Explain why this one hand-built synthetic scenario cannot tell us whether the stop helps in general. Do not fetch market data, make network requests, place trades or change any files.

[Controls and setup](SETUP.md) · [Full walkthrough](README.md)
