const IMAGES = {
  hero: "assets/hero.jpg",
  goku: "assets/goku.jpg",
  vegeta: "assets/vegeta.jpg",
  frieza: "assets/frieza.jpg",
  namek: "assets/namek.jpg",
  balls: "assets/dragon-balls.jpg"
};

const FIGHTERS = [
  {
    id: "goku",
    name: "Goku",
    epithet: "Earth's Greatest Defender",
    faction: "z-fighters",
    tags: ["z-fighters", "saiyans"],
    race: "Saiyan (Kakarot)",
    origin: "Planet Vegeta / Earth",
    debut: "Saiyan Saga",
    image: IMAGES.goku,
    accent: "#f26419",
    quote: "I am the hope of the universe. I am the answer to all living things that cry out for peace.",
    bio: "Raised in the quiet mountains of Earth by Grandpa Gohan, Son Goku pushes past every conceivable limit through relentless training, pure heart, and the fierce thrill of fighting strong rivals.",
    techniques: ["Kamehameha", "Spirit Bomb", "Kaio-ken", "Instant Transmission"],
    forms: [
      { name: "Base (Saiyan Saga)", power: 8000, stats: [78, 80, 76, 82], note: "Over 8,000 when arriving to confront Nappa and Vegeta." },
      { name: "Kaio-ken ×20", power: 60000000, stats: [86, 88, 84, 72], note: "Multiplies strength and speed explosively at great physical strain." },
      { name: "Super Saiyan", power: 150000000, stats: [92, 93, 90, 90], note: "Awakened by fury on crumbling Planet Namek against Frieza." },
      { name: "Super Saiyan 2", power: 300000000, stats: [95, 96, 93, 92], note: "Crackling bio-electricity paired with razor-sharp speed." },
      { name: "Super Saiyan 3", power: 400000000, stats: [99, 98, 96, 88], note: "Transcendent raw power unlocked while training in Other World." }
    ]
  },
  {
    id: "vegeta",
    name: "Vegeta",
    epithet: "Prince of All Saiyans",
    faction: "saiyans",
    tags: ["z-fighters", "saiyans"],
    race: "Saiyan",
    origin: "Planet Vegeta",
    debut: "Saiyan Saga",
    image: IMAGES.vegeta,
    accent: "#2ec4f1",
    quote: "You may have invaded my mind and my body, but there's one thing a Saiyan always keeps: his pride!",
    bio: "Born royalty of a fallen warrior race, Vegeta arrives on Earth as a ruthless invader before forging an unforgettable rivalry with Goku and becoming a fierce protector of his family.",
    techniques: ["Galick Gun", "Final Flash", "Big Bang Attack", "Final Explosion"],
    forms: [
      { name: "Base (Saiyan Saga)", power: 18000, stats: [80, 82, 79, 80], note: "Elite Saiyan commander wielding a scouter and battle armor." },
      { name: "Super Saiyan", power: 185000000, stats: [92, 91, 92, 90], note: "Forged through brutal 300× gravity training in deep space." },
      { name: "Super Vegeta", power: 240000000, stats: [95, 90, 95, 93], note: "Ascended form overwhelming Semi-Perfect Cell with Final Flash." },
      { name: "Majin Vegeta", power: 320000000, stats: [97, 96, 96, 95], note: "Pride unleashed against Goku, ending in his ultimate sacrifice." }
    ]
  },
  {
    id: "frieza",
    name: "Frieza",
    epithet: "Emperor of the Universe",
    faction: "villains",
    tags: ["villains"],
    race: "Frieza Race",
    origin: "Galactic Empire",
    debut: "Frieza Saga",
    image: IMAGES.frieza,
    accent: "#e11d48",
    quote: "You fool! Before you die, I'll show you the full extent of my terror!",
    bio: "Ruthless cosmic tyrant who ruled the galaxy through fear, destroyed Planet Vegeta, and forced the evolution of the first Super Saiyan on the dying sands of Planet Namek.",
    techniques: ["Death Beam", "Death Ball", "Supernova", "Destructo Saucer"],
    forms: [
      { name: "First Form", power: 530000, stats: [75, 76, 82, 80], note: "Calmly suppresses unimaginable power behind polite menace." },
      { name: "Second Form", power: 1060000, stats: [83, 78, 84, 86], note: "Towering horned brute capable of overpowering Piccolo and Krillin." },
      { name: "Final Form (50%)", power: 60000000, stats: [89, 91, 91, 88], note: "Sleek true form that effortlessly breaks nearly every defender." },
      { name: "100% Full Power", power: 120000000, stats: [94, 92, 93, 89], note: "Maximum output pushing even Super Saiyan Goku to the edge." }
    ]
  },
  {
    id: "gohan",
    name: "Gohan",
    epithet: "The Sleeping Prodigy",
    faction: "z-fighters",
    tags: ["z-fighters", "saiyans"],
    race: "Human-Saiyan Hybrid",
    origin: "Earth",
    debut: "Saiyan Saga",
    kanji: "悟",
    plateBg: "linear-gradient(135deg, #2a183b 0%, #5b2333 48%, #f59e0b 100%)",
    accent: "#f5b700",
    quote: "I won't watch this anymore! I feel it slipping... and I'm not holding back!",
    bio: "Goku's gentle-hearted son prefers books over battle, yet hides explosive dormant potential that surpasses even his father in the decisive hour against Cell and Buu.",
    techniques: ["Masenko", "Father-Son Kamehameha", "Super Kamehameha"],
    forms: [
      { name: "Kid (Saiyan Saga)", power: 2800, stats: [55, 62, 58, 52], note: "Bursts of rage unleash sudden power spikes against Raditz & Nappa." },
      { name: "Super Saiyan", power: 165000000, stats: [90, 92, 90, 88], note: "Mastered calmly inside the Hyperbolic Time Chamber." },
      { name: "Super Saiyan 2", power: 360000000, stats: [97, 98, 97, 93], note: "Shuts down Perfect Cell in the iconic one-handed Kamehameha clash." },
      { name: "Ultimate Gohan", power: 450000000, stats: [99, 98, 98, 96], note: "Every drop of latent power unlocked by Elder Kai with zero drain." }
    ]
  },
  {
    id: "piccolo",
    name: "Piccolo",
    epithet: "Tactician of Namek",
    faction: "z-fighters",
    tags: ["z-fighters"],
    race: "Namekian",
    origin: "Earth / New Namek",
    debut: "Saiyan Saga",
    kanji: "魔",
    plateBg: "linear-gradient(135deg, #0b241c 0%, #14532d 55%, #0d9488 100%)",
    accent: "#2fd07d",
    quote: "Sometimes we have to look beyond what we want and do what's best.",
    bio: "Once Goku's fiercest enemy, Piccolo becomes Gohan's stoic mentor, a brilliant battlefield strategist, and Earth's steadfast guardian fused with Nail and Kami.",
    techniques: ["Special Beam Cannon", "Hellzone Grenade", "Light Grenade", "Masenko"],
    forms: [
      { name: "Base (Saiyan Saga)", power: 3500, stats: [74, 75, 80, 78], note: "Mentor to Gohan; sacrifices himself to shield the boy from Nappa." },
      { name: "Fused with Nail", power: 1200000, stats: [86, 86, 88, 86], note: "Equals Second Form Frieza on Planet Namek." },
      { name: "Fused with Kami", power: 145000000, stats: [91, 90, 94, 91], note: "Reunited Nameless Namekian matching Android 17 blow for blow." }
    ]
  },
  {
    id: "trunks",
    name: "Future Trunks",
    epithet: "Lone Blade of Tomorrow",
    faction: "saiyans",
    tags: ["z-fighters", "saiyans"],
    race: "Human-Saiyan Hybrid",
    origin: "Future Earth",
    debut: "Android Saga",
    kanji: "剣",
    plateBg: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 55%, #2ec4f1 100%)",
    accent: "#2ec4f1",
    quote: "You're about to find out what it's like to fight a real Super Saiyan.",
    bio: "Arriving in a battered time machine from an apocalyptic timeline, Vegeta and Bulma's son ends Frieza in seconds with his sword and warns the Z-Fighters of the coming Androids.",
    techniques: ["Burning Attack", "Shining Sword Attack", "Finish Buster", "Heat Dome Attack"],
    forms: [
      { name: "Super Saiyan", power: 155000000, stats: [91, 92, 90, 89], note: "Effortlessly bisects Mecha Frieza and King Cold upon arrival." },
      { name: "Super Saiyan Grade 3", power: 265000000, stats: [97, 74, 92, 93], note: "Immense brute strength traded off for sluggish speed against Cell." },
      { name: "Timeline Liberator", power: 290000000, stats: [96, 95, 94, 94], note: "Returns home to obliterate Future Androids 17, 18, and Future Cell." }
    ]
  },
  {
    id: "cell",
    name: "Cell",
    epithet: "The Perfect Bio-Weapon",
    faction: "androids",
    tags: ["villains", "androids"],
    race: "Bio-Android",
    origin: "Dr. Gero's Lab",
    debut: "Cell Saga",
    kanji: "完",
    plateBg: "linear-gradient(135deg, #0e1f14 0%, #365314 55%, #eab308 100%)",
    accent: "#a3e635",
    quote: "Now let's see if the whole universe trembles before perfection.",
    bio: "Engineered from the genetic cells of Goku, Vegeta, Piccolo, Frieza, and King Cold, Cell hosts the deadly Cell Games to test his absolute biological perfection.",
    techniques: ["Solar Kamehameha", "Special Beam Cannon", "Solar Flare", "Cell Jr. Swarm"],
    forms: [
      { name: "Imperfect Form", power: 120000000, stats: [85, 86, 86, 88], note: "Stealthy bio-android stalking Earth to absorb the Androids." },
      { name: "Semi-Perfect Form", power: 200000000, stats: [90, 88, 89, 91], note: "Achieved after absorbing Android 17." },
      { name: "Perfect Cell", power: 310000000, stats: [95, 95, 96, 95], note: "Combines Saiyan ambition with Frieza's arrogance and Namekian regeneration." },
      { name: "Super Perfect Cell", power: 350000000, stats: [97, 97, 97, 97], note: "Returns from self-destruction with a devastating Saiyan Zenkai boost." }
    ]
  },
  {
    id: "buu",
    name: "Majin Buu",
    epithet: "Ancient Force of Chaos",
    faction: "villains",
    tags: ["villains"],
    race: "Majin",
    origin: "Time Immemorial",
    debut: "Majin Buu Saga",
    kanji: "M",
    plateBg: "linear-gradient(135deg, #2d121d 0%, #831843 55%, #f472b6 100%)",
    accent: "#f472b6",
    quote: "Me no like you! Me eat you up!",
    bio: "Awakened by the wizard Babidi, Majin Buu spans childlike innocence to pure unhinged destruction, possessing near-instantaneous regeneration and reality-tearing Ki.",
    techniques: ["Candy Beam", "Human Extinction Attack", "Planet Burst", "Vice Shout"],
    forms: [
      { name: "Innocent Fat Buu", power: 340000000, stats: [95, 90, 95, 99], note: "Playful giant who ultimately befriends Mr. Satan and a stray puppy." },
      { name: "Super Buu", power: 420000000, stats: [97, 96, 97, 99], note: "Cunning hunter who absorbs Gotenks, Piccolo, and Gohan." },
      { name: "Kid Buu", power: 390000000, stats: [98, 99, 98, 100], note: "Original chaotic core destroyed by Earth's collective Super Spirit Bomb." }
    ]
  }
];

