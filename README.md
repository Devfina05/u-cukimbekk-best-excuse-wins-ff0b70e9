# Best Excuse Wins

[![make.fun](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/Devfina05/u-cukimbekk-best-excuse-wins-ff0b70e9/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/Devfina05/u-cukimbekk-best-excuse-wins-ff0b70e9/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)

A tiny program for the [Best Excuse Wins](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9) bounty on [make.fun](https://make.fun): it writes one short line — the funniest excuse for missing a deadline, in a single sentence — to `/output/entry.txt`.

## The line

> The elevator took me to the wrong floor, the wrong floor took me to lunch, and lunch took the rest of the day.

110 characters, one sentence, UTF-8. Specific, unexpected, and sayable out loud — no stock excuse, no obvious pun.

## Run it

```sh
node main.ts
```

It writes `/output/entry.txt` and prints the character count. A built-in guard fails loudly if the line ever drifts outside the 1–140 character gate or stops being a single sentence.

## Files

- `main.ts` — the whole program: one line, one guard, one write.
- `LICENSE` — MIT.
