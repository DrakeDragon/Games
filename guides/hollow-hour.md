# HOLLOW HOUR

**A dark, funny, top-down zombie-apocalypse shooter for your phone's browser.**
*Hollowbrook, 3:00 AM. The dead are punctual. Are you?*

Hollow Hour is a single-file HTML5 game: no installs, no accounts, no ads, no internet needed once it's loaded. It plays on a phone with twin thumb-sticks, or on a computer with keyboard and mouse. It borrows the big ideas that make Call of Duty so replayable - Zombies-style wave survival, Gunsmith-style weapon building, killstreaks, and operators - and runs them through a deadpan, small-town-gone-wrong sense of humor.

You are a survivor in Hollowbrook, a perfectly ordinary American town that has gone very, very wrong. A dispatcher who is clearly underpaid narrates your night. Twenty city stages, forty bosses, ten guns, six operators, and an endless mode stand between you and sunrise.


https://drakedragon.github.io/HollowHour/



---

## Contents

1. [At a Glance](#at-a-glance)
2. [How to Play](#how-to-play)
3. [Controls](#controls)
4. [The Core Loop](#the-core-loop)
5. [Stages and Missions](#stages-and-missions)
6. [The Twenty Stages](#the-twenty-stages)
7. [The City Itself](#the-city-itself)
8. [Weapons](#weapons)
9. [In-Run Shopping](#in-run-shopping)
10. [Killstreaks](#killstreaks)
11. [Operators](#operators)
12. [The Armory (Permanent Upgrades)](#the-armory-permanent-upgrades)
13. [The Undead](#the-undead)
14. [Bosses and the Boss Gallery](#bosses-and-the-boss-gallery)
15. [Difficulty and Scaling](#difficulty-and-scaling)
16. [Progression and Saving](#progression-and-saving)
17. [Tips and Strategy](#tips-and-strategy)
18. [Technical Notes](#technical-notes)
19. [Known Limitations](#known-limitations)

---

## At a Glance

| | |
|---|---|
| **Genre** | Top-down survival shooter with wave defense, missions and loadout building |
| **Tone** | Dark, deadpan, and funny |
| **Platform** | Any modern browser; built mobile-first, fully playable with keyboard and mouse |
| **Stages** | 20 procedurally generated city stages, each a unique, large map |
| **Mission types** | Survive, Defend the Beacon, Rescue, Scavenge, Escort |
| **Waves** | 10 per stage (stages 1-10), 12 per stage (11-19), 15 on the final stage, plus endless mode |
| **Weapons** | 10 guns, each with 3-tier attachments and 3 overclock levels |
| **Killstreaks** | 6, in three tiers, earned by chaining kills |
| **Operators** | 6, each with a passive perk and an active ability |
| **Zombie types** | 10, including bosses |
| **Bosses** | 40 (two per stage), each with a unique look; plus a Boss Gallery |
| **Perks** | 8 in-run perks and 12 permanent training upgrades |
| **Save** | Automatic, stored locally on your device |

---

## How to Play

Pick a stage and fight through numbered waves of the undead. Between waves you get a short breather to spend points, reload, and plan. Kill zombies to earn **points**, which you spend during the run on guns, perks, ammo, weapon overclocks and sector doors. When the run ends, your points convert into **scrap**, a permanent currency you spend in the Armory on upgrades that carry into every future run.

Each stage has a **mission**. Some stages are won by surviving a set number of waves. Others are won by finishing an objective such as rescuing survivors, grabbing supplies, or escorting people to safety. Whatever the mission, the waves keep coming, and they keep getting harder.

If your health hits zero you "join the neighborhood" and the run ends. Your scrap is kept either way.

---

## Controls

### Phone / Tablet (touch)

| Action | Control |
|---|---|
| Move | Left thumb: drag on the left side of the screen |
| Aim and fire | Right thumb: drag on the right side of the screen. Your gun auto-fires in the direction you aim |
| Reload | **RELOAD** button |
| Swap weapon | **SWAP** button |
| Operator ability | Round ability button (shows the operator's ability name and cooldown) |
| Killstreak | **STREAK** button |
| Buy / interact | A context button appears when you stand near a station and shows exactly what it will cost |
| Pause | **II** button, top right |

### Computer (keyboard and mouse)

| Action | Key |
|---|---|
| Move | **W A S D** |
| Aim | Mouse |
| Fire | Hold left mouse button |
| Reload | **R** |
| Swap weapon | **Q** |
| Buy / interact | **E** |
| Operator ability | **Space** |
| Killstreak | **F** |
| Pause | **Esc** or **P** |
| Select weapon slot | **1 / 2 / 3** |

The camera follows you and scales with your screen so the action stays readable on small phones and large monitors alike. Your character is ringed in a glowing color (set by your operator) so you can always find yourself in a crowd.

---

## The Core Loop

1. **Pick a stage** and an operator.
2. **Fight a wave.** Kill zombies for points. Chain kills for killstreaks.
3. **Breather between waves.** Spend points: buy a wall gun, open a crate, drink a perk, overclock your weapon, or open a sector door to reach more of the map.
4. **Hit the boss waves.** Every fifth wave is a boss wave. Every tenth wave (and the last wave of a stage) is a big boss with extra health.
5. **Finish the mission** to clear the stage and unlock the next one.
6. **Cash out.** Points become scrap. Spend scrap in the Armory on permanent upgrades, new guns, and new operators.
7. **Go deeper.** Clear a stage, then press on, or keep fighting in endless mode to push your best wave.

---

## Stages and Missions

There are five mission types, spread across the twenty stages.

### Survive
Last through every wave of the stage. Stages 1, 2, 10 and 20 are survival stages. The cleanest test of your build.

### Defend the Beacon
A signal beacon sits in the map. Roughly half of the zombies target it instead of you. It has its own health bar, takes damage from every hit, and is partially repaired each time you clear a wave. **If the beacon falls, the run is over.** An on-screen arrow points you to it and a second flow-field pathing system steers its attackers around buildings. Defend stages: 5, 7, 13, 16 and 19. Win by surviving all waves.

### Rescue
Survivors are hiding around the map. Find them and walk up to them to rescue them. Rescue the required number to win. Rescue stages: 4, 8, 14 and 18, with 4 to 6 survivors needed depending on the stage.

### Scavenge
Supply crates are scattered across the city. Walk up to crates to loot them. Collect the required number to win. Scavenge stages: 3, 9, 11 and 17, with 6 to 7 crates needed.

### Escort
A survivor follows you through the zombie-filled streets and must be delivered to the **safehouse** (the starting sector). Survivors have their own health, follow you using the pathing system, and are hurt by zombies, explosions and boss slams. **If any survivor dies, the run is over.** On the Airport stage you escort **two** survivors at once. Escort stages: 6, 12 and 15.

---

## The Twenty Stages

Every stage is generated from a fixed seed, so a given stage is always the same city, but no two stages look alike. Maps differ in street layout, building density, parks, parking lots, and props. Door prices below are for the cheapest door and the most expensive door (see [The City Itself](#the-city-itself)).

| # | Stage | Waves | Mission | Bosses (mini / final) | Door prices |
|---|---|---|---|---|---|
| 1 | Maple Lane | 10 | Survive all waves | Gary from the HOA / Karen, Queen of the Cul-de-Sac | 700 / 1400 |
| 2 | Downtown Hollowbrook | 10 | Survive all waves | The Mime (Silent But Deadly) / Stockbroker Chad | 750 / 1500 |
| 3 | Dale's Warehouse District | 10 | Scavenge 6 supply crates | Forklift Frank / Big Box Barry | 800 / 1600 |
| 4 | St. Mercy Hospital | 10 | Rescue 4 survivors | Dr. Feelbad / The Night Nurse | 900 / 1800 |
| 5 | Hollowbrook High | 10 | Defend the beacon through all waves | Principal Pain / The Mascot (Go Wraiths!) | 950 / 1900 |
| 6 | Port Authority Docks | 10 | Escort 1 survivor to the safehouse | Captain Soggy / The Harbormaster | 1000 / 2000 |
| 7 | Fort Plenty Checkpoint | 10 | Defend the beacon through all waves | Sergeant Chomp / General Gnash | 1050 / 2100 |
| 8 | Graveyard Shift | 10 | Rescue 5 survivors | The Gravedigger / Reverend Rot | 1100 / 2200 |
| 9 | Interchange Pileup | 10 | Scavenge 6 supply crates | Road Rage Rick / The Tow Truck Titan | 1200 / 2400 |
| 10 | City Hall: The Hollow Hour | 10 | Survive all waves | Mayor Dale Hollow / Mayor Dale Hollow (Unfiltered) | 1250 / 2500 |
| 11 | Strip Mall Madness | 12 | Scavenge 6 supply crates | Clearance Clarence / The Greeter (Always Smiling) | 1300 / 2600 |
| 12 | Hollowbrook Galleria | 12 | Escort 1 survivor to the safehouse | Mall Santa (Off Duty) / The Food Court Overlord | 1350 / 2700 |
| 13 | Trailer Park Paradise | 12 | Defend the beacon through all waves | Big Earl / Doublewide Darlene | 1400 / 2800 |
| 14 | Stadium District | 12 | Rescue 5 survivors | Tailgate Terry / Coach Carnage | 1500 / 3000 |
| 15 | Airport Terminal | 12 | Escort 2 survivors to the safehouse | TSA Agent Gruff / Captain Delay | 1550 / 3100 |
| 16 | Chem Works | 12 | Defend the beacon through all waves | Dr. Fumes / The Vat Thing | 1600 / 3200 |
| 17 | Cellblock 13 | 12 | Scavenge 7 supply crates | Warden Wretch / Inmate 13 | 1650 / 3300 |
| 18 | Frostbite Quarter | 12 | Rescue 6 survivors | Chilly Chuck / The Snowplow Menace | 1700 / 3400 |
| 19 | Carnival of the Dead | 12 | Defend the beacon through all waves | Giggles the Clown / The Ringmaster | 1800 / 3600 |
| 20 | Ground Zero: The Hollow Core | 15 | Survive all waves | The Hollow Heir / THE HOLLOW ONE | 1850 / 3700 |

**Stage flavor lines** (shown in the stage picker):

- **1. Maple Lane** - Quiet suburb. Was quiet.
- **2. Downtown Hollowbrook** - Skyscrapers and sidewalk vendors. Both undead.
- **3. Dale's Warehouse District** - Everything must go. Including you.
- **4. St. Mercy Hospital** - Visiting hours are over. Forever.
- **5. Hollowbrook High** - Detention has never been this literal.
- **6. Port Authority Docks** - Shipping container. Shipping zombies.
- **7. Fort Plenty Checkpoint** - Military precision. Zombie persistence.
- **8. Graveyard Shift** - Cemetery and a funeral home. Business is booming.
- **9. Interchange Pileup** - Rush hour. Permanent. Cars everywhere.
- **10. City Hall: The Hollow Hour** - The mayor wants a word. Several, actually.
- **11. Strip Mall Madness** - Ample parking. Zero survivors.
- **12. Hollowbrook Galleria** - Come for the sales. Stay forever.
- **13. Trailer Park Paradise** - Doublewides. Double the trouble.
- **14. Stadium District** - Sold out. Permanently.
- **15. Airport Terminal** - Your flight has been eaten.
- **16. Chem Works** - Green is not a safe color here.
- **17. Cellblock 13** - Maximum security. Minimum survivors.
- **18. Frostbite Quarter** - Cold snap. Colder zombies.
- **19. Carnival of the Dead** - Everyone gets a prize. The prize is teeth.
- **20. Ground Zero: The Hollow Core** - Where it all began. Where it all ends.

You begin with only Stage 1 open. Clearing a stage opens the next.

---

## The City Itself

Hollow Hour's maps are big. Each stage is a procedurally generated city with a street grid, blocks of buildings, parks, parking lots, and street-level props: trees, crates, barriers, gravestones and abandoned cars (cars are left off the streets reserved for fences).

- **Buildings** are split into varied shapes with alleys between them. Alleys are about 80 pixels wide, which is why every boss is built to fit through one.
- **Zombies path intelligently.** They use a flow field (a breadth-first search from you outward) rather than walking straight into walls, so they flow around buildings, down alleys and through gaps.
- **Sectors and doors.** Each stage is divided into sectors by fences. You start in one sector. Doors on the fence lines can be bought with points. Opening a door permanently reveals new territory, new stations, and new places for zombies to spawn. Every stage has four doors. Two are cheaper (the first ring) and two cost double (the second ring). Prices scale with the stage number.
- **Everything is reachable.** The generator checks that every shop station and mission objective can be reached once the doors are open, and quietly discards any placement that would be walled in.
- **Your safehouse sector always has the essentials:** a mystery crate, the overclock bench, and at least two wall guns, so you can always gear up at the start.
- **A minimap** in the corner shows the layout, stations, doors, survivors and objectives.

---

## Weapons

Ten guns, from a trusty pistol to a rocket launcher named Oopsie. Stats below are base values before attachments, overclocks, perks and training.

| Gun | Type | Damage | Fire rate | Mag / Reserve | Reload | Armory unlock (scrap) |
|---|---|---|---|---|---|---|
| Ol' Reliable | Pistol | 22 | 4.5/s | 12 / 72 | 1.1s | 0 |
| Hand Cannon | Revolver | 85 | 2/s | 6 / 36 | 1.9s | 300 |
| Buzzsaw | SMG | 15 | 14/s | 32 / 192 | 1.5s | 600 |
| Steady Susan | Assault Rifle | 26 | 9/s | 30 / 180 | 1.9s | 1200 |
| Doorknocker | Shotgun | 14 | 1.4/s | 6 / 36 | 2.3s | 800 |
| Parking Enforcement | Auto Shotgun | 11 | 3.2/s | 8 / 48 | 2.6s | 1800 |
| Big Greg | LMG | 25 | 11/s | 100 / 300 | 3.8s | 2800 |
| Tidy Shot | Marksman Rifle | 95 | 2.2/s | 10 / 60 | 2s | 2200 |
| Last Word | Sniper | 330 | .9/s | 5 / 30 | 2.8s | 3500 |
| Oopsie | Rocket Launcher | 170 | .8/s | 3 / 12 | 3s | 4500 |

**Notes**

- Shotguns fire several pellets per shot (Doorknocker 8, Parking Enforcement 7). Their listed damage is per pellet.
- Higher-tier guns **pierce** through multiple zombies. The Last Word sniper punches through up to seven in a line.
- Oopsie fires rockets that explode in a radius, damaging everything nearby, and can hurt your escorted survivors, so mind your aim.
- You carry **two weapons** at a time and can swap between them. The **Bottomless Bag Brew** perk adds a third.
- Before a run you choose your **starting gun** in the Armory from any gun you have unlocked.

### Gunsmith: Attachments (Armory)

Every gun has four attachment slots, and every slot has three tiers. Upgrades are permanent and cost scrap; later tiers cost more, and more powerful guns cost more to tune.

| Attachment | Effect per tier |
|---|---|
| **Barrel** | +12% damage |
| **Magazine** | +25% magazine and reserve ammo |
| **Grip** | -20% spread, -5% reload time |
| **Bolt** | +8% fire rate |

### Overclock Bench (in-run)

The bench in each stage's safehouse lets you **overclock** the weapon you are holding, up to three times. Each overclock refills the gun and renames it, because naturally:

| Level | Name prefix | Cost (points) |
|---|---|---|
| 1 | **Hot** | 2,500 |
| 2 | **Nuclear** | 5,000 |
| 3 | **Cursed** | 8,000 |

So Ol' Reliable becomes *Hot Ol' Reliable*, then *Nuclear Ol' Reliable*, then *Cursed Ol' Reliable*. Overclocks last for the run.

---

## In-Run Shopping

Everything here is bought with **points** earned during the current run. Stand near a station and an on-screen button shows what it is and what it costs.

### Wall Guns
Six wall guns are placed around every stage, always the same set of guns but at different locations:

| Gun | Price |
|---|---|
| Hand Cannon | 400 |
| Buzzsaw | 700 |
| Doorknocker | 900 |
| Steady Susan | 1,200 |
| Parking Enforcement | 1,500 |
| Tidy Shot | 1,500 |

Standing at a wall gun you already own refills its ammo for **half price**.

### Mystery Crate (950)
A gamble. The crate spins through gun types and then hands you a random gun you are not already holding, from the Hand Cannon up to the Oopsie. It is the only way to find the Big Greg, Last Word and Oopsie in the middle of a run.

### Perks (8 per stage)
Eight perk machines stand in every stage. Each perk is bought once per run.

| Perk | Cost | Effect |
|---|---|---|
| Tough Love Tonic | 2,500 | +50 max health |
| Quick Draw Cola | 3,000 | Reload 40% faster |
| Zoomies Zest | 2,000 | +20% move speed |
| Hot Lead Hooch | 3,000 | +30% damage |
| Bottomless Bag Brew | 4,000 | Carry a third weapon |
| Cha-Ching Cider | 2,500 | +25% points |
| Second Wind Sauce | 5,000 | Revive once |
| Trigger Happy Tea | 3,000 | +20% fire rate |

### Sector Doors
See [The City Itself](#the-city-itself). Base price is `700 + 60 x (stage - 1)`, rounded to the nearest 50, doubled for the outer doors.

### Power-Ups
Zombies sometimes drop power-ups. Grab them quickly, they do not last:

| Power-Up | Effect |
|---|---|
| **MAX AMMO** | Refills the ammo of your guns |
| **INSTA-KILL** | One-hit kills for a short time |
| **KABOOM** | Detonates and wipes out the zombies around the map |
| **DOUBLE POINTS** | Points are doubled for a short time |

The drop rate can be increased permanently with the Lucky Charm training upgrade.

---

## Killstreaks

String kills together without a long pause and you earn killstreaks, a staple of Call of Duty. Every **6 chained kills** (within a rolling four-second window between kills) rewards a killstreak. Hit 12 or 24 in a chain and the reward gets better. You can hold up to **three** at once and deploy them with the STREAK button or **F**.

| Tier | Earned at | Killstreaks |
|---|---|---|
| **Tier 1** | Every 6th chained kill | **Sentry Gun** - a turret that guards the spot where you place it. **Attack Drone** - a drone that follows and shoots for you. |
| **Tier 2** | Every 12th chained kill | **Airstrike** - bombs rain on a target area. **Napalm** - a fire pool thrown ahead of you that burns for several seconds. **Adrenaline** - about eight seconds of invulnerability and a damage boost for you. |
| **Tier 3** | Every 24th chained kill | **Chopper Gunner** - a helicopter circles overhead and shreds the horde. |

Air-delivered streaks fly over walls, so buildings don't block them. The **Streak Master** training upgrade increases killstreak power by 8% per level.

---

## Operators

Pick an operator in the Armory. Each has a **passive bonus** that is always on and an **active ability** on a cooldown, used with the round ability button or **Space**. Cart Pusher Carl is free; the rest cost scrap.

| Operator | Cost | Passive | Ability | Cooldown |
|---|---|---|---|---|
| **Cart Pusher Carl** | Free | +10% move speed | **Cart Crash** - hurl a runaway cart through everything in front of you | 18s |
| **Sergeant Stan** | 800 | +15% faster reload | **Frag Out** - lob a grenade, shout something motivational | 16s |
| **Nurse Hollis** | 1,500 | +25% health regen | **Stim Shot** - heal most of your health and shrug off hits for a moment | 30s |
| **Nova** | 2,500 | +10% points | **EMP Pulse** - stun every zombie nearby for 3.5 seconds ("turns out they are electronic") | 24s |
| **Big Ro** | 3,500 | +40 health, slightly slower | **Ground Slam** - pound the ground, damaging and stunning everything around you | 20s |
| **Ghost** | 5,000 | +15% damage | **Shadow Step** - dash forward and become untouchable for 2 seconds | 15s |

Each operator also has their own signature color, applied to the glow around your character. The **Tactician** training upgrade shortens every operator's ability cooldown.

---

## The Armory (Permanent Upgrades)

Scrap is the permanent currency. You earn it automatically at the end of every run, whether you win or lose, from the points you scored plus bonuses for objectives, wave clears and stage clears, scaled up the deeper the stage. The Armory has four tabs.

### Guns
Unlock any of the ten guns, equip one as your **starting gun**, and tune it with Barrel, Magazine, Grip and Bolt attachments (three tiers each). See [Weapons](#weapons).

### Operators
Unlock and select any of the six operators. See [Operators](#operators).

### Training
Twelve permanent stat upgrades that apply to every run:

| Upgrade | Effect per level | Max levels |
|---|---|---|
| Thick Skull | +10 max health | 8 |
| Cardio Queen | +3% move speed | 6 |
| Scavenger | +10% scrap earned | 10 |
| Haggler | +150 starting points | 8 |
| Sharpshooter | +4% damage | 10 |
| Steady Hands | -4% reload time | 8 |
| Cha-Ching | +4% points | 10 |
| Second Helpings | +10% ammo reserve | 8 |
| Patch Job | +10% health regen | 6 |
| Lucky Charm | +10% power-up drops | 5 |
| Streak Master | +8% killstreak power | 6 |
| Tactician | -4% ability cooldown | 8 |

---

## The Undead

Ten kinds of enemies. Their health grows as the game goes on (see [Difficulty and Scaling](#difficulty-and-scaling)).

| Type | Role | Details |
|---|---|---|
| **Walker** | The standard | Slow, steady, everywhere. Each wears a randomly chosen outfit color, and some have dark hair, so a crowd looks like a crowd of individuals. |
| **Runner** | Fast and fragile | Low health, high speed. Gets in your face before you can reload. |
| **Bloater** | Tanky and gross | Bigger body and about twice a walker's health. |
| **Spitter** | Ranged | Spits at you from range instead of biting. Has no melee attack, and is never sent after the beacon. |
| **Bruiser** | Heavy | Large, slow, and hits hard. Shows a health bar. |
| **Screamer** | Support | Screams to enrage nearby zombies, boosting their speed by 45%. Kill it first. |
| **Lunger** | Ambusher | Closes the gap with a sudden dash before attacking. |
| **Toxic** | Hazard | Leaves a lingering pool of toxic goo where it dies. Don't stand in it. |
| **Juggernaut** | Armored | Absorbs half of all bullet damage. Explosives, your cart, and your killstreaks get around the armor. |
| **Boss** | Set piece | See below. |

Zombies are more dangerous in numbers: wave size grows steadily with difficulty, to a cap of 90 on the field, and zombie damage creeps up the deeper you go.

---

## Bosses and the Boss Gallery

Every stage has **two bosses**: a **mini-boss** on wave 5 and a **final boss**. Bosses appear on every fifth wave, and the big bosses (every tenth wave and the last wave of a stage) have extra health. That is 40 bosses in all, every one of them with its **own name, color, body shape and accessories**. No two bosses share a look.

A few of the cast:

- **Gary from the HOA** - square-jawed, carries a clipboard, wears a visor.
- **Karen, Queen of the Cul-de-Sac** - towering hair, a tiny crown, and a phone.
- **The Mime (Silent But Deadly)** - striped, diamond-shaped, wears a beret.
- **Forklift Frank** - a hardhat and a set of forks held out in front.
- **The Mascot (Go Wraiths!)** - a big purple blob with googly eyes and spikes.
- **Captain Soggy** - drapes seaweed tentacles that wriggle as he walks.
- **Road Rage Rick** - burning, with a steering wheel.
- **The Tow Truck Titan** - treads and a flashing red-and-blue beacon.
- **Mayor Dale Hollow** - top hat and sash. His second form, **(Unfiltered)**, is cracked, glowing and larger.
- **The Greeter (Always Smiling)** - a smiley-face vest and a very large smile.
- **Mall Santa (Off Duty)** - a Santa hat and beard, and clearly off duty.
- **Dr. Fumes** - gas mask and drifting bubbles of toxic green.
- **Chilly Chuck** - a snowman with a carrot nose.
- **Giggles the Clown** - rainbow wig, red nose.
- **The Hollow Heir** and **THE HOLLOW ONE** - the final pair, the last with many eyes, a spinning halo and writhing tendrils.

### Boss attacks
Bosses are not just bags of health. They alternate between two special attacks, and the final boss of the game uses both.

- **Slam** - the boss winds up (you see a red telegraph ring appear on the ground), then slams down, hitting everything within a wide radius. Get out of the ring.
- **Ring Burst** - the boss fires a ring of bullets in every direction. Find the gaps or run.
- **Both** - the final boss, THE HOLLOW ONE, mixes slams and ring bursts.

A boss that is hit by an EMP or ground slam is stunned and stops attacking.

### Boss Gallery
Open **BOSSES** from the main menu to see every boss in a gallery of 40 cards, each with a portrait, its stage, whether it is the mini-boss or the final boss, and its name. A boss stays a mystery silhouette marked **???** until you actually meet it in a run, then it is revealed permanently. The gallery counts how many of the 40 you have met.

---

## Difficulty and Scaling

Difficulty is a single running number: `(stage - 1) x 5 + wave`. Everything scales from it.

- **Wave size** grows with difficulty and is capped at 90 zombies per wave.
- **Zombie health** rises steadily; bosses get a bigger multiplier, and big bosses a bigger one still.
- **Zombie damage** creeps up with difficulty, capping out deep into the game.
- **Rewards scale too.** Deeper stages pay more scrap, so progress compounds.

For reference, the Stage 1 mini-boss has roughly 4,900 health, the Stage 2 mini-boss roughly 7,700, and the final boss of the game roughly 68,000. Bring a build.

The early stages are forgiving enough for a first-timer, and the late stages assume you have been investing scrap into guns, attachments, an operator, and training.

---

## Progression and Saving

- **Automatic saving** to your browser's local storage. There is nothing to export and no account.
- **Stage unlocks:** clear a stage to open the next.
- **Scrap** is kept forever, win or lose.
- **Best wave** per stage is recorded, including endless mode.
- **Boss Gallery reveals** are saved.
- Old saves keep working as the game is updated.
- **Endless mode:** after clearing a stage you can choose **KEEP FIGHTING (ENDLESS)** and the waves never stop.
- Clearing your browser's site data will erase your save.

---

## Tips and Strategy

- **Move constantly.** Zombies are slow in a straight line, but a crowd closes in fast. Circle, don't stand.
- **Buy a door early.** More of the map means more stations and more room to kite.
- **Fight at corners and alleys.** Pathing funnels zombies toward you; corridors line them up for piercing guns.
- **Kill Screamers first.** Their rage buff turns a trickle into a flood.
- **Don't shoot Juggernauts with weak guns.** Half your damage is wasted; use explosives, a streak, or the Cart Crash.
- **Chain kills.** Killstreaks only count if you keep killing. Grab a Chopper Gunner on the toughest waves.
- **Respect the red ring.** Boss slams are telegraphed; move out when it appears.
- **On Defend stages,** stay near the beacon and clear its attackers first. It heals between waves.
- **On Escort stages,** keep the survivor behind you, away from explosives, and don't outrun them.
- **Spend scrap evenly.** A few levels of Thick Skull, Haggler and Sharpshooter help every run.
- **Try every operator.** Nova's EMP is a lifesaver against crowds; Ghost's Shadow Step wins boss fights.

---

## Technical Notes

- **One file.** The entire game, code, art, and audio, is a single `index.html` of about 2,000 lines. No external libraries, images, or fonts.
- **Rendered on an HTML5 canvas** with procedural drawing; every zombie, boss, building and prop is drawn in code.
- **Procedural city generator** per stage, seeded so each stage is identical every time you play it.
- **Flow-field pathfinding** for zombies, survivors, and the beacon attackers.
- **Synthesized sound effects** with a sound on/off toggle in the menu and pause screen.
- **Performance:** tested at a steady 60 frames per second on the largest stage in a headless browser. Real-device performance depends on the phone.
- **Works offline** once the page has loaded.
- **Browser support:** any current Chrome, Safari, Firefox or Edge. Best experienced in landscape on a phone.

---

## Known Limitations

Honest notes from the development team of one:

- **Late-game balance is not hand-tuned.** Difficulty was checked with an automated bot and in-game math, not by long human playthroughs of all twenty stages. The final stages may feel too hard or too easy. Feedback is welcome.
- **Boss health is high by design** but has not been tuned against real players.
- **Every boss shares the same hitbox size,** even though larger bosses look bigger, so that they can fit through alleys.
- **Tested in a desktop headless browser and at phone-sized windows,** not on a wide range of real phones.
- **The save lives in your browser,** so it is tied to one device and browser and goes away if you clear site data.

---

*Hollow Hour: Hollowbrook, 3:00 AM. Dispatch says take your time. They will wait. They're very good at it.*