const SAGAS = [
  {
    id: "saiyan",
    num: "01",
    short: "Saiyan Saga",
    title: "Saiyan Saga",
    episodes: "Ep. 1 – 35",
    era: "Age 761 – 762",
    image: IMAGES.hero,
    imgPos: "70% 35%",
    antagonist: "Raditz, Nappa & Vegeta",
    turningPoint: "Goku masters Kaio-ken & Earth's defenders unite",
    peakPl: "18,000+ (Great Ape: 180,000)",
    summary: "Goku discovers his alien heritage when his brother Raditz arrives to claim him. After a deadly sacrifice, Earth gets one year to prepare for two far stronger Saiyans — Vegeta and Nappa.",
    battles: [
      { name: "Goku & Piccolo vs. Raditz", ep: "Ep. 4–5" },
      { name: "Z-Fighters vs. Nappa", ep: "Ep. 23–28" },
      { name: "Goku vs. Vegeta (Beam Clash)", ep: "Ep. 30–35" }
    ]
  },
  {
    id: "frieza",
    num: "02",
    short: "Frieza Saga",
    title: "Planet Namek & Frieza",
    episodes: "Ep. 36 – 107",
    era: "Age 762",
    image: IMAGES.namek,
    imgPos: "center center",
    antagonist: "Ginyu Force & Emperor Frieza",
    turningPoint: "The legend of the Super Saiyan awakens",
    peakPl: "150,000,000",
    summary: "Seeking the original Dragon Balls to revive their fallen allies, Gohan, Krillin, and Bulma travel to Planet Namek — straight into a lethal three-way race against Vegeta and the galactic tyrant Frieza.",
    battles: [
      { name: "Goku vs. The Ginyu Force", ep: "Ep. 67–74" },
      { name: "Piccolo vs. Second Form Frieza", ep: "Ep. 80–82" },
      { name: "Super Saiyan Goku vs. Frieza", ep: "Ep. 95–105" }
    ]
  },
  {
    id: "cell",
    num: "03",
    short: "Android & Cell",
    title: "Androids & Cell Games",
    episodes: "Ep. 108 – 194",
    era: "Age 764 – 767",
    image: IMAGES.vegeta,
    imgPos: "center 25%",
    antagonist: "Androids 17 & 18 · Perfect Cell",
    turningPoint: "Gohan ascends to Super Saiyan 2",
    peakPl: "360,000,000",
    summary: "A mysterious sword-bearing youth from the future warns of ruthless Androids created by Dr. Gero. Out of the shadows emerges Cell, a bio-android seeking absolute perfection through a global tournament.",
    battles: [
      { name: "Piccolo vs. Android 17", ep: "Ep. 148–150" },
      { name: "Super Vegeta vs. Semi-Perfect Cell", ep: "Ep. 155–162" },
      { name: "SSJ2 Gohan vs. Perfect Cell", ep: "Ep. 184–191" }
    ]
  },
  {
    id: "buu",
    num: "04",
    short: "Majin Buu",
    title: "Majin Buu Saga",
    episodes: "Ep. 195 – 291",
    era: "Age 774",
    image: IMAGES.balls,
    imgPos: "center center",
    antagonist: "Babidi, Majin Vegeta & Majin Buu",
    turningPoint: "Super Spirit Bomb fueled by all of Earth",
    peakPl: "450,000,000+",
    summary: "Seven years of peace end during the 25th World Martial Arts Tournament when the wizard Babidi awakens an ancient pink menace capable of shredding dimensions and wiping out Earth itself.",
    battles: [
      { name: "SSJ2 Goku vs. Majin Vegeta", ep: "Ep. 229–232" },
      { name: "Super Saiyan 3 Goku vs. Fat Buu", ep: "Ep. 245–246" },
      { name: "Goku & Vegeta vs. Kid Buu", ep: "Ep. 279–287" }
    ]
  }
];

