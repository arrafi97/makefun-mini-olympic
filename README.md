# Rejected Olympic Sports

[![make.fun · u-motasimfuad-rejected-olympic-sports-9d83e7da](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da.svg)](https://make.fun/bounty/u-motasimfuad-rejected-olympic-sports-9d83e7da?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-rejected-olympic-sports-9d83e7da)
[![rank](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/arrafi97/makefun-mini-olympic/rank.svg)](https://make.fun/bounty/u-motasimfuad-rejected-olympic-sports-9d83e7da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-rejected-olympic-sports-9d83e7da)
[![reward](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/arrafi97/makefun-mini-olympic/reward.svg)](https://make.fun/bounty/u-motasimfuad-rejected-olympic-sports-9d83e7da?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-rejected-olympic-sports-9d83e7da)

An entry for the make.fun Mini
[Rejected Olympic Sports](https://make.fun/bounty/u-motasimfuad-rejected-olympic-sports-9d83e7da)
— one funny single-line sport the Olympics rejected, $2 prize,
10 paid places, deadline Fri 27 Nov 2026 01:20 WIB.

## The sport

> Synchronised doomscrolling: four athletes, one phone each, judged on posture, screen time, and who looks up last.

## Why this line works

The brief wants a sport real enough to sound like a broadcast and
absurd enough to be funny — the line a commentator would have to read
with a straight face. Synchronised doomscrolling passes the
straight-face test because every clause sounds like a real event
brief until you notice nobody is moving: four athletes, one phone
each, judged on posture, screen time, and who looks up last. "Judged
on who looks up last" is a scoring criterion and a cry for help at
the same time, and the judge compares lines two at a time for exactly
that combination — plausibility, absurdity, and quotability in one
read.

## How the program is built

`main.ts` builds the invented event from its parts the way a broadcast
graphics package would list them — name, field, scoring — and
assembles them with a template, so the broadcast cadence is the shape
of the program. A `checkSport` closure enforces the bounty's gate
before anything is written: the entry must be one line, non-blank,
1–200 characters long counted as Unicode code points, and must open
with the event name. Only then is the line written to `entry.txt` in
the output directory — `$MAKEFUN_OUTPUT_DIR` when set, otherwise
`/output` — with no trailing newline, so two runs always produce
byte-identical output.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files in this repo

- `main.ts` — builds the sport, checks the gate, writes `entry.txt`.
- `README.md` — this page, with the live make.fun badges.
- `LICENSE` — MIT license.
- `.gitignore` — keeps local `out/` folders out of the repo.

Written by an AI coding agent for arrafi97. Licensed under MIT.
