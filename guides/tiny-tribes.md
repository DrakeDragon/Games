# 🏕️ Tiny Tribes

**Guide them. Raise them. Pass it on.**

Tiny Tribes is a mobile-first puzzle-strategy game in the spirit of *Lemmings*, with one big twist: your villagers are **people with names, families and inherited gifts**. You lead a small tribe of wanderers on short **expeditions** across hand-built and generated landscapes. The villagers walk on their own, and you give *individual* villagers the skills they need — building a bridge, tunnelling through a wall, mining down a cliff — to get enough of the party to the flag.

Back home, the survivors become a living settlement. They age, pair up, have children, build, mourn, and pass their gifts down through generations. Every expedition is one season of the tribe's story.

It is a single self-contained web page. No install, no server, no dependencies, no network calls. Everything — game logic, pixel art, music-free sound effects, saves — lives in `index.html` and your browser's local storage.

---


https://drakedragon.github.io/TinyTribes/


## Contents

1. [The core loop](#the-core-loop)
2. [Controls](#controls)
3. [On an expedition](#on-an-expedition)
4. [Skills](#skills)
5. [Terrain, hazards and objects](#terrain-hazards-and-objects)
6. [Scoring and stars](#scoring-and-stars)
7. [The world: regions and levels](#the-world-regions-and-levels)
8. [Gift trials](#gift-trials)
9. [The Wilds (endless mode)](#the-wilds-endless-mode)
10. [The tribe](#the-tribe)
11. [Gifts and mastery](#gifts-and-mastery)
12. [Temperaments](#temperaments)
13. [Families, bonds and grief](#families-bonds-and-grief)
14. [Generations: ageing, pairing and children](#generations-ageing-pairing-and-children)
15. [Ancestors](#ancestors)
16. [Seasons and events](#seasons-and-events)
17. [The village and buildings](#the-village-and-buildings)
18. [Story, title screen and ending](#story-title-screen-and-ending)
19. [Saving](#saving)
20. [Under the hood](#under-the-hood)
21. [Project layout and development](#project-layout-and-development)
22. [Quick reference tables](#quick-reference-tables)

---

## The core loop

1. **Village** – look after the tribe, spend supplies, teach gifts, pick an expedition.
2. **Prep** – choose which adults go and in what order they march out.
3. **Expedition** – villagers pour out of a portal and walk right. You pause, pick a skill, tap a villager, and watch the consequences. Save enough of them and you win.
4. **Aftermath** – supplies are earned, villagers who used skills may learn or deepen gifts, couples have children, elders may pass away, a season turns, and something unexpected may happen.
5. Repeat — a bigger tribe, stronger gifts and richer ancestors make harder expeditions possible.

**Losing an expedition costs nothing.** If you fail or retreat, the party returns home safely and nobody is lost or aged. **Winning commits the outcome.** Anyone who died on a *successful* expedition is gone for good, and their gifts become ancestral legacy.

---

## Controls

The game is designed for a phone held in either orientation, but works with a mouse too.

| Action | How |
|---|---|
| Pick a skill | Tap a skill button in the bottom bar |
| Use a skill | Tap a villager (the nearest within a generous radius is chosen) |
| Look around | Drag the world |
| Jump the camera | Tap the minimap strip |
| Pause / resume | ⏸ / ▶ (you can assign skills while paused) |
| Speed | 1× / 2× / 3× |
| Follow camera | 🎥 toggles auto-following the crowd (dragging turns it off) |
| Zoom | 🔍 cycles Auto / Wide / Close |
| Restart | 🔄 restarts this expedition with the same party |
| Finish / Retreat | The button on the right says **Retreat** until you reach the quota, then **Finish** |
| Sound | 🔊 in the play HUD, or Settings |

Tap **Begin** on the intro banner (or just tap a villager) to start the clock; the expedition begins paused so you can read the hint and survey the map.

---

## On an expedition

* A **portal** at the left spawns your party one villager at a time, in the order you chose in Prep.
* Villagers **walk right** at a steady pace, step up small ledges (up to 3 pixels), walk down gentle slopes, and **turn around when they hit a wall** they can't climb.
* They fall, and they can die: from long falls, water, spikes, or being swept off the map.
* A **flag/hut** marks the exit. A villager who reaches it is *saved*.
* The HUD shows: 🏁 saved / quota, 🚶 still out, 🕯️ lost, 🍇 berries.
* The expedition ends when everyone has either been saved, died, or is permanently standing guard — or when you press Finish/Retreat.

### Assigning skills

Each skill has a **charge count** per level (shown as a badge on the skill button). Tapping a villager with a skill spends one charge. A villager who is **gifted** in that skill uses it **for free** (the button shows a ★ instead of a number if you have gifted villagers for a skill but zero charges). You can only give a skill to a villager in a state where it makes sense — you can't tell someone who's mid-fall to build, for example.

### Party order matters

Villagers spawn in the order listed on the Prep screen. Gifted villagers deep in the line will arrive after the crowd. Plan who comes first — especially on levels that need a gifted villager to hit a specific obstacle.

---

## Skills

There are seven skills. Charge counts per level are set by the level; totems and ancestors add more (see below).

| Skill | What it does | Notes |
|---|---|---|
| 🧗 **Climber** | Permanently lets a villager scale walls. | Only **dirt and brick** can be climbed — not rock and not gates. A climber who reaches the top walks over and drops down the other side. At mastery 2+ they climb at full speed (others climb at half pace). |
| 🪂 **Floater** | Permanently gives a leaf parachute. | Opens after about 12 pixels of falling. Falls become safe at any height. At mastery 2+ the floater can also drift forward slightly while descending. |
| ✋ **Blocker** | The villager stands still and turns other walkers around. | Tap them again to release. Mastery widens the blocking radius (radius 4, +2 per mastery above 1). Blockers don't count as "active", so an expedition can finish while one is still standing guard. |
| 🧱 **Builder** | Lays a rising stair-bridge of 16 bricks, 4 wide, rising 1 pixel per 3 columns. | Bricks only replace empty space, water, spikes or pad cells. Mastery adds +4 bricks per level and builds faster (6 / 5 / 4 ticks per brick). Builders stop if their path is blocked overhead. |
| ⛏️ **Basher** | Tunnels horizontally through dirt and brick. | Stops at rock or a gate. Won't give up while the tunnel is open, but gives up after a long idle stretch. Mastery speeds it up (4 / 3 / 2 ticks per step). |
| ⚒️ **Miner** | Digs a **diagonal staircase** down — 1 across, 1 down. | Perfect for big cliffs. Stops on rock, a gate, or when it breaks out into open air. Faster with mastery (5 / 4 / 3). |
| 🕳️ **Digger** | Digs a vertical shaft straight down. | Clears a 5-wide column. Stops on rock or a gate. Faster with mastery (4 / 3 / 2). |

Skills that act on the *terrain* (Builder, Basher, Miner, Digger) require the villager to be walking. Climber and Floater are permanent perks and can be given at almost any time.

---

## Terrain, hazards and objects

The world is a pixel grid, 180 pixels tall and 400–800 pixels wide depending on the level. Every cell is one of:

| Cell | Behaviour |
|---|---|
| **Air** | Empty. |
| **Dirt** | Solid. Climbable, bashable, minable, diggable. Grass on top. |
| **Rock** | Solid and **indestructible** to every skill; not climbable. |
| **Brick** | Solid. Laid by builders. Behaves like dirt. |
| **Water** | Deadly. The bottom 8 rows of every level are water, so falling off the world means drowning. Ponds are also placed in some levels. |
| **Spikes** | Deadly on touch. |
| **Gate** | Solid, indestructible while closed. Opens when its lever is pulled. Not climbable. |
| **Springpad** | A bouncy marker on the ground (see below). |

### Falling

A villager can fall up to **56 pixels** safely. Landing from further than that kills. Floaters ignore it; 🛡️ **Sturdy** villagers survive up to 90.

### Berries 🍇

Collectible fruit, usually on top of obstacles or at the bottom of detours. Walking near one picks it up. Berries give extra supplies and count toward the third star.

### Crates 📦

Found on top of some walls. Picking one up gives **+1 charge** of a specific skill, immediately.

### Levers and gates 🚪

A **lever** sits on top of a tall dirt wall. When any villager reaches it — a climber who scales the wall, typically — it flips, and the matching **magenta gate** further along opens. Gates are impassable until then. The classic solution: climber over the wall to pull the lever, basher through the wall for everyone else. Until the gate opens, the tribe will pile up and turn back, so it pays to open it before the crowd arrives.

### Springpads 🦘

A cyan **springpad** launches any villager who steps on it (while walking right) in a long arc — roughly 44 pixels forward and 40 pixels up — carrying them over a gap or a wall. Pads **wear out**: each has a limited number of uses, shown as a small bar above it, and they snap when exhausted. On pad levels you are also given a fallback builder charge.

---

## Scoring and stars

Every level has a **quota** (how many must be saved) out of a **party size**. Reaching the quota wins. Up to three stars per level:

| Star | Condition |
|---|---|
| ★ | Meet the quota |
| ★★ | …and lose **nobody** |
| ★★★ | …and collect **every berry** |

Stars are tracked per level, and the best result is kept. A three-star run also earns **+4 bonus supplies**.

---

## The world: regions and levels

There are **68 expeditions** across **seven regions**, plus the endless Wilds.

| # | Region | Levels | Flavour |
|---|---|---|---|
| 1 | 🏕️ **The Trailhead** | 8 hand-crafted | *Your tribe takes its first steps beyond the fire.* Teaches the original skills one at a time. |
| 2 | 🌲 **Whisper Woods** | 10 | *Old trees lean close. The path hides behind walls and cliffs.* Introduces the Miner and levers. |
| 3 | 🏔️ **Frostpeak** | 10 | *Springboards of ancient ice and cellars beneath the snow.* Introduces springpads and cellars. |
| 4 | 🌿 **Sunken Marsh** | 10 | *Water everywhere, and levers that wake old gates.* |
| 5 | 🌋 **Ember Hollow** | 10 | *Only the gifted can open the way. Bring your finest.* First gift trials. |
| 6 | ✨ **Starfall Ruins** | 10 | *A fallen sky. Every trick you know, one after another.* |
| 7 | 👑 **Crown of the World** | 10 | *The last climb. The whole tribe, every gift, every generation.* |

Each region unlocks when the previous one's final level is cleared, and levels within a region unlock in order. Entering a region for the first time shows a short story card.

### The Trailhead (hand-crafted)

1. **First Steps** – a gap in the trail. Learn the Builder.
2. **The Great Wall** – Basher and Climber against a tall wall.
3. **Long Way Down** – too far to fall; give everyone a Floater leaf.
4. **Wrong Way** – the tribe marches toward a cliff; one Blocker turns them around.
5. **Dig Deep** – dig a shaft, then bridge spikes below.
6. **Stairway** – climbers and builders scale cliffs and a chasm.
7. **Stepping Stones** – three gaps; the first villager has to build.
8. **Twin Edges** – a cliff on both sides: two Blockers, then dig down.

### Generated levels (regions 2–7)

The remaining 60 levels are assembled from a library of **segment types**, placed left to right, with themes, scenery, length and difficulty varying per level. A level is a sequence of 2–5 segments, and the generator is **seeded**, so every level is the same on every device.

| Segment | What it is | Typical answer |
|---|---|---|
| **Gap** | A chasm 26–34 px wide | Builder |
| **Pond** | A gap filled with water | Builder |
| **Spikes** | A strip of spikes 18–25 px wide | Builder over them |
| **Wall** | A short dirt wall (12–16 wide, 28–41 tall) with a berry on top and often a crate | Basher or Climber |
| **Big wall** | A thick wall (26–35 wide, 36–45 tall) | Basher |
| **Drop** | A safe step down (30–49 px) | Nothing — a rest |
| **Big drop** | A cliff 64–79 px down | Miner (a staircase) |
| **Terrace** | Gentle steps up or down | Nothing — a rest |
| **Cellar** | Surface above a hidden corridor, with a tall rock wall to block the surface route | Digger |
| **Springpad** | A pad before a gap or wall | Step on it — or use the fallback builder |
| **Lever** | A tall wall with a lever on top and a gate beyond | Climber for the lever, Basher for the crowd |

### Difficulty ramp

Difficulty is tied to a level's position across the whole campaign, not just its region:

* Early levels use only the basics (gap, wall, drop, spikes, terrace, pond).
* New obstacle types are introduced gradually by position (big drops, then pads, big walls, cellars, levers), usually with a dedicated **lesson level** that features the new idea with little else.
* Segment count starts at **2** and rises by one roughly every 12 levels, reaching **5**.
* Party size rises from 11 to 18; quotas stay at about 62–76% of the party.
* Heavy segments (big drops and cellars) are always placed first, and levers come before gaps — so that a tribe turned back by a closed gate doesn't walk into a pit behind them.
* Most levels mix different obstacle types, so you're always combining skills.

Level names are generated too ("Whispering Causeway", "Forgotten Spur"…), and each level's hint line is assembled from its segment types.

### Per-level data

Each level specifies its **theme** (one of eight art styles), **width**, **party size**, **quota**, **skill charges**, **spawn** and **exit** positions, and any **gift trial** requirements. The eight themes are Meadow, Forest, Dusk, Snow, Cave, Canyon, Swamp and Ember; each has its own sky, soil, grass, rock, water and scenery palette.

---

## Gift trials

From Ember Hollow onward, some levels have **no free charges** for a certain skill. The level can only be completed by a villager who is **gifted** in that skill, who uses it for free. The Prep screen shows a dashed gold "⭐ gift needed" tag and won't let you go without one.

| Level position | Required gift |
|---|---|
| Ember Hollow 3 | Builder |
| Ember Hollow 6 | Basher |
| Starfall Ruins 4 | Miner |
| Starfall Ruins 7 | Digger |
| Starfall Ruins 10 | Miner |
| Crown of the World 5 | Digger |
| Crown of the World 10 | Basher |

If you don't have the gift, **teach it** (🎓 on the Tribe tab) or breed for it. Because skills are only used once per villager, a trial level needs *as many gifted villagers as there are obstacles of that kind* — and they need to be in the right place in the marching order.

---

## The Wilds (endless mode)

Once the whole Trailhead is cleared, **The Wilds** open. These are an endless sequence of generated trails that use the same segment library but are rolled from a different seed per number ("Wild Trail 1, 2, 3…"). Each wild trail has 3–5 segments, a party of 12–20, and cycles through all eight art themes. The list shows the next three unplayed trails; clearing one reveals the next. Wild trails count as expeditions like any other — they advance the seasons, produce births and deaths, and let the tribe grow.

---

## The tribe

You begin with **14 villagers** of different ages — three of them already gifted (a Builder, a Basher and a Climber), a few with a natural temperament. A tribe consists of:

* **People** – each has a name, age, skin and hair appearance, a generation number, an optional **gift** with a **mastery level** (1–3), an optional **temperament**, an optional **partner**, and **parents**.
* **Supplies** 📦 – the tribe's currency.
* **Buildings** – Longhouses, Totems, an Elder Hall, a Training Yard.
* **Ancestor legacy** – accumulated mastery of dead gifted villagers.
* **A chronicle** – a running log of everything that happens.

Life stages: **Child** (under 15), **Adult** (15–54), **Elder** (55+). Only adults can go on expeditions. The tribe has a **population cap** of 20, plus 4 per Longhouse.

The **Tribe** tab lists everyone, with a tiny pixel portrait, their stage, partner, parents, gift and temperament.

---

## Gifts and mastery

A **gift** is a talent for one of the seven skills. A gifted villager:

* uses that skill **for free**, with no charge spent;
* has a **mastery level** from ● (1) to ●●● (3), which makes the skill stronger (see the Skills table — more bricks, wider blocking, faster digging, longer glides, faster climbing);
* shows the skill in colour on their outfit and in the list.

### How gifts are acquired

* **Starting tribe** – three villagers begin gifted.
* **Discovery** – after a win, an *ungifted* villager who used a skill during the expedition has a **35%** chance of discovering a gift for it (+15% per Training Yard).
* **Mastery growth** – a gifted villager who used their gift has a **60%** chance of raising their mastery by 1 (+20% per Training Yard), up to 3.
* **Teaching** – spend supplies in the Tribe tab (🎓): an adult with no gift learns a skill of your choice at mastery 1. Cost is **12 supplies**, reduced by 3 per Training Yard, to a minimum of 6.
* **Inheritance** – children inherit from their parents (see below).
* **Chance** – a newborn with no gifted parent has a 7% chance of a random gift.
* **Events** – a wandering sage may teach a gift; a traveller's tale may raise mastery.

---

## Temperaments

Some villagers have a natural **temperament** — a trait that is passed to their children, visible as a chip on their card.

| Trait | Effect |
|---|---|
| 💨 **Swift** | Walks about 1.5× as fast. |
| 🛡️ **Sturdy** | Survives falls of up to 90 pixels instead of 56. |
| 🍇 **Forager** | Picks up berries from much further away. |

A child inherits a parent's temperament 55% of the time (picking one parent if the two differ), and has a 15% chance of rolling a random one otherwise.

---

## Families, bonds and grief

Relatives matter on the road. The game tracks **kin**: partners, parents and children, and siblings.

* 💜 **Grief** – when a villager dies, any of their kin who are walking **freeze in place for about two seconds**. A death in a family can cascade into more deaths if the mourners are standing at an edge or in danger.
* ⚡ **Hurry** – when a villager is saved, their kin who are still out there get a **hurry boost** for about eight seconds, walking faster toward the exit.

These effects are drawn on the sprites: a small purple droop for grief, a gold chevron for hurry. They make party composition a real decision — splitting a family across the line gives you more flexibility, while packing it can compound a loss.

---

## Generations: ageing, pairing and children

After every **winning** expedition, one **season** passes and the tribe lives its life:

1. **Losses** – villagers who died are removed. If they had a partner, the partner is widowed. A gifted death adds to the ancestor legacy.
2. **Ageing** – everyone alive ages **+4 years**.
3. **Old age** – elders (58+) may die peacefully: the chance rises with age (about 9% per year over 56). Gifted elders also add to the legacy.
4. **Pairing** – unpartnered villagers aged 16–46 are paired up at random.
5. **Births** – each couple (where at least one partner is 46 or under) has a base **60%** chance of a child, modified by the season (+20% in Spring, −25% in Winter), and only if the tribe is under its population cap.
6. **Migrants** – if the tribe falls below **10 adults**, wanderers (up to 4) join, sometimes with a gift. The tribe can never be wiped out.
7. **Events** – 40% chance of a random event.
8. **Supplies** – awarded (see below).

### Inheritance

When a child is born, one gifted parent is picked at random:

* The child inherits their gift with a **65% chance**, +15% per Elder Hall level, + a small bonus from ancestor legacy in that skill (up to +20%).
* Mastery is one lower than the parent's (minimum 1) — unless **both parents share the same gift**, in which case the child gets the *higher* of the two. Two Basher parents will reliably raise a Basher.
* An Elder Hall adds a further chance (25% per level) of +1 mastery.

### Supplies earned

`saved villagers + 2 per berry` (3 per berry in Summer), multiplied by 1.5 in Autumn, plus 4 for a three-star clear.

---

## Ancestors

When a **gifted** villager dies — whether on an expedition or of old age — their skill isn't lost. It becomes **legacy** for that skill, adding their mastery level to a running total.

* Every **3 legacy** in a skill gives **+1 free charge of that skill on every expedition**, up to +3.
* Legacy also makes that gift slightly more likely in newborns.
* The village scene shows **glowing ancestor stones** (one per remembered gifted villager, up to eight).
* The Tribe tab's **Ancestors** section lists each skill's legacy and how close the next bonus is.

This turns loss into something with weight: a villager who falls in service of a win still strengthens everyone who comes after.

---

## Seasons and events

Each win advances the calendar one **season** in a fixed cycle — 🌱 Spring → ☀️ Summer → 🍂 Autumn → ❄️ Winter — and one **year** counts each season. The village scene changes with it (blossoms, fireflies, falling leaves, snow).

| Season | Effect |
|---|---|
| 🌱 Spring | More babies (+20% birth chance) |
| ☀️ Summer | Berries are worth 3 supplies |
| 🍂 Autumn | Harvest: supplies ×1.5 |
| ❄️ Winter | Fewer babies (−25% birth chance) |

### Random events

After a win there is a 40% chance of one of these:

* 🎉 **Harvest feast** – +10 supplies.
* 🧙 **A wandering sage** – teaches a random adult a random gift.
* 📖 **A traveller's tale** – raises a gifted villager's mastery by 1.
* 🎁 **A trader's gift** – +6 supplies.
* 👶 **A foundling** – a child is left at the fire and adopted (if there's room).

---

## The village and buildings

The village screen has a header (season/year, supplies, population/cap), a living scene with villagers wandering between the houses, and four tabs.

### 🗺️ Expeditions
Regions with progress counters and total stars, level cards showing the skills on offer (⭐ for gift trials), the quota and party size, and your star rating. The Wilds appear at the bottom.

### 👥 Tribe
Everyone, grouped into Adults, Children and Elders, with the 🎓 teach button, plus the **Ancestors** section and a count of those remembered.

### 🏗️ Build
Spend supplies on permanent improvements. Costs rise with each level.

| Building | Max | Base cost | Cost per level | Effect |
|---|---|---|---|---|
| 🏠 **Longhouse** | 6 | 8 | +4 | +4 population cap each |
| 🗿 **Totem of Hands** | 3 | 16 | +10 | **+1 charge of every skill** on every expedition |
| 🏛️ **Elder Hall** | 2 | 20 | +10 | Stronger inheritance and a chance of higher newborn mastery |
| 🎯 **Training Yard** | 2 | 14 | +8 | Better chances of discovering and mastering gifts; cheaper teaching |

### 📜 Chronicle
A running diary: expeditions, births, deaths, discoveries, buildings, events and settlements — written in the tribe's voice ("*Quill was born to Thorn and Wren — a Builder bloodline!*"). Also contains **How to play** and **Reset tribe**.

### Prep screen

Before each expedition you choose the party:

* Tap adults to add them. They march out in the **order you pick** — the numbered badge shows each one's position, and **▲** moves a villager up the line.
* **Auto** picks a sensible party: gifted villagers matching the level's needs first.
* You must bring at least the quota, and any required trial gift.
* The level's available skills and charge counts (including bonuses from totems and ancestors) are shown at the top.

---

## Story, title screen and ending

### Title screen
An animated pixel-art dusk scene — aurora, moon, drifting parallax mountains, a distant beacon, fireflies and a line of villagers walking toward a flag — with **Begin / Continue**, **The Story** and **Settings**.

### Opening story
The first time you play (and any time from **The Story**), five short illustrated scenes tell why the tribe is on the road:

1. **The Hearthfire** – ten thousand winters of warmth around the first fire.
2. **The Embers Fade** – the fire dies and the valley grows cold.
3. **The Crown of the World** – the elders speak of a far peak where the first fire was lit.
4. **A Long Way Home** – the tribe sets out with nothing but each other.
5. **One Villager at a Time** – *you* reach down and guide them.

Text types out; tap to advance, or **Skip**.

### Region cards and the ending
Entering a new region for the first time shows its story card. Completing the final level of the Crown of the World for the first time shows **an epilogue** summarising your tribe's years, generations, children and remembered ancestors — then the Wilds lie ahead.

---

## Saving

Progress is saved automatically to the browser's `localStorage` under the key `tinytribes.v1`, after every result, build and teach action, and on settings changes. It stores the entire tribe (people, buildings, legacy, chronicle, cleared levels and stars) and settings (sound, zoom, whether you've seen the intro). Saves from earlier prototype versions are migrated automatically, including recovering legacy from previously fallen gifted villagers.

Notes:

* Saves are per-browser, per-device and per-origin.
* **Settings → Tribe → Start over** (or the Chronicle's *Reset tribe*) erases everything after confirmation.
* Clearing the site's data in your browser erases the save too.

---

## Under the hood

### The simulation
Each level is a **pixel grid** (a `Uint8Array`) simulated at **30 ticks per second**. Villagers are small state machines:

`walk · fall · float · climb · dig · bash · mine · build · block · jump · dead · saved`

* Walkers advance one pixel every two ticks (every four ticks out of eight for Swift/hurrying villagers move faster).
* The terrain *is* the physics: digging, bashing, mining and building literally edit the grid, so everything else reacts naturally.
* Lemmings-style rules: step-up of 3 pixels, step-down of up to 4 pixels while walking, bounce off walls.
* Springpads run a parabolic arc over 44 ticks.
* Everything is deterministic given the level and the player's actions — only tribe events (births, discovery, etc.) use randomness.

### Level generation
Generated levels are pure functions of a numeric seed. A planner places segments left to right, sizes obstacles within safe ranges, sums up the skills needed (one charge per obstacle plus one spare) and stores a **plan** that the builder turns into terrain. Hints and names are derived from the plan.

### Automatic verification
The repository includes a test harness that plays **every campaign level and 120 Wild trails** with a scripted player — building at gap edges, bashing walls, mining cliffs, digging cellars, climbing to levers — and checks each can be beaten. Gift-trial levels are tested with gifted villagers arranged in the right order. The generator was tuned until every level passed.

### Rendering
* HTML5 Canvas, rendered at a low pixel resolution and scaled with image smoothing off for crisp pixels.
* Terrain is drawn into an offscreen image whenever the grid changes (digging etc.), with per-pixel dirt shading, depth darkening, grass, flowers, stones, brick, gates and pads.
* Parallax backdrops, animated water shimmer, dust and spark particles, a minimap, a follow camera, and drag-to-pan.
* The title and story scenes are drawn procedurally — there are **no image files** in the project.

### Sound
Tiny synthesised beeps and jingles (Web Audio) for assigning skills, saving villagers, berries, crates, levers, springpads, deaths and results. There are no audio files.

### Browser support
Any modern mobile or desktop browser with Canvas, Web Audio and `localStorage`. Layouts adapt to portrait and landscape, with notch/safe-area padding.

---

## Project layout and development

```
tiny-tribes/
├── index.html          ← the complete, built, playable game
├── README.md
├── build.py            ← assembles src/ into index.html
├── src/
│   ├── core.js         ← game rules: simulation, levels, generator, tribe (no DOM)
│   ├── ui.js           ← rendering, input, screens, village, prep, results
│   ├── scenes.js       ← title screen and story scenes (canvas art)
│   └── template.html   ← HTML shell and all CSS
└── tests/
    └── campaign-test.js ← bot-plays every level and 120 Wild trails
```

**Build:** `python3 build.py` regenerates `index.html` from `src/`.
**Test:** `node tests/campaign-test.js` prints `campaign fails 0` and `wild fails 0` when every level is beatable.

`core.js` has no browser dependencies, so it can be run and tested in Node. Edit the files in `src/`, rebuild, and `index.html` is always the single shippable artifact.

---

## Quick reference tables

### Skill speeds by mastery (ticks per action; lower is faster)

| Skill | Mastery 0 / 1 | 2 | 3 |
|---|---|---|---|
| Builder (per brick) | 6 | 5 | 4 |
| Basher (per step) | 4 | 3 | 2 |
| Miner (per step) | 5 | 4 | 3 |
| Digger (per row) | 4 | 3 | 2 |

### Key numbers

| Thing | Value |
|---|---|
| Simulation speed | 30 ticks/second |
| Safe fall | 56 px (Sturdy 90) |
| Builder bricks | 16, +4 per mastery above 1 |
| Blocker radius | 4, +2 per mastery above 1 |
| Springpad arc | 44 ticks, apex 40 px |
| Grief freeze | 60 ticks (~2 s) |
| Hurry boost | 240 ticks (~8 s) |
| Adults | 15–54 |
| Elders can die | 58+ |
| Pairing ages | 16–46 |
| Years per win | 4 (ageing), 1 season |
| Base birth chance | 60% |
| Population cap | 20 + 4 per Longhouse |
| Minimum adults (migrants arrive below) | 10 |
| Ancestor bonus | +1 charge per 3 legacy (max +3) |
| Random event chance | 40% per win |

### Level counts

| Region | Levels |
|---|---|
| The Trailhead | 8 |
| Whisper Woods – Crown of the World | 10 each (60) |
| **Campaign total** | **68** |
| The Wilds | endless |

---

*Tiny Tribes — a tribe of tiny wanderers. Every gift is carried on.*