const TECHNIQUES = [
  {
    id: "kamehameha",
    name: "Kamehameha",
    user: "Goku / Roshi",
    color: "#2ec4f1",
    desc: "Concentrated cerulean wave of Ki cupped between both hands and unleashed in a devastating straight beam."
  },
  {
    id: "spiritbomb",
    name: "Spirit Bomb",
    user: "Goku",
    color: "#7dd3fc",
    desc: "Draws latent life energy from every willing plant, ocean, star, and living soul across a planet."
  },
  {
    id: "finalflash",
    name: "Final Flash",
    user: "Vegeta",
    color: "#f5b700",
    desc: "Massive twin-arm golden discharge that risks shattering the atmosphere itself at full release."
  },
  {
    id: "sbc",
    name: "Special Beam Cannon",
    user: "Piccolo",
    color: "#e879f9",
    desc: "Spiral-drilling beam focused onto two fingertips, capable of piercing defenses far beyond its user's base power."
  },
  {
    id: "solarflare",
    name: "Solar Flare",
    user: "Tien / Krillin",
    color: "#fef08a",
    desc: "Converts Ki into blinding photon light radiating in every direction to stun even the mightiest foes."
  },
  {
    id: "instant",
    name: "Instant Transmission",
    user: "Goku (Yardrat)",
    color: "#f26419",
    desc: "Locks onto a familiar Ki signature across light-years and folds space instantaneously with two fingers to the brow."
  }
];

