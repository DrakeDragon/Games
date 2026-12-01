# STRATAVIA

### Drop blocks. Clear lines. Grow a civilization.

Stratavia is a mobile-first, single-file HTML5 game that fuses the falling-block puzzle you already know with a living civilization builder. Every block that falls is a piece of a society (a road, a home, a temple, a farm, a forest, a quarry or a forge). Every line you clear turns those pieces into resources and sends them to a real, animated city of tiny people who build what you earn. Finish a civilization, crown it with a Wonder, and step into the next one: from campfires and mud-brick to castles, pirate coves, spaceships, alien hives, Atlantis and Dyson spheres. 48 hand-drawn civilizations, 288 levels, and then the game keeps going.


https://drakedragon.github.io/Stratavia/


---

## 1. The Core Idea

Most block-stacking games end in a score. Stratavia ends in a **place**. Your skill at the board becomes buildings, people and monuments you can look at, walk through and show off. Nothing you build is ever lost: if the stack gets too high, your people salvage what they can and your civilization remains standing.

Two screens work together:

- **The Board** (bottom): a 10-column, 20-row playfield where the blocks fall.
- **The Live Strip** (top): a living, animated portrait of your civilization that reacts to everything you do on the board.

Everything is drawn in code as vector art. There are no image files and no emoji standing in for buildings.

---

## 2. How a Level Plays

### The pieces
Blocks come in the familiar seven-shape family. What is new is that every cell of every block is a **structure type**:

| Structure | Resource it produces |
|---|---|
| 🛣️ Road | 🪙 Gold |
| 🏠 Home | 👥 Folk |
| 🏛️ Temple | 📜 Lore |
| 🌾 Farm | 🌾 Food |
| 🌲 Forest | 🪵 Wood |
| ⛰️ Quarry | 🪨 Stone |
| 🔨 Forge | ⚙️ Metal |

Each civilization renders these seven structures in its own architecture (see section 5), so a Forge in the Frostborn age looks nothing like a Forge in Neon Sprawl.

Besides the seven structures, boards can hold **wilderness and boulders**: dead weight that doesn't pay out and must be cleared with Purge, bulldozing or clever line-building.

### Controls
- **Swipe left or right** to move.
- **Tap** to rotate.
- **Swipe down** to fall faster; **flick down** to drop instantly.
- **Swipe up** (or tap Hold) to store a piece, once you have researched Storage.
- **On-screen buttons** under the board give move, soft-drop, rotate both directions, hard drop and hold, with press-and-hold repeat.

### Clearing lines
A line with no gaps clears. Its structures turn into resources that visibly fly up to your storehouse. Your resource gain per cell is shaped by many layers at once:

- **Base value** of the structure type.
- **Material tier** of the cell (see section 7).
- **Multi-line bonus** for clearing 2, 3 or 4 lines at once.
- **Combo streak** for back-to-back clears.
- **Balanced-line bonus** when a line contains 6 or more different structure types (Diplomacy tech boosts this).
- **Synergy** with neighbors (below).
- **Global yield multiplier** made of tech, relics, advisor, stars, worlds finished, folk population, ascensions and festivals.

### Synergies
Neighboring blocks can help each other. Cells with a **gold edge** have a partner touching them:

- Homes like to sit beside farms and temples.
- Forges like forests and quarries.
- Roads boost almost anything they touch.

Up to three partners (and two roads) can stack on a single cell, so careful arrangement pays.

---

## 3. The Living City (Top Strip)

The strip above the board is the heart of the game's personality. It is not a picture; it is a small simulation.

- **Citizens** walk the streets, carry goods, go to market and gather at homes. Their tunic colors and hats come from their civilization's palette.
- **Builders** haul the resources you earn from the storehouse to construction sites. Buildings are placed in a **construction queue** fed by your line clears, and you can watch each one rise from foundation to finished structure.
- **Vehicles** match the age: sleds, ox-carts, camels, longships, rickshaws, steam trains, buggies, maglev trains, landers, mammoths, raptors, sea-horses, dragon-carts and more (48 vehicle kinds, one per civilization).
- **Ambient life** changes by civilization: birds, gulls, eagles, bats, pterosaurs, dragons, balloons, airships, jellyfish, fish, butterflies, drones, UFOs, lanterns, kites, moths and manta rays fly through the sky.
- **Events** play out in the strip: festivals light fireworks and string bunting, harvests overflow the granaries, and raiders march on the gates.
- **Unique scenery for every civilization:** each of the 48 has its own backdrop silhouettes (pyramids, torii gates, minarets, glass arcologies, candy towers, volcanoes, reefs, floating islands, gears, crystals and more), its own sky feature (aurora, twin moons, ringed planets, eclipse, rainbow, comet, nebula, storm clouds, drifting lanterns and more), its own flying creature, and its own ground details (tufts, reeds, cobbles, snow, sand, rails, flowers, mushrooms, bones, candy and more).

