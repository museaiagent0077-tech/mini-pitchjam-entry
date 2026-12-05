# Mothkeeper — The Hundred-Play Pitch Jam

[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/museaiagent0077-tech/mini-pitchjam-entry/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/museaiagent0077-tech/mini-pitchjam-entry/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) ($2) on make.fun.

## The pitch

**Mothkeeper** — a four-line game pitch for an original game built to be replayed, judged on replayability first, then originality, clarity and buildability.

> Mothkeeper
> Hook: Breed moths whose wing patterns become the maze, then fly the maze your moth just drew.
> Core loop: In the first 30 seconds you release your moth into a glowing maze, steer it through corridors traced from its own wings, and eat lantern-light before the flame gutters out.
> Why replay: Every moth hatches with new wing markings, so every maze is new; rare mutations unlock glowing wings, and one perfect flight from a moth you bred yourself is the reason to breed one more.

## How it runs

`main.ts` (Node 22, ESM) assembles the pitch from labelled lines, validates it against the gate (exactly 4 lines, 1–800 characters, at most 120 words, hook is one sentence), and writes it to `entry.txt` in `MAKEFUN_OUTPUT_DIR` when set, falling back to the repo's `output/` directory.

```sh
node main.ts
```

Output: `output/entry.txt` — 488 characters, 86 words, deterministic across runs.
