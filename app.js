/* Masters PGA Tour — Birdie Watch & Meme Green */

const HOLES = [
  { num: 1, name: 'Tea Olive', par: 4, yards: 445, x: 80, y: 420 },
  { num: 2, name: 'Pink Dogwood', par: 5, yards: 575, x: 140, y: 380 },
  { num: 3, name: 'Flowering Peach', par: 4, yards: 350, x: 200, y: 340 },
  { num: 4, name: 'Flowering Crab Apple', par: 3, yards: 240, x: 260, y: 300 },
  { num: 5, name: 'Magnolia', par: 4, yards: 495, x: 320, y: 260 },
  { num: 6, name: 'Juniper', par: 3, yards: 180, x: 380, y: 220 },
  { num: 7, name: 'Pampas', par: 4, yards: 450, x: 440, y: 180 },
  { num: 8, name: 'Yellow Jasmine', par: 5, yards: 570, x: 500, y: 140 },
  { num: 9, name: 'Carolina Cherry', par: 4, yards: 460, x: 560, y: 100 },
  { num: 10, name: 'Camellia', par: 4, yards: 495, x: 720, y: 100 },
  { num: 11, name: 'White Dogwood', par: 4, yards: 520, x: 660, y: 160 },
  { num: 12, name: 'Golden Bell', par: 3, yards: 155, x: 600, y: 220 },
  { num: 13, name: 'Azalea', par: 5, yards: 545, x: 540, y: 280 },
  { num: 14, name: 'Chinese Fir', par: 4, yards: 440, x: 480, y: 340 },
  { num: 15, name: 'Firethorn', par: 5, yards: 550, x: 420, y: 400 },
  { num: 16, name: 'Redbud', par: 3, yards: 170, x: 360, y: 440 },
  { num: 17, name: 'Nandina', par: 4, yards: 440, x: 300, y: 460 },
  { num: 18, name: 'Holly', par: 4, yards: 465, x: 200, y: 480 },
];

const PLAYERS = [
  { id: 'tiger', name: 'Tiger Woods', flag: '🇺🇸', score: -8, thru: 14, birdies: 5, team: 'TGR' },
  { id: 'lydia', name: 'Lydia Ko', flag: '🇳🇿', score: -7, thru: 15, birdies: 6, team: 'HPE' },
  { id: 'scottie', name: 'Scottie Scheffler', flag: '🇺🇸', score: -6, thru: 13, birdies: 4, team: 'PING' },
  { id: 'rory', name: 'Rory McIlroy', flag: '🇮🇪', score: -5, thru: 15, birdies: 3, team: 'TaylorMade' },
  { id: 'norman', name: 'Greg Norman', flag: '🇦🇺', score: -4, thru: 12, birdies: 2, team: 'The Shark' },
  { id: 'nelly', name: 'Nelly Korda', flag: '🇺🇸', score: -3, thru: 14, birdies: 4, team: 'Nike' },
  { id: 'hideki', name: 'Hideki Matsuyama', flag: '🇯🇵', score: -2, thru: 13, birdies: 2, team: 'Srixon' },
  { id: 'jon', name: 'Jon Rahm', flag: '🇪🇸', score: -1, thru: 12, birdies: 1, team: 'Callaway' },
];

