// KARANG API — Keeper of the Last Lighthouse.
// config.js — every number, name and cost in one place. No other file hard-codes a
// balance value; tuning the game means editing this file only.
export const VIEW_W = 1280;
export const VIEW_H = 720;
export const TILE = 40;
export const WORLD_COLS = 96; // 96 x 40 = 3840 px wide
export const WORLD_ROWS = 54; // 54 x 40 = 2160 px tall
export const WORLD_W = WORLD_COLS * TILE;
export const WORLD_H = WORLD_ROWS * TILE;

// One day = 135 s: 75 s day, 15 s dusk, 45 s night. Clock starts 06:00 each dawn.
export const DAY_LENGTH = 135;
export const DAY_SECONDS = 75;
export const DUSK_SECONDS = 15;
export const NIGHT_SECONDS = 45;
export const WIN_DAY = 7; // survive 7 days and the light holds

// The island is one map in three named zones, west to east.
export const DEFAULT_SEED = 20261201;
export const BIOMES = [
  { id: 'shore', name: 'ASH SHORE', x0: 0, x1: 32, ground: '#45403a', ground2: '#3b362f', accent: '#b09a7a', blurb: 'Driftwood, stone and fish. Safe by day.' },
  { id: 'emberwood', name: 'EMBERWOOD', x0: 32, x1: 64, ground: '#3d2f24', ground2: '#33261d', accent: '#ff7a2f', blurb: 'Burning trees, berries, fibre. Wolves stir at dusk.' },
  { id: 'crater', name: 'SULFUR CRATER', x0: 64, x1: 96, ground: '#4a2b22', ground2: '#3e241d', accent: '#ff5a1f', blurb: 'Iron, sulfur, Ember Shards. Hot, rich, deadly.' },
];

// The Last Lighthouse: the island's landmark, one fixed spot on the map.
// Drawn by render.js and marked on the minimap in hud.js.
export const LIGHTHOUSE = { x: 2280, y: 820 };

// 10 resources. Each has an icon, a colour and the biome that grows it.
export const RESOURCES = {
  emberwood: { name: 'Emberwood', icon: '\u{1F525}', color: '#ff7a2f', biome: 'emberwood' },
  driftwood: { name: 'Driftwood', icon: '\u{1FAB5}', color: '#b09a7a', biome: 'shore' },
  stone: { name: 'Stone', icon: '\u{1FAA8}', color: '#9a9a9a', biome: 'shore' },
  fiber: { name: 'Fibre', icon: '\u{1F33F}', color: '#7fbf5a', biome: 'emberwood' },
  berry: { name: 'Fire Berry', icon: '\u{1FAD0}', color: '#e5484d', biome: 'emberwood' },
  fish: { name: 'Fish', icon: '\u{1F41F}', color: '#6fb7ff', biome: 'shore' },
  iron: { name: 'Iron Ore', icon: '\u{26CF}\uFE0F', color: '#c7c7d1', biome: 'crater' },
  sulfur: { name: 'Sulfur', icon: '\u{1F9EA}', color: '#e8d44d', biome: 'crater' },
  shard: { name: 'Ember Shard', icon: '\u{1F525}', color: '#ff5a1f', biome: 'crater' },
  hide: { name: 'Wolf Hide', icon: '\u{1F43A}', color: '#8a7a6a', biome: 'emberwood' },
};
export const RESOURCE_IDS = Object.keys(RESOURCES);

