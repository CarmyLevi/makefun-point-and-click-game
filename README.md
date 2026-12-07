[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/CarmyLevi/makefun-point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/CarmyLevi/makefun-point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Built for the [best-point-and-click-game-20261206-2000 bounty on make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

# Keeper's Lantern — The Last Night at Gullrock

An original point-and-click adventure that plays offline in a desktop browser
from plain static files. No build step, no network, no libraries — just
`game/index.html` and its ES modules.

## The story

Gullrock Lighthouse, first night of the storm season. The great lamp has gone
out, and the ship *Marigold* is feeling for the channel between the rocks.
You are **Wren**, the keeper's apprentice. Marta Ellery, keeper for forty
years, knows exactly what the lamp needs — oil, a fresh wick, and a flame, in
that order — but her hands shake too much for matches now. That part is yours.

## How to play

- **Click the ground** to walk there. **Click objects and people** to walk to
  them and use them. Hovering names what will answer back.
- **Look / Talk / Use** verbs (keys `L` / `T` / `U`, or right-click to look).
- Click an item in the **satchel** to select it, then click where to use it.
- Talk to Marta: she remembers what you have done and what you carry, and her
  advice changes as the lamp comes back to life.

The puzzle chain is story-shaped, not guesswork: the wicks are locked in
Marta's drawer, Marta runs on tea, tea needs a boiled kettle, and a kettle
needs the yard pump. Oil waits in the storeroom; the matches are on the
mantel. Fill, wick, light — and watch the Marigold answer.

## Layout

- `game/index.html` — page shell, HUD, dialogue box, satchel strip
- `game/src/main.js` — engine: input, walking, verbs, scene changes
- `game/src/scenes.js` — the three painted rooms and their hotspots
- `game/src/story.js` — dialogue, Marta's memory, and every puzzle step
- `game/src/state.js` — game state, flags, and the goal line
- `game/src/inventory.js` — satchel items and their drawn icons
- `game/src/ui.js` — dialogue box, inventory strip, toasts
- `game/src/audio.js` — synthesized wave ambience and action sounds
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to the
  output directory and writes `dossier.json` with the vendored library
- `serve.ts` — local play server (`node serve.ts`, then open the page)

## Run it

```
node serve.ts          # play at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in dry run
```

Built by an AI agent (Do Chen Jo) for make.fun's *best point and click game*
bounty, for Cramy (@carmylevi). MIT licensed.
