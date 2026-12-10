const GAMES = [
  {
    "id": "blur-speed-reading-academy",
    "title": "BLUR — Speed Reading Academy",
    "category": "Learning",
    "description": "Train reading speed and comprehension with eight course stages, 64 original passages, four skill drills and 48 badges.",
    "image": "assets/blur-speed-reading-academy.webp",
    "link": "https://drakedragon.github.io/Blur/",
    "guide": "guides/blur-speed-reading-academy.md",
    "isNew": true,
    "isLatest": false,
    "order": 1
  },
  {
    "id": "buggy-wrangler-lot-rush",
    "title": "Buggy Wrangler: Lot Rush",
    "category": "Simulation",
    "description": "Collect shopping carts, dodge chaotic traffic, rescue mobility scooters and rise from Rookie Pusher to Buggy Baron.",
    "image": "assets/buggy-wrangler-lot-rush.webp",
    "link": "https://drakedragon.github.io/BuggyWrangler/",
    "guide": "guides/buggy-wrangler-lot-rush.md",
    "isNew": true,
    "isLatest": false,
    "order": 2
  },
  {
    "id": "everhatch",
    "title": "EverHatch: Raise Your Legend",
    "category": "Cozy",
    "description": "Hatch and raise one of five mythical species, build a bond, explore 20 regions, collect treasures and ride the skies.",
    "image": "assets/everhatch.webp",
    "link": "https://drakedragon.github.io/EverHatch/",
    "guide": "guides/everhatch.md",
    "isNew": true,
    "isLatest": false,
    "order": 3
  },
  {
    "id": "habla",
    "title": "¡Habla! — Learn Spanish From Zero to Translator",
    "category": "Learning",
    "description": "Learn practical Spanish across 44 worlds and 1,245 lessons with pronunciation practice, quizzes and spaced repetition. Optional adult vocabulary is disabled by default.",
    "image": "assets/habla.webp",
    "link": "https://drakedragon.github.io/Habla/",
    "guide": "guides/habla.md",
    "isNew": true,
    "isLatest": false,
    "order": 4
  },
  {
    "id": "heroically-idle",
    "title": "Heroically Idle",
    "category": "Strategy & Idle",
    "description": "Follow a tiny hero through 13 ridiculous realms, automatic battles, equipment, moral choices and 39,000 campaign stages.",
    "image": "assets/heroically-idle.webp",
    "link": "https://drakedragon.github.io/HeroicallyIdle/",
    "guide": "guides/heroically-idle.md",
    "isNew": true,
    "isLatest": false,
    "order": 5
  },
  {
    "id": "hydro-tower",
    "title": "Hydro Tower",
    "category": "Strategy & Idle",
    "description": "Build a 30-stage water-powered tower, watch flowing water spin machinery, discover springs and earn upgrades.",
    "image": "assets/hydro-tower.webp",
    "link": "https://drakedragon.github.io/HydroTower/",
    "guide": "guides/hydro-tower.md",
    "isNew": true,
    "isLatest": false,
    "order": 6
  },
  {
    "id": "inside-out-island",
    "title": "Inside Out Island",
    "category": "Arcade",
    "description": "Flip between two sides of a world, dodge hazards and uncover an emotional story across 15 islands and 480 stages.",
    "image": "assets/inside-out-island.webp",
    "link": "https://drakedragon.github.io/InsideOutIsland/",
    "guide": "guides/inside-out-island.md",
    "isNew": true,
    "isLatest": false,
    "order": 7
  },
  {
    "id": "iron-meridian",
    "title": "IRON MERIDIAN — Train Defense",
    "category": "Strategy & Idle",
    "description": "Build a rolling fortress, upgrade your armed convoy and reclaim 80 railway routes across ten hostile territories.",
    "image": "assets/iron-meridian.webp",
    "link": "https://drakedragon.github.io/IronMeridian/",
    "guide": "guides/iron-meridian.md",
    "isNew": true,
    "isLatest": false,
    "order": 8
  },
  {
    "id": "marble-tower",
    "title": "Marble Tower",
    "category": "Strategy & Idle",
    "description": "Watch colorful marbles roll through 70 stages of mechanical contraptions and discover 192 collectible marble types.",
    "image": "assets/marble-tower.webp",
    "link": "https://drakedragon.github.io/MarbleTower/",
    "guide": "guides/marble-tower.md",
    "isNew": true,
    "isLatest": false,
    "order": 9
  },
  {
    "id": "once-upon-a-gotcha",
    "title": "Once Upon a Gotcha",
    "category": "Puzzle",
    "description": "Guide a tin soldier through 500 deceptive platforming levels in 25 fairytale chapters. Trust nothing and retry instantly.",
    "image": "assets/once-upon-a-gotcha.webp",
    "link": "https://drakedragon.github.io/OnceUponAGotcha/",
    "guide": "guides/once-upon-a-gotcha.md",
    "isNew": true,
    "isLatest": false,
    "order": 10
  },
  {
    "id": "peaceful-academy",
    "title": "Peaceful Academy",
    "category": "Learning",
    "description": "Build everyday skills and confidence through bite-sized interactive lessons, exercises and gentle personal progression.",
    "image": "assets/peaceful-academy.webp",
    "link": "https://drakedragon.github.io/Peaceful/",
    "guide": "guides/peaceful-academy.md",
    "isNew": true,
    "isLatest": false,
    "order": 11
  },
  {
    "id": "pocket-dimension-pinball",
    "title": "Pocket Dimension Pinball",
    "category": "Arcade",
    "description": "Play four pinball tables, travel through twelve dimensions with changing physics and discover 66 possible fusions.",
    "image": "assets/pocket-dimension-pinball.webp",
    "link": "https://drakedragon.github.io/PocketDimensionPinball/",
    "guide": "guides/pocket-dimension-pinball.md",
    "isNew": true,
    "isLatest": false,
    "order": 12
  },
  {
    "id": "promptcraft",
    "title": "PROMPTCRAFT",
    "category": "Learning",
    "description": "Learn AI fundamentals and practical prompt engineering with Blink, an animated robot guide, interactive exercises and boss challenges.",
    "image": "assets/promptcraft.webp",
    "link": "https://drakedragon.github.io/PromptCraft/",
    "guide": "guides/promptcraft.md",
    "isNew": true,
    "isLatest": false,
    "order": 13
  },
  {
    "id": "reefhaven-falls",
    "title": "Reefhaven Falls",
    "category": "Cozy",
    "description": "Grow living aquariums, collect aquatic animals, decorate your reefs and explore waterways aboard a submarine.",
    "image": "assets/reefhaven-falls.webp",
    "link": "https://drakedragon.github.io/ReefHaven/",
    "guide": "guides/reefhaven-falls.md",
    "isNew": true,
    "isLatest": false,
    "order": 14
  },
  {
    "id": "stillpoint",
    "title": "STILLPOINT",
    "category": "Cozy",
    "description": "Explore twelve peaceful sensory activities, breathing exercises and creative play in a luminous virtual garden.",
    "image": "assets/stillpoint.webp",
    "link": "https://drakedragon.github.io/StillPoint/",
    "guide": "guides/stillpoint.md",
    "isNew": true,
    "isLatest": false,
    "order": 15
  },
  {
    "id": "the-customer-is-always-something",
    "title": "The Customer Is Always Something",
    "category": "Learning",
    "description": "Practice empathy, communication and professional boundaries through 91 simulated customer encounters and 56 lessons.",
    "image": "assets/the-customer-is-always-something.webp",
    "link": "https://drakedragon.github.io/CustomerIsAlways/",
    "guide": "guides/the-customer-is-always-something.md",
    "isNew": true,
    "isLatest": false,
    "order": 16
  },
  {
    "id": "holiday-arcade",
    "title": "Holiday Arcade",
    "category": "Arcade",
    "description": "Four one-thumb Christmas games: drop presents into chimneys, ride an elf train, swing ornaments, and smash a gingerbread city.",
    "image": "assets/holiday-arcade.webp",
    "link": "https://DrakeDragon.github.io/HolidayArcade/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 17
  },
  {
    "id": "tales-untold",
    "title": "Tales Untold",
    "category": "Arcade",
    "description": "Glide through 30 painted fairytale realms. Outrun a wolf, ride ribbon rails, tackle bosses, collect coins and dress your hero.",
    "image": "assets/tales-untold.webp",
    "link": "https://DrakeDragon.github.io/TalesUntold/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 18
  },
  {
    "id": "fablestone",
    "title": "FABLESTONE: Realms of Enchantment",
    "category": "Puzzle",
    "description": "A spectacular match-3 adventure featuring 25 enchanted realms, 1,000 levels, and a unique boss, companion, and puzzle pieces in every realm.",
    "image": "assets/fablestone.webp",
    "link": "https://DrakeDragon.github.io/FableStone/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 19
  },
  {
    "id": "tangled-tales",
    "title": "Tangled Tales",
    "category": "Puzzle",
    "description": "A picture made of colored arrows. Tap each clear arrow to send it away, untangle the image, and explore 1,000 levels.",
    "image": "assets/tangled-tales.webp",
    "link": "https://DrakeDragon.github.io/TangledTales/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 20
  },
  {
    "id": "arcanum",
    "title": "Arcanum: Tarot, Numbers & Stars",
    "category": "Cozy",
    "description": "Explore tarot, astrology, numerology, runes, the I Ching, crystals, chakras and more with narrated readings.",
    "image": "assets/arcanum.webp",
    "link": "https://DrakeDragon.github.io/Arcanum/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 21
  },
  {
    "id": "once-upon-a-hatch",
    "title": "Once Upon a Hatch",
    "category": "Puzzle",
    "description": "Reveal secret fairytale pixel pictures by coloring numbered cells. Finish the art, discover a story line, and hang it on your shelf.",
    "image": "assets/once-upon-a-hatch.webp",
    "link": "https://DrakeDragon.github.io/OnceUponAHatch/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 22
  },
  {
    "id": "briar-and-bone",
    "title": "Briar & Bone",
    "category": "Adventure",
    "description": "A grim fairytale action adventure. Wield a quill and book shield, flip between truths with a mirror, and unravel a narrator’s lies.",
    "image": "assets/briar-and-bone.webp",
    "link": "https://DrakeDragon.github.io/BriarAndBone/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 23
  },
  {
    "id": "grimm-prix",
    "title": "Grimm Prix",
    "category": "Arcade",
    "description": "Race 15 storybook characters through 16 wild tracks. Throw poison apples and rubber chickens while a smug Cheshire Cat narrates.",
    "image": "assets/grimm-prix.webp",
    "link": "https://DrakeDragon.github.io/GrimmPrix/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 24
  },
  {
    "id": "frostline",
    "title": "FROSTLINE",
    "category": "Arcade",
    "description": "Send it. Stack it. Uber it. Pull off huge tricks in Big Air, Half-Pipe and Downhill, with riders, boards, medals and achievements.",
    "image": "assets/frostline.webp",
    "link": "https://DrakeDragon.github.io/Frostline/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 25
  },
  {
    "id": "storybook-brawl",
    "title": "Storybook Brawl",
    "category": "Strategy & Idle",
    "description": "Collect 169 heroes, assemble a squad of four, and battle through 750 stages across 25 realms to restore Mother Goose’s Book.",
    "image": "assets/storybook-brawl.webp",
    "link": "https://DrakeDragon.github.io/StorybookBrawl/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 26
  },
  {
    "id": "grimmpop",
    "title": "GRIMMPOP — Tales That Bite Back",
    "category": "Arcade",
    "description": "Trap fairytale fiends in bubbles and pop them for treasure in 1,000 tales, an endless tower, curse runs and daily challenges.",
    "image": "assets/grimmpop.webp",
    "link": "https://DrakeDragon.github.io/GrimmPop/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 27
  },
  {
    "id": "once-upon-a-defense",
    "title": "Once Upon a Defense",
    "category": "Strategy & Idle",
    "description": "Defend the storybook paths with upgradeable heroes against goblins, witches, trolls and giant bosses. Survive up to 100 waves and beyond.",
    "image": "assets/once-upon-a-defense.webp",
    "link": "https://DrakeDragon.github.io/OnceUponADefense/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 28
  },
  {
    "id": "grimm-descent",
    "title": "Grimm Descent",
    "category": "Strategy & Idle",
    "description": "A darkly funny idle auto-battler with 150 heroes, 10 enormous campaigns, thousands of stages and the power to rewrite the tale.",
    "image": "assets/grimm-descent.webp",
    "link": "https://DrakeDragon.github.io/GrimDescent/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 29
  },
  {
    "id": "hop-ever-after",
    "title": "Hop Ever After",
    "category": "Arcade",
    "description": "One tap, a hundred worlds. Hop across 800 trails, face 200 bosses, meet 12 heroes and unravel a 100-chapter fairytale.",
    "image": "assets/hop-ever-after.webp",
    "link": "https://DrakeDragon.github.io/HopEverAfter/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 30
  },
  {
    "id": "down-the-rabbit-hole",
    "title": "Down the Rabbit Hole",
    "category": "Arcade",
    "description": "Flip gravity through an impossible rabbit hole, dodge enchanted hazards, collect curios and unlock companions, upgrades and secrets.",
    "image": "assets/down-the-rabbit-hole.webp",
    "link": "https://DrakeDragon.github.io/DownTheRabbitHole/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 31
  },
  {
    "id": "happily-ever-after-inc",
    "title": "Happily Ever After, Inc.",
    "category": "Strategy & Idle",
    "description": "Build an outrageous empire of fairytale businesses in this funny mobile idle tycoon, with the Cheshire Cat narrating your rise.",
    "image": "assets/happily-ever-after-inc.webp",
    "link": "https://DrakeDragon.github.io/HappilyEverAfterInc/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 32
  },
  {
    "id": "down-we-fall",
    "title": "DOWN WE FALL",
    "category": "Adventure",
    "description": "A twisted Wonderland action platformer. Plunge through 12 broken realms, conquer 72 stages and 36 bosses, and recover Alice’s stolen Hours.",
    "image": "assets/down-we-fall.webp",
    "link": "https://DrakeDragon.github.io/DownWeFall/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 33
  },
  {
    "id": "spellbook-syntax",
    "title": "Spellbook Syntax",
    "category": "Learning",
    "description": "Learn real Python by casting spells. Explore 532 lessons, defeat coding bosses and build an exportable portfolio with real Python execution.",
    "image": "assets/spellbook-syntax.webp",
    "link": "https://DrakeDragon.github.io/SpellbookSyntax/",
    "guide": null,
    "isNew": false,
    "isLatest": false,
    "order": 34
  },
  {
    "id": "tiny-tribes",
    "title": "Tiny Tribes",
    "category": "Strategy & Idle",
    "description": "Guide a tiny tribe through 68 expeditions with Lemmings-style skill assignments, village growth, family generations and endless Wilds.",
    "image": "assets/tiny-tribes.webp",
    "link": "https://drakedragon.github.io/TinyTribes/",
    "guide": "guides/tiny-tribes.md",
    "isNew": true,
    "isLatest": false,
    "order": 35
  },
  {
    "id": "cube-crumble",
    "title": "Cube Crumble",
    "category": "Arcade",
    "description": "Launch swarms of balls to shatter numbered cubes, battle bosses every 20 levels and cross 50 realms in this one-thumb ricochet puzzler.",
    "image": "assets/cube-crumble.webp",
    "link": "https://drakedragon.github.io/CubeCrumble/",
    "guide": "guides/cube-crumble.md",
    "isNew": true,
    "isLatest": false,
    "order": 36
  },
  {
    "id": "stratavia",
    "title": "Stratavia",
    "category": "Puzzle",
    "description": "Turn falling blocks into living civilizations as every cleared line becomes roads, homes, temples, resources and wonders across 48 evolving worlds.",
    "image": "assets/stratavia.webp",
    "link": "https://drakedragon.github.io/Stratavia/",
    "guide": "guides/stratavia.md",
    "isNew": true,
    "isLatest": false,
    "order": 37
  },
  {
    "id": "ink-ward",
    "title": "INK WARD",
    "category": "Adventure",
    "description": "Survive a haunting hand-drawn asylum in a deadly silhouette platformer with 108 levels, diary pages, checkpoints and two endings.",
    "image": "assets/ink-ward.webp",
    "link": "https://drakedragon.github.io/InkWard/",
    "guide": "guides/ink-ward.md",
    "isNew": true,
    "isLatest": false,
    "order": 38
  },
  {
    "id": "hollow-hour",
    "title": "Hollow Hour",
    "category": "Arcade",
    "description": "Survive a small-town zombie apocalypse with 20 city stages, 40 bosses, 10 guns, six operators and endless wave survival.",
    "image": "assets/hollow-hour.webp",
    "link": "https://drakedragon.github.io/HollowHour/",
    "guide": "guides/hollow-hour.md",
    "isNew": true,
    "isLatest": true,
    "order": 39
  },
  {
    "id": "echoes-of-the-void",
    "title": "Echoes of the Void",
    "category": "Strategy & Idle",
    "description": "Fight through the wreckage of dead worlds in an idle LitRPG with 67 classes, automatic combat, evolution and rebirth.",
    "image": "assets/echoes-of-the-void.webp",
    "link": "https://drakedragon.github.io/EchoesOfTheVoid/",
    "guide": "guides/echoes-of-the-void.md",
    "isNew": true,
    "isLatest": true,
    "order": 40
  },
  {
    "id": "umbral-eras",
    "title": "Umbral Eras",
    "category": "Strategy & Idle",
    "description": "Lead five heroes through 20 historical ages and 1,000 levels in a silhouette idle RPG with gear, automatic battles and time-rewinding prestige.",
    "image": "assets/umbral-eras.webp",
    "link": "https://drakedragon.github.io/UmbralEras/",
    "guide": "guides/umbral-eras.md",
    "isNew": true,
    "isLatest": true,
    "order": 41
  },
  {
    "id": "peel-and-place",
    "title": "Peel & Place: The Giant Sticker Book",
    "category": "Puzzle",
    "description": "Match numbered stickers to their outlines across eight worlds, 64 sticker books, 1,800 designs and giant 1,000-sticker pages.",
    "image": "assets/peel-and-place.webp",
    "link": "https://drakedragon.github.io/PeelAndPlace/",
    "guide": "guides/peel-and-place.md",
    "isNew": true,
    "isLatest": true,
    "order": 42
  },
  {
    "id": "underneath",
    "title": "Underneath",
    "category": "Arcade",
    "description": "Control a hungry hole creature, swallow the world, battle 60 bosses and use your loot to build a 30-building underground city.",
    "image": "assets/underneath.webp",
    "link": "https://drakedragon.github.io/Underneath/",
    "guide": "guides/underneath.md",
    "isNew": true,
    "isLatest": true,
    "order": 43
  },
  {
    "id": "jingles-reindeer-rescue",
    "title": "Jingle’s Reindeer Rescue",
    "category": "Adventure",
    "description": "Help Jingle the elf rescue 24 reindeer across 24 festive worlds. Unlock new powers, revisit secrets and save Christmas.",
    "image": "assets/jingles-reindeer-rescue.webp",
    "link": "https://drakedragon.github.io/Jingles/",
    "guide": "guides/jingles-reindeer-rescue.md",
    "isNew": true,
    "isLatest": true,
    "order": 44
  },
  {
    "id": "scorchfall",
    "title": "Scorchfall",
    "category": "Strategy & Idle",
    "description": "Command a tank on destructible terrain, aim against the wind and upgrade weapons, armor and tanks in a landscape artillery game.",
    "image": "assets/scorchfall.webp",
    "link": "https://drakedragon.github.io/ScorchFall/",
    "guide": "guides/scorchfall.md",
    "isNew": true,
    "isLatest": true,
    "order": 45
  }
];


