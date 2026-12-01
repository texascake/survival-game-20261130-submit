# EVIDENCE — Karang Api local test log

Builder session, 1 Dec 2026 ~08:25–09:05 WIB. Served over local HTTP
(`python3 -m http.server 8080` in `game/`), never `file://`. Browser:
headless Chromium (Playwright `chromium_headless_shell-1255`).

## Console errors

- `?shot=day|night|map|end` + plain title page: **0 console lines** on every
  page after fixes (3 bugs found and fixed during testing — see below).
- Interactive CDP playtest: **no console errors, no exceptions**.

## Interactive playtest (CDP, real key/mouse events)

| Action | Result |
|---|---|
| Click "LIGHT THE LAMP — PLAY" | screen `title` → `play` |
| Hold D 0.9 s | player x 760 → 956 (+196 px) |
| E next to a Driftwood node | driftwood 0 → 2 |
| C, click Campfire recipe | craft panel opens; buildings 1 → 2 |
| Q with 2 berries, hunger 50 | hunger 50 → 60 (raw berry +10, −5 HP) |
| M | map panel opens; bestiary 8 rows |
| Click next to a Wolf | wolf HP 40 → 20 |
| Set HP 1 + hunger 0, wait | screen `over`, game-over panel, "THE LIGHT FADES" |

## Screenshots (real renders from the game code, `?shot=` states)

| File | Size | Content |
|---|---|---|
| `1-day-gather.jpg` (cover) | 72 KiB | Day 2 14:32 Emberwood, HUD full, Ash Wolf + Cinder Bat, "GATHERED EMBERWOOD +2" |
| `2-night-base.jpg` | 120 KiB | Night 2 02:14, side crafting panel (12 recipes), "CRAFTED TORCH", "NIGHT FALLS", "HUNGER WARNING — EAT (Q)", Wraith at the dark edge |
| `3-biome-map.jpg` | 90 KiB | "3 BIOMES · 12 CRAFTABLES · 8 THREATS", minimap, bestiary 5 creatures + 3 hazards with numbers, "SEARING HEAT −1 HP/s" |
| `4-survived.jpg` | 79 KiB | "THE LIGHT FADES — SURVIVED 6 DAYS", per-day log, "HOW YOU FELL: Night Wraith…", strategy line, totals |

All 1280×720 JPEG, each ≤ 256 KiB. No post-editing.

## Bugs found by testing (all fixed, re-verified)

1. `render.js`/`hud.js` destructured `enemies` from state — actually at
   `state.threats.enemies` → `TypeError: enemies is not iterable`.
2. `render.js` used `phaseAt` without importing it; `hud.js` used bare
   `world` in `renderGameOver` → ReferenceErrors.
3. Driftwood icon was U+1FA75 (🩵 light blue heart) instead of U+1FAB5 (🪵)
   — blue hearts all over the map. Fixed in `config.js` + `gather.js`.
4. Night base was invisible: the craft overlay's `rgba(8,6,4,0.82)`
   background dimmed the whole screen. Side panel now uses 0.25 so the
   base, campfire light, walls, trap and Wraith show. (Verified the canvas
   itself was correct via an isolated `drawWorld` CDP probe.)
5. Banner overlapped the stat bars / recipe cards — repositioned
   left-aligned at 19% for the night shot; HUD watermark removed (it
   collided with the counters strip on all four shots).

## Dossier / gates

- `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice: `dossier.json`
  byte-identical both times (sha256
  `009846aa362e0749040cb51ce391c12f02bcb742ea826bc2115da678eb6d4b68`,
  582,934 bytes). No refusal from `buildDossier`.
- `grep -rE "https?:|eval\(|new Function|serviceWorker|document.cookie"`
  in `game/`: nothing.
- `game/`: 14 files, 84,628 bytes total, 0 symlinks; `index.html`
  11,889 bytes (cap 1 MiB). `vendor/makefun-game.ts` byte-identical to the
  kit (sha256 `dc671875…`).
- Kit CLI `check` on a bundle was NOT run — no bundle exists yet; that is
  the coordinator's step after bundling.

## Screen recording

`evidence/gameplay.mp4` — 6 s, 12 frames (2 fps), 294 KB: real gameplay
captured via CDP screenshots (start → walk → gather → open crafting).
Frames are the game itself, not a mockup. It is a frame sequence rather
than a 60 fps capture because the headless shell has no display to record
from; the frames still show the live game responding to input.