const MEMES = [
  {
    id: 'tiger-fist',
    golfer: 'Tiger Woods',
    shout: 'EXPECT ANYTHING DIFFERENT?!',
    quote: 'Tiger fist-pumps so hard Amen Corner feels it in 2006.',
    emoji: '🐯',
    trigger: 'birdie',
  },
  {
    id: 'tiger-sunday',
    golfer: 'Tiger Woods',
    shout: 'I GOT THIS.',
    quote: 'Sunday red doesn\'t ask permission. Neither does this putt.',
    emoji: '🔴',
    trigger: 'eagle',
  },
  {
    id: 'lydia-calm',
    golfer: 'Lydia Ko',
    shout: 'JUST ANOTHER BIRDIE.',
    quote: 'Lydia Ko birdies like she\'s ordering coffee — calm, perfect, done.',
    emoji: '🇳🇿',
    trigger: 'birdie',
  },
  {
    id: 'lydia-focus',
    golfer: 'Lydia Ko',
    shout: 'ONE SHOT AT A TIME.',
    quote: 'The quietest killer on the leaderboard. Meme scholars take notes.',
    emoji: '🎯',
    trigger: 'par',
  },
  {
    id: 'shark-attack',
    golfer: 'Greg Norman',
    shout: 'THE SHARK ATTACKS!',
    quote: 'Greg Norman circa \'96 energy just ate your par save.',
    emoji: '🦈',
    trigger: 'birdie',
  },
  {
    id: 'shark-collar',
    golfer: 'Greg Norman',
    shout: 'COLLAR UP. WORLD DOWN.',
    quote: 'Popped collar, popped birdie. Peak Norman promo tie-in.',
    emoji: '👔',
    trigger: 'promo',
  },
  {
    id: 'amen-corner',
    golfer: 'Augusta Lore',
    shout: 'AMEN CORNER!',
    quote: 'Where careers go to pray and birdies go to fly.',
    emoji: '⛪',
    trigger: 'hole12',
  },
  {
    id: 'azalea',
    golfer: 'Augusta Lore',
    shout: 'AZALEA SEASON!',
    quote: 'Pink petals, green jacket dreams, and way too many birds.',
    emoji: '🌸',
    trigger: 'promo',
  },
  {
    id: 'masters-pate',
    golfer: 'Concession Stand',
    shout: 'PIMENTO SANDWICH!',
    quote: 'The only thing cheaper than a Masters birdie is the egg salad. Allegedly.',
    emoji: '🥪',
    trigger: 'promo',
  },
  {
    id: 'rolex',
    golfer: 'Rolex Promo',
    shout: 'A MOMENT LASTS FOREVER.',
    quote: 'Official timekeeper of you watching birds fly for 20 minutes.',
    emoji: '⌚',
    trigger: 'promo',
  },
  {
    id: 'scottie-calm',
    golfer: 'Scottie Scheffler',
    shout: 'ANOTHER WEEK, ANOTHER BIRD.',
    quote: 'Scottie doesn\'t meme — Scottie IS the meme.',
    emoji: '😐',
    trigger: 'birdie',
  },
  {
    id: 'rory-heart',
    golfer: 'Rory McIlroy',
    shout: 'THIS IS THE ONE!',
    quote: 'Rory and Augusta: a will-they-won\'t-they spanning decades.',
    emoji: '💚',
    trigger: 'birdie',
  },
  {
    id: 'bird-storm',
    golfer: 'Birdie Watch',
    shout: 'RELEASE THE FLOCK!',
    quote: 'When the championship gets hot, the sky gets feathers.',
    emoji: '🐦',
    trigger: 'storm',
  },
  {
    id: 'green-jacket',
    golfer: 'Augusta Lore',
    shout: 'JACKET SZN!',
    quote: 'You don\'t win the Masters. You inherit a legend.',
    emoji: '🧥',
    trigger: 'leader',
  },
  {
    id: 'hit-rough',
    golfer: 'Course Hazards',
    shout: 'HIT THE ROUGH!',
    quote: 'Ball found the deep stuff. So did your dignity. The gallery goes very quiet.',
    emoji: '🌿',
    trigger: 'rough',
    theme: 'mishap-rough',
  },
  {
    id: 'tiger-rough',
    golfer: 'Tiger Woods',
    shout: 'HIT THE ROUGH!',
    quote: 'Even legends find the cabbage. Tiger stares at the ball like it personally betrayed him.',
    emoji: '🐯',
    trigger: 'rough',
    theme: 'mishap-rough',
  },
  {
    id: 'lydia-rough',
    golfer: 'Lydia Ko',
    shout: 'HIT THE ROUGH!',
    quote: 'Lydia calmly marks her lie. The rough is more of a suggestion, really.',
    emoji: '🇳🇿',
    trigger: 'rough',
    theme: 'mishap-rough',
  },
  {
    id: 'stuck-bunker',
    golfer: 'Course Hazards',
    shout: 'STUCK IN THE BUNKER!',
    quote: 'Sand in shoes, sand in soul, sand in places sand should never be.',
    emoji: '🏖️',
    trigger: 'bunker',
    theme: 'mishap-bunker',
  },
  {
    id: 'norman-bunker',
    golfer: 'Greg Norman',
    shout: 'STUCK IN THE BUNKER!',
    quote: 'The Shark doesn\'t swim in sand — but here we are, buried to the ankles.',
    emoji: '🦈',
    trigger: 'bunker',
    theme: 'mishap-bunker',
  },
  {
    id: 'dunk-pond',
    golfer: 'Course Hazards',
    shout: 'TOOK A DUNK IN THE POND!',
    quote: 'Splash! Ball\'s gone fishing at Amen Corner. Caddie reaches for the drop zone.',
    emoji: '💦',
    trigger: 'pond',
    theme: 'mishap-pond',
  },
  {
    id: 'rory-pond',
    golfer: 'Rory McIlroy',
    shout: 'TOOK A DUNK IN THE POND!',
    quote: 'Rory and water at Augusta — name a more iconic heartbreak. We\'ll wait.',
    emoji: '💚',
    trigger: 'pond',
    theme: 'mishap-pond',
  },
  {
    id: 'tiger-pond',
    golfer: 'Tiger Woods',
    shout: 'TOOK A DUNK IN THE POND!',
    quote: 'Tiger\'s ball took a dunk. The pond at 12 has claimed another victim.',
    emoji: '🐯',
    trigger: 'pond',
    theme: 'mishap-pond',
  },
  {
    id: 'fumbled-birdie',
    golfer: 'The Green',
    shout: 'FUMBLED THE BIRDIE!',
    quote: 'Lip out. Hearts out. The birdie flew away before you could close the deal.',
    emoji: '😬',
    trigger: 'fumble',
    theme: 'mishap-fumble',
  },
  {
    id: 'tiger-fumble',
    golfer: 'Tiger Woods',
    shout: 'FUMBLED THE BIRDIE!',
    quote: 'Tiger watches the ball die at the hole. Even the flock looks disappointed.',
    emoji: '🐯',
    trigger: 'fumble',
    theme: 'mishap-fumble',
  },
  {
    id: 'rory-fumble',
    golfer: 'Rory McIlroy',
    shout: 'FUMBLED THE BIRDIE!',
    quote: 'So close. So Augusta. The birdie had one foot in the nest and panicked.',
    emoji: '💚',
    trigger: 'fumble',
    theme: 'mishap-fumble',
  },
  {
    id: 'scottie-fumble',
    golfer: 'Scottie Scheffler',
    shout: 'FUMBLED THE BIRDIE!',
    quote: 'Scottie blinks twice. The birdie escapes with absolutely zero emotion.',
    emoji: '😐',
    trigger: 'fumble',
    theme: 'mishap-fumble',
  },
  {
    id: 'lydia-fumble',
    golfer: 'Lydia Ko',
    shout: 'FUMBLED THE BIRDIE!',
    quote: 'Rare miss. Lydia resets instantly. The birdie? Already in another zip code.',
    emoji: '🇳🇿',
    trigger: 'fumble',
    theme: 'mishap-fumble',
  },
];

