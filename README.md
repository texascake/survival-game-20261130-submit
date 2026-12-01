# KARANG API — Keeper of the Last Lighthouse

A survival game for the make.fun competition **best-survival-game-20261130-2200**.
You are the last Keeper of a dying volcanic island. The lighthouse is the only light
that holds back the ash and the things that hunt in it. Gather by day, build by dusk,
survive the night — and hold the light for 7 days.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` over HTTP and open
`http://localhost:8080`). No downloads, no network, no libraries — vanilla canvas 2D
plus WebAudio bleeps.

- **WASD / arrows** — move · **Mouse + click** — attack (spear/axe)
- **E** — gather a node / drink from a Rain Catcher
- **C** — crafting panel (12 recipes, costs shown)
- **Q** — eat (best food first; raw berries cost HP)
- **M** — world map + bestiary (3 biomes · 12 craftables · 8 threats)
- **Shift** — run (costs hunger) · **X** — sound on/off

## The world

- **3 biomes** on one island: Ash Shore (driftwood, stone, fish), Emberwood
  (emberwood, fibre, berries, wolves), Sulfur Crater (iron, sulfur, Ember Shards —
  hot, rich, deadly).
- **10 resources, 12 craftables** — Campfire, Stone Axe, Spear, Torch, Fishing Rod,
  Cooked Fish, Berry Meal, Bandage, Wooden Wall, Spike Trap, Rain Catcher, Ember Lantern.
  The chain matters: axe → faster wood → walls and traps; rod → fish → cooked fish;
  Ember Shard (Crater, dangerous) → Lantern (the only thing Wraiths fear).
- **8 threats**: Ash Wolf, Cinder Bat, Magma Crab, Night Wraith, Ember Imp, plus
  Ash Storms, Searing Heat, and Hunger itself.
- **135-second days** (75 s day / 15 s dusk / 45 s night). Night spawns Wraiths and
  wolves; light is a survival mechanic. Die and the game-over screen tells you
  exactly how you fell — and one line of strategy for next time.

## Structure

```
main.ts            — entrypoint: copies game/ + screenshots/ to /output, writes dossier.json
vendor/makefun-game.ts — vendored kit library, unmodified
game/
  index.html       — shell + HUD DOM + canvas
  src/config.js    — all tuning: resources, recipes, creatures, numbers
  src/world.js     — seeded island, 3 biomes, day cycle, ash storms
  src/player.js    — the Keeper: movement, health/hunger/thirst, inventory
  src/gather.js    — gatherable nodes per biome, respawn
  src/crafting.js  — the 12 recipes: costs, afford checks, effects
  src/threats.js   — 5 creatures + 3 hazards: spawn director, AI, bestiary
  src/building.js  — campfire, wall, trap, rain catcher, lantern
  src/render.js    — canvas: ground, nodes, creatures, Keeper, night + light
  src/input.js     — keyboard + mouse
  src/audio.js     — WebAudio oscillators, zero audio files
  src/hud.js       — DOM: bars, inventory, banners, craft panel, map, game over
  src/main.js      — game loop, day log, scoring, win/lose
  src/shots.js     — ?shot=day|night|map|end — deterministic screenshot scenes
screenshots/       — 4 real renders from the game code (cover first by name)
```

## Build the dossier

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are taken from the game itself via `?shot=` scenes, in headless Chrome
over a local HTTP server (never `file://`), then converted to JPEG ≤ 256 KiB each.

## License

MIT — see `LICENSE`.
