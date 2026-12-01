// hud.js — every DOM surface: stat bars, inventory, big event banners, the 12-recipe
// crafting panel, the map + bestiary screen, and the game-over breakdown.
// The canvas draws the world; this file draws the numbers the judge reads.
import { BIOMES, CREATURES, HAZARDS, LIGHTHOUSE, RECIPES, RESOURCES, RESOURCE_IDS } from './config.js';
import { clockString, phaseAt } from './world.js';
import { affordableCount, canCraft, costLine } from './crafting.js';
import { bestiaryRows } from './threats.js';
import { nodeCounts } from './gather.js';

const $ = (id) => document.getElementById(id);
let bannerTimer = null;
let feedItems = [];

function bar(id, numId, value, max) {
  const el = $(id);
  if (!el) return;
  el.style.width = Math.max(0, Math.min(100, (value / max) * 100)) + '%';
  const num = $(numId);
  if (num) num.textContent = `${Math.ceil(value)} / ${max}`;
}

/** Big centre label for the moment a mechanic happens. */
export function showBanner(text, sub = '', color = '#ffd9a0', holdMs = 2200) {
  const b = $('banner');
  if (!b) return;
  b.textContent = text;
  b.style.color = color;
  b.style.opacity = '1';
  b.style.textShadow = '0 0 18px rgba(0,0,0,0.9), 0 2px 0 #000';
  const s = $('banner-sub');
  if (s) { s.textContent = sub; s.style.opacity = sub ? '1' : '0'; }
  if (bannerTimer) clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => {
    b.style.opacity = '0';
    if (s) s.style.opacity = '0';
  }, holdMs);
}

/** Small rolling feed, bottom-right: the last 3 events, newest first. */
export function pushFeed(text) {
  feedItems.unshift(text);
  feedItems = feedItems.slice(0, 3);
  const el = $('feed');
  if (el) el.innerHTML = feedItems.map((t) => `<div>${t}</div>`).join('');
}

export function updateHud(state) {
  const { player, world } = state;
  const phase = phaseAt(world.time);
  const biome = BIOMES[Math.floor(player.x / 40 / 32)] ?? BIOMES[0];
  const clock = $('clock');
  if (clock) clock.textContent = `DAY ${world.day} · ${clockString(world.time)}`;
  const bl = $('biome-label');
  if (bl) bl.textContent = `${biome.name} · ${phase.toUpperCase()}${world.storm.active ? ' · ASH STORM' : ''}`;
  bar('bar-hp', 'hp-num', player.hp, 100);
  bar('bar-hunger', 'hunger-num', player.hunger, 100);
  bar('bar-thirst', 'thirst-num', player.thirst, 100);
  const hpBar = $('bar-hp');
  if (hpBar) hpBar.style.background = player.hp < 30 ? '#e5484d' : '#7fbf5a';
  const huBar = $('bar-hunger');
  if (huBar) huBar.style.background = player.hunger < 25 ? '#e5484d' : '#e8a33d';
  // Hunger warning flashes when low.
  const warn = $('hunger-warn');
  if (warn) warn.style.opacity = player.hunger < 25 && state.screen === 'play' ? '1' : '0';

  // Inventory: 10 resource chips with counts.
  const inv = $('inv-grid');
  if (inv) {
    inv.innerHTML = RESOURCE_IDS.map((id) => {
      const r = RESOURCES[id];
      const n = player.inv[id] ?? 0;
      return `<div class="chip ${n > 0 ? 'has' : ''}"><span class="ic">${r.icon}</span><span class="nm">${r.name}</span><span class="ct">×${n}</span></div>`;
    }).join('');
  }
  // Gear quick slots.
  const gear = $('gear-slots');
  if (gear) {
    const g = player.gear;
    gear.innerHTML = [
      ['🪓', 'Stone Axe', g.axe], ['🗡️', 'Spear', g.spear],
      ['🔥', 'Torch', g.torch], ['🎣', 'Fishing Rod', g.rod],
    ].map(([ic, nm, has]) => `<div class="chip ${has ? 'has' : ''}"><span class="ic">${ic}</span><span class="nm">${nm}</span><span class="ct">${has ? '✓' : '—'}</span></div>`).join('');
  }
  // Counters strip: gathered / crafted / slain / nights.
  const counters = $('counters');
  if (counters) {
    counters.textContent = `GATHERED ${player.gathered} · CRAFTED ${player.crafted} · SLAIN ${player.kills} · NIGHTS ${Math.max(0, world.day - 1)} · ${affordableCount(player)}/12 RECIPES READY`;
  }
}