const MISHAP_TYPES = ['rough', 'bunker', 'pond', 'fumble'];

const MISHAP_EFFECTS = {
  rough: { emojis: ['🌿', '🌾', '🍃', '🌿'], label: 'ROUGH!', shake: false },
  bunker: { emojis: ['🏖️', '⛱️', '🪣', '💨'], label: 'BUNKER!', shake: true },
  pond: { emojis: ['💦', '🫧', '💧', '🌊', '🐟'], label: 'SPLASH!', shake: true },
  fumble: { emojis: ['❌', '😬', '⛳', '💨', '😮‍💨'], label: 'LIP OUT!', shake: false },
};

const PROMOS = [
  {
    id: 'rolex',
    brand: 'Rolex',
    tagline: 'A Crown for Every Champion',
    offer: 'Win a Sunday birdie streak → enter the Rolex sweepstakes',
    emoji: '⌚',
    color: '#006039',
  },
  {
    id: 'ibm',
    brand: 'IBM',
    tagline: 'Leaderboard Powered by Watson',
    offer: 'Scan QR at 12th tee for AI pin predictions',
    emoji: '💻',
    color: '#054ada',
  },
  {
    id: 'delta',
    brand: 'Delta Air Lines',
    tagline: 'Official Airline of the Masters',
    offer: 'Birdie on 15? Unlock 15% off Atlanta flights',
    emoji: '✈️',
    color: '#003366',
  },
  {
    id: 'att',
    brand: 'AT&T',
    tagline: 'Connect to Every Shot',
    offer: 'Free data boost when your pick makes moving day',
    emoji: '📶',
    color: '#009fdb',
  },
  {
    id: 'titleist',
    brand: 'Titleist',
    tagline: '#1 Ball at Augusta',
    offer: 'Tiger tie-in: Pro V1x bundle with fist-pump sticker pack',
    emoji: '⛳',
    color: '#c41230',
  },
  {
    id: 'audi',
    brand: 'Audi',
    tagline: 'Drive Like You Own Amen Corner',
    offer: 'Test drive + Masters merch if you birdie the sim',
    emoji: '🚗',
    color: '#bb0a30',
  },
  {
    id: 'lydia-ko',
    brand: 'Lydia Ko × HPE',
    tagline: 'Precision Performance',
    offer: 'Lydia\'s calm-birdie challenge — 3 birdies, win tech gear',
    emoji: '🇳🇿',
    color: '#01a982',
  },
  {
    id: 'shark',
    brand: 'Great White Shark Golf',
    tagline: 'Greg Norman Collection',
    offer: 'Shark Attack promo: collar-up polo + birdie counter hat',
    emoji: '🦈',
    color: '#1a1a6e',
  },
];

const BIRD_TYPES = ['🐦', '🕊️', '🐤', '🦅', '🐦‍⬛', '🦜'];
const BIRD_SOUNDS = ['chirp!', 'tweet!', 'birdie!', 'cheep!', 'caw!'];

const state = {
  birdieCount: 0,
  birdsInFlight: 0,
  autoPlay: false,
  autoTimer: null,
  activeHole: 12,
  scorecardPlayer: PLAYERS[0],
  memeTimeout: null,
};

/* ── DOM refs ── */
const $ = (sel) => document.querySelector(sel);