const RADAR_BLIPS = [
  { ball: 1, x: 24, y: 30, target: "hero" },
  { ball: 2, x: 72, y: 26, target: "fighters" },
  { ball: 3, x: 35, y: 74, target: "sagas" },
  { ball: 4, x: 64, y: 66, target: "techniques" },
  { ball: 5, x: 50, y: 42, target: "radar" },
  { ball: 6, x: 22, y: 58, target: "radar" },
  { ball: 7, x: 78, y: 52, target: "radar" }
];

// State
let state = {
  filter: "all",
  activeSaga: "frieza",
  collectedBalls: new Set(JSON.parse(localStorage.getItem("dbz_balls") || "[]")),
  sfx: true,
  ssjMode: localStorage.getItem("dbz_ssj") === "1",
  ultraUnlocked: localStorage.getItem("dbz_ultra") === "1",
  charges: {}
};

if (state.ssjMode) {
  document.body.classList.add("ssj-mode");
}

// Audio synthesizer (Web Audio API — zero external assets!)
let audioCtx = null;
function playTone(freq, duration = 0.08, type = "square", gainVal = 0.05) {
  if (!state.sfx) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}

function playScouterSequence(overload) {
  if (!state.sfx) return;
  [620, 740, 880, 1020, 1180].forEach((f, i) => {
    setTimeout(() => playTone(f, 0.06, "square", 0.04), i * 85);
  });
  if (overload) {
    setTimeout(() => {
      playTone(220, 0.35, "sawtooth", 0.07);
      playTone(145, 0.42, "triangle", 0.07);
    }, 560);
  }
}

// Utilities
const fmt = (n) => Number(n).toLocaleString("en-US");
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove("show"), 2600);
}

function createDragonBallSVG(stars) {
  const coords = {
    1: [[18, 18]],
    2: [[13, 18], [23, 18]],
    3: [[18, 12], [12, 22], [24, 22]],
    4: [[13, 13], [23, 13], [13, 23], [23, 23]],
    5: [[18, 18], [12, 12], [24, 12], [12, 24], [24, 24]],
    6: [[18, 10], [24, 14], [24, 22], [18, 26], [12, 22], [12, 14]],
    7: [[18, 18], [18, 10], [24, 14], [24, 22], [18, 26], [12, 22], [12, 14]]
  }[stars] || [[18, 18]];

  const starDots = coords
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="2.1" fill="#b91c1c"/>`)
    .join("");

  return `
    <svg viewBox="0 0 36 36" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="db${stars}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fff099"/>
          <stop offset="55%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#c2410c"/>
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="16" fill="url(#db${stars})" stroke="rgba(255,235,160,0.65)" stroke-width="1"/>
      <circle cx="12" cy="11" r="2.6" fill="rgba(255,255,255,0.48)"/>
      ${starDots}
    </svg>
  `;
}

// Populate hidden Dragon Balls on page
document.querySelectorAll(".hidden-db").forEach((btn) => {
  const n = Number(btn.dataset.ball);
  btn.innerHTML = createDragonBallSVG(n);
  btn.addEventListener("click", () => collectBall(n));
});

function getAllFighters() {
  if (!state.ultraUnlocked) return FIGHTERS;
  return [
    ...FIGHTERS,
    {
      id: "ultra_secret",
      name: "Goku (Wish Unlocked)",
      epithet: "Secret Limit Breaker",
      faction: "saiyans",
      tags: ["z-fighters", "saiyans"],
      race: "Saiyan",
      origin: "Shenron's Blessing",
      debut: "Secret Wish",
      image: IMAGES.hero,
      accent: "#e2e8f0",
      quote: "Power beyond the realm of gods.",
      bio: "Unlocked by assembling all seven Dragon Balls and asking Shenron to shatter the Scouter's limiter.",
      techniques: ["Autonomous Dodge", "Silver Kamehameha"],
      forms: [{ name: "Limit Breaker", power: 999999999999, stats: [100, 100, 100, 100], note: "Beyond all known scouter calibration." }]
    }
  ];
}

// Render Fighters
function renderFighters() {
  const grid = document.getElementById("fighterGrid");
  const list = getAllFighters().filter((f) => state.filter === "all" || f.tags.includes(state.filter));
  document.getElementById("rosterCount").textContent = `${list.length} ${list.length === 1 ? "Warrior" : "Warriors"}`;

  grid.innerHTML = list.map((f) => {
    const media = f.image
      ? `<img src="${f.image}" alt="${f.name}" loading="lazy" />`
      : `<div class="poster-plate halftone" style="background:${f.plateBg}; color:${f.accent};">
           <div class="plate-bg-kanji">${f.kanji}</div>
           <div class="plate-emblem">
             <div class="plate-symbol">${f.kanji}</div>
             <span class="plate-sub">${f.race.split(" ")[0]}</span>
           </div>
         </div>`;
    return `
      <button class="fighter-card" data-fighter="${f.id}">
        <div class="fighter-media">
          <span class="faction-tag">${({"z-fighters": "Z-Fighter", "saiyans": "Saiyan", "villains": "Villain", "androids": "Bio-Android"})[f.faction] || f.faction}</span>
          ${media}
        </div>
        <div class="fighter-body">
          <div class="fighter-name">${f.name}</div>
          <div class="fighter-epithet">${f.epithet}</div>
          <div class="fighter-footer">
            <span>${f.debut}</span>
            <span class="forms-count">${f.forms.length} ${f.forms.length === 1 ? "Form" : "Forms"}</span>
          </div>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".fighter-card").forEach((card) => {
    card.addEventListener("click", () => openFighterModal(card.dataset.fighter));
  });
}

