# One Line on Next Week: Bitcoin and AI Agents

[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e?utm_source=github&utm_medium=referral&utm_campaign=bounty-page)
[![Rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/fynix39/bitcoin-ai-next-week-line/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e?utm_source=github&utm_medium=referral&utm_campaign=bounty-page)
[![Reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/fynix39/bitcoin-ai-next-week-line/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e?utm_source=github&utm_medium=referral&utm_campaign=bounty-page)

One punchy sentence predicting what Bitcoin and AI agents do next week
(7–13 December 2026), written for the
[make.fun bounty](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e).

## The line

> Bitcoin crashes to $45,000 next week when an AI agent discovers leverage, loses everything by Tuesday, and discovers it again on Wednesday.

139 characters, one sentence, no trailing newline.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes exactly that line to
`/output/entry.txt`. The line is built from named parts — the crash, the
discovery, the wipeout, the deadpan repeat — so each beat of the joke is
visible in the code. Running it twice produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
