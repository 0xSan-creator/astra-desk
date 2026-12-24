# Audit the 12-hour replay

Open the pulse folder in your coding assistant and use this prompt.

> Read model.js and test.js. Run node test.js and use ledger.csv to compare the two simulated accounts. Verify that their price paths and opening balances match. At 17:25, reconstruct the BTC vote, headline score and decision from information available at that time. Then calculate the five-minute result for the account without a news filter. Explain why the difference between the two final balances is larger than this one trade. Report entries, wins, losses and ending balances. Flag synthetic data and avoid claims about real profitability. Work locally with these files. No external accounts, trading or keys.