const birdLayer = $('#bird-layer');
const memeOverlay = $('#meme-overlay');
const memeEmoji = $('#meme-emoji');
const memeShout = $('#meme-shout');
const memeSource = $('#meme-source');
const memeContent = $('#meme-content');
const promoTrack = $('#promo-track');
const promoCards = $('#promo-cards');
const memeChips = $('#meme-chips');
const birdieFeed = $('#birdie-feed');
const leaderboardBody = $('#leaderboard-body');
const scorecardGrid = $('#scorecard-grid');
const holesSvg = $('#holes-svg');
const activeHolePin = $('#active-hole-pin');
const holeNum = $('#hole-num');
const holeName = $('#hole-name');
const holePar = $('#hole-par');
const leaderCard = $('#leader-card');
const leaderStats = $('#leader-stats');
const birdieMeterFill = $('#birdie-meter-fill');
const birdieMeterLabel = $('#birdie-meter-label');
const totalBirdsEl = $('#total-birds');
const footerStatus = $('#footer-status');
const footerFlair = $('#footer-flair');
const flairQuote = $('#flair-quote');
const flairSource = $('#flair-source');

/* ── Init ── */
function init() {
  renderCourseMap();
  renderPromoTicker();
  renderPromoCards();
  renderMemeChips();
  renderLeaderboard();
  renderLeaderCard();
  renderScorecard();
  setActiveHole(12);
  rotateFlair();
  setInterval(rotateFlair, 8000);

  $('#btn-sim-birdie').addEventListener('click', () => simulateBirdie());
  $('#btn-bird-storm').addEventListener('click', () => birdStorm());
  $('#btn-random-meme').addEventListener('click', () => showMeme(randomMeme()));
  $('#btn-auto-play').addEventListener('click', toggleAutoPlay);
  $('#btn-hit-rough').addEventListener('click', () => simulateMishap('rough'));
  $('#btn-stuck-bunker').addEventListener('click', () => simulateMishap('bunker'));
  $('#btn-dunk-pond').addEventListener('click', () => simulateMishap('pond'));
  $('#btn-fumbled-birdie').addEventListener('click', () => simulateFumble());

  footerFlair.textContent = MEMES[0].quote;
}

/* ── Course map ── */
function renderCourseMap() {
  const pathD = HOLES.map((h) => `${h.x},${h.y}`).join(' L ');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', `M ${pathD}`);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'url(#fairway)');
  path.setAttribute('stroke-width', '28');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  path.setAttribute('opacity', '0.6');
  holesSvg.appendChild(path);

  HOLES.forEach((hole) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'hole-marker');
    g.setAttribute('data-hole', hole.num);
    g.style.cursor = 'pointer';

    const green = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    green.setAttribute('cx', hole.x);
    green.setAttribute('cy', hole.y);
    green.setAttribute('r', hole.par === 3 ? 14 : hole.par === 5 ? 10 : 12);
    green.setAttribute('fill', 'url(#green)');
    green.setAttribute('stroke', '#c9e4a5');
    green.setAttribute('stroke-width', '1.5');
    green.setAttribute('opacity', '0.85');

    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.setAttribute('x', hole.x);
    label.setAttribute('y', hole.y + 4);
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('fill', '#fff');
    label.setAttribute('font-size', '9');
    label.setAttribute('font-weight', '700');
    label.textContent = hole.num;

    g.appendChild(green);
    g.appendChild(label);
    g.addEventListener('click', () => {
      setActiveHole(hole.num);
      if (hole.num === 12) showMeme(MEMES.find((m) => m.id === 'amen-corner'));
    });
    holesSvg.appendChild(g);
  });
}

function setActiveHole(num) {
  state.activeHole = num;
  const hole = HOLES.find((h) => h.num === num);
  if (!hole) return;

  holeNum.textContent = `Hole ${hole.num}`;
  holeName.textContent = hole.name;
  holePar.textContent = `Par ${hole.par} · ${hole.yards} yds`;

  activeHolePin.setAttribute('cx', hole.x);
  activeHolePin.setAttribute('cy', hole.y);
  activeHolePin.setAttribute('opacity', '1');

  document.querySelectorAll('.hole-marker circle').forEach((c) => {
    c.setAttribute('stroke', '#c9e4a5');
    c.setAttribute('stroke-width', '1.5');
  });
  const active = document.querySelector(`.hole-marker[data-hole="${num}"] circle`);
  if (active) {
    active.setAttribute('stroke', '#ffd700');
    active.setAttribute('stroke-width', '3');
  }
}

