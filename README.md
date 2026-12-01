# The Solana One-Liner Open

[![make.fun bounty](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/herusetiawan27/solana-one-liner-open/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/herusetiawan27/solana-one-liner-open/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)

My entry for the make.fun bounty **The Solana One-Liner Open** — one line
of copy pitching Solana, the network itself, to someone who has never
used it:

> Solana is money at internet speed: send it anywhere on Earth and it lands in under a second for less than a cent — no bank, no queue, no 'three to five business days'.

No coin, no price, no promised return — just what the network does, in
numbers anyone can repeat: under a second, under a cent, anywhere on
Earth, against the bank's three to five business days.

## How it runs

`main.ts` holds the line, checks it the way the gate will (UTF-8, 1–200
characters, not blank, a single line), writes it to `/output/entry.txt`,
and reads the file back to verify it matches exactly.

## Files

- `main.ts` — the entry program (TypeScript, Node standard library only)
- `LICENSE` — MIT