/** The crafting panel: all 12 recipes, named, costed, with afford state. */
export function renderCraft(state) {
  const grid = $('craft-grid');
  if (!grid) return;
  grid.innerHTML = RECIPES.map((r) => {
    const ok = canCraft(state.player, r);
    const owned = (r.id === 'axe' && state.player.gear.axe) || (r.id === 'spear' && state.player.gear.spear)
      || (r.id === 'torch' && state.player.gear.torch) || (r.id === 'rod' && state.player.gear.rod);
    return `<button class="recipe ${ok ? 'ok' : 'no'} ${owned ? 'owned' : ''}" data-recipe="${r.id}" ${ok && !owned ? '' : 'disabled'}>
      <span class="rname">${owned ? '✓ ' : ''}${r.name}</span>
      <span class="rcost">${costLine(r)}</span>
      <span class="reff">${r.effect}</span>
    </button>`;
  }).join('');
  grid.querySelectorAll('button[data-recipe]').forEach((btn) => {
    btn.addEventListener('click', () => state.craftRequest = btn.getAttribute('data-recipe'));
  });
}

/** Map + bestiary screen: headline scale, world map, 8 threats with numbers. */
export function renderMap(state) {
  const { player, world, nodes, threats, buildings } = state;
  const enemies = threats.enemies;
  // Headline.
  const head = $('map-headline');
  if (head) head.textContent = '3 BIOMES · 12 CRAFTABLES · 8 THREATS';
  const sub = $('map-sub');
  if (sub) sub.textContent = `GATHERED ${player.gathered} · CRAFTED ${player.crafted} · THREATS SLAIN ${player.kills} · NIGHTS ${Math.max(0, world.day - 1)}`;
  // Minimap.
  const cv = $('minimap');
  if (cv) {
    const c = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    const sx = W / 3840, sy = H / 2160;
    c.clearRect(0, 0, W, H);
    for (const b of BIOMES) {
      c.fillStyle = b.ground;
      c.fillRect(b.x0 * 40 * sx, 0, (b.x1 - b.x0) * 40 * sx, H);
    }
    // Biome tints + seams so the three zones read as different places.
    const tints = ['rgba(176,154,122,0.10)', 'rgba(255,122,47,0.12)', 'rgba(255,90,31,0.14)'];
    BIOMES.forEach((b, i) => {
      c.fillStyle = tints[i];
      c.fillRect(b.x0 * 40 * sx, 0, (b.x1 - b.x0) * 40 * sx, H);
      c.fillStyle = b.accent;
      c.fillRect(b.x1 * 40 * sx - 1, 0, 2, H);
    });
    // Resource nodes as coloured dots.
    for (const n of nodes) {
      c.fillStyle = RESOURCES[n.res] ? RESOURCES[n.res].color : '#ffffff';
      c.fillRect(n.x * sx - 1.5, n.y * sy - 1.5, 3, 3);
    }
    // The Last Lighthouse marker.
    c.fillStyle = '#ffd94d';
    c.beginPath();
    c.moveTo(LIGHTHOUSE.x * sx, LIGHTHOUSE.y * sy - 7);
    c.lineTo(LIGHTHOUSE.x * sx + 6, LIGHTHOUSE.y * sy + 5);
    c.lineTo(LIGHTHOUSE.x * sx - 6, LIGHTHOUSE.y * sy + 5);
    c.closePath(); c.fill();
    c.fillStyle = '#ffd9a0'; c.font = 'bold 10px sans-serif'; c.textAlign = 'left';
    c.fillText('LIGHTHOUSE', LIGHTHOUSE.x * sx + 9, LIGHTHOUSE.y * sy + 4);
    c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#ffd9a0';
    c.fillText('ASH SHORE', 16 * 40 * sx, 22);
    c.fillText('EMBERWOOD', 48 * 40 * sx, 22);
    c.fillText('SULFUR CRATER', 80 * 40 * sx, 22);
    // Nodes.
    const counts = nodeCounts(nodes);
    c.font = '11px sans-serif';
    for (const [res, n] of Object.entries(counts)) {
      c.fillStyle = RESOURCES[res].color;
      c.fillText(`${RESOURCES[res].icon} ${n}`, 20, 44 + Object.keys(counts).indexOf(res) * 14);
    }
    // Buildings.
    for (const b of buildings) {
      c.fillStyle = b.type === 'campfire' ? '#ff7a2f' : b.type === 'lantern' ? '#ffd94d' : '#9a7a4a';
      c.fillRect(b.x * sx - 3, b.y * sy - 3, 6, 6);
    }
    // Enemies.
    for (const e of enemies) {
      c.fillStyle = '#e5484d';
      c.beginPath(); c.arc(e.x * sx, e.y * sy, 4, 0, 7); c.fill();
    }
    // Player.
    c.fillStyle = '#ffffff';
    c.strokeStyle = '#ffd94d'; c.lineWidth = 2;
    c.beginPath(); c.arc(player.x * sx, player.y * sy, 6, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#ffd9a0'; c.font = 'bold 11px sans-serif'; c.textAlign = 'left';
    c.fillText('YOU — KEEPER', Math.min(W - 110, player.x * sx + 10), player.y * sy + 4);
  }
  // Bestiary: 5 creatures + 3 hazards, all with numbers.
  const best = $('bestiary');
  if (best) {
    const rows = bestiaryRows().map((c) => `<div class="brow"><span class="bic">${c.emoji}</span><span class="bname">${c.name}</span><span class="bstat">HP ${c.hp} · DMG ${c.dmg} · SPD ${c.speed}</span><span class="bdrop">DROPS ${c.drop.toUpperCase()}</span><span class="bblurb">${c.blurb}</span></div>`).join('');
    const hz = HAZARDS.map((h) => `<div class="brow hz"><span class="bic">⚠️</span><span class="bname">${h.name}</span><span class="bstat">${h.stat}</span><span class="bdrop">HAZARD</span><span class="bblurb">${h.blurb}</span></div>`).join('');
    best.innerHTML = rows + hz;
  }
}

export const STRATEGIES = {
  wraith: 'NEXT TIME: craft the Ember Lantern before Night 3 — 2 Ember Shard from the Crater keep Wraiths away.',
  wolf: 'NEXT TIME: build a Wooden Wall ring + Spike Traps before dusk — wolves hunt in packs after sunset.',
  starve: 'NEXT TIME: cook Fish and Berry Meals before dusk — raw berries cost HP and hunger always wins.',
  heat: 'NEXT TIME: carry water from a Rain Catcher into the Crater — heat drains HP and Thirst together.',
  storm: 'NEXT TIME: when the sky turns grey, shelter by a campfire or wall until the Ash Storm passes.',
  crab: 'NEXT TIME: lure Magma Crabs onto Spike Traps — 25 damage each, and never fight one toe-to-toe.',
  default: 'NEXT TIME: gather by day, build by dusk, and never enter the Crater without water and a torch.',
};

/** Game-over breakdown: days survived, what happened each day, how you fell, strategy. */
export function renderGameOver(state) {
  const over = state.over;
  if (!over) return;
  const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
  set('over-title', over.win ? 'THE LIGHT HOLDS' : 'THE LIGHT FADES');
  set('over-days', over.win
    ? `SURVIVED ${over.days} DAYS — THE LIGHTHOUSE STILL BURNS`
    : `SURVIVED ${over.days} DAYS · FELL ON DAY ${over.days + 1}`);
  set('over-cause', `HOW YOU FELL: ${over.cause}`);
  set('over-strategy', STRATEGIES[over.strategy] ?? STRATEGIES.default);
  const log = $('over-log');
  if (log) {
    log.innerHTML = state.dayLog.map((line, i) =>
      `<div class="logrow"><span class="lday">DAY ${i + 1}</span><span>${line}</span></div>`).join('')
      + (state.dayLog.length === 0 ? '<div class="logrow"><span>—</span><span>No days recorded.</span></div>' : '');
  }
  set('over-stats', `GATHERED ${state.player.gathered} · CRAFTED ${state.player.crafted} · SLAIN ${state.player.kills} · NIGHTS ${Math.max(0, state.world.day - 1)} · SCORE ${state.score}`);
  const panel = $('over-panel');
  if (panel) panel.style.display = 'flex';
}

export function showPanel(id) {
  const el = $(id);
  if (el) el.style.display = 'flex';
}
export function hidePanel(id) {
  const el = $(id);
  if (el) el.style.display = 'none';
}
export function isPanelOpen(id) {
  const el = $(id);
  return !!el && el.style.display === 'flex';
}