/* ── Birds ── */
function spawnBird(x, y, opts = {}) {
  const bird = document.createElement('div');
  bird.className = 'bird';
  bird.textContent = opts.emoji || BIRD_TYPES[Math.floor(Math.random() * BIRD_TYPES.length)];
  bird.setAttribute('role', 'img');
  bird.setAttribute('aria-label', 'Flying bird');

  const startX = x ?? Math.random() * window.innerWidth;
  const startY = y ?? Math.random() * (window.innerHeight * 0.6) + 50;
  const duration = opts.duration ?? 2.5 + Math.random() * 2;
  const scale = 0.8 + Math.random() * 1.2;
  const endX = startX + (Math.random() > 0.5 ? 1 : -1) * (200 + Math.random() * 400);
  const endY = startY + (Math.random() - 0.5) * 200;
  const wobble = 20 + Math.random() * 30;

  bird.style.left = `${startX}px`;
  bird.style.top = `${startY}px`;
  bird.style.fontSize = `${scale * 1.8}rem`;
  bird.style.setProperty('--bx', `${endX - startX}px`);
  bird.style.setProperty('--by', `${endY - startY}px`);
  bird.style.setProperty('--wobble', `${wobble}px`);
  bird.style.setProperty('--dur', `${duration}s`);

  if (opts.fumble) {
    bird.classList.add('bird--fumble');
    bird.style.setProperty('--bx', `${(Math.random() > 0.5 ? 1 : -1) * (300 + Math.random() * 300)}px`);
    bird.style.setProperty('--by', `${-60 - Math.random() * 120}px`);
    bird.style.setProperty('--dur', `${1.2 + Math.random() * 0.6}s`);
  }

  if (opts.label) {
    const tag = document.createElement('span');
    tag.className = 'bird__tag';
    tag.textContent = opts.label;
    bird.appendChild(tag);
  }

  bird.addEventListener('click', (e) => {
    e.stopPropagation();
    bird.classList.add('bird--pop');
    createFeathers(bird);
    setTimeout(() => bird.remove(), 300);
    state.birdsInFlight = Math.max(0, state.birdsInFlight - 1);
    updateBirdCount();
  });

  birdLayer.appendChild(bird);
  state.birdsInFlight++;
  updateBirdCount();

  setTimeout(() => {
    if (bird.parentNode) {
      bird.remove();
      state.birdsInFlight = Math.max(0, state.birdsInFlight - 1);
      updateBirdCount();
    }
  }, duration * 1000 + 100);
}

function createFeathers(origin) {
  const rect = origin.getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const f = document.createElement('span');
    f.className = 'feather';
    f.textContent = '✨';
    f.style.left = `${rect.left + rect.width / 2}px`;
    f.style.top = `${rect.top + rect.height / 2}px`;
    f.style.setProperty('--fx', `${(Math.random() - 0.5) * 80}px`);
    f.style.setProperty('--fy', `${(Math.random() - 0.5) * 80}px`);
    birdLayer.appendChild(f);
    setTimeout(() => f.remove(), 600);
  }
}

function launchBirdFlock(count, label) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      spawnBird(null, null, { label: i === 0 ? label : undefined });
    }, i * 120);
  }
}

function launchMishapEffect(type) {
  const fx = MISHAP_EFFECTS[type];
  if (!fx) return;

  const count = type === 'pond' ? 14 : type === 'bunker' ? 10 : 8;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const p = document.createElement('span');
      p.className = `mishap-particle mishap-particle--${type}`;
      p.textContent = fx.emojis[Math.floor(Math.random() * fx.emojis.length)];

      const startX = Math.random() * window.innerWidth;
      const startY = type === 'pond'
        ? window.innerHeight - 40 - Math.random() * 80
        : Math.random() * window.innerHeight * 0.7 + 80;

      p.style.left = `${startX}px`;
      p.style.top = `${startY}px`;
      p.style.setProperty('--mx', `${(Math.random() - 0.5) * 160}px`);
      p.style.setProperty('--my', `${type === 'pond' ? -120 - Math.random() * 180 : -80 - Math.random() * 120}px`);
      p.style.setProperty('--rot', `${(Math.random() - 0.5) * 360}deg`);
      p.style.setProperty('--dur', `${0.8 + Math.random() * 0.8}s`);

      if (i === 0) {
        const tag = document.createElement('span');
        tag.className = 'mishap-particle__label';
        tag.textContent = fx.label;
        p.appendChild(tag);
      }

      birdLayer.appendChild(p);
      setTimeout(() => p.remove(), 1800);
    }, i * 70);
  }

  if (fx.shake) {
    document.body.classList.add('screen-shake');
    setTimeout(() => document.body.classList.remove('screen-shake'), 450);
  }
}

function launchFumbleEffect() {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.45;

  for (let i = 0; i < 4; i++) {
    setTimeout(() => {
      spawnBird(cx + (Math.random() - 0.5) * 120, cy + (Math.random() - 0.5) * 60, {
        fumble: true,
        label: i === 0 ? 'FUMBLED!' : undefined,
        emoji: BIRD_TYPES[i % BIRD_TYPES.length],
      });
    }, i * 100);
  }

  launchMishapEffect('fumble');
}

function updateBirdCount() {
  totalBirdsEl.textContent = state.birdsInFlight;
}

function updateBirdieMeter() {
  const pct = Math.min(100, (state.birdieCount / 30) * 100);
  birdieMeterFill.style.width = `${pct}%`;
  birdieMeterLabel.textContent = `${state.birdieCount} birdie${state.birdieCount !== 1 ? 's' : ''} today`;
}