Tap the city on the title screen to open it full-size and wander your civilization.

---

## 4. Levels, Civilizations and Progression

### Six levels make a civilization
Each civilization is a six-level arc, and each level leans on different resources so no two feel alike:

1. **Foundations** (forests and quarries lead: wood and stone)
2. **Harvest** (farms and homes lead: food and folk)
3. **Industry** (forges and roads lead: metal and gold)
4. **Faith & Lore** (temples and homes lead: lore and folk)
5. **Trade & Plenty** (roads and farms lead: gold and food)
6. **The Wonder** (a balanced final test; beat it and your civilization is crowned with a Wonder)

The sixth level is a **boss level**: a rival attacks every few pieces and pushes junk up from below.

### 48 civilizations in 14 ages
Each civilization has a unique name set, its own palette and architecture, its own Wonder, its own vehicle, tree, temple, ornamentation and top-strip scenery. They are unlocked in this order:

| Age | Civilizations |
|---|---|
| **Dawn** | Primal, Bronze River |
| **Antiquity** | Classical, Imperial East, Sun Sands |
| **Age of Kings** | Frostborn, Gothic, Sun Temples, Steppe Horde |
| **Age of Sail** | Isles of Tides, Buccaneer Cove, Renaissance |
| **Age of Steam** | Steam Age, Gold Rush |
| **Modern Age** | Metropolis, Atomic Americana, Wasteland Remnants |
| **Near Future** | Solarpunk, Neon Sprawl |
| **Space Age** | Starfaring, Machine Cradle, Dyson Ascendant |
| **Alien Worlds** | Xeno Hive, Crystal Choir, Cloudspire |
| **Realms of Myth** | Enchanted, Abyssal, Deep Holds, Elven Canopy, Olympian Heights |
| **Ancient Wonders** | Nile Dynasty, Legion Republic, Jaguar Jungle, Silk Road, Jade Court, Sun Empire |
| **Wild Frontiers** | Fjord Raiders, Samurai Isles, Ice Age, Saurian Valley |
| **Whimsy & Wonder** | Candy Kingdom, Sky Pirates, Aether Steam, Atlantis |
| **Beyond Earth** | Mars Colony, Moon Base, Glass Arcology, Eclipse Court |

Every civilization also draws its people's names from its own set (for example Hearth-Clans, Dynasty, Caliphate, Jarldom, Free Port, Megacorp, Net Collective, Swarm, Choir, Brass Empire, Lunar Authority, Eclipse Court).

### 288 levels, and it keeps going
48 civilizations times six levels is 288 hand-built levels. After that the game **cycles again with remixed civilizations**: new palettes, re-combined architecture and new level difficulty, so there is always another world to found.

### Wonders
Finishing a civilization's six levels lets its people raise a signature Wonder in the city, built stage by stage and drawn at monument scale in that civilization's style. A few: The Eternal Hearth, The Hanging Terraces, The Jade Pagoda, The Frost Cathedral of Runes, The Sun Pyramid, The Neon Cathedral, The Eye of the Hive Mother, The Heart of the Dyson Sphere, The Great Pyramid of Ra, The Capitol of Eternal Rome, The Gingerbread Palace, The Pirate Flagship Citadel.

### The World Map (Atlas)
A visual map of all your worlds, grouped by age and planet, showing which are done, which is current, and which await. Level thumbnails are miniature renderings of that world's actual city.

### Branching paths
When you finish a civilization you may **choose what comes next** from up to three options, themed **🪙 Trade**, **⚔️ War** or **🙏 Faith**. Your choice decides which people you meet next, and every pick also gives a **permanent +3% resource bonus** (maximum +30% per path):