// 12 craftables. `place` = built in the world, `gear` = held/owned, `food` = eaten on craft.
export const RECIPES = [
  { id: 'campfire', name: 'Campfire', kind: 'place', cost: { driftwood: 5, stone: 3 }, effect: 'Light + warmth. Cook fish here. +2 HP/s nearby.' },
  { id: 'axe', name: 'Stone Axe', kind: 'gear', cost: { stone: 2, driftwood: 2 }, effect: 'Gather 2x faster. Chops Emberwood in one swing.' },
  { id: 'spear', name: 'Wooden Spear', kind: 'gear', cost: { emberwood: 3, iron: 1 }, effect: 'Attack reach +40%. Your main weapon.' },
  { id: 'torch', name: 'Torch', kind: 'gear', cost: { driftwood: 2, fiber: 1 }, effect: 'Light follows you. Wraiths keep 4m away.' },
  { id: 'rod', name: 'Fishing Rod', kind: 'gear', cost: { emberwood: 2, fiber: 2 }, effect: 'Fish at the shore. 1 fish per cast (E).' },
  { id: 'cookedfish', name: 'Cooked Fish', kind: 'food', cost: { fish: 1, emberwood: 1 }, effect: '+40 Hunger. No poison, unlike raw berries.' },
  { id: 'berrymeal', name: 'Berry Meal', kind: 'food', cost: { berry: 3, fiber: 1 }, effect: '+25 Hunger, +5 HP. Safe way to eat berries.' },
  { id: 'bandage', name: 'Bandage', kind: 'food', cost: { fiber: 3, hide: 1 }, effect: '+30 HP now. Stops the bleeding.' },
  { id: 'wall', name: 'Wooden Wall', kind: 'place', cost: { emberwood: 4 }, effect: 'Blocks creatures. Build a ring around camp.' },
  { id: 'trap', name: 'Spike Trap', kind: 'place', cost: { iron: 2, emberwood: 2 }, effect: '25 damage when stepped on. One use.' },
  { id: 'raincatcher', name: 'Rain Catcher', kind: 'place', cost: { driftwood: 3, fiber: 2 }, effect: 'Clean ash-rain water. Drink: +30 Thirst (E).' },
  { id: 'lantern', name: 'Ember Lantern', kind: 'place', cost: { shard: 2, iron: 1 }, effect: 'Big light. Repels Night Wraiths entirely.' },
];

// 5 creatures. Numbers here are the same numbers the Bestiary screen prints.
export const CREATURES = {
  wolf: { name: 'Ash Wolf', hp: 40, dmg: 8, speed: 150, drop: 'hide', color: '#8a8f98', emoji: '\u{1F43A}', blurb: 'Fast. Hunts in packs from dusk.' },
  bat: { name: 'Cinder Bat', hp: 25, dmg: 5, speed: 210, drop: 'fiber', color: '#7a4a8a', emoji: '\u{1F987}', blurb: 'Flies over walls. Only at night.' },
  crab: { name: 'Magma Crab', hp: 120, dmg: 15, speed: 60, drop: 'iron', color: '#d84a2f', emoji: '\u{1F980}', blurb: 'Slow, armoured. Guards the Crater.' },
  wraith: { name: 'Night Wraith', hp: 80, dmg: 12, speed: 120, drop: 'shard', color: '#b9c4ff', emoji: '\u{1F47B}', blurb: 'Night only. Fears lantern light.' },
  imp: { name: 'Ember Imp', hp: 30, dmg: 6, speed: 130, drop: 'sulfur', color: '#ff6a3d', emoji: '\u{1F47A}', blurb: 'Small. Throws burning embers.' },
};
export const CREATURE_IDS = Object.keys(CREATURES);

// 3 hazards: the world itself is the 6th, 7th and 8th threat.
export const HAZARDS = [
  { name: 'Ash Storm', stat: 'VIS −60% · −1 HP / 5 s', blurb: 'Shelter behind a wall or campfire to wait it out.' },
  { name: 'Searing Heat', stat: '−1 HP / s · −2 Thirst / s', blurb: 'The Crater cooks you. Drink, or get in and out fast.' },
  { name: 'Hunger', stat: 'Hunger 0 → −2 HP / s', blurb: 'Eat raw berries (+10 Hunger, −5 HP) or cook first.' },
];

// Player tuning.
export const PLAYER = {
  speed: 210,
  runSpeed: 310,
  radius: 16,
  gatherRange: 64,
  gatherTime: 0.9, // seconds per gather (0.45 with axe)
  attackRange: 78, // 110 with spear
  attackDamage: 20,
  attackCooldown: 0.45,
  hungerDrain: 100 / 300, // full bar in 300 s walking
  thirstDrain: 100 / 420,
  runHungerCost: 100 / 180, // extra drain while sprinting
  nightHungerCost: 100 / 600, // extra drain at night
  starveDamage: 2, // HP/s at hunger 0
  heatDamage: 1, // HP/s in the Crater without shade
  stormDamage: 1 / 5, // HP/s in an ash storm, unsheltered
  campfireHeal: 2, // HP/s near a lit campfire
};

export const SPAWN = {
  wolfDusk: 3.2, // seconds between spawns at dusk
  wolfNight: 2.4,
  batNight: 6.0,
  wraithNight: 14.0,
  crabCrater: 9.0,
  impCrater: 7.0,
  maxEnemies: 14,
};