/* ── Birdie simulation ── */
function simulateBirdie() {
  const player = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
  const hole = HOLES[Math.floor(Math.random() * HOLES.length)];
  const score = hole.par - 1;

  state.birdieCount++;
  player.birdies++;
  player.score = Math.min(player.score, player.score - 1);
  player.thru = Math.min(18, player.thru + 1);

  const meme = pickMemeForPlayer(player.id);
  launchBirdFlock(3 + Math.floor(Math.random() * 4), 'BIRDIE!');
  addBirdieFeedEntry(player, hole, score);
  renderLeaderboard();
  renderLeaderCard();
  updateBirdieMeter();
  updateScorecardBirdie(hole.num);

  footerStatus.textContent = `${player.name} birdies hole ${hole.num} (${hole.name}) — ${BIRD_SOUNDS[Math.floor(Math.random() * BIRD_SOUNDS.length)]}`;

  if (meme) {
    setTimeout(() => showMeme(meme), 400);
  }

  setActiveHole(hole.num);
  sortLeaderboard();
}

function birdStorm() {
  showMeme(MEMES.find((m) => m.id === 'bird-storm'));
  launchBirdFlock(20, 'STORM!');
  for (let wave = 0; wave < 4; wave++) {
    setTimeout(() => launchBirdFlock(8), 800 + wave * 600);
  }
  footerStatus.textContent = 'BIRD STORM UNLEASHED — tap the birds before they unionize!';
}

function pickMishapMeme(type, playerId) {
  const pool = MEMES.filter((m) => m.trigger === type);
  const playerMeme = pool.find((m) =>
    (playerId === 'tiger' && m.golfer.includes('Tiger')) ||
    (playerId === 'lydia' && m.golfer.includes('Lydia')) ||
    (playerId === 'norman' && m.golfer.includes('Norman')) ||
    (playerId === 'rory' && m.golfer.includes('Rory')) ||
    (playerId === 'scottie' && m.golfer.includes('Scottie'))
  );
  if (playerMeme && Math.random() > 0.4) return playerMeme;
  const generic = type === 'fumble' ? 'The Green' : 'Course Hazards';
  return pool.find((m) => m.golfer === generic) || pool[0];
}

function simulateFumble() {
  const player = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
  const hole = HOLES[Math.floor(Math.random() * HOLES.length)];
  const meme = pickMishapMeme('fumble', player.id);

  player.thru = Math.min(18, player.thru + 1);

  launchFumbleEffect();
  addShotFeedEntry(player, hole, 'fumble', hole.par);
  renderLeaderboard();
  renderLeaderCard();
  setActiveHole(hole.num);

  footerStatus.textContent = `${player.name} fumbled the birdie on hole ${hole.num} (${hole.name}) — lip out!`;
  setTimeout(() => showMeme(meme), 350);
}

function simulateMishap(type) {
  const mishapType = type || MISHAP_TYPES[Math.floor(Math.random() * MISHAP_TYPES.length)];
  const player = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
  const hole = mishapType === 'pond'
    ? HOLES.find((h) => h.num === 12) || HOLES[11]
    : mishapType === 'bunker'
      ? HOLES.find((h) => [4, 6, 16].includes(h.num)) || HOLES[3]
      : HOLES[Math.floor(Math.random() * HOLES.length)];

  player.score = Math.max(player.score, player.score + 1);
  player.thru = Math.min(18, player.thru + 1);

  const meme = pickMishapMeme(mishapType, player.id);
  const labels = { rough: 'in the rough', bunker: 'in the bunker', pond: 'in the pond', fumble: 'fumbled the birdie' };

  launchMishapEffect(mishapType);
  addShotFeedEntry(player, hole, mishapType);
  renderLeaderboard();
  renderLeaderCard();
  setActiveHole(hole.num);

  footerStatus.textContent = `${player.name} ${labels[mishapType]} on hole ${hole.num} (${hole.name}) — oof.`;

  setTimeout(() => showMeme(meme), 300);
  sortLeaderboard();
}

function pickMemeForPlayer(playerId) {
  const map = {
    tiger: ['tiger-fist', 'tiger-sunday'],
    lydia: ['lydia-calm', 'lydia-focus'],
    norman: ['shark-attack', 'shark-collar'],
    scottie: ['scottie-calm'],
    rory: ['rory-heart'],
  };
  const ids = map[playerId];
  if (ids) {
    const id = ids[Math.floor(Math.random() * ids.length)];
    return MEMES.find((m) => m.id === id);
  }
  return randomMeme();
}

function addShotFeedEntry(player, hole, kind, score) {
  const icons = { rough: '🌿', bunker: '🏖️', pond: '💦', fumble: '😬', birdie: '🐦' };
  const labels = {
    rough: 'Rough',
    bunker: 'Bunker',
    pond: 'Pond',
    fumble: 'Fumbled',
    birdie: `${score}`,
  };
  const li = document.createElement('li');
  li.className = `birdie-feed__item birdie-feed__item--new birdie-feed__item--${kind}`;
  const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  li.innerHTML = `
    <span class="birdie-feed__time">${time}</span>
    <span class="birdie-feed__player">${player.flag} ${player.name}</span>
    <span class="birdie-feed__detail">Hole ${hole.num} · ${labels[kind]} ${icons[kind]}</span>
  `;
  birdieFeed.prepend(li);
  while (birdieFeed.children.length > 12) birdieFeed.lastChild.remove();
  setTimeout(() => li.classList.remove('birdie-feed__item--new'), 600);
}