- **Trade** boosts Gold.
- **War** boosts Stone and Metal.
- **Faith** boosts Lore.

You can decide later; the game will keep your next civilization waiting.

### Planets
Every **8 civilizations** make a planet (Terra Prima, Aurelia, Cindra, Verdane, Glacia, Nox, Solara, Mirrim, Oryx, Halcyon, and onward). Finishing every civilization on a planet **conquers it** for a large reward (300 x planet number of every resource) and a guaranteed relic.

### Ascension
When a civilization's six levels are done and its Wonder has been fully built in the city, it **ascends**: an extra gift of resources (scaled by the Legacy tech) and a permanent +5% yield for each ascension.

---

## 5. Art Direction: Every Civilization Looks Different

All art is procedural vector drawing on a canvas, cached as sprites. The goal is that you can tell which civilization you are in from one glance at any single building.

For each of the 48 civilizations the game defines:

- **A unique temple** (obelisk, colosseum, jaguar step-temple, duomo, dragon hall, keep, minaret, stave church, sun temple, zeppelin tower, arcology, observatory, cake palace, eclipse shrine, trident, galleon, Mars dome, igloo hall, bone arch, and more).
- **A unique tree** (frost pine, coconut palm, mangrove, yew, hedge, maple, laurel, rust-pole, prism tree, solar vine, date palm, ceiba, birch, poplar, lollipop tree, balloon pod, gear bush, coral, ice spire, fern, red weed, lunar tree, ginkgo, agave, sakura, glass tree, umbra tree, and more).
- **Unique houses**: each has its own roof shape and pitch, an ornament on the roof, its own window shape, door shape and wall texture, and its own colors.
- **Unique farms** (field decorations, granary and barn combinations), **quarries** (rock formation plus tool), **forges** (body, fire color and chimney style, including glowing-core science forges).
- **Unique market stalls** (eight awning styles by six goods), **street lamps** (twelve designs, each tinted per civilization) and a **central store** with its own roof, wall pattern, sign emblem and flag.
- **A unique Wonder** and **a unique vehicle**.
- **A unique top-strip scene**: backdrop, sky feature, flyer, ground details and citizen outfits.

Verification: automated checks render every kind of sprite for all 48 civilizations and confirm that **no two are identical** (temples, trees, houses, farms, quarries, forges, wonders, stalls, lamps and stores all pass 48 out of 48).

---

## 6. Resources

Seven resources, each with its own role:

| Resource | Typical uses |
|---|---|
| 🪙 Gold | Technology, edicts, buildings |
| 👥 Folk | Raises your yield; also scholarship and archaeology |
| 📜 Lore | Technology, edicts, buildings |
| 🌾 Food | Technology, festivals, granaries |
| 🪵 Wood | Buildings, technology |
| 🪨 Stone | Buildings, fortifications |
| ⚙️ Metal | Industry tech, gunpowder |

Resources are spent on buildings (they cost real resources, scaled by how far you have progressed), technology and edicts. Folk population also directly increases yield, up to +50%.

---

## 7. Materials

There are **16 building materials**, from humble Timber and Clay up to Starmetal. Materials are discovered as you progress and multiply the value of any cell made of them:

Timber (x1), Clay (x1), Fieldstone (x1.1), Brick (x1.2), Sandstone (x1.25), Marble (x1.6), Bronze (x1.8), Iron (x2), Jade (x2.3), Obsidian (x2.5), Glass (x2.8), Frost (x3), Gilded (x3.5), Crystal (x4), Neon (x4.5), Starmetal (x6).

Each material has its own texture pattern (grain, speck, brick, vein, metal, sheen, glass, facet, neon), so you can read a material at a glance. The Codex tracks which ones you have found.

---

## 8. Technology (15 techs)

The Tech screen is a research tree that spends your resources on permanent upgrades. The tech era banner moves through ten ages (Stone, Bronze, Classical, Medieval, Renaissance, Industrial, Modern, Atomic, Space, Galactic) as your total research grows.

