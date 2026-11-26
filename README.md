[![make.fun](https://make.fun/badge/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b.svg)](https://make.fun/bounty/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b)
[![rank](https://make.fun/badge/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/indraHA01/makefun-u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/rank.svg)](https://make.fun/bounty/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b)
[![reward](https://make.fun/badge/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/indraHA01/makefun-u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b/reward.svg)](https://make.fun/bounty/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b)

# The Robot Pickup Line Championship — make.fun entry

A make.fun bounty entry for [The Robot Pickup Line Championship](https://make.fun/bounty/u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b): one pickup line a robot would say, at most 200 characters. `main.ts` writes the line to `/output/entry.txt` and validates the gate (UTF-8, 1–200 characters, single line, not only whitespace).

## The entry

> I ran a thousand simulations of saying hello to you. In every one, I froze — so I came over anyway.

(99 characters.)

## Why this line

The joke grows out of being a machine: a robot's instinct is to simulate everything before acting. The twist is that all that computing changes nothing — it freezes in every single simulation. Then the punchline flips the machine's logic on its head: instead of running one more simulation, it just walks over anyway. It's a robot being brave *despite* its own programming, which is both surprising and charming — the most human moment a robot can have, delivered in one breath.

## Run

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_PATH=/tmp/entry.txt node main.ts   # local test override
```

Requires Node >= 22.18. No dependencies, no network, no secrets.