// Filter tab bindings
document.querySelectorAll(".filter-tabs .tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-tabs .tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.filter = btn.dataset.filter;
    renderFighters();
  });
});

// Fighter Dossier Modal
let activeModalFighter = null;
function openFighterModal(id) {
  const f = getAllFighters().find((x) => x.id === id);
  if (!f) return;
  activeModalFighter = f;
  renderDossier(f, 0);
  document.getElementById("fighterModal").classList.add("open");
}

function renderDossier(f, formIdx) {
  const form = f.forms[formIdx];
  const visual = f.image
    ? `<img src="${f.image}" alt="${f.name}" />`
    : `<div class="poster-plate halftone" style="background:${f.plateBg}; color:${f.accent}; min-height:300px;">
         <div class="plate-bg-kanji">${f.kanji}</div>
         <div class="plate-emblem">
           <div class="plate-symbol">${f.kanji}</div>
           <span class="plate-sub">${f.race}</span>
         </div>
       </div>`;

  const pills = f.forms
    .map((fm, i) => `<button class="form-pill ${i === formIdx ? "active" : ""}" data-form="${i}">${fm.name}</button>`)
    .join("");

  const stats = [
    ["Strength", form.stats[0]],
    ["Speed", form.stats[1]],
    ["Ki Control", form.stats[2]],
    ["Durability", form.stats[3]]
  ].map(([label, val]) => `
    <div class="stat-row">
      <span style="color:var(--muted);">${label}</span>
      <div class="stat-track"><div class="stat-fill" style="width:${val}%; background:${f.accent};"></div></div>
      <span style="text-align:right; color:var(--paper);">${val}</span>
    </div>
  `).join("");

  const techChips = f.techniques
    .map((t) => `<span style="padding:4px 8px; background:var(--bg); border:1px solid var(--hairline); font-family:var(--font-mono); font-size:0.7rem; border-radius:2px;">${t}</span>`)
    .join("");

  const body = document.getElementById("dossierBody");
  body.innerHTML = `
    <div class="dossier-visual">${visual}</div>
    <div class="dossier-content">
      <div class="dossier-title">
        <h3 id="dossierName">${f.name}</h3>
        <div class="dossier-sub">${f.race} · ${f.origin}</div>
      </div>

      <p style="font-size:0.9rem; color:var(--paper-dim);">${f.bio}</p>

      <blockquote style="border-left:2px solid ${f.accent}; padding-left:12px; font-style:italic; font-size:0.86rem; color:var(--muted);">
        "${f.quote}"
      </blockquote>

      <div>
        <div class="fact-label" style="margin-bottom:6px;">Select Transformation</div>
        <div class="form-pills">${pills}</div>
      </div>

      <div class="dossier-pl-box">
        <div>
          <div class="fact-label">Est. Battle Power</div>
          <div style="font-size:0.78rem; color:var(--muted); margin-top:2px;">${form.note}</div>
        </div>
        <div class="dossier-pl-num">${fmt(form.power)}</div>
      </div>

      <div class="stat-bars">${stats}</div>

      <div>
        <div class="fact-label" style="margin-bottom:6px;">Signature Techniques</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">${techChips}</div>
      </div>

      <button class="btn btn-primary btn-sm" id="sendToScouterBtn" style="align-self:flex-start;">
        Scan This Form in Scouter
      </button>
    </div>
  `;

  body.querySelectorAll(".form-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      playTone(760, 0.05, "triangle", 0.04);
      renderDossier(f, Number(pill.dataset.form));
    });
  });

  document.getElementById("sendToScouterBtn").addEventListener("click", () => {
    document.getElementById("fighterModal").classList.remove("open");
    document.getElementById("scouterFighterA").value = f.id;
    syncScouterForms("A", formIdx);
    document.getElementById("scouter").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => runScouterScan(), 450);
  });
}

