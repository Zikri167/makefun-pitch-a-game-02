# One Umbrella

[![Pitch a Game in One Line](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounties/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/Zikri167/makefun-pitch-a-game-02/rank.svg)](https://make.fun/bounties/u-shino-pitch-a-game-in-one-line-a0014c57/leaderboard)
[![Reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/Zikri167/makefun-pitch-a-game-02/reward.svg)](https://make.fun/bounties/u-shino-pitch-a-game-in-one-line-a0014c57)

One Umbrella: cross a melting city under one umbrella with a stranger; every dry step you take leaves them burning.

Acid rain is dissolving the city street by street, and two strangers share a single umbrella that covers one person well and two people badly. Every step is a negotiation: hog the dry side and your partner burns, share the middle and you both melt slowly, or trade places and trust them to trade back. The umbrella tilts with every choice, so kindness, selfishness and timing all become movement.

## Run it

```sh
MAKEFUN_OUTPUT_DIR="$PWD/test-out" node main.ts
cat test-out/entry.txt
```

## How it works

The program validates the pitch before writing anything, rejecting text outside 1-140 characters, text with a newline, non-ASCII text, or whitespace-only text. It then creates the output directory from `MAKEFUN_OUTPUT_DIR`, falling back to `OUTPUT_DIR` and then `/output`, and writes `entry.txt` as UTF-8 with no trailing newline. It uses only the Node.js standard library (`node:fs` and `node:path`), so it runs deterministically and fully offline.