function addBirdieFeedEntry(player, hole, score) {
  addShotFeedEntry(player, hole, 'birdie', score);
}

/* ── Memes ── */
function randomMeme() {
  return MEMES[Math.floor(Math.random() * MEMES.length)];
}

function getMemeChipClass(meme) {
  if (meme.theme === 'mishap-rough') return 'meme-chip--rough';
  if (meme.theme === 'mishap-bunker') return 'meme-chip--bunker';
  if (meme.theme === 'mishap-pond') return 'meme-chip--pond';
  if (meme.theme === 'mishap-fumble') return 'meme-chip--fumble';
  if (meme.golfer.includes('Tiger')) return 'meme-chip--tiger';
  if (meme.golfer.includes('Norman')) return 'meme-chip--shark';
  if (meme.golfer.includes('Lydia')) return 'meme-chip--lydia';
  return '';
}

function showMeme(meme) {
  if (!meme) return;
  clearTimeout(state.memeTimeout);

  memeEmoji.textContent = meme.emoji;
  memeShout.textContent = meme.shout;
  memeSource.textContent = `— ${meme.golfer}`;
  memeContent.className = 'meme-overlay__content';
  if (meme.theme) memeContent.classList.add(meme.theme);

  memeOverlay.hidden = false;
  memeOverlay.classList.remove('meme-overlay--out');
  void memeOverlay.offsetWidth;
  memeOverlay.classList.add('meme-overlay--in');

  footerFlair.textContent = meme.quote;

  state.memeTimeout = setTimeout(() => {
    memeOverlay.classList.add('meme-overlay--out');
    setTimeout(() => {
      memeOverlay.hidden = true;
      memeOverlay.classList.remove('meme-overlay--in', 'meme-overlay--out');
    }, 400);
  }, 2400);
}

function rotateFlair() {
  const meme = randomMeme();
  flairQuote.textContent = meme.quote;
  flairSource.textContent = meme.golfer;
  document.querySelector('.header__flair-emoji').textContent = meme.emoji;
}

function renderMemeChips() {
  memeChips.innerHTML = MEMES.map((m) => `
    <button type="button" class="meme-chip ${getMemeChipClass(m)}" data-id="${m.id}">
      <span class="meme-chip__emoji">${m.emoji}</span>
      <span class="meme-chip__label">${m.shout.split(' ').slice(0, 2).join(' ')}</span>
    </button>
  `).join('');

  memeChips.querySelectorAll('.meme-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const meme = MEMES.find((m) => m.id === btn.dataset.id);
      showMeme(meme);
      if (meme.trigger === 'birdie' || meme.trigger === 'storm') {
        launchBirdFlock(4, meme.shout.split(' ')[0]);
      } else if (meme.trigger === 'fumble') {
        launchFumbleEffect();
      } else if (MISHAP_TYPES.includes(meme.trigger)) {
        launchMishapEffect(meme.trigger);
      }
    });
  });
}

/* ── Promos ── */
function renderPromoTicker() {
  const items = PROMOS.map((p) =>
    `<span class="promo-ticker__item" style="--promo-color:${p.color}">${p.emoji} <strong>${p.brand}</strong> — ${p.tagline} · ${p.offer}</span>`
  ).join('<span class="promo-ticker__sep">⛳</span>');
  promoTrack.innerHTML = items + items;
}

function renderPromoCards() {
  promoCards.innerHTML = PROMOS.slice(0, 4).map((p) => `
    <article class="promo-card" style="--promo-accent:${p.color}">
      <span class="promo-card__emoji">${p.emoji}</span>
      <div class="promo-card__body">
        <strong class="promo-card__brand">${p.brand}</strong>
        <p class="promo-card__tagline">${p.tagline}</p>
        <p class="promo-card__offer">${p.offer}</p>
      </div>
      <button type="button" class="promo-card__cta" data-promo="${p.id}">Claim</button>
    </article>
  `).join('');

  promoCards.querySelectorAll('.promo-card__cta').forEach((btn) => {
    btn.addEventListener('click', () => {
      const promo = PROMOS.find((p) => p.id === btn.dataset.promo);
      const meme = MEMES.find((m) => m.id === promo.id) || MEMES.find((m) => m.trigger === 'promo');
      showMeme(meme || {
        golfer: promo.brand,
        shout: 'PROMO UNLOCKED!',
        quote: promo.offer,
        emoji: promo.emoji,
      });
      launchBirdFlock(2, promo.brand);
      btn.textContent = '✓';
      btn.disabled = true;
    });
  });
}

/* ── Leaderboard ── */
function sortLeaderboard() {
  PLAYERS.sort((a, b) => a.score - b.score);
}