document.getElementById("closeFighterModal").addEventListener("click", () => {
  document.getElementById("fighterModal").classList.remove("open");
});

document.getElementById("fighterModal").addEventListener("click", (e) => {
  if (e.target.id === "fighterModal") e.target.classList.remove("open");
});

// Render Sagas
function renderSagas() {
  const stepper = document.getElementById("sagaStepper");
  stepper.innerHTML = SAGAS.map((s) => `
    <button class="saga-step ${s.id === state.activeSaga ? "active" : ""}" data-saga="${s.id}" role="tab" aria-selected="${s.id === state.activeSaga}">
      <div class="saga-step-num">SAGA ${s.num}</div>
      <div class="saga-step-title">${s.short}</div>
      <div class="saga-step-eps">${s.episodes}</div>
    </button>
  `).join("");

  stepper.querySelectorAll(".saga-step").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSaga = btn.dataset.saga;
      renderSagas();
    });
  });

  const s = SAGAS.find((x) => x.id === state.activeSaga);
  document.getElementById("sagaPanel").innerHTML = `
    <div class="saga-visual">
      <img src="${s.image}" alt="${s.title}" style="object-position:${s.imgPos};" />
      <div class="saga-visual-caption">
        <div>
          <div class="saga-era">${s.era}</div>
          <div style="font-family:var(--font-display); font-size:1.3rem; text-transform:uppercase;">${s.episodes}</div>
        </div>
        <div style="font-family:var(--font-mono); font-size:0.74rem; color:var(--paper-dim);">Peak PL: ${s.peakPl}</div>
      </div>
    </div>
    <div class="saga-details">
      <div>
        <p class="saga-era">Chapter ${s.num}</p>
        <h3>${s.title}</h3>
      </div>
      <p class="saga-summary">${s.summary}</p>
      <div class="saga-facts">
        <div>
          <div class="fact-label">Primary Threat</div>
          <div class="fact-val">${s.antagonist}</div>
        </div>
        <div>
          <div class="fact-label">Turning Point</div>
          <div class="fact-val">${s.turningPoint}</div>
        </div>
      </div>
      <div>
        <div class="fact-label" style="margin-bottom:8px;">Iconic Battles</div>
        <ul class="battles-list">
          ${s.battles.map((b) => `<li><span>${b.name}</span><span class="ep">${b.ep}</span></li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

// Scouter Setup
function populateScouterSelects() {
  const fighters = getAllFighters();
  const selA = document.getElementById("scouterFighterA");
  const selB = document.getElementById("scouterFighterB");
  const prevA = selA.value || "goku";
  const prevB = selB.value || "vegeta";

  const opts = fighters.map((f) => `<option value="${f.id}">${f.name}</option>`).join("");
  selA.innerHTML = opts;
  selB.innerHTML = opts;

  selA.value = fighters.some((f) => f.id === prevA) ? prevA : "goku";
  selB.value = fighters.some((f) => f.id === prevB) ? prevB : "vegeta";
  syncScouterForms("A");
  syncScouterForms("B");
}

function syncScouterForms(side, forceIdx = 0) {
  const fId = document.getElementById(`scouterFighter${side}`).value;
  const formSel = document.getElementById(`scouterForm${side}`);
  const f = getAllFighters().find((x) => x.id === fId);
  if (!f) return;
  formSel.innerHTML = f.forms.map((fm, i) => `<option value="${i}">${fm.name}</option>`).join("");
  formSel.value = String(Math.min(forceIdx, f.forms.length - 1));
}

document.getElementById("scouterFighterA").addEventListener("change", () => syncScouterForms("A"));
document.getElementById("scouterFighterB").addEventListener("change", () => syncScouterForms("B"));

function animateCounter(el, target) {
  const duration = 620;
  const startTime = performance.now();
  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(target * eased);
    el.textContent = fmt(current);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = fmt(target);
  };
  requestAnimationFrame(step);
}

