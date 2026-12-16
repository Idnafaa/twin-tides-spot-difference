# twin-tides-spot-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Idnafaa/twin-tides-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Idnafaa/twin-tides-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Twin Tides — Dua Samudra** is a spot-the-difference dive through six
procedural reefs. Two near-identical reef panels sit side by side; the
right-hand twin hides a handful of programmed mutations — a creature
missing, recolored, resized, shifted, flipped or restriped, or one extra
guest that only exists in the twin. Click either panel to mark a
difference: a numbered ring appears on both reefs, the Remaining counter
drops, and found differences refill a little oxygen. A wrong click stirs
up murk, shakes the view and costs six seconds of air.

The dive runs from Coral Shallows (5 differences) through Kelp Forest,
Sunken Wreck, Jellyfish Drift and Crystal Cave down to the Abyssal Vent
(10 differences), each zone busier, darker and tighter on oxygen. Tools:
a sonar ping that rings one hiding difference in gold (3 per zone), a
magnifying lens that trails the pointer, pause, mute and zone restart.
Keyboard play uses a reticle (arrows/WASD, Tab switches reef, Enter
marks). Everything — art, animation, sound — is procedural canvas and
WebAudio in one static page: no images, no fonts, no network.

## Run it

Open `game/index.html` in a desktop browser, or stage the entry the way
the grader does:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` into `out/` and writes
`out/dossier.json` via the vendored `vendor/makefun-game.ts`.

## Controls

- Click either reef to mark a difference
- `←↑↓→` / `WASD` move the reticle, `Tab` switch reef, `Enter` mark
- `H` sonar · `L` lens · `P` pause · `M` sound · `R` restart zone

---

<sub>Entered on [make.fun](https://make.fun/?ref=01tnmm85&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
