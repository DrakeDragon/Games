# SCORCHFALL

**Tanks · Terrain · Terrible Ideas**

A single-player, landscape-only artillery game for the browser and built for phones. You command one tank on a destructible battlefield. You pick an angle and a power, fight the wind, and try to blow your enemies off the map before they do the same to you. Between battles you spend your winnings on bigger weapons, armor, new tanks and permanent upgrades.

SCORCHFALL is a modern reinvention of the classic 1990s artillery genre (the *Scorched Earth* style of game). It is an original, unofficial project: all code, art and sound are generated in the game itself, and no assets from any other game are used.


https://drakedragon.github.io/ScorchFall/

---

## Contents

1. [The game in 60 seconds](#1-the-game-in-60-seconds)
2. [Screen and controls](#2-screen-and-controls)
3. [How a battle works](#3-how-a-battle-works)
4. [The battlefield](#4-the-battlefield)
5. [Tanks](#5-tanks)
6. [Weapons](#6-weapons)
7. [Defense and items](#7-defense-and-items)
8. [Permanent upgrades](#8-permanent-upgrades)
9. [The Armory and the economy](#9-the-armory-and-the-economy)
10. [Game modes](#10-game-modes)
11. [The six worlds](#11-the-six-worlds)
12. [The enemy AI](#12-the-enemy-ai)
13. [Saving, records and settings](#13-saving-records-and-settings)
14. [Strategy guide](#14-strategy-guide)
15. [Technical notes and known limitations](#15-technical-notes-and-known-limitations)
16. [Quick-reference tables](#16-quick-reference-tables)

---

## 1. The game in 60 seconds

- You are the **cyan tank**. Everyone else is trying to kill you.
- On your turn, **drag anywhere on the battlefield** to aim. The direction you drag is the direction you shoot, and the distance you drag is the power. Then press **FIRE**.
- **Wind** pushes your shot sideways and changes a little every turn. Check the wind readout at the top of the screen before every shot.
- Explosions **carve the terrain**. Dig out from under an enemy and they fall, take damage, and may land in a worse spot.
- Damage and kills earn **cash**. Cash buys weapons, shields, parachutes, repair kits, upgrades and entirely new tanks in the **Armory**.
- Last tank standing wins the battle.

Requirements: any modern browser, held in **landscape**. In portrait the game shows a "rotate your phone" screen instead of the battlefield.

---

## 2. Screen and controls

![Battle screen](docs/screenshots/06-battle-aiming.png)

### 2.1 The heads-up display

| Element | Where | What it shows |
|---|---|---|
| **Info chip** | Top left | Mode and progress (`LV 3 · ♥♥♥`, `WAVE 4`, `DAILY · GALE FORCE`, or `QUICK BATTLE`), then the world name. |
| **Turn and wind** | Top center | Whose turn it is (`YOUR TURN` or the enemy's name), and the wind: arrows show direction, one arrow per 4 points of strength, and the number is the exact strength. A dot (`·`) means almost no wind. |
| **Pause** | Top right | Pauses the game and opens the pause menu. |
| **Angle / Power / Move panel** | Bottom left | Fine controls for your shot and for moving the tank. |
| **Weapon button** | Bottom right | Shows your current weapon and how many you have left. Tap it to open the weapon menu. |
| **FIRE** | Bottom right | Launches your shot. |
| **Health bar and name** | Above every tank | Green, then yellow, then red as HP drops. |
| **Shield ring** | Around a tank | A pale blue ring means the tank has shield points left. The ring flickers while it is active. |
| **Turn marker** | Above the active tank | A small triangle that bobs over whoever is about to shoot. |
| **Floating numbers** | Over tanks | Red for damage to HP, blue for damage absorbed by a shield, green for healing. |
| **Banner** | Center, briefly | Level, wave or boss announcements. It also shows `YOUR TURN` at the start of each of your turns. |

During an enemy's turn the controls dim and stop responding. They come back when it is your turn.

### 2.2 Touch controls

**Drag to aim.** Press anywhere on the battlefield (not on a button) and drag. The tank's cannon turns to point at your finger, and the power is set by how far your finger is from the tank. About 340 pixels of battlefield distance equals 100% power, so a long drag is a hard shot and a short drag is a lob. You can keep dragging to adjust, and nothing fires until you press FIRE.

**Fine adjustment buttons.**

| Button | Action |
|---|---|
| ◀ / ▶ next to ANGLE | Change the cannon angle by 1 degree per tap. Hold to repeat: after a short delay it repeats steadily, and after holding longer it speeds up to 3 degrees at a time. |
| − / + next to POWER | Change power by 1% per tap, with the same hold-to-repeat behavior. |
| « / » next to MOVE | Drive the tank left or right while the button is held. This uses fuel (see below). |

**Angle convention.** The angle is measured the classic way: **0° points right, 90° points straight up, 180° points left.** An angle of 125° is aiming up and to the left.

**Weapon menu.** Tap the weapon button to open a list of every weapon you own, with counts. Tap a weapon to equip it. If you own a Repair Kit and your tank is damaged, the list also shows **Use Repair Kit (+50 HP)**. Repairing does not end your turn.

### 2.3 Keyboard controls

| Key | Action |
|---|---|
| ← / → | Angle (← increases the angle toward the left, → decreases it) |
| ↑ / ↓ | Power up / down |
| A / D | Move left / right |
| Q / E | Previous / next weapon |
| Space or Enter | Fire |
| Esc | Pause |

### 2.4 Aim assist

By default the game draws a short **dotted preview** of the first part of your shot (roughly the first third of a second of flight). It follows the real physics, including the current wind and the world's gravity, so you can see which way the wind is bending the arc. It does not show where the shot will land. You can switch it off from the main menu or the pause menu.

![Weapon menu and aim preview](docs/screenshots/07-weapon-menu.png)

---

## 3. How a battle works

1. **Setup.** A fresh battlefield is generated. Tanks are spread across the map, and the ground under each is flattened into a small pad. You always go first.
2. **Turns.** Turns rotate between living tanks in a fixed order: you, then each enemy in turn. Dead tanks are skipped.
3. **Your turn.** Aim, optionally switch weapons, optionally move, then fire. You get **one shot per turn**.
4. **Resolution.** After a shot, the game waits for every projectile to finish, for every tank to stop falling, and for a short settling pause. Then the next tank takes its turn. Fires from Napalm keep burning in the background and can still hurt tanks after the turn passes.
5. **Wind shifts** by up to ±2.6 points at the start of each new turn, within the world's wind limit.
6. **Victory or defeat.** If every enemy is destroyed you win. If your tank is destroyed you lose. There is a short pause after the last kill so you can watch the explosion.

### 3.1 Damage

- Every explosion has a **blast radius** and a **maximum damage**.
- A tank inside the blast takes the most damage at the center and as little as **35%** of the maximum at the very edge of the blast.
- Each tank's body adds to the blast radius it can be hit by: larger tanks (like bosses) are easier to hit, smaller tanks (like the Dasher) are harder.
- **Direct hits** (a projectile physically touching a tank) trigger the explosion on the spot.
- Your damage is multiplied by your **damage bonus** (Power Charges upgrade and the Howitzer chassis; see sections 5 and 8). Enemy damage is not boosted.
- **Self-damage is real.** Your own blasts hurt you, and so do enemy blasts hurt other enemies. Big weapons fired at close range are dangerous.

### 3.2 Shields, health and healing

- A **shield** is a pool of extra points that absorbs damage before your HP. It does not regenerate. Shields come from the Armory (auto-equipped when a battle starts), from the Bulwark chassis, and (for some enemies) from the level itself.
- **HP** is your main health bar. At zero your tank is destroyed, leaving a smoking wreck and a small secondary explosion that can hurt nearby tanks.
- A **Repair Kit** restores 50 HP (never above your max). It can be used at any time during your own turn without using up the turn.

### 3.3 Falling

If the ground under a tank disappears, the tank falls.

- A fall of up to **24 pixels** is harmless.
- A longer fall costs **0.45 HP per pixel beyond 24** (a 100 px drop costs about 34 HP).
- A **Parachute** cancels fall damage entirely. One is used automatically for each fall longer than 24 px, and you can see it open on the way down.
- Falling from a steep cliff into a pit you just dug is one of the best ways to hurt an enemy without any weapon hitting them.

### 3.4 Moving

Each tank has a **fuel** supply, measured in pixels of travel for the whole battle (it is not refilled each turn).

- Standard fuel is **150 px**. An Armory Fuel Can adds **+150** for your next battle. Some tanks have more or less (see section 5).
- Driving costs 1 fuel per pixel.
- A tank cannot climb a slope steeper than about 4.5 px per step, and it cannot drive while it is falling.
- The Move panel shows a fuel bar. When it is empty the tank stays put.
- Moving does **not** end your turn, so you can reposition and then shoot.

---

## 4. The battlefield

### 4.1 Terrain

- The battlefield is **1,280 × 640 logical pixels**. It scales to fit any screen and keeps its 2:1 shape, with dark bars on any leftover space.
- The terrain is a **height map**: for every column of the map the game stores where the ground starts. Explosions remove ground in a circle. If a blast opens a tunnel *inside* the ground, the dirt above collapses down to fill it, so you cannot make floating roofs or caves.
- Valley floors are capped at a fixed depth so tanks always spawn high enough to be seen above the control panels. Craters can still go much deeper later.
- There is an unbreakable **bedrock floor** at the very bottom.
- **Moonbase** starts pre-cratered. **Magmafall** has a lethal lava floor (see below).

### 4.2 Wind

- Wind pushes projectiles sideways for their whole flight. A shot with a long flight time is pushed further than a short, flat one.
- Each world has its own maximum wind (see section 11). At the start of a battle the wind is random and moderate. Between turns it drifts by up to ±2.6.
- Missiles from the Heat Seeker steer themselves, so wind matters much less to them.

### 4.3 Gravity and range

Gravity is a property of the world. At full power, a 45° shot on standard gravity travels roughly **1,400 px**, which is a little more than the whole width of the map. On the **Moon**, gravity is only 45% of normal, so the same shot goes more than twice as far and flies for much longer. Low-gravity worlds reward gentler shots and punish full-power ones.

### 4.4 The edges

- **Left and right edges:** projectiles that leave the map sideways are gone.
- **Top edge:** the sky is open. A shot can go above the top of the screen and come back down; a small colored arrow at the top shows where an off-screen projectile is.
- **Bottom edge:** bedrock stops all projectiles.

### 4.5 Burying

The **Dirt Bomb** piles up a hill of dirt. If a tank ends up with dirt piled above its cannon, it is **buried**. A buried tank can still fire, but its shell starts inside the dirt and explodes on the spot, which digs it out and hurts it. Buried tanks can also be freed by any explosion nearby. Burying an enemy with a Dirt Bomb makes their next shot hurt *them*. Building a Dirt Bomb wall in front of yourself blocks flat incoming shells.

### 4.6 Lava (Magmafall only)

On Magmafall the very bottom of the map is lava. A tank whose position drops into it is destroyed instantly (it shows **MELTED**). Digging a pit under an enemy until the ground vanishes is an instant kill.

---

## 5. Tanks

Your tank is chosen in the Armory's **Garage** tab. You buy a chassis once with cash and then equip any chassis you own. Your chassis changes your stats for every battle in the Campaign and Survival modes. In Quick Battle all five are available for free.

![Garage](docs/screenshots/05-armory-garage.png)

| Tank | Price | Max HP\* | Fuel | Special |
|---|---|---|---|---|
| **Standard** | Free | 100 | 150 | Balanced all-rounder. |
| **Bulwark** | $3,000 | 150 | 100 | Heavy armor. Starts every battle with a free **60-point Shield** (or your own, if yours is better). The biggest and easiest tank to hit. |
| **Dasher** | $2,200 | 80 | 300 | Fast and fragile. Starts every battle with **2 free Parachutes**. The smallest and hardest tank to hit. |
| **Howitzer** | $3,500 | 90 | 70 | **+25% damage** on everything it fires and a **35% longer barrel** (which shifts where shots start from). Needs good positioning because it barely moves. |
| **Sapper** | $2,500 | 100 | 150 | Starts every battle with **2 free Diggers and 1 free Dirt Bomb**. Unused free ammo does not carry into later battles; ammo you bought does. |

\*Max HP shown is before upgrades. Reinforced Hull (section 8) adds +25 per level to every chassis.

Each chassis also looks different on the battlefield (size, barrel length and a small accent mark), so you can tell them apart at a glance. Your tank is always cyan.

![Howitzer with aim assist](docs/screenshots/11-howitzer-with-aim-assist.png)

### 5.1 Enemy tank variants

From level 3 onward, ordinary enemies come in three flavors, chosen at random:

| Variant | Frequency | Differences |
|---|---|---|
| **Standard** | 50% | Normal size and HP. |
| **Heavy** | 25% | +50 HP, larger and easier to hit. |
| **Scout** | 25% | −20 HP, smaller and harder to hit. |

**Bosses** are their own thing: they are very large (about 55% bigger than a standard tank), carry a 100-point shield, and have huge HP (see section 10.1). Enemy tanks are drawn in magenta, orange, green, purple or red (bosses are orange with a larger body).

---

## 6. Weapons

You always have the **Pop Shell** (unlimited). Every other weapon is bought in the Armory in bundles and consumed when fired. You can hold up to 99 of any weapon. Unused weapons carry over between battles in Campaign and Survival.

Blast radius is measured in battlefield pixels. Damage is the maximum at the center of the blast (see section 3.1).

| Weapon | Blast radius | Damage | Price (bundle) | Notes |
|---|---|---|---|---|
| **Pop Shell** | 26 | 32 | Free, unlimited | The reliable default. |
| **Missile** | 42 | 55 | $300 (×5) | Solid punch, medium blast. |
| **MIRV** | 5 × 30 | 5 × 34 | $1,100 (×3) | Splits into 5 warheads at the top of its arc. |
| **Leapfrog** | 32 | 34 each | $900 (×3) | Bounces three times, exploding on every landing. |
| **Roller** | 46 | 60 | $700 (×3) | Lands, then rolls along the ground. |
| **Napalm** | 24 + fire | 14 + burn | $900 (×3) | Splashes burning fuel across the ground. |
| **Funky Bomb** | 26 + 8 × 36 | 18 + 8 × 42 | $1,500 (×2) | Bursts into eight unpredictable warheads. |
| **Arc Strike** | 14 | 34 + 26 arcs | $1,200 (×3) | Lightning. Chains to the two nearest enemies. |
| **Heat Seeker** | 40 | 52 | $1,000 (×3) | Homes in on the nearest enemy. |
| **Baby Nuke** | 75 | 95 | $1,800 (×2) | Huge blast. |
| **Mega Nuke** | 125 | 140 | $4,500 (×1) | Erases a mountain. |
| **Digger** | shaft | 12 (small) | $400 (×4) | Bores a deep narrow shaft. |
| **Dirt Bomb** | pile of dirt | 0 | $350 (×4) | Piles up dirt to bury or to build a wall. |
| **Teleport** | none | 0 | $800 (×2) | Moves **your** tank to where it lands. |

### 6.1 Weapon details

**Pop Shell.** The basic shot: a fast, small shell with a small crater. It is free, so it is always available as a fallback when other ammo runs out. When a weapon runs out, the game automatically switches you back to it.

**Missile.** A bigger, stronger shell. A cheap bundle that makes up the bulk of most players' ammo.

**MIRV.** Flies like a normal shell until it reaches the top of its arc, then splits into **five warheads** that fan out in a spread and each explode separately. Superb for hitting a wide target or an enemy whose exact position you are unsure of. Each warhead does 34 damage with a 30 px blast, so one tank standing in the middle of the fan can take several hits at once.

**Leapfrog.** Explodes where it lands, then **hops forward and explodes again**, up to **three hops** for four explosions in total (a landing and three hops). Great against targets behind low hills, and it can walk its way into a gully.

**Roller.** Lands on the ground and then **rolls along the surface** in the direction it was traveling at about 2.8 px per frame. It explodes when it comes within about 22 px of any tank (including you, once it has rolled a short distance), when it hits a steep wall, or after rolling about 520 px. Perfect for enemies sitting in pits or behind a rise: aim short and let it roll in.

**Napalm.** A small blast plus **24 burning blobs** that fly out, land and slide slowly downhill, burning for roughly **3 to 5 seconds**. Any tank standing in or near the flames takes burn damage in steady ticks. It is slow but sneaky. The best way to hurt a tank that is hiding in a hole, and flames pool at the bottom of valleys.

**Funky Bomb.** Explodes small, then releases **eight warheads** in random directions, each with a 36 px blast and 42 damage. Chaotic and high-variance. It is strong against a tank in a bowl, and the least safe weapon to fire at close range because the warheads can come back at you.

**Arc Strike.** A bolt of lightning. It makes a small explosion where it lands, a **bolt from the sky** onto the impact point, and then **arcs to up to the two nearest enemies** within 340 px of the impact, dealing 26 damage to each, whether or not they were in the blast. The arcs ignore terrain, so it is the only weapon that can hurt a tank behind a mountain without a lucky shot. Only enemy tanks are hit by the arcs; you are never arc-struck by your own bolt (but you can still be caught in the small blast).

**Heat Seeker.** Launches like a shell, then after a short delay (about a quarter of a second) **steers itself toward the nearest living enemy**, turning at a limited rate, at a steady speed. It is not magic: a seeker aimed badly will circle or run out of fuel, and it can be pulled onto the wrong target if an enemy is closer than the one you wanted. It self-destructs after about 7 seconds of flight. Wind has almost no effect on it once it starts steering.

**Baby Nuke and Mega Nuke.** Big, bright, loud, and the screen flashes. They carve enormous craters and can bring down a whole hillside. The Mega Nuke's 125 px blast is wide enough to catch *you* if you are within about 150 px of the target, so the AI and sensible players both keep their distance.

**Digger.** Does almost no damage. On impact it bores a **narrow shaft about 20 px wide and 80 px deep** straight down. Used on the ground under an enemy it drops them into a pit (with fall damage if they have no parachute). Used on yourself, it is how you escape being buried. On Magmafall it can dig down into lava.

**Dirt Bomb.** Does no damage. It piles up a **mound of dirt about 62 px in radius** where it lands. Use it to bury a tank, block a firing lane, raise the ground in front of you for cover, or fill a pit you fell into.

**Teleport.** Does no damage and **passes through tanks**. When it lands, **your tank teleports to that spot**, with a puff of purple sparks at both ends. If it lands out of bounds, nothing happens (but you still used it). It is the best way to get out of a bad position, to drop onto the enemy's side of a mountain, or to escape from a pit.

### 6.2 What the enemy uses

The AI uses Pop Shell, Missile, MIRV, Leapfrog, Napalm, Arc Strike, Funky Bomb, Baby Nuke and Mega Nuke, depending on level (see section 12). **It never uses Roller, Digger, Dirt Bomb, Heat Seeker or Teleport.**

---

## 7. Defense and items

| Item | Price | Effect |
|---|---|---|
| **Shield** | $600 | Absorbs **60 damage**. Auto-equips at the start of your next battle. |
| **Heavy Shield** | $1,500 | Absorbs **150 damage**. Auto-equips at the start of your next battle, and is chosen over a plain Shield if you own both. |
| **Parachute** (×3) | $200 | Cancels fall damage. One is consumed automatically per fall over 24 px. |
| **Repair Kit** | $450 | Restores **50 HP**. Use it from the weapon menu any time during your turn without ending the turn. Not consumed if you are at full health. |
| **Fuel Can** | $250 | Adds **+150 fuel** for your next battle. One can is used automatically per battle. |

Notes:

- Only **one** shield is equipped per battle. If you buy several, the extras stay in your stock for later battles.
- A shield does not recharge. The pale ring around your tank disappears when it is used up.
- Parachutes and Repair Kits you do not use carry over. Fuel Cans are used (one per battle) when you start a fight.

![Defense tab](docs/screenshots/03-armory-defense.png)

---

## 8. Permanent upgrades

Upgrades are one-time purchases with three levels each. They apply to every battle for the rest of the run, whichever chassis you drive.

| Upgrade | Level 1 | Level 2 | Level 3 | Effect |
|---|---|---|---|---|
| **Reinforced Hull** | $1,200 | $2,600 | $4,500 | **+25 max HP** per level. |
| **Power Charges** | $1,500 | $3,200 | $5,500 | **+10% damage** per level (they add together: three levels is +30%). |

![Upgrades tab](docs/screenshots/04-armory-upgrades.png)

---

## 9. The Armory and the economy

![Armory](docs/screenshots/02-armory-weapons.png)

The Armory opens before every battle in Campaign, Quick Battle and Survival. It has four tabs: **Weapons**, **Defense**, **Upgrades** and **Garage**. Each card shows what it does, what it costs, and how many you already own (or, for upgrades, how many levels). A grey price means you cannot afford it yet.

### 9.1 Where cash comes from

After each battle you are paid for:

| Source | Payout |
|---|---|
| **Damage** | $3 for every point of HP damage you dealt to an enemy. |
| **Kills** | $250 per enemy tank you destroyed. |
| **Victory bonus (Campaign)** | $500 + $80 × the level number. |
| **Victory bonus (Survival)** | $400 + $100 × the wave number. |
| **Victory bonus (Quick Battle)** | $300. |

You get paid for damage and kills **even if you lose**. You only get the victory bonus for winning.

### 9.2 Starting resources

| Mode | Starting cash | Starting stock |
|---|---|---|
| Campaign | $2,000 | 3 Missiles, 1 Parachute, 1 Repair Kit |
| Survival | $2,500 | 3 Missiles, 1 Parachute, 1 Repair Kit |
| Quick Battle | $2,500, $10,000 or $50,000 (your choice) | Whatever you buy; all tanks unlocked |
| Daily Challenge | None | Fixed loadout (see section 10.4) |

### 9.3 What to buy first

- Early on, a handful of **Missiles** and a **Parachute or two** will carry you through the first few levels.
- Your first big purchase is often a **Shield** or **Reinforced Hull**, because survival is what lets you keep earning.
- **MIRV**, **Arc Strike** and **Leapfrog** are the best general-purpose upgrades over Missiles.
- The **Garage** is a long-term investment, not a quick win. Pick a chassis that fits how you like to play.

---

## 10. Game modes

![Quick battle setup](docs/screenshots/16-quick-battle-setup.png)

### 10.1 Campaign

**Thirty levels, three lives, and a boss every fifth level.**

- You start at level 1 with $2,000. After each win you pass through the Armory, then go straight to the next level.
- If you lose a level you **lose a life**, keep everything you earned in that battle, visit the Armory, and **retry the same level**. Lose all three lives and the run is over. Final score and level reached are shown.
- After level 30 the campaign keeps going with new levels at the same difficulty ceiling. You get a "campaign complete" message at level 30.
- **Your progress is saved automatically.** Closing the game and choosing **Continue Campaign** puts you back in the Armory at the level you were on, with your cash, weapons, items, upgrades, tanks and lives intact.

**Number of enemies**

| Levels | Enemies |
|---|---|
| 1–2 | 1 |
| 3–4 | 2 |
| 6–8 | 3 |
| 9 and up (non-boss) | 4 |
| Boss levels (5, 10, 15, 20, 25, 30) | The boss; from level 10 also 1 minion; from level 15 also 2 minions |

**Enemy difficulty** (see section 12): levels 1–9 are Rookie-level, 10–18 Soldier, 19–27 Veteran, and 28 and up Warlord. Every enemy has a 25% chance of being one tier tougher than that, and bosses are always one tier tougher.

**Enemy HP:** `100 + 4 × level` for normal enemies (plus the heavy or scout adjustment).

**World order:** the worlds repeat in a fixed cycle: Dustbowl, Frostbite, Emerald Isles, Magmafall, Moonbase, Neon Wastes, then back to Dustbowl.

#### Bosses

| Level | Boss |
|---|---|
| 5 | THE BULWARK |
| 10 | IRON WIDOW |
| 15 | GENERAL SCORCH |
| 20 | THE KILN |
| 25 | OMEGA TREAD |
| 30 | WARDEN ASH |

Bosses are orange, very large, and carry **260 + 10 × level HP** and a **100-point shield**. They fight with an enlarged arsenal that includes extra Baby Nukes, 2 Mega Nukes and extra MIRVs, and they fight one tier tougher than the level's normal enemies. The boss banner appears when the level starts.

![Boss level](docs/screenshots/10-boss-level.png)

![Level cleared screen](docs/screenshots/13-level-cleared.png)

### 10.2 Quick Battle

A sandbox for trying things out. No lives, no campaign, no saving.

You choose:

- **Enemies:** 1 to 5.
- **Difficulty:** Rookie, Soldier, Veteran or Warlord. This sets enemy accuracy and also how big their arsenal is and how much HP they have (it matches the enemy stats of campaign levels 1, 5, 11 and 20 respectively).
- **World:** any of the six, or random.
- **Starting cash:** $2,500, $10,000 or $50,000, to spend in the Armory before the fight.

**All five tank chassis are unlocked** in Quick Battle, so it is also the best place to try them out. After a battle you can have a **Rematch** straight away, go back to the **Armory** with your leftover cash and winnings, or leave for the main menu.

### 10.3 Survival

**Endless waves. One life. Your health carries over.**

- Start with $2,500 and go through the Armory before wave 1.
- Each wave is a battle on a new world (cycling through the six). Waves get harder **twice as fast as the campaign**: wave *n* uses the enemy strength of campaign level `1 + 2 × (n − 1)`.
- **Bosses appear on waves 3, 8, 13, 18 and so on (every fifth wave).**
- **Your HP does not reset.** After you clear a wave, your tank is repaired by **35 HP** (up to your max), and that is the HP you start the next wave with. Repair Kits, shields, and tanks that help you survive matter much more here than in the campaign.
- Cash is earned and spent just like in other modes. Between waves you can shop at the Armory.
- If your tank is destroyed, **the run is over**. You cannot retry the wave. Your **best wave cleared** is recorded and shown on the main menu.
- Quitting mid-run ends the run (Survival runs are not saved).

![Survival](docs/screenshots/12-survival-wave-4.png)

### 10.4 Daily Challenge

**One fixed battle per calendar day, the same for everyone, with a score to beat.**

- The map, the enemies and the day's twist come from the **date on your device**, so everyone who plays on the same date sees the same battle.
- You can **try as many times as you want**. The game remembers your **best score for today** and your number of attempts.
- Your gear is fixed, so it is a test of skill, not of how much you have saved up.

**The fixed loadout**

| | |
|---|---|
| Tank | Standard, with Reinforced Hull level 1 (125 HP) and Power Charges level 1 (+10% damage) |
| Shield | One 60-point Shield |
| Items | 2 Parachutes, 1 Repair Kit |
| Weapons | 6 Missiles, 2 MIRVs, 2 Leapfrogs, 2 Napalm, 1 Baby Nuke, 2 Arc Strikes, 2 Heat Seekers, 1 Digger |

**The enemies:** up to three tanks at the strength of campaign levels 7 to 11 on a randomly chosen world.

**Today's twist** is one of these six modifiers, picked by the date:

| Twist | Effect |
|---|---|
| **Gale Force** | Wind strength is doubled. |
| **Low Gravity** | Gravity is halved, so shots fly twice as far. |
| **Glass Cannons** | Every tank (including you) has half HP. |
| **Big Boom** | Every blast is 40% bigger. |
| **Ironclad** | Every tank (including you) has double HP. |
| **Dead Calm** | No wind at all. |

**Scoring**

```
score = (victory ? 1000 + 5 × your remaining HP + 60 × max(0, 20 − your turns) : 0)
        + 200 × kills
        + 2 × damage dealt
```

A clean, quick win with your HP intact scores highest. You still score for kills and damage if you lose.

On the results screen, **Copy Result** puts a one-line summary on your clipboard (date, win or loss, score, turns and today's twist) so you can share it.

![Daily result](docs/screenshots/14-daily-result.png)

---

## 11. The six worlds

Each world has its own look, gravity and wind strength. The maximum wind speed is 11 × the wind factor.

| World | Gravity | Wind factor | Max wind | Special |
|---|---|---|---|---|
| **Dustbowl** | 1.0 | 1.0 | 11 | Warm desert sunset. The default. |
| **Frostbite** | 1.0 | 1.3 | 14 | Snowy peaks, stronger and gustier wind. |
| **Emerald Isles** | 1.0 | 1.5 | 16 | Green hills with the strongest wind of any world. |
| **Magmafall** | 1.05 | 0.8 | 9 | Rough terrain, and **a lava floor that kills instantly.** |
| **Moonbase** | 0.45 | 0.15 | 2 | **Low gravity**, almost no wind, pre-cratered ground, starry sky. |
| **Neon Wastes** | 1.0 | 1.1 | 12 | Cyan-edged ridges under a magenta sky. |

| | |
|---|---|
| ![Dustbowl](docs/screenshots/world-1-dustbowl.png) | ![Frostbite](docs/screenshots/world-2-frostbite.png) |
| ![Emerald Isles](docs/screenshots/world-3-emerald-isles.png) | ![Magmafall](docs/screenshots/world-4-magmafall.png) |
| ![Moonbase](docs/screenshots/world-5-moonbase.png) | ![Neon Wastes](docs/screenshots/world-6-neon-wastes.png) |

---

## 12. The enemy AI

Enemies take their turns automatically: a short pause, an occasional reposition, the cannon swings to the aim, and they fire.

### 12.1 How it aims

Every shot, an enemy **simulates thousands of possible shots** using the same physics as the real game (wind, gravity and terrain included) and picks the angle and power that get closest to its target. It then adds a **human-sized error** based on its difficulty tier. So a hard enemy knows how to hit you, but still has to land the shot.

| Tier | Typical angle error | Typical power error |
|---|---|---|
| Rookie | about ±9° | about ±7% |
| Soldier | about ±5° | about ±4% |
| Veteran | about ±2° | about ±2% |
| Warlord | about ±0.8° | about ±0.8% |

**It learns.** Each miss shrinks the error: every missed shot makes the next one about 22% tighter (down to a floor of 30% of the original error), and the error resets to full size after a successful hit. Enemies that have been shooting at you for a few turns are far more dangerous than they are on their first shot. If you want to survive, **move.**

### 12.2 What it targets

On each turn, an enemy has a bit under a two-in-three chance to go after **you**; otherwise it picks the nearest other tank. Enemies will damage each other with stray blasts. Their shots can also hurt them.

### 12.3 What it uses

An enemy's arsenal depends on the level (Survival waves use their own level number, and Quick Battle uses level 1, 5, 11 or 20):

| Level at least | Arsenal gained |
|---|---|
| Any | Pop Shell and Missiles (3 + level ÷ 2) |
| 3 | MIRV (1 + level ÷ 6) |
| 5 | 2 Leapfrogs |
| 6 | 2 Napalm; 30% of enemies start with a 60-point Shield |
| 7 | 2 Arc Strikes |
| 8 | Funky Bomb (1 + level ÷ 12) |
| 10 | Baby Nuke (1 + level ÷ 10) |
| Boss | +3 Baby Nukes, 2 Mega Nukes, +3 MIRV, 100-point Shield |

It uses sensible caution: it only fires a Mega Nuke at a target more than about 200 px away, a Baby Nuke at more than 150 px, and a Funky Bomb at more than 130 px, so it will not casually blow itself up.

### 12.4 Movement

From level 2, an enemy has about a 30% chance each turn to **drive a short distance** (30 to 110 px) before aiming, if it has fuel. This keeps them from being easy sitting ducks.

---

## 13. Saving, records and settings

### 13.1 What is saved

All data is stored in your browser's local storage on your device. Nothing is sent anywhere.

| Data | When it saves |
|---|---|
| **Campaign progress** (level, lives, cash, weapons, items, upgrades, tanks, score) | After every Armory purchase, every cleared level, and every lost life. |
| **Best campaign level and score** | At the end of a level or run. |
| **Best Survival wave** | After every Survival battle. |
| **Daily best score and attempts** (for today's date) | After each Daily Challenge attempt. |
| **Sound and aim assist settings** | When you change them. |

**Not saved:** Survival runs, Daily attempts in progress, Quick Battles, and the middle of any battle. If you close the game mid-battle in Campaign, you resume from the Armory of that level (and the battle restarts).

### 13.2 Settings

| Setting | Where | What it does |
|---|---|---|
| **Sound** | Main menu, pause menu | Turns the synthesized sound effects on or off. |
| **Aim assist** | Main menu, pause menu | Shows or hides the dotted aim preview. |

Sound effects are generated live by the game (no audio files), so browsers need one tap or click on the page before they will allow any sound.

### 13.3 Pausing

The pause button (or **Esc**) freezes the game. The game also **pauses itself** if you switch to another app or tab. The pause menu lets you resume, toggle settings, or quit to the main menu. Quitting a Campaign run saves it first.

![Pause menu](docs/screenshots/15-pause.png)

---

## 14. Strategy guide

**Reading the wind.** Wind matters most on long, high shots. A flat, fast shot barely moves. On windy worlds (Emerald Isles, Frostbite) prefer lower-arcing shots. On the Moon, the opposite is true: gravity is low, wind is almost zero, and shots go very far, so use much less power than you are used to.

**Use the aim preview, not your memory.** The dotted preview is the real physics. If the dots are drifting visibly sideways, the wind is strong and your shot will drift even more further along.

**Dig, don't just shoot.** The terrain is a weapon. A hole under an enemy is a fall (and fall damage without a parachute). A Digger on an enemy's pad is often better than a Missile. A pit that goes deep enough on Magmafall is an instant kill.

**Stay unpredictable.** The AI gets more accurate with every miss, so don't stay in one spot. Move after you fire if you have fuel, and use the **Teleport** to get out of a spot you expect to be targeted.

**Get out of bad spots.** If you are buried, fire a Digger at your own feet or take a small shot. If you are stuck at the bottom of a pit, a Teleport or a Dirt Bomb under you can lift you out.

**Use the right tool.**

| Situation | Try |
|---|---|
| Enemy in a pit or behind a ridge | Roller, Napalm, or Arc Strike |
| Enemy on a narrow peak | Digger underneath, or Leapfrog |
| Enemy far away on a windy world | Heat Seeker |
| Several enemies close together | MIRV, Funky Bomb, or Arc Strike (chains to two) |
| Enemy behind a mountain | Arc Strike |
| Boss with a huge shield and HP | Baby Nuke or Mega Nuke, from a safe distance |
| You are about to be nuked | Move, or Teleport |
| You are low on health | Repair Kit before your shot (it doesn't use your turn) |

**Spend wisely in the campaign.** A good rule is to keep a small reserve of cash for the Armory after a lost life: you keep the damage money, and a Shield can turn a retry into a win. Upgrades are permanent, so buy them before one-shot items when you can.

**Survival is about HP.** Because your health carries over, never spend a Repair Kit while you are above half health. Prefer a Bulwark chassis, shields, and Heavy Shields. A boss every five waves means you need to save enough big weapons to handle them.

**Daily Challenge tips.** Check the twist first. **Low Gravity** and **Dead Calm** reward big ambitious shots; **Gale Force** punishes them. **Glass Cannons** means the first hit often decides the battle: don't take unnecessary risks. **Ironclad** is a war of attrition: bring your damage. Your score rewards speed, so try to win in under 20 turns.

---

## 15. Technical notes and known limitations

### 15.1 How it is built

- **One self-contained HTML file** (`index.html`): all game code, styling and graphics are inside it. There are no images, fonts, audio files, libraries or network requests.
- **Rendering:** HTML5 canvas, drawn at up to 2× the device pixel ratio, with a 1280 × 640 logical coordinate space that scales to fit.
- **Simulation:** a fixed 60 Hz time step with three physics sub-steps per frame, so behavior is the same on slow and fast devices.
- **Terrain:** a 1,280-column height map (see section 4.1).
- **Sound:** short effects synthesized live with the Web Audio API (no sound files).
- **AI:** brute-force shot search over the real physics, followed by an error model (section 12).
- **Daily Challenge:** a seeded random number generator (derived from the local date) is used to build the map, enemies and modifier, then the normal random generator is restored for gameplay.
- **Storage:** the browser's local storage.

### 15.2 Known limitations

- **Single-player only.** There is no multiplayer and no online leaderboard. Daily scores are personal; the Copy Result button is the way to compare notes with friends.
- **Landscape only.** Portrait is not supported.
- **Height-map terrain.** Overhangs and floating rock are not possible: blasts that open a tunnel inside the ground make the dirt above collapse. This is what keeps the game fast on phones.
- **Daily Challenge fairness.** The map, enemies and twist are the same for everyone, but enemy aim error uses normal randomness, so two attempts at the same day's battle can still play out differently. The date is read from your device's clock, so your "day" can differ from someone in another time zone.
- **Mid-run saves.** Survival runs, Daily attempts and Quick Battles are not saved in progress. Closing the game ends that attempt.
- **Browser storage.** Progress lives in your browser's local storage. Clearing site data, using private browsing, or switching browsers or devices means starting fresh. Some browsers in private mode may not store progress at all.
- **Sound.** Browsers require a tap before sound can play. On some phones, sound may be muted by the device's silent switch.
- **Tested environment.** The game has been tested with automated runs in a desktop browser at phone-sized landscape resolution: every weapon, every tank, every mode, boss levels, the Daily Challenge's repeatability, and the Survival flow. It has **not** been verified on physical phones or tablets of different makes, so expect small layout or performance differences on unusual devices.
- **Heat Seeker, Teleport, Roller, Digger and Dirt Bomb are not used by enemies.**

---

## 16. Quick-reference tables

### 16.1 Everything you can buy

| Category | Item | Price | You get | Effect |
|---|---|---|---|---|
| Weapon | Missile | $300 | ×5 | 42 blast, 55 dmg |
| Weapon | MIRV | $1,100 | ×3 | 5 warheads, 30 blast, 34 dmg each |
| Weapon | Leapfrog | $900 | ×3 | 32 blast, 34 dmg, bounces 3× |
| Weapon | Roller | $700 | ×3 | 46 blast, 60 dmg, rolls |
| Weapon | Napalm | $900 | ×3 | 24 blast, 14 dmg, 24 flames |
| Weapon | Funky Bomb | $1,500 | ×2 | 26/18 plus 8 × 36/42 |
| Weapon | Arc Strike | $1,200 | ×3 | 34 dmg, chains 26 to two foes |
| Weapon | Heat Seeker | $1,000 | ×3 | 40 blast, 52 dmg, homing |
| Weapon | Baby Nuke | $1,800 | ×2 | 75 blast, 95 dmg |
| Weapon | Mega Nuke | $4,500 | ×1 | 125 blast, 140 dmg |
| Weapon | Digger | $400 | ×4 | Deep narrow shaft |
| Weapon | Dirt Bomb | $350 | ×4 | 62 px mound of dirt |
| Weapon | Teleport | $800 | ×2 | Moves your tank |
| Defense | Shield | $600 | ×1 | Absorbs 60 |
| Defense | Heavy Shield | $1,500 | ×1 | Absorbs 150 |
| Defense | Parachute | $200 | ×3 | Cancels a fall |
| Defense | Repair Kit | $450 | ×1 | +50 HP |
| Defense | Fuel Can | $250 | ×1 | +150 fuel |
| Upgrade | Reinforced Hull | $1,200 / $2,600 / $4,500 | 3 levels | +25 max HP each |
| Upgrade | Power Charges | $1,500 / $3,200 / $5,500 | 3 levels | +10% damage each |
| Tank | Bulwark | $3,000 | Permanent | 150 HP, 100 fuel, free shield |
| Tank | Dasher | $2,200 | Permanent | 80 HP, 300 fuel, 2 free chutes |
| Tank | Howitzer | $3,500 | Permanent | 90 HP, 70 fuel, +25% damage |
| Tank | Sapper | $2,500 | Permanent | Free 2 Diggers and 1 Dirt Bomb |

### 16.2 Numbers worth remembering

| Fact | Value |
|---|---|
| Map size | 1,280 × 640 |
| Safe fall | up to 24 px |
| Fall damage | 0.45 HP per pixel beyond 24 |
| Minimum blast damage (edge of blast) | 35% of maximum |
| Standard fuel | 150 px |
| Max wind | 11 × world's wind factor |
| Wind change per turn | up to ±2.6 |
| Heat Seeker life | about 7 seconds |
| Roller range | about 520 px |
| Lightning chain range | 340 px, two targets |
| Enemy HP (normal) | 100 + 4 × level |
| Boss HP | 260 + 10 × level |
| Campaign lives | 3 |
| Survival heal between waves | +35 HP |
| Weapon stack limit | 99 |

---

*SCORCHFALL v2.0.0. See `CHANGELOG.md` for what changed in each release.*