function runScouterScan() {
  const fighters = getAllFighters();
  const fA = fighters.find((x) => x.id === document.getElementById("scouterFighterA").value);
  const fmA = fA.forms[Number(document.getElementById("scouterFormA").value) || 0];
  const fB = fighters.find((x) => x.id === document.getElementById("scouterFighterB").value);
  const fmB = fB.forms[Number(document.getElementById("scouterFormB").value) || 0];

  const visor = document.getElementById("scouterVisor");
  visor.classList.remove("overload", "scanning");
  void visor.offsetWidth;
  visor.classList.add("scanning");

  const overload = fmA.power > 9000 || fmB.power > 9000;
  playScouterSequence(overload);

  document.getElementById("visorCoords").textContent = "LOCK: ACQUIRED";
  document.getElementById("visorNameA").textContent = `${fA.name.toUpperCase()} · ${fmA.name.toUpperCase()}`;
  document.getElementById("visorNameB").textContent = `${fB.name.toUpperCase()} · ${fmB.name.toUpperCase()}`;

  animateCounter(document.getElementById("visorPowerA"), fmA.power);
  animateCounter(document.getElementById("visorPowerB"), fmB.power);

  const alertEl = document.getElementById("visorAlert");
  if (fmA.power >= 1000000000) {
    alertEl.textContent = "SCOUTER SHATTERED · GOD TIER";
    visor.classList.add("overload");
  } else if (fmA.power > 9000) {
    alertEl.textContent = "IT'S OVER 9,000!";
    setTimeout(() => visor.classList.add("overload"), 480);
  } else {
    alertEl.textContent = "READING STABLE";
  }

  const rawRatio = fmA.power >= fmB.power
    ? fmA.power / Math.max(1, fmB.power)
    : fmB.power / Math.max(1, fmA.power);
  const ratioTxt = rawRatio >= 100
    ? Math.round(rawRatio).toLocaleString('en-US')
    : rawRatio.toFixed(rawRatio >= 10 ? 1 : 2);
  const ratio = fmA.power >= fmB.power
    ? `${ratioTxt}× A > B`
    : `${ratioTxt}× B > A`;
  document.getElementById("visorRatio").textContent = ratio;

  // Use log-scaled visual ratio so 8,000 vs 150,000,000 still shows meaningful bars
  const logA = Math.log10(Math.max(10, fmA.power));
  const logB = Math.log10(Math.max(10, fmB.power));
  const pctA = Math.round((logA / (logA + logB)) * 100);
  const pctB = 100 - pctA;

  document.getElementById("ratioBarA").style.width = `${pctA}%`;
  document.getElementById("ratioBarB").style.width = `${pctB}%`;
  document.getElementById("compareLabelA").textContent = `A SCALE: ${pctA}%`;
  document.getElementById("compareLabelB").textContent = `B SCALE: ${pctB}%`;
}

document.getElementById("scanBtn").addEventListener("click", runScouterScan);

document.getElementById("sfxToggle").addEventListener("click", (e) => {
  state.sfx = !state.sfx;
  e.target.textContent = state.sfx ? "On" : "Off";
  e.target.classList.toggle("active", state.sfx);
});