function renderLeaderboard() {
  sortLeaderboard();
  leaderboardBody.innerHTML = PLAYERS.map((p, i) => `
    <tr class="${i === 0 ? 'lb-table__leader' : ''}" data-player="${p.id}">
      <td>${i + 1}</td>
      <td><span class="lb-table__flag">${p.flag}</span>${p.name}</td>
      <td class="lb-table__score">${formatScore(p.score)}</td>
      <td>${p.thru}</td>
      <td class="lb-table__birdies">${p.birdies} 🐦</td>
    </tr>
  `).join('');

  leaderboardBody.querySelectorAll('tr').forEach((row) => {
    row.addEventListener('click', () => {
      const player = PLAYERS.find((p) => p.id === row.dataset.player);
      if (player) {
        state.scorecardPlayer = player;
        $('#scorecard-player').textContent = player.name;
        renderScorecard();
      }
    });
  });
}

function formatScore(score) {
  if (score === 0) return 'E';
  return score > 0 ? `+${score}` : `${score}`;
}

function renderLeaderCard() {
  sortLeaderboard();
  const leader = PLAYERS[0];
  leaderCard.innerHTML = `
    <span class="green-jacket-card__flag">${leader.flag}</span>
    <div>
      <h2>${leader.name}</h2>
      <p class="green-jacket-card__team">${leader.team}</p>
    </div>
  `;
  leaderStats.innerHTML = `
    <div><span class="stat-label">Score</span><span class="stat-value">${formatScore(leader.score)}</span></div>
    <div><span class="stat-label">Thru</span><span class="stat-value">${leader.thru}</span></div>
    <div><span class="stat-label">Birdies</span><span class="stat-value">${leader.birdies} 🐦</span></div>
  `;
}

/* ── Scorecard ── */
function renderScorecard() {
  const player = state.scorecardPlayer;
  const scores = generateScores(player);
  scorecardGrid.innerHTML = HOLES.map((hole, i) => {
    const s = scores[i];
    const diff = s - hole.par;
    const cls = diff < 0 ? 'score-cell--birdie' : diff > 0 ? 'score-cell--bogey' : 'score-cell--par';
    const symbol = diff < 0 ? '🐦' : diff === 0 ? '' : '';
    return `
      <div class="score-cell ${cls}" data-hole="${hole.num}" title="${hole.name}">
        <span class="score-cell__num">${hole.num}</span>
        <span class="score-cell__score">${s}${symbol}</span>
      </div>
    `;
  }).join('');

  scorecardGrid.querySelectorAll('.score-cell--birdie').forEach((cell) => {
    cell.addEventListener('click', () => {
      launchBirdFlock(2, 'BIRDIE!');
      setActiveHole(Number(cell.dataset.hole));
    });
  });

  scorecardGrid.querySelectorAll('.score-cell--bogey').forEach((cell) => {
    cell.addEventListener('click', () => {
      const hazards = ['rough', 'bunker', 'pond'];
      const type = hazards[Math.floor(Math.random() * hazards.length)];
      launchMishapEffect(type);
      showMeme(pickMishapMeme(type, state.scorecardPlayer.id));
      setActiveHole(Number(cell.dataset.hole));
    });
  });

  scorecardGrid.querySelectorAll('.score-cell--par').forEach((cell) => {
    cell.addEventListener('click', () => {
      launchFumbleEffect();
      showMeme(pickMishapMeme('fumble', state.scorecardPlayer.id));
      setActiveHole(Number(cell.dataset.hole));
    });
  });
}

function generateScores(player) {
  return HOLES.map((hole, i) => {
    if (i >= player.thru) return '-';
    const r = Math.random();
    if (r < 0.22) return hole.par - 1;
    if (r < 0.75) return hole.par;
    return hole.par + 1;
  });
}

function updateScorecardBirdie(holeNum) {
  const cell = scorecardGrid.querySelector(`[data-hole="${holeNum}"]`);
  if (cell) {
    cell.classList.add('score-cell--flash');
    setTimeout(() => cell.classList.remove('score-cell--flash'), 800);
  }
}

/* ── Auto play ── */
function toggleAutoPlay() {
  state.autoPlay = !state.autoPlay;
  const btn = $('#btn-auto-play');
  if (state.autoPlay) {
    btn.innerHTML = '<span>⏸</span> Pause Feed';
    btn.classList.add('btn--active');
    state.autoTimer = setInterval(() => {
      const roll = Math.random();
      if (roll > 0.55) simulateBirdie();
      else if (roll > 0.38) simulateFumble();
      else if (roll > 0.18) simulateMishap(['rough', 'bunker', 'pond'][Math.floor(Math.random() * 3)]);
    }, 2800);
    footerStatus.textContent = 'Auto Feed LIVE — birdies, rough, bunkers, and pond dunks incoming.';
  } else {
    btn.innerHTML = '<span>▶</span> Auto Birdie Feed';
    btn.classList.remove('btn--active');
    clearInterval(state.autoTimer);
    footerStatus.textContent = 'Feed paused. Amen Corner catches its breath.';
  }
}

init();