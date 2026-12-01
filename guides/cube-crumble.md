# 🧊 Cube Crumble

**A one-thumb, launch-and-ricochet cube-smasher for phones.** Fire a growing swarm of balls up the board, crumble numbered cubes before they creep down to the red line, beat a boss at the end of every realm, and cross **50 realms and 1,000 levels** (then keep going in Endless).

Version **1.0.0** · Single-file HTML5 canvas game · No dependencies · No build step · Works offline (installable PWA)


https://drakedragon.github.io/CubeCrumble/


---

## Table of contents

1. [Quick start](#quick-start)
2. [The game in one minute](#the-game-in-one-minute)
3. [How to play](#how-to-play)
4. [Cubes and what they do](#cubes-and-what-they-do)
5. [The seven balls](#the-seven-balls)
6. [Bosses](#bosses)
7. [Realms and the map](#realms-and-the-map)
8. [Break games](#break-games)
9. [Story](#story)
10. [Power-ups, shop and economy](#power-ups-shop-and-economy)
11. [Revive](#revive)
12. [Stars and scoring](#stars-and-scoring)
13. [Daily gift](#daily-gift)
14. [Menus, settings and stats](#menus-settings-and-stats)
15. [Saving](#saving)
16. [Difficulty and scaling formulas](#difficulty-and-scaling-formulas)
17. [Technical overview](#technical-overview)
18. [Deploying](#deploying)
19. [Tweaking the game](#tweaking-the-game)
20. [Testing hooks](#testing-hooks)
21. [Known limitations](#known-limitations)
22. [Roadmap](#roadmap)
23. [Changelog](#changelog)
24. [Package contents](#package-contents)

---

## Quick start

**Play locally:** open `index.html` in any modern browser. On a phone, it plays best in portrait.

**Play with offline/install support:** the service worker and install prompt need `http(s)`, so serve the folder:

```bash
cd cube-crumble-release
python3 -m http.server 8080
# open http://localhost:8080 on the same machine,
# or http://<your-computer-ip>:8080 on a phone on the same Wi-Fi
```

**Publish it:** see [Deploying](#deploying) (GitHub Pages takes about two minutes).

---

## The game in one minute

- Numbered **cubes** fill the board. The number is how many hits it takes to break the cube.
- You **aim and launch** balls from the bottom. There is **no paddle**. Balls bounce around and dig away at the numbers.
- When the volley ends and every ball has drained off the bottom, the cubes **creep down one row**. If they reach the red line, it's game over.
- **Every level adds one new ball** to your roster, and every few levels introduces a **new ball type** with its own trick.
- Green **bonus orbs** on the board give you permanent extra balls.
- The next level starts only when **all balls have drained off the bottom**, even if every cube is already gone. Clearing the board early just means you get to watch the rest of the fireworks.
- Every **20 levels** you reach a **boss**. Beat it to finish the realm, then play a short **break game** before the next one.

---

## How to play

| Action | Control |
|---|---|
| Aim | Press / touch and drag anywhere on the board. A dotted guide shows the first bounce. |
| Fire | Release. Balls launch one after another in a stream. |
| Change your mind | Release below the launcher line to cancel the shot. |
| Speed up | Tap the **2×** button to fast-forward a volley. |
| Pause | Tap the pause button (resume, restart, map, settings). |
| Use a power-up | Tap its button on the bottom bar. |

Rules that matter:

- You get **one volley per turn**. When the last ball drains, the rows descend by one.
- The first ball to land decides where the next volley launches from.
- Balls can never bounce flat forever. The physics nudges near-horizontal paths so every volley eventually comes home.
- Cubes in the bottom row at the red line end the run. You can **Retry** the level, **Revive** once, or head to the **Shop** or the **Map**.

---

## Cubes and what they do

**Normal cube.** Its number is its health. On level N, cubes start at N hits.

| Cube | Look | Effect |
|---|---|---|
| **Bomb** 💣 | Red, fuse icon | Explodes when broken and damages the cubes around it. Chains with other bombs. |
| **Coin** 🪙 | Gold | Pays out extra coins when broken. |
| **Laser** ⚡ | Cyan bolt | Fires a beam across its whole row when broken. |
| **Boss** 👾 | One huge 2×2 cube with a health bar | See [Bosses](#bosses). |
| **Bonus orb** (green) | Floating orb, not a cube | Touch it with any ball for a permanent extra ball. |

**Milestone levels** (every 10th level that is not a boss level) are packed boards with a bigger reward. They are marked with 👑 on the level banner and a gold ring on the map.

Board layouts are generated in varied patterns, and the number of cubes scales with level up to a cap so early levels stay winnable.

---

## The seven balls

Level N gives you N balls (up to 40, plus bonus balls), and the type of each ball follows the cycle below. The ball *introduced* on a level is the one at that position in the cycle, so a new ball type appears on each of the first seven levels.

| # | Ball | Speed | Size | Damage | Trick |
|---|---|---|---|---|---|
| 1 | **Classic** | 1.00 | Medium | 1 | Reliable and steady. |
| 2 | **Swift** | 1.40 | Small | 1 | Much faster, so it lands more hits. |
| 3 | **Heavy** | 0.90 | Large | 2 | Hits for double damage. |
| 4 | **Spark** | 1.05 | Medium | 1 | Every hit zaps a neighboring cube too. |
| 5 | **Blaster** | 1.00 | Medium+ | 1 | Every 5th hit blasts all 8 cubes around it. |
| 6 | **Piercer** | 1.10 | Small | 1 | Drills straight through its first 3 cubes. |
| 7 | **Splitter** | 1.00 | Medium | 1 | Splits into two on its first hit. |

The roster is built by cycling these types in order (ball 1 Classic, ball 2 Swift … ball 8 Classic again), so each new level adds a ball of the next type in the cycle. Bonus balls from orbs are always Classic.

**Power Core** upgrades and level-based power add flat damage to every ball (see [scaling](#difficulty-and-scaling-formulas)).

---

## Bosses

Every **20th level** (20, 40, 60 … 1000) is a **boss level**.

- The boss is one big **2×2 cube** with an icon, a pink health bar and an HP number.
- Boss HP is **level × 8**. A level 20 boss has 160 HP.
- A single hit can never take more than **12% of the boss's max health**, so huge damage upgrades cannot one-shot it. Expect a real fight.
- The boss **creeps down with the rest of the board**. Don't let it reach the red line.
- Regular cubes still spawn around it, and you still need a way to clear them.
- **Defeating a boss** gives a big coin reward (`150 + level × 4`), a **random free power-up** (Row Clear, Shockwave or Freeze) and a screen-shaking crumble.
- Boss icons rotate through 👾 🐲 👹 🦂 🤖 👻 🦑 🐙 🦖 🧿.
- Boss levels show a pink banner, a boss icon next to the level number, and a **BOSS** marker on the map.
- Beating a boss counts toward the **Bosses Beaten** stat.

---

## Realms and the map

The game has **50 realms of 20 levels each = 1,000 levels**. After level 1000, **Endless** mode keeps going with ever-tougher boards.

Each realm has its own color theme, background and accent. Realm 1 starts in the Sapphire Shallows and the finale is The Void Core.

| # | Realm | # | Realm | # | Realm |
|---|---|---|---|---|---|
| 1 | Sapphire Shallows | 18 | Misty Isles | 35 | Rusty Vault |
| 2 | Ember Forge | 19 | Frozen Foundry | 36 | Emerald Citadel |
| 3 | Frostfang Peaks | 20 | Ancient Skyway | 37 | Velvet Spire |
| 4 | Mossglow Marsh | 21 | Prismatic Labyrinth | 38 | Sleepy Canyon |
| 5 | Neon Metropolis | 22 | Shattered Vault | 39 | Whispering Bazaar |
| 6 | Sunken Cathedral | 23 | Silent Citadel | 40 | Radiant Plateau |
| 7 | Starfall Desert | 24 | Solar Spire | 41 | Lunar Tundra |
| 8 | Gilded Archipelago | 25 | Crimson Reef | 42 | Misty Ruins |
| 9 | Hollow Gardens | 26 | Molten Lagoon | 43 | Frozen Meadow |
| 10 | Burning Orchard | 27 | Floating Junction | 44 | Ancient Depths |
| 11 | Rusty Grotto | 28 | Crystal Observatory | 45 | Prismatic Archipelago |
| 12 | Emerald Reef | 29 | Twilight Harbor | 46 | Shattered Gardens |
| 13 | Velvet Lagoon | 30 | Stormy Dunes | 47 | Silent Orchard |
| 14 | Sleepy Junction | 31 | Cursed Isles | 48 | Solar Grotto |
| 15 | Whispering Observatory | 32 | Gilded Foundry | 49 | Crimson Citadel |
| 16 | Radiant Harbor | 33 | Hollow Skyway | 50 | **The Void Core** |
| 17 | Lunar Dunes | 34 | Burning Labyrinth | | |

Realms 1 to 7 are hand-themed. Realms 8 to 49 are generated from a name pool and a hue wheel so they all look distinct. The last realm is hand-themed.

### The level map

A big, scrolling, **Candy-Crush-style map** shows every level as a node on a winding path, with realm banners, star ratings under completed levels, a glowing marker on your current level and boss nodes with a pink **BOSS** tag. Completed levels can be **replayed** for better stars. Replays do not give bonus balls or advance progress.

---

## Break games

Between realms (after the boss) you play a short **break game**: a quick, different twist on the core mechanic. **Finishing it the first time unlocks the next realm**, and it pays coins plus one free random power-up. After that it can be replayed from the map for more coins.

| Break game | Twist |
|---|---|
| 💰 **Treasure Rush** | Every cube is gold. Crack as many as you can in a few volleys. |
| 🪐 **Gravity Drop** | Gravity is on. Shots arc and fall, so aim high. |
| 🌪️ **Piercing Storm** | Your balls drill through everything. Bombs hidden inside. |
| 🧨 **Chain Reaction** | Bombs everywhere. Light the fuse and watch. |
| ⚡ **Laser Lounge** | Laser cubes wipe whole rows. Line them up. |

The five break games rotate through the realms in the order above.

---

## Story

Light, funny framing, never in the way:

> *Long ago, the Count numbered everything. Then he locked every realm behind those numbers. You are the last Cannoneer. Smash the cubes, beat the Tallykeepers, and break his count.*

- Each realm shows a **story card the first time you enter it** (once per realm, never on replays).
- Realm 1 and the final realm have hand-written text. Every other realm uses one of 12 rotating story beats plus an "act" line that shifts as you go deeper (five acts across the 50 realms).
- Bosses are the Count's **Tallykeepers**. The finale, **The Void Core**, is where the Count himself waits.

---

## Power-ups, shop and economy

### Coins

Earned from breaking cubes, coin cubes, level clears, break games, daily gifts and boss kills. **Coin Boost** raises everything you earn.

### Consumable power-ups (bottom bar)

| Power-up | Effect | Shop price |
|---|---|---|
| **Row Clear** | Wipes the lowest row of cubes. | 30 🪙 |
| **Shockwave** | Damages every cube on the board. | 45 🪙 |
| **Freeze** | Cubes hold still for one volley (no descent). | 25 🪙 |

### Permanent upgrades

| Upgrade | Effect | Limit | Price formula |
|---|---|---|---|
| **Power Core** | +1 damage for every ball | Unlimited | `round(25 × (bought + 1)^1.6)` |
| **Turbo Balls** | +8% ball speed | 5 | `35 × (bought + 1)` |
| **Extra Ball** | +1 permanent ball | Up to 60 total | `80 + 50 × bought` |
| **Coin Boost** | +25% coins earned | 4 | `60 × (bought + 1)` |

---

## Revive

When the cubes reach the red line you can **revive once per attempt**:

- **Coin revive:** costs `min(500, 50 + level × 2)` 🪙. The whole board (and any boss and orbs) jumps **up by up to 3 rows**, and you go straight back to aiming.
- Revive is not offered in break games, or when the cubes are already too high to shift up.
- The revive flag resets every time a level starts or restarts.

---

## Stars and scoring

Each level awards up to three stars based on how many volleys it took:

- `par = ceil(startingCubes / (ballCount × 1.5))`
- **3★** if volleys ≤ par, **2★** if volleys ≤ 2 × par, otherwise **1★**.

Stars are saved per level and shown on the map. Replaying only improves your best.

---

## Daily gift

Open the game once per day for a free coin gift: `30 + 10 × min(streak, 7)` coins. Every **3rd** consecutive day also gives a free random power-up. Miss a day and the streak resets to 1.

---

## Menus, settings and stats

- **Title screen:** animated cube backdrop, PLAY / CONTINUE, Daily Gift, Shop, Map, How To, Stats, Settings.
- **Pause menu:** resume, restart, map, settings.
- **Settings:** sound, vibration, visual effects (screen shake and particles). All saved.
- **How To Play:** an illustrated rule list inside the game, including bosses and revive.
- **Stats:** cubes smashed, balls fired, coins earned, best combo, levels cleared, break games played, bosses beaten, total stars, time played, daily streak.
- **Reset:** wipes your save (with confirmation).

Audio is synthesized live with the Web Audio API (no audio files): hit blips, clear jingles, a boss-crumble sound and UI blips.

---

## Saving

Everything is stored locally in the browser with `localStorage`.

| Key | Contents |
|---|---|
| `cubecrumble.v2` | Progress, coins, upgrades, items, stars, stats, daily streak, seen-story flags |
| `cubecrumble.settings.v1` | Sound, vibration, effects toggles |
| `cubecrumble.v1` | Legacy save from early builds. It is migrated to v2 on first load. |

Saves are per browser and per device. Clearing site data erases them. There is no cloud sync in v1.0.

---

## Difficulty and scaling formulas

| Thing | Formula |
|---|---|
| Cube health at level N | `N` (every cube starts at N hits) |
| Balls at level N | `min(N, 40)` roster balls + bonus balls, hard cap 60 |
| Ball damage | `ball base + floor((level − 1) / 5) + Power Core` |
| Cube count | `max(7, 4 + 3 × level)`, capped by the board, ×1.5 on milestone levels |
| Rows of cubes | Capped at `board rows − 4` so the player always has room to shoot |
| Boss health | `level × 8` (single hit capped at 12% of max) |
| Boss reward | `150 + 4 × level` coins and one random power-up |
| Beyond level 40 | Extra levels add damage scaling instead of more balls ("surge") |
| Stars | par = `ceil(cubes / (balls × 1.5))` |

Board height adapts to the screen: logical width is 360 and logical height ranges from 580 to 820.

---

## Technical overview

- **One file.** The entire game is `index.html`: markup, CSS and JavaScript.
- **Rendering:** a single `<canvas>` for gameplay with DOM overlays for menus, cards and the map. Crisp on high-DPI screens.
- **Loop:** fixed **1/120 s timestep** with a render accumulator. The **2×** fast-forward simply runs two steps per frame.
- **Physics:** circle-vs-AABB collision with sub-stepping so fast balls never tunnel. A `fix()` pass keeps bounce angles away from flat.
- **Grid:** 8 columns × up to 14 rows of 45 px cells. Arrays `grid` (hit points), `fl` (hit flash) and `kind` (0 normal, 1 bomb, 2 coin, 3 laser, 9 boss) drive everything.
- **Audio:** Web Audio oscillators, created on first touch.
- **Haptics:** `navigator.vibrate` where supported (it can be switched off in Settings).
- **Fonts:** Google Fonts with system fallbacks. The game works without them.
- **PWA:** web manifest, icons and a service worker (stale-while-revalidate) for offline play and "Add to Home Screen".
- **Size:** roughly 73 KB of HTML in total, with no external assets required.

---

## Deploying

### GitHub Pages

1. Create a new GitHub repository (for example `cube-crumble`).
2. Upload **everything in this folder**, keeping the `icons/` folder and the hidden `.nojekyll` file.
3. In the repository go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
4. After a minute your game is live at `https://<your-username>.github.io/cube-crumble/`.
5. On a phone, open the link and use **Share / Menu → Add to Home Screen** to install it.

### Any static host

Netlify, Cloudflare Pages, Vercel, an S3 bucket or your own web server all work. Upload the folder as is. Serve over **HTTPS** so the service worker and install prompt work.

### Updating a live version

Edit `index.html`, then bump `CACHE` in `sw.js` (for example `cube-crumble-v1.0.1`). Players receive the new version on their next load.

---

## Tweaking the game

Everything below is near the top of the script in `index.html`.

| What | Where / name |
|---|---|
| Levels per realm, number of realms, ball caps | `const LPR=20, NREALMS=50, …, BALLCAP=40, MAXBALLS=60` |
| Ball stats and tricks | `const BALLS=[…]` |
| Realm themes (first 7) | `const REALMS=[…]` and the generator below it |
| Break games | `const INTERS=[…]` |
| Shop prices | `const costs={…}` |
| Boss health, icons, damage cap | `newLevel()` (`hp: level*8`), `BOSS_ICONS`, `hitBoss()` (`0.12`) |
| Story text | `ACTS`, `BEATS`, `storyFor()` |
| Revive cost and rows | `showOver()` (`cost`) and `reviveShift()` |
| Board size | `COLS`, `CW`, `MAXGRID` |
| Colors | CSS variables at the top of the `<style>` block |

---

## Testing hooks

A debug object is exposed as `window.__cc` for automated testing and quick experiments from the browser console:

```js
__cc.setProgress(500)     // unlock levels up to 500
__cc.playLevel(20)        // jump to a level (banner first)
__cc.setCoins(1000)       // give yourself coins
__cc.hitBoss(50)          // hit the current boss
__cc.killBoss()           // defeat it
__cc.descend()            // force a row descent
__cc.doGameOver()         // trigger the game-over card
__cc.storyFor(7)          // read a realm's story text
__cc.REALMS               // realm list
```

Also available: `state`, `level`, `progress`, `blocksLeft`, `roster`, `coins`, `grid`, `launchX`, `MAXR`, `inter`, `stats`, `stars`, `boss`, `fire`, `showMap`, `showTitle`, `startInterlude`, `finishInterlude`, `interDone`, `doRevive`.

These are for development. If you'd rather not ship them, delete the `window.__cc={…}` line near the bottom of the script.

---

## Known limitations

Being upfront about what v1.0 does **not** have or has **not** been proven on:

- **No music.** There are sound effects only. Adding music is on the roadmap.
- **Deep-level balance is not playtested.** The first levels and the structure were played through in automated runs, and a level 500 board was checked for fit, but levels in the hundreds have not been played by a human. Expect to tune numbers with real feedback (see [Tweaking](#tweaking-the-game)).
- **Break games and bosses are verified to load and resolve** in automated tests, but their difficulty and fun have only been judged by eye so far.
- **Saves are local only.** No cloud save, no cross-device sync, and clearing browser data erases progress.
- **No leaderboards or accounts.**
- **The map takes about 0.6 s to build** at high progress because it draws 1,000 nodes. It is fine on a modern phone but may feel slower on very old devices.
- **No ads.** The game ships ad-free. A rewarded-ad revive was prototyped and removed for now.
- **App-store builds are not included.** This is a web game. A native wrapper (Capacitor, etc.) is a separate step.
- **Portrait is the intended orientation.** Landscape works but is not designed for.
- **Cached versions:** after you publish an update, players may need a second load before the new service worker takes over.

---

## Roadmap

Ideas that fit the game but are not in v1.0:

- Background music and per-realm soundtracks
- Cloud saves and optional accounts
- Daily challenge boards with a shared seed
- Skins for balls, cubes and the launcher
- Achievements
- More ball types and more break games
- A weekly "mega boss"
- Localization

---

## Changelog

**1.0.0 (release)**
- Added **realm bosses** every 20 levels (2×2 cube, health bar, damage cap, rewards)
- Added **realm story cards** and the Count / Tallykeeper framing
- Added **Revive** (coins)
- Added PWA support (manifest, icons, offline service worker)
- Added Bosses Beaten and Daily Streak stats; updated How To
- Boss nodes on the map

**0.3**
- 50 realms, 1,000 levels, Endless mode; candy-style scrolling level map
- 5 break games between realms
- Stars, shop, daily gift, stats, settings, title screen and menus
- Milestone levels, bomb / coin / laser cubes
- Doom: cubes creep down each unfinished volley

**0.2**
- Seven ball types, bonus-orb collectibles, Row Clear / Shockwave / Freeze

**0.1**
- Core loop: launch from the bottom, numbered cubes, new ball per level, next level starts when all balls drain

---

## Package contents

```
cube-crumble-release/
├── index.html              The whole game
├── manifest.webmanifest    PWA manifest (name, icons, colors)
├── sw.js                   Service worker (offline cache)
├── icons/
│   ├── icon-192.png        App / home-screen icon
│   └── icon-512.png        Large app icon
├── .nojekyll               Tells GitHub Pages to serve files as is
└── README.md               This file
```

Made for phones. Enjoy crumbling.