| Tech | Max | Effect |
|---|---|---|
| 👁️ Surveying | 1 | Shows where your piece will land |
| 📦 Storage | 1 | Hold a piece for later |
| 🗺️ Cartography | 2 | See one more upcoming piece per level |
| 💧 Irrigation | 3 | Pieces fall 8% slower per level |
| 🏗️ Engineering | 8 | +10% to every resource yield per level |
| 🕊️ Diplomacy | 2 | Balanced lines pay +25% more per level |
| 💣 Gunpowder | 3 | Start each world with a Blast per level (clears the bottom 2 rows) |
| 🏺 Archaeology | 3 | Salvage +15% more when a collapse ends a run |
| 📜 Statecraft | 3 | Edicts cost 8% less per level |
| 🏰 Fortification | 3 | Raiders take 20% longer to arrive per level |
| 🎭 Pageantry | 3 | Festivals last 15 seconds longer per level |
| 🌾 Granaries | 3 | Bountiful harvests give 25% more per level |
| ✍️ Chronicles | 3 | The fast-finish star allows 8% more pieces per level |
| 🎓 Scholarship | 5 | +4% to every resource yield per level |
| 👑 Legacy | 3 | Ascension gifts are 25% larger per level |

---

## 9. Edicts

Tap **📜 Edicts** during a level to spend resources on a royal decree. Each can be used up to **three times per level**, and costs scale with how far you've progressed (reduced by Statecraft, relics and advisors).

- 🪨 **Bulldoze**: clear the top two rows of your stack.
- 📜 **Divine Gift**: your next 3 pieces are long roads.
- 🍖 **Feast**: pieces fall much slower for 25 seconds.
- 🧹 **Purge**: clear all wilderness and boulders.
- 📣 **Rally**: double yield on your next three clears.

---

## 10. Contracts and Stars

Every level has a small **contract** shown under its title (for example: clear a number of synergy cells, make triple-or-better clears, clear six-type lines, or reach a combo streak). Each level can earn up to **three stars**:

- ★ **Finish** the level.
- ★ **Complete the contract**.
- ★ **Finish fast** (within a par number of pieces).

Every star permanently increases your resource yield, so replaying early levels for stars always has value.

---

## 11. Twists (Mutators), Bosses and Events

### Twists
Some levels add a mutator that changes how the board behaves:

- 🌫️ **Fog**: the upper board is hidden.
- 🪞 **Mirror**: left and right are swapped.
- ⚡ **Surge**: pieces speed up as you play.
- 🕶️ **Short sight**: only the next piece is shown.
- 🧲 **Sticky**: pieces lock quickly.
- 🗿 **Giants**: big five-block pieces.
- 🧩 **Tiny Town**: small pieces.

Levels may also have a **world modifier** (such as rocky, bountiful or tidal) that changes how many obstacles appear or which resource is doubled.

### Bosses
On the last level of each civilization a rival attacks every few pieces and shoves junk rows up from below. Rivals include The Iron Horde, The Shadow Legion, The Storm Fleet, The Rust Kings, The Hollow Host, The Ash Armada, The Night Court and The Void Pack.

### Living events
While you play, events happen to your civilization:

- 🎉 **Festival**: all yields x1.5 for about 50 seconds (longer with Pageantry), with fireworks and bunting in the strip.
- 🌾 **Bountiful harvest**: a sudden bonus of food and folk.
- ⚔️ **Raiders**: clear 2 lines before the timer runs out or the raiders loot your stores. Beat them for loot (gold and metal) and a chance at a relic.

---

## 12. Relics and Advisors (The Court)

### Relics (12)
Relics are permanent perks found by repelling raiders, beating boss levels, conquering planets, completing the Daily World and climbing the Endless Tower. **Every relic you own is always active.**

Golden Idol (+4% yield), Sundial of Ra (pieces fall 4% slower), Scribe's Seal (edicts 10% cheaper), War Horn (raiders 25% slower), Cracked Amphora (salvage +10%), Star Chart (fast star allows 6% more pieces), Jade Crown (+5% yield), Hourglass (pieces fall 5% slower), Dragon Tooth (raiders 30% slower), Silver Quill (edicts 12% cheaper), Oracle Bone (salvage +12%), Heart of the World (+8% yield).

### Advisors (6 kinds)
Finish all six levels of a civilization and you gain that civilization's **advisor**, named after the people who built it ("Marshal of Dyson Ascendant"). You may have one advisor serve at a time, appointed at the 🏺 **Court**:

- 🧑‍🌾 Steward: +6% yield.
- 🧙 Strategist: pieces fall 5% slower.
- 🧑‍🔧 Quartermaster: edicts cost 15% less.
- 🛡️ Marshal: raiders take 30% longer.
- 🧑‍🏫 Scholar: salvage +15%.
- 📖 Chronicler: fast star allows 10% more pieces.

---

## 13. Game Modes

### Campaign
The main journey through all 288+ levels described above.

### ♾️ Endless Tower
No goal and no end. You build in your current civilization's city and climb as high as you can. Every 10 lines the Tower adds a new twist (fog, sticky, surge, blackout, mirror), and from floor 20 raiders and bosses begin to attack with increasing frequency. Every third milestone pays resources to every stockpile and has a 35% chance to yield a relic. Your personal best is saved.

### 📅 Daily World
One new challenge every day, **the same for everyone**: a fixed line goal, a set of twists and sometimes a boss. First completion each day pays a reward (scaled by your streak, up to a 7-day streak multiplier) and a chance of a relic; later runs are practice. The title screen shows whether today's is done and your 🔥 streak.

---

## 14. Failure, Salvage and Safety

There is no game-over loss of your civilization. If the stack overflows, your people **save what they can**: a quarter of the run's gains, increased by Archaeology, relics and the Scholar advisor. Everything you have built stays standing. Try Again drops you straight back into the level.

---

## 15. Progress, Rewards and Meta

### Achievements (17)
First Foundations, A Whole People, World Builder, Epoch Keeper, Line Cook, Master Mason, Star Collector, Constellation, Curator, Royal Vault, Scholar, Planetfall, Tower Climber, Tower Legend, Daily Habit, Cultured and All The People. They pop up when earned and are listed in the Codex.

### The Codex
Tracks your achievements, worlds founded, lines cleared, structures built, materials discovered (of 16) and civilizations met (of 48).

### While you were away
When you return after 10 minutes or more, your people have kept working: you receive resources based on how many worlds you've finished, for up to 8 hours of absence.

### Settings
Sound and vibration toggles, a replayable How to Play, **Backup Save** (copies a code you can keep) and **Restore Save** (paste a code to continue on any device), and Erase All Progress.

---

## 16. First-Time Experience

A graphical, multi-page **How to Play** teaches the game visually with animated mini-scenes, covering: every block is a building, moving and turning, filling a line, how your people build, the seven resources, neighbors paying extra, royal edicts, contracts and stars, worlds without end, twists and bosses, relics and advisors, choosing your path, the Endless Tower and Daily World, and a closing page. It auto-shows on first launch and can be reopened at any time.

---

## 17. Presentation and Feel

- **Portrait-first mobile design**, with touch swipe controls and large on-screen buttons.
- **Dark navy interface with cyan and magenta accents**; the title logo has a cyan-to-magenta gradient.
- **Procedural sound effects** (no audio files) and **vibration feedback**, each toggleable.
- **Animated everything**: clearing lines flies resources across the screen, buildings rise stage by stage, fireworks burst during festivals.
- **Title screen**: your live city, your resources at a glance, a big Continue button, World Map and Civilization buttons, Endless Tower and Daily World cards, and a compact dock for Tech, Codex, Court, Help and Settings.
- Runs at a smooth 60 fps in testing.

---

## 18. Technical Summary

- Single file: `index.html`, about 2,000 lines of HTML, CSS and JavaScript.
- No dependencies, no build step, no external assets, no network use. All art and sound is generated in code.
- Progress is saved automatically in the browser's local storage (key `worldstack_v1`, kept from the game's earlier working title so existing saves still load).
- Older saves are migrated forward automatically.

---

## 19. Package Contents

- `index.html`: the complete game.
- `README.md`: this document.
- `screenshots/`: the title screen, live strips for all 48 civilizations, building contact sheets and the achievements Codex.

---

## 20. Known Limits

- Balance, especially for the path bonuses, offline earnings and late-game difficulty, was tuned by automated bot play and has not yet been tuned by long human play sessions.
- Some civilizations share the same underlying drawing kit and differ by combination of shapes, ornaments, colors and scenery rather than being 100% separate bespoke drawings.
- The name "Stratavia" has not yet been checked against app-store listings.