(() => {
  const grid = document.getElementById('grid');
  const search = document.getElementById('search');
  const sort = document.getElementById('sort');
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');
  const filtersWrap = document.getElementById('filters');
  const summaryPill = document.getElementById('summaryPill');
  const carousel = document.getElementById('carousel');
  const carouselDots = document.getElementById('carouselDots');
  const prevSlide = document.getElementById('prevSlide');
  const nextSlide = document.getElementById('nextSlide');
  const shuffleNowBtn = document.getElementById('shuffleNow');
  const reshuffleBtn = document.getElementById('reshuffle');

  const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const motionToggle = document.getElementById('motionToggle');
  const themeToggle = document.getElementById('themeToggle');
  let theme = 'christmas', motion = !motionMedia.matches;
  try { theme = localStorage.getItem('storybook-theme-v1') === 'classic' ? 'classic' : 'christmas'; const stored = localStorage.getItem('storybook-motion-v1'); if(stored !== null) motion = stored === 'on'; } catch {}
  if(motionMedia.matches) motion = false;
  function applyPreferences(){ root.dataset.theme = theme; root.dataset.motion = motion ? 'on' : 'off'; motionToggle.textContent = motion ? '❄ Effects on' : '❄ Effects off'; motionToggle.setAttribute('aria-pressed',String(motion)); themeToggle.textContent = theme === 'christmas' ? 'Classic look' : 'Christmas look'; themeToggle.setAttribute('aria-pressed',String(theme === 'christmas')); }
  applyPreferences();
  const favoriteKey = 'storybook-favorites-v4';
  let favorites = new Set();
  try { favorites = new Set(JSON.parse(localStorage.getItem(favoriteKey) || '[]')); } catch {}

  const state = {
    filter: 'All',
    query: '',
    sort: 'random',
    randomRanks: makeRankMap(shuffle([...GAMES.map(g => g.id)])),
    carouselGames: sampleGames(8),
    slideIndex: 0,
    interval: null,
  };

  const holidayIds = new Set(['holiday-arcade','jingles-reindeer-rescue','frostline']);
  const categories = ['All', 'Christmas & Winter', 'Latest', 'New', 'Favorites', ...Array.from(new Set(GAMES.map(g => g.category)))];
  renderFilters();
  renderCarousel();
  startCarousel();
  refresh();
  motionToggle.addEventListener('click',()=>{ motion = !motion; try{localStorage.setItem('storybook-motion-v1',motion?'on':'off')}catch{} applyPreferences();startCarousel(); });
  themeToggle.addEventListener('click',()=>{ theme = theme === 'christmas' ? 'classic' : 'christmas'; try{localStorage.setItem('storybook-theme-v1',theme)}catch{} applyPreferences(); });
  motionMedia.addEventListener('change',e=>{if(e.matches){motion=false;applyPreferences();pauseCarousel();}});
  document.addEventListener('visibilitychange',()=>document.hidden?pauseCarousel():startCarousel());
  carousel.addEventListener('focusin',pauseCarousel);
  carousel.addEventListener('focusout',()=>setTimeout(startCarousel,0));
  document.getElementById('christmasFilter').addEventListener('click',()=>{state.filter='Christmas & Winter';state.query='';search.value='';renderFilters();refresh();});
  document.getElementById('latestFilter').addEventListener('click',()=>{state.filter='Latest';state.query='';search.value='';renderFilters();refresh();});

  search.addEventListener('input', () => { state.query = search.value.trim().toLowerCase(); refresh(); });
  sort.addEventListener('change', () => { state.sort = sort.value; refresh(); });
  prevSlide.addEventListener('click', () => { goToSlide(state.slideIndex - 1, true); });
  nextSlide.addEventListener('click', () => { goToSlide(state.slideIndex + 1, true); });
  carousel.addEventListener('mouseenter', pauseCarousel);
  carousel.addEventListener('mouseleave', startCarousel);
  shuffleNowBtn.addEventListener('click', remapArcade);
  reshuffleBtn.addEventListener('click', remapArcade);

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('.favorite');
    if (!button) return;
    const id = button.dataset.id;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    try { localStorage.setItem(favoriteKey, JSON.stringify([...favorites])); } catch {}
    refresh();
  });

  function remapArcade() {
    state.randomRanks = makeRankMap(shuffle([...GAMES.map(g => g.id)]));
    state.carouselGames = sampleGames(8);
    state.slideIndex = 0;
    renderCarousel();
    if (state.sort === 'random') refresh();
  }

  function renderFilters() {
    filtersWrap.innerHTML = '';
    for (const filter of categories) {
      const btn = document.createElement('button');
      btn.className = 'filter-chip' + (filter === state.filter ? ' active' : '');
      btn.type = 'button';
      btn.textContent = filter;
      btn.dataset.filter = filter;
      btn.setAttribute('aria-pressed', String(filter === state.filter));
      btn.addEventListener('click', () => {
        state.filter = filter;
        renderFilters();
        refresh();
      });
      filtersWrap.appendChild(btn);
    }
  }

  function getFilteredGames() {
    const q = state.query;
    let list = GAMES.filter(game => {
      const haystack = `${game.title} ${game.category} ${game.description}`.toLowerCase();
      const matchesQuery = !q || haystack.includes(q);
      const isFav = favorites.has(game.id);
      const matchesFilter = state.filter === 'All'
        || (state.filter === 'Christmas & Winter' && holidayIds.has(game.id))
        || (state.filter === 'Latest' && game.isLatest)
        || (state.filter === 'New' && game.isNew)
        || (state.filter === 'Favorites' && isFav)
        || game.category === state.filter;
      return matchesQuery && matchesFilter;
    });

    list.sort((a, b) => {
      switch (state.sort) {
        case 'latest':
          return Number(b.isLatest) - Number(a.isLatest)
            || Number(b.isNew) - Number(a.isNew)
            || a.title.localeCompare(b.title);
        case 'new':
          return Number(b.isNew) - Number(a.isNew)
            || Number(b.isLatest) - Number(a.isLatest)
            || a.title.localeCompare(b.title);
        case 'az':
          return a.title.localeCompare(b.title);
        case 'classic':
          return Number(a.isNew) - Number(b.isNew)
            || a.order - b.order;
        case 'random':
        default:
          return (state.randomRanks[a.id] ?? 0) - (state.randomRanks[b.id] ?? 0);
      }
    });
    return list;
  }

  document.addEventListener('error',event=>{const img=event.target;if(img instanceof HTMLImageElement && !img.dataset.failed){img.dataset.failed='true';img.classList.add('art-unavailable');}},true);

  function refresh() {
    const games = getFilteredGames();
    grid.innerHTML = '';
    for (const game of games) grid.appendChild(createCard(game));
    count.textContent = `Showing ${games.length} of ${GAMES.length} games`;
    summaryPill.textContent = `${GAMES.length} games · ${GAMES.filter(g => g.isLatest).length} latest drops · rotating spotlight`;
    empty.hidden = games.length !== 0;
  }

  function createCard(game) {
    const card = document.createElement('article');
    card.className = 'game-card';
    const isFav = favorites.has(game.id);
    const badges = [];
    if (game.isLatest) badges.push('<span class="badge latest">Latest drop</span>');
    else if (game.isNew) badges.push('<span class="badge new">New arrival</span>');
    badges.push(`<span class="badge category">${escapeHtml(game.category)}</span>`);
    card.innerHTML = `
      <div class="card-art">
        <img src="${escapeAttr(game.image)}" alt="${escapeAttr(game.title)} promotional illustration" loading="lazy" decoding="async">
        <div class="card-badges">${badges.join('')}</div>
      </div>
      <div class="card-body">
        <div class="card-category">${escapeHtml(game.category)}</div>
        <h3 class="card-title">${escapeHtml(game.title)}</h3>
        <p class="card-desc">${escapeHtml(game.description)}</p>
        <div class="card-actions">
          <a class="play" href="${escapeAttr(game.link)}" target="_blank" rel="noopener noreferrer">Play free <span aria-hidden="true">↗</span></a>
          <button class="favorite" type="button" aria-label="Save ${escapeAttr(game.title)} to favorites" aria-pressed="${String(isFav)}" data-id="${escapeAttr(game.id)}">${isFav ? '♥' : '♡'}</button>
        </div>
        ${game.guide ? `<a class="guide-link" href="${escapeAttr(game.guide)}" target="_blank" rel="noopener">Full game guide ↗</a>` : ''}
      </div>
    `;
    return card;
  }

  function renderCarousel() {
    carousel.innerHTML = '';
    carouselDots.innerHTML = '';

    state.carouselGames.forEach((game, index) => {
      const slide = document.createElement('article');
      slide.className = 'slide' + (index === state.slideIndex ? ' active' : '');
      const badges = [];
      if (game.isLatest) badges.push('<span class="badge latest">Latest drop</span>');
      else if (game.isNew) badges.push('<span class="badge new">New arrival</span>');
      badges.push(`<span class="badge category">${escapeHtml(game.category)}</span>`);
      slide.innerHTML = `
        <div class="slide-image"><img src="${escapeAttr(game.image)}" alt="${escapeAttr(game.title)} spotlight artwork"></div>
        <div class="slide-copy">
          <div class="slide-topline">${badges.join('')}</div>
          <h2>${escapeHtml(game.title)}</h2>
          <p>${escapeHtml(game.description)}</p>
          <div class="slide-actions">
            <a class="btn btn-primary" href="${escapeAttr(game.link)}" target="_blank" rel="noopener noreferrer">Play free ↗</a>
            ${game.guide ? `<a class="btn btn-secondary" href="${escapeAttr(game.guide)}" target="_blank" rel="noopener">Read guide ↗</a>` : ''}
          </div>
        </div>`;
      carousel.appendChild(slide);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', String(index === state.slideIndex));
      dot.setAttribute('aria-label', `Go to featured game ${index + 1}`);
      dot.addEventListener('click', () => goToSlide(index, true));
      carouselDots.appendChild(dot);
    });
    updateSlideUI();
  }

  function goToSlide(index, manual = false) {
    const total = state.carouselGames.length;
    if (!total) return;
    state.slideIndex = (index + total) % total;
    updateSlideUI();
    if (manual) {
      pauseCarousel();
      startCarousel();
    }
  }

  function updateSlideUI() {
    [...carousel.children].forEach((slide, idx) => slide.classList.toggle('active', idx === state.slideIndex));
    [...carouselDots.children].forEach((dot, idx) => dot.setAttribute('aria-selected', String(idx === state.slideIndex)));
  }

  function startCarousel() {
    pauseCarousel();
    if (!motion || document.hidden || carousel.matches(':hover') || carousel.contains(document.activeElement)) return;
    state.interval = window.setInterval(() => goToSlide(state.slideIndex + 1), 7000);
  }

  function pauseCarousel() {
    if (state.interval) window.clearInterval(state.interval);
    state.interval = null;
  }

  function sampleGames(limit) {
    const latest = shuffle(GAMES.filter(g => g.isLatest));
    const others = shuffle(GAMES.filter(g => !g.isLatest));
    return shuffle([...latest.slice(0,5), ...others.slice(0,Math.max(0,limit-5))]).slice(0,limit);
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function makeRankMap(order) {
    const map = {};
    order.forEach((id, idx) => { map[id] = idx; });
    return map;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, '&#39;');
  }
})();