// Techniques Arena
function renderTechniques() {
  const grid = document.getElementById("techGrid");
  grid.innerHTML = TECHNIQUES.map((t) => {
    const pct = state.charges[t.id] || 0;
    return `
      <div class="tech-card" id="tech-${t.id}">
        <div class="beam-flash" style="background: radial-gradient(circle, ${t.color} 0%, transparent 70%);"></div>
        <div class="tech-top">
          <div class="tech-name">${t.name}</div>
          <div class="tech-user">${t.user}</div>
        </div>
        <p class="tech-desc">${t.desc}</p>
        <div class="charge-track">
          <div class="charge-fill" id="fill-${t.id}" style="width:${pct}%; background:${t.color};"></div>
        </div>
        <div class="tech-actions">
          <span class="charge-pct" id="pct-${t.id}">${pct}% Ki</span>
          <button class="btn btn-ghost btn-sm" data-charge="${t.id}">Charge +25%</button>
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll("[data-charge]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.charge;
      const tech = TECHNIQUES.find((x) => x.id === id);
      let val = (state.charges[id] || 0) + 25;
      if (val >= 100) {
        state.charges[id] = 100;
        updateTechBar(id, 100);
        const card = document.getElementById(`tech-${id}`);
        card.classList.add("fired");
        playTone(320, 0.25, "sawtooth", 0.05);
        playTone(640, 0.18, "triangle", 0.05);
        showToast(`${tech.name.toUpperCase()}! FULL POWER BLAST RELEASED!`);
        setTimeout(() => {
          card.classList.remove("fired");
          state.charges[id] = 0;
          updateTechBar(id, 0);
        }, 950);
      } else {
        state.charges[id] = val;
        playTone(300 + val * 4, 0.07, "sine", 0.04);
        updateTechBar(id, val);
      }
    });
  });
}

function updateTechBar(id, val) {
  const fill = document.getElementById(`fill-${id}`);
  const pct = document.getElementById(`pct-${id}`);
  if (fill) fill.style.width = `${val}%`;
  if (pct) pct.textContent = `${val}% Ki`;
}

// Dragon Balls & Radar
function collectBall(n) {
  if (state.collectedBalls.has(n)) return;
  state.collectedBalls.add(n);
  localStorage.setItem("dbz_balls", JSON.stringify([...state.collectedBalls]));
  playTone(880, 0.12, "sine", 0.05);
  setTimeout(() => playTone(1174, 0.18, "sine", 0.05), 110);
  showToast(`Collected the ${n}-Star Dragon Ball! (${state.collectedBalls.size}/7)`);
  syncBallsUI();
}

function syncBallsUI() {
  const count = state.collectedBalls.size;
  document.getElementById("navBallCount").textContent = `${count} / 7`;

  // Hidden page orbs
  document.querySelectorAll(".hidden-db").forEach((el) => {
    const n = Number(el.dataset.ball);
    el.classList.toggle("found", state.collectedBalls.has(n));
    el.disabled = state.collectedBalls.has(n);
  });

  // Radar screen blips
  const screen = document.getElementById("radarScreen");
  screen.querySelectorAll(".radar-blip").forEach((el) => el.remove());
  RADAR_BLIPS.forEach((b) => {
    const blip = document.createElement("button");
    blip.className = `radar-blip ${state.collectedBalls.has(b.ball) ? "collected" : ""}`;
    blip.style.left = `${b.x}%`;
    blip.style.top = `${b.y}%`;
    blip.title = state.collectedBalls.has(b.ball) ? `${b.ball}-Star Ball (Collected)` : `Claim ${b.ball}-Star Ball`;
    blip.setAttribute("aria-label", blip.title);
    blip.addEventListener("click", () => collectBall(b.ball));
    screen.appendChild(blip);
  });

  // Slots row
  const row = document.getElementById("ballsRow");
  row.innerHTML = [1, 2, 3, 4, 5, 6, 7].map((n) => {
    const got = state.collectedBalls.has(n);
    return `<div class="ball-slot ${got ? "active" : ""}" title="${n}-Star Dragon Ball">${n}★</div>`;
  }).join("");

  const status = document.getElementById("radarStatusText");
  const summonBtn = document.getElementById("summonBtn");
  if (count === 7) {
    status.textContent = "All 7 Dragon Balls assembled! Speak the words to summon Shenron.";
    status.style.color = "var(--gold)";
    summonBtn.disabled = false;
    summonBtn.textContent = "Summon Shenron!";
  } else {
    status.textContent = `${count} of 7 Dragon Balls collected. Click any glowing blip on the Radar to claim it.`;
    status.style.color = "var(--muted)";
    summonBtn.disabled = true;
    summonBtn.textContent = `Summon Shenron (${count}/7)`;
  }
}

document.getElementById("locateNextBtn").addEventListener("click", () => {
  const next = RADAR_BLIPS.find((b) => !state.collectedBalls.has(b.ball));
  if (!next) {
    showToast("All 7 Dragon Balls are already gathered!");
    return;
  }
  playTone(980, 0.08, "sine", 0.04);
  const target = document.getElementById(next.target);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast(`Signal detected: ${next.ball}-Star Dragon Ball in the ${next.target.toUpperCase()} sector!`);
});

document.getElementById("summonBtn").addEventListener("click", () => {
  if (state.collectedBalls.size < 7) return;
  playTone(196, 0.35, "sawtooth", 0.06);
  setTimeout(() => playTone(293, 0.45, "triangle", 0.06), 180);
  document.getElementById("shenronModal").classList.add("open");
});

document.getElementById("closeShenronModal").addEventListener("click", () => {
  document.getElementById("shenronModal").classList.remove("open");
});

document.getElementById("shenronModal").addEventListener("click", (e) => {
  if (e.target.id === "shenronModal") e.target.classList.remove("open");
});

document.querySelectorAll(".wish-card").forEach((card) => {
  card.addEventListener("click", () => {
    const w = card.dataset.wish;
    if (w === "ssj") {
      state.ssjMode = !state.ssjMode;
      document.body.classList.toggle("ssj-mode", state.ssjMode);
      localStorage.setItem("dbz_ssj", state.ssjMode ? "1" : "0");
      showToast(state.ssjMode ? "WISH GRANTED: Super Saiyan Gold theme awakened!" : "Returned to Turtle School Orange.");
    } else if (w === "senzu") {
      TECHNIQUES.forEach((t) => {
        state.charges[t.id] = 100;
        updateTechBar(t.id, 100);
      });
      showToast("WISH GRANTED: All Ki technique gauges restored to 100%!");
    } else if (w === "ultra") {
      state.ultraUnlocked = true;
      localStorage.setItem("dbz_ultra", "1");
      document.getElementById("heroPeakPower").textContent = "LIMIT BROKEN";
      renderFighters();
      populateScouterSelects();
      showToast("WISH GRANTED: Secret Limit Breaker entry unlocked in Roster & Scouter!");
    }
    document.getElementById("shenronModal").classList.remove("open");
  });
});

// Reset progress
document.getElementById("resetProgressBtn").addEventListener("click", () => {
  state.collectedBalls.clear();
  state.ssjMode = false;
  state.ultraUnlocked = false;
  state.charges = {};
  localStorage.removeItem("dbz_balls");
  localStorage.removeItem("dbz_ssj");
  localStorage.removeItem("dbz_ultra");
  document.body.classList.remove("ssj-mode");
  document.getElementById("heroPeakPower").textContent = "9,000+";
  syncBallsUI();
  renderFighters();
  populateScouterSelects();
  renderTechniques();
  showToast("Z-Archive progress reset.");
});

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
menuToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mobileNav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Escape key closes modals
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("fighterModal").classList.remove("open");
    document.getElementById("shenronModal").classList.remove("open");
  }
});

// Initial render
renderFighters();
renderSagas();
populateScouterSelects();
renderTechniques();
syncBallsUI();
